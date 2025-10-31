"use server";

import type { User, ActivityType, Recipe, Zone, Dungeon } from '@/lib/types';
import { ZONES, RECIPES, ITEMS, DUNGEONS, getXpToNextLevel } from '@/lib/data';

type ActionResult = {
  message: string;
  updatedUser?: User;
  levelUp?: { newLevel: number; xpToNext: number };
}

type FightResult = {
  messages: string[];
  updatedUser?: User;
  levelUp?: { newLevel: number; xpToNext: number };
}

function checkLevelUp(user: User): {user: User, levelUpInfo?: { newLevel: number; xpToNext: number }} {
    let levelUpInfo;
    while (user.xp >= user.xpToNextLevel) {
        user.xp -= user.xpToNextLevel;
        user.level += 1;
        user.xpToNextLevel = getXpToNextLevel(user.level);
        user.currentHealth = user.maxHealth; // Full heal on level up
        levelUpInfo = { newLevel: user.level, xpToNext: user.xpToNextLevel };
    }
    return { user, levelUpInfo };
}


export async function farm(user: User, zoneId: string, activity: ActivityType): Promise<ActionResult> {
  const zone = ZONES[zoneId];
  if (!zone) return { message: "Zone not found." };
  if (user.level < zone.levelRequired) return { message: `You need to be level ${zone.levelRequired} to enter ${zone.name}.` };

  const activityDetails = zone.activities[activity];
  if (!activityDetails) return { message: "Activity not found in this zone." };
  
  const userToolId = user.equipment[activity];
  const userTool = userToolId ? ITEMS[userToolId] : undefined;
  const requiredTool = ITEMS[activityDetails.toolRequiredId];

  if (!userTool || (userTool.tier || 0) < (requiredTool.tier || 0) ) {
    return { message: `You need at least a ${requiredTool.name} for ${activity}.` };
  }

  if (activity === 'hunting' && Math.random() < (activityDetails.riskChance || 0)) {
    return { message: "You were attacked by a wild beast and lost your loot!" };
  }

  const isRare = Math.random() < activityDetails.rareChance;
  const droppedItemId = isRare ? activityDetails.rareItem : activityDetails.baseItem;
  const droppedItem = ITEMS[droppedItemId];

  const newUser = JSON.parse(JSON.stringify(user));
  newUser.inventory[droppedItemId] = (newUser.inventory[droppedItemId] || 0) + 1;
  newUser.xp += isRare ? 15 : 5; // More XP for rare items
  
  const { user: finalUser, levelUpInfo } = checkLevelUp(newUser);
  
  return { 
    message: `You got 1x ${droppedItem.name}! (+${isRare ? 15 : 5} XP)`,
    updatedUser: finalUser,
    levelUp: levelUpInfo
  };
}

export async function craft(user: User, recipeId: string): Promise<ActionResult> {
  const recipe = RECIPES[recipeId];
  if (!recipe) return { message: "Recipe not found." };
  if (user.level < recipe.levelRequired) return { message: `You need to be level ${recipe.levelRequired} to craft ${recipe.name}.` };

  const newUser = JSON.parse(JSON.stringify(user));
  for (const [itemId, requiredQty] of Object.entries(recipe.requirements)) {
    if ((newUser.inventory[itemId] || 0) < requiredQty) {
      const requiredItem = ITEMS[itemId];
      return { message: `Not enough materials. You need ${requiredQty}x ${requiredItem.name}.` };
    }
  }

  for (const [itemId, requiredQty] of Object.entries(recipe.requirements)) {
    newUser.inventory[itemId] -= requiredQty;
    if (newUser.inventory[itemId] === 0) delete newUser.inventory[itemId];
  }

  const resultItem = ITEMS[recipe.resultId];
  if (resultItem.type === 'tool' || resultItem.type === 'weapon' || resultItem.type === 'armor') {
      let slot = 'inventory';
      if (resultItem.type === 'tool' && resultItem.activity) slot = resultItem.activity;
      else if (resultItem.type === 'weapon') slot = 'main_hand';
      else if (resultItem.type === 'armor') slot = 'chest';

      const currentItem = newUser.equipment[slot] ? ITEMS[newUser.equipment[slot]] : undefined;
      if(slot !== 'inventory' && (!currentItem || (resultItem.tier || 0) > (currentItem.tier || 0))) {
        newUser.equipment[slot] = resultItem.id;
      } else {
        newUser.inventory[recipe.resultId] = (newUser.inventory[recipe.resultId] || 0) + recipe.resultQuantity;
      }
  } else {
    newUser.inventory[recipe.resultId] = (newUser.inventory[recipe.resultId] || 0) + recipe.resultQuantity;
  }

  const xpGained = 20 * (resultItem.tier || 1);
  newUser.xp += xpGained;

  const { user: finalUser, levelUpInfo } = checkLevelUp(newUser);

  return {
    message: `You crafted 1x ${resultItem.name}! (+${xpGained} XP)`,
    updatedUser: finalUser,
    levelUp: levelUpInfo
  };
}

export async function fight(user: User, dungeonId: string): Promise<FightResult> {
  const dungeon = DUNGEONS[dungeonId];
  if (!dungeon) return { messages: ["Dungeon not found."] };
  if (user.level < dungeon.levelRequired) return { messages: [`You need to be level ${dungeon.levelRequired} to enter ${dungeon.name}.`] };

  const weaponId = user.equipment['main_hand'];
  const userWeapon = weaponId ? ITEMS[weaponId] : undefined;
  const requiredWeapon = ITEMS[dungeon.minWeaponId];

  if (!userWeapon || (userWeapon.tier || 0) < (requiredWeapon.tier || 0)) {
    return { messages: [`You need at least a ${requiredWeapon.name} to enter ${dungeon.name}.`] };
  }
  
  const armorId = user.equipment['chest'];
  const userArmor = armorId ? ITEMS[armorId] : undefined;
  const combatLogs: string[] = [`You entered ${dungeon.name} and face the ${dungeon.boss.name}!`];
  const newUser = JSON.parse(JSON.stringify(user));

  let playerHealth = user.currentHealth;
  let bossHealth = dungeon.boss.health;

  // Simulate minion fights for quest item drops before boss
  dungeon.enemies.forEach(enemy => {
      if (enemy.questItemDrop && Math.random() < enemy.questItemDrop.chance) {
          const questItem = ITEMS[enemy.questItemDrop.itemId];
          newUser.inventory[questItem.id] = (newUser.inventory[questItem.id] || 0) + 1;
          combatLogs.push(`A defeated minion dropped a ${questItem.name}!`);
      }
  });


  while(playerHealth > 0 && bossHealth > 0) {
    const playerDamage = Math.max(1, (userWeapon?.damage || 5) - dungeon.boss.defense);
    bossHealth -= playerDamage;
    combatLogs.push(`You hit the ${dungeon.boss.name} for ${playerDamage} damage. (${Math.max(0, bossHealth)} HP left)`);

    if (bossHealth <= 0) break;

    const bossDamage = Math.max(1, dungeon.boss.attack - (userArmor?.defense || 0));
    playerHealth -= bossDamage;
    combatLogs.push(`The ${dungeon.boss.name} hits you for ${bossDamage} damage. (${Math.max(0, playerHealth)} HP left)`);
  }

  newUser.currentHealth = Math.max(0, playerHealth);

  if (bossHealth <= 0) {
    newUser.money += dungeon.rewards.gold;
    newUser.xp += dungeon.rewards.xp;
    combatLogs.push(`You defeated the ${dungeon.boss.name}! You found ${dungeon.rewards.gold}g and earned ${dungeon.rewards.xp} XP.`);
  } else {
    combatLogs.push("You have been defeated! You black out and wake up at the entrance.");
  }
  
  const { user: finalUser, levelUpInfo } = checkLevelUp(newUser);
  
  return { messages: combatLogs, updatedUser: finalUser, levelUp: levelUpInfo };
}

export async function sellItem(user: User, itemId: string, quantity: number): Promise<ActionResult> {
    const itemToSell = ITEMS[itemId];
    if (!itemToSell) return { message: "Item not found." };
    if ((user.inventory[itemId] || 0) < quantity) return { message: "Not enough items to sell."};
    if (itemToSell.type === 'quest') return { message: "You cannot sell quest items."};

    const newUser = JSON.parse(JSON.stringify(user));
    
    newUser.inventory[itemId] -= quantity;
    if (newUser.inventory[itemId] === 0) {
        delete newUser.inventory[itemId];
    }
    
    const goldGained = Math.floor(itemToSell.sellPrice * 0.7 * quantity);
    newUser.money += goldGained;

    return {
        message: `You sold ${quantity}x ${itemToSell.name} for ${goldGained}g.`,
        updatedUser: newUser,
    };
}

export async function enchantItem(user: User, slot: string): Promise<ActionResult> {
    const itemId = user.equipment[slot];
    if (!itemId) return { message: "No item equipped in that slot." };

    const item = ITEMS[itemId];
    if (item.type !== 'weapon' && item.type !== 'armor') return { message: "You can only enchant weapons and armor." };

    const cost = 100 * (item.tier || 1);
    if (user.money < cost) return { message: `You need ${cost}g to enchant this item.` };

    const newUser = JSON.parse(JSON.stringify(user));
    newUser.money -= cost;

    if (Math.random() < 0.75) { // 75% Success
        const bonus = 5 * (item.tier || 1);
        if (item.type === 'weapon') {
            const currentDamage = newUser.equipment[slot].includes('+') ? parseInt(newUser.equipment[slot].split('+')[1]) : 0;
            // This is a simplified way to handle enchantments. A real implementation would modify item stats in the user object.
            // For this prototype, we just log the success.
            return { message: `Success! Your ${item.name} gains +${bonus} damage.`, updatedUser: newUser };
        } else {
            return { message: `Success! Your ${item.name} gains bonus defense.`, updatedUser: newUser };
        }
    } else { // 25% Failure
        return { message: `The enchantment failed! Your ${item.name} was cursed, reducing its power.`, updatedUser: newUser };
    }
}
