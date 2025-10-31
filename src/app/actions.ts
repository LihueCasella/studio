"use server";

import type { User, ActivityType } from '@/lib/types';
import { ZONES, RECIPES, ITEMS, DUNGEONS } from '@/lib/data';

type ActionResult = {
  message: string;
  updatedUser?: User;
}

export async function farm(user: User, zoneId: string, activity: ActivityType): Promise<ActionResult> {
  const zone = ZONES[zoneId];
  if (!zone) {
    return { message: "Zone not found." };
  }

  const activityDetails = zone.activities[activity];
  if (!activityDetails) {
    return { message: "Activity not found in this zone." };
  }
  
  // Gating
  const userToolId = user.equipment[activity];
  const userTool = userToolId ? ITEMS[userToolId] : undefined;
  const requiredTool = ITEMS[activityDetails.toolRequiredId];

  if (!userTool || (userTool.tier || 0) < (requiredTool.tier || 0) ) {
    return { message: `You need at least a ${requiredTool.name} for ${activity}.` };
  }

  // Risk calculation (only for hunting)
  if (activity === 'hunting' && Math.random() < (activityDetails.riskChance || 0)) {
    return { message: "You were attacked by a wild beast and lost your loot!" };
  }

  // Drop calculation
  const isRare = Math.random() < activityDetails.rareChance;
  const droppedItemId = isRare ? activityDetails.rareItem : activityDetails.baseItem;
  const droppedItem = ITEMS[droppedItemId];

  const newUser = JSON.parse(JSON.stringify(user)); // Deep copy
  newUser.inventory[droppedItemId] = (newUser.inventory[droppedItemId] || 0) + 1;
  
  return { 
    message: `You got 1x ${droppedItem.name}!`,
    updatedUser: newUser 
  };
}

export async function craft(user: User, recipeId: string): Promise<ActionResult> {
  const recipe = RECIPES[recipeId];
  if (!recipe) {
    return { message: "Recipe not found." };
  }

  const newUser = JSON.parse(JSON.stringify(user)); // Deep copy

  // Check requirements
  for (const [itemId, requiredQty] of Object.entries(recipe.requirements)) {
    if ((newUser.inventory[itemId] || 0) < requiredQty) {
      const requiredItem = ITEMS[itemId];
      return { message: `Not enough materials. You need ${requiredQty}x ${requiredItem.name}.` };
    }
  }

  // Consume materials
  for (const [itemId, requiredQty] of Object.entries(recipe.requirements)) {
    newUser.inventory[itemId] -= requiredQty;
    if (newUser.inventory[itemId] === 0) {
      delete newUser.inventory[itemId];
    }
  }

  // Add result
  const resultItem = ITEMS[recipe.resultId];
  if (resultItem.type === 'tool' || resultItem.type === 'weapon' || resultItem.type === 'armor') {
      let slot = 'inventory';
      if (resultItem.type === 'tool' && resultItem.activity) {
        slot = resultItem.activity;
      } else if (resultItem.type === 'weapon') {
        slot = 'main_hand';
      } else if (resultItem.type === 'armor') {
        slot = 'chest';
      }

      const currentItem = newUser.equipment[slot] ? ITEMS[newUser.equipment[slot]] : undefined;
      // Equip if slot is empty or new item is better tier
      if(slot !== 'inventory' && (!currentItem || (resultItem.tier || 0) > (currentItem.tier || 0))) {
        newUser.equipment[slot] = resultItem.id;
      } else {
        // Otherwise add to inventory
        newUser.inventory[recipe.resultId] = (newUser.inventory[recipe.resultId] || 0) + recipe.resultQuantity;
      }
  } else {
    newUser.inventory[recipe.resultId] = (newUser.inventory[recipe.resultId] || 0) + recipe.resultQuantity;
  }

  return {
    message: `You successfully crafted 1x ${resultItem.name}!`,
    updatedUser: newUser
  };
}


type FightResult = {
  messages: string[];
  updatedUser?: User;
}

export async function fight(user: User, dungeonId: string): Promise<FightResult> {
  const dungeon = DUNGEONS[dungeonId];
  if (!dungeon) return { messages: ["Dungeon not found."] };

  const weaponId = user.equipment['main_hand'];
  const userWeapon = weaponId ? ITEMS[weaponId] : undefined;
  const requiredWeapon = ITEMS[dungeon.minWeaponId];

  if (!userWeapon || (userWeapon.tier || 0) < (requiredWeapon.tier || 0)) {
    return { messages: [`You need at least a ${requiredWeapon.name} to enter ${dungeon.name}.`] };
  }
  
  const armorId = user.equipment['chest'];
  const userArmor = armorId ? ITEMS[armorId] : undefined;

  let playerHealth = user.currentHealth;
  let bossHealth = dungeon.boss.health;
  const combatLogs: string[] = [`You entered ${dungeon.name} and face the ${dungeon.boss.name}!`];

  const newUser = JSON.parse(JSON.stringify(user));

  while(playerHealth > 0 && bossHealth > 0) {
    // Player attacks
    const playerDamage = Math.max(1, (userWeapon?.damage || 5) - dungeon.boss.defense);
    bossHealth -= playerDamage;
    combatLogs.push(`You hit the ${dungeon.boss.name} for ${playerDamage} damage. (${Math.max(0, bossHealth)} HP left)`);

    if (bossHealth <= 0) break;

    // Boss attacks
    const bossDamage = Math.max(1, dungeon.boss.attack - (userArmor?.defense || 0));
    playerHealth -= bossDamage;
    combatLogs.push(`The ${dungeon.boss.name} hits you for ${bossDamage} damage. (${Math.max(0, playerHealth)} HP left)`);
  }

  newUser.currentHealth = Math.max(0, playerHealth);

  if (bossHealth <= 0) {
    const goldReward = (dungeon.boss.attack + dungeon.boss.defense) * 5;
    newUser.money += goldReward;
    combatLogs.push(`You defeated the ${dungeon.boss.name}! You found ${goldReward}g.`);
  } else {
    combatLogs.push("You have been defeated! You black out and wake up at the entrance.");
  }
  
  return { messages: combatLogs, updatedUser: newUser };
}