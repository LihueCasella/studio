import type { User, Item, Recipe, Zone, Dungeon, Quest } from './types';
import { Sword, Pickaxe, Shield, Axe, Anchor, CookingPot, Scroll, Diamond } from 'lucide-react';

// --- HELPERS ---
const TIER_NAMES = ['Novice', 'Silver', 'Steel', 'Mithril', 'Obsidian', 'Dragon', 'Divine'];
const getTierName = (tier: number) => TIER_NAMES[tier - 1] || '';
export const getXpToNextLevel = (level: number) => Math.floor(100 * Math.pow(level, 1.5));

// --- ITEMS ---
export const ITEMS: Record<string, Item> = {
  // --- T1 Materials (Novice) ---
  'wood': { id: 'wood', name: 'Soft Wood', type: 'raw_material', sellPrice: 1, description: 'A common type of wood.' },
  'stone': { id: 'stone', name: 'Stone', type: 'raw_material', sellPrice: 1, description: 'A common piece of rock.' },
  'silver_ore': { id: 'silver_ore', name: 'Silver Ore', type: 'raw_material', sellPrice: 3, description: 'An ore sparkling with silver.' },
  'common_fish': { id: 'common_fish', name: 'Common Fish', type: 'raw_material', sellPrice: 2, description: 'A standard fish.' },
  'algae': { id: 'algae', name: 'Algae', type: 'raw_material', sellPrice: 1, description: 'Slimy but useful.' },
  'basic_leather': { id: 'basic_leather', name: 'Basic Leather', type: 'raw_material', sellPrice: 2, description: 'A simple piece of hide.' },
  'claw': { id: 'claw', name: 'Claw', type: 'raw_material', sellPrice: 3, description: 'A sharp claw.' },
  'shadow_fragment': { id: 'shadow_fragment', name: 'Shadow Fragment', type: 'quest', sellPrice: 0, description: 'A pulsating shard dropped by powerful foes.', icon: Diamond },

  // --- T2 Materials (Steel) ---
  'hard_wood': { id: 'hard_wood', name: 'Hard Wood', type: 'raw_material', sellPrice: 5, description: 'A sturdy type of wood.' },
  'iron_ore': { id: 'iron_ore', name: 'Iron Ore', type: 'raw_material', sellPrice: 5, description: 'A chunk of unrefined iron.' },
  'rare_fish': { id: 'rare_fish', name: 'Rare Fish', type: 'raw_material', sellPrice: 8, description: 'A hard-to-catch fish.' },
  'tough_leather': { id: 'tough_leather', name: 'Tough Leather', type: 'raw_material', sellPrice: 7, description: 'A resilient piece of hide.' },
  
  // --- Processed ---
  'silver_ingot': { id: 'silver_ingot', name: 'Silver Ingot', type: 'raw_material', sellPrice: 6, description: 'A bar of refined silver.' },
  'steel_ingot': { id: 'steel_ingot', name: 'Steel Ingot', type: 'raw_material', sellPrice: 10, description: 'A bar of strong steel.' },
  'leather_strip': { id: 'leather_strip', name: 'Leather Strip', type: 'raw_material', sellPrice: 4, description: 'A strip of tanned leather.' },

  // --- TOOLS ---
  // T1 Novice
  'novice_pickaxe': { id: 'novice_pickaxe', name: 'Novice Pickaxe', type: 'tool', sellPrice: 10, description: 'A basic pickaxe for mining.', tier: 1, icon: Pickaxe, activity: 'mining' },
  'novice_axe': { id: 'novice_axe', name: 'Novice Axe', type: 'tool', sellPrice: 10, description: 'A basic axe for woodcutting.', tier: 1, icon: Axe, activity: 'woodcutting' },
  'novice_rod': { id: 'novice_rod', name: 'Novice Fishing Rod', type: 'tool', sellPrice: 10, description: 'A basic fishing rod.', tier: 1, icon: Anchor, activity: 'fishing' },
  'novice_knife': { id: 'novice_knife', name: 'Novice Hunting Knife', type: 'tool', sellPrice: 10, description: 'A basic knife for hunting.', tier: 1, icon: CookingPot, activity: 'hunting' },
  // T2 Silver
  'silver_pickaxe': { id: 'silver_pickaxe', name: 'Silver Pickaxe', type: 'tool', sellPrice: 50, description: 'A pickaxe reinforced with silver.', tier: 2, icon: Pickaxe, activity: 'mining' },
  'silver_axe': { id: 'silver_axe', name: 'Silver Axe', type: 'tool', sellPrice: 50, description: 'An axe reinforced with silver.', tier: 2, icon: Axe, activity: 'woodcutting' },
  'silver_rod': { id: 'silver_rod', name: 'Silver Fishing Rod', type: 'tool', sellPrice: 50, description: 'A fishing rod with a silver line.', tier: 2, icon: Anchor, activity: 'fishing' },
  'silver_knife': { id: 'silver_knife', name: 'Silver Hunting Knife', type: 'tool', sellPrice: 50, description: 'A hunting knife with a silver edge.', tier: 2, icon: CookingPot, activity: 'hunting' },

  // --- WEAPONS/ARMOR ---
  // T1
  'novice_sword': { id: 'novice_sword', name: 'Novice Sword', type: 'weapon', sellPrice: 25, description: 'A simple, short blade.', tier: 1, damage: 10, icon: Sword },
  'novice_armor': { id: 'novice_armor', name: 'Novice Armor', type: 'armor', sellPrice: 20, description: 'Basic protection.', tier: 1, defense: 5, icon: Shield },
  // T2
  'steel_sword': { id: 'steel_sword', name: 'Steel Sword', type: 'weapon', sellPrice: 100, description: 'A well-crafted steel sword.', tier: 2, damage: 25, icon: Sword },
  'steel_armor': { id: 'steel_armor', name: 'Steel Armor', type: 'armor', sellPrice: 120, description: 'Solid steel plating.', tier: 2, defense: 15, icon: Shield },
};

// --- RECIPES ---
export const RECIPES: Record<string, Recipe> = {
  // Processed
  'r_silver_ingot': { id: 'r_silver_ingot', name: 'Smelt Silver Ingot', resultId: 'silver_ingot', resultQuantity: 1, requirements: { 'silver_ore': 2 }, craftingToolId: 'furnace', levelRequired: 1 },
  'r_steel_ingot': { id: 'r_steel_ingot', name: 'Smelt Steel Ingot', resultId: 'steel_ingot', resultQuantity: 1, requirements: { 'iron_ore': 2, 'wood': 1 }, craftingToolId: 'furnace', levelRequired: 5 },
  'r_leather_strip': { id: 'r_leather_strip', name: 'Craft Leather Strip', resultId: 'leather_strip', resultQuantity: 1, requirements: { 'basic_leather': 1 }, craftingToolId: 'workbench', levelRequired: 1 },
  // T1 Equipment
  'r_novice_sword': { id: 'r_novice_sword', name: 'Craft Novice Sword', resultId: 'novice_sword', resultQuantity: 1, requirements: { 'stone': 5, 'wood': 2 }, craftingToolId: 'workbench', levelRequired: 1 },
  'r_novice_armor': { id: 'r_novice_armor', name: 'Craft Novice Armor', resultId: 'novice_armor', resultQuantity: 1, requirements: { 'basic_leather': 5, 'claw': 2 }, craftingToolId: 'workbench', levelRequired: 1 },
  // T2 Silver Tools
  'r_silver_pickaxe': { id: 'r_silver_pickaxe', name: 'Craft Silver Pickaxe', resultId: 'silver_pickaxe', resultQuantity: 1, requirements: { 'silver_ingot': 3, 'wood': 5 }, craftingToolId: 'anvil', levelRequired: 2 },
  'r_silver_axe': { id: 'r_silver_axe', name: 'Craft Silver Axe', resultId: 'silver_axe', resultQuantity: 1, requirements: { 'silver_ingot': 2, 'wood': 5 }, craftingToolId: 'anvil', levelRequired: 2 },
  'r_silver_rod': { id: 'r_silver_rod', name: 'Craft Silver Rod', resultId: 'silver_rod', resultQuantity: 1, requirements: { 'silver_ingot': 2, 'wood': 5 }, craftingToolId: 'workbench', levelRequired: 2 },
  'r_silver_knife': { id: 'r_silver_knife', name: 'Craft Silver Knife', resultId: 'silver_knife', resultQuantity: 1, requirements: { 'silver_ingot': 2, 'leather_strip': 3 }, craftingToolId: 'anvil', levelRequired: 2 },
  // T2 Combat
  'r_steel_sword': { id: 'r_steel_sword', name: 'Craft Steel Sword', resultId: 'steel_sword', resultQuantity: 1, requirements: { 'steel_ingot': 5, 'leather_strip': 2 }, craftingToolId: 'anvil', levelRequired: 5 },
  'r_steel_armor': { id: 'r_steel_armor', name: 'Craft Steel Armor', resultId: 'steel_armor', resultQuantity: 1, requirements: { 'steel_ingot': 8, 'tough_leather': 3 }, craftingToolId: 'anvil', levelRequired: 5 },
};

// Dynamically generate Tiers 3-7
for (let i = 3; i <= 7; i++) {
  const tier = i;
  const prevTier = tier - 1;
  const tierName = getTierName(tier);
  const prevTierName = getTierName(prevTier);
  const metal_ingot = `${tierName.toLowerCase()}_ingot`;
  const prev_metal_ingot = `${prevTierName.toLowerCase()}_ingot`;
  const levelReq = 5 + (tier - 3) * 5; // T3(Steel): 5, T4(Mithril): 10 etc.

  // Materials
  ITEMS[`${tierName.toLowerCase()}_ore`] = { id: `${tierName.toLowerCase()}_ore`, name: `${tierName} Ore`, type: 'raw_material', sellPrice: 5 * Math.pow(3, tier - 2), description: `An ore of ${tierName}.` };
  ITEMS[metal_ingot] = { id: metal_ingot, name: `${tierName} Ingot`, type: 'raw_material', sellPrice: 10 * Math.pow(3, tier - 2), description: `A bar of ${tierName}.` };
  
  // Recipes - Ingots
  RECIPES[`r_${metal_ingot}`] = { id: `r_${metal_ingot}`, name: `Smelt ${tierName} Ingot`, resultId: metal_ingot, resultQuantity: 1, requirements: { [`${tierName.toLowerCase()}_ore`]: 2 }, craftingToolId: 'furnace', levelRequired: levelReq - 2 };
  
  // Tools
  const toolTypes: any[] = [['pickaxe', Pickaxe, 'mining'], ['axe', Axe, 'woodcutting'], ['rod', Anchor, 'fishing'], ['knife', CookingPot, 'hunting']];
  toolTypes.forEach(([tool, icon, activity]) => {
    const toolId = `${tierName.toLowerCase()}_${tool}`;
    ITEMS[toolId] = { id: toolId, name: `${tierName} ${tool.charAt(0).toUpperCase() + tool.slice(1)}`, type: 'tool', sellPrice: 50 * Math.pow(4, tier - 2), description: `A ${tierName} ${tool}.`, tier, icon, activity };
    RECIPES[`r_${toolId}`] = { id: `r_${toolId}`, name: `Craft ${tierName} ${tool.charAt(0).toUpperCase() + tool.slice(1)}`, resultId: toolId, resultQuantity: 1, requirements: { [metal_ingot]: 3, [`${prevTierName.toLowerCase()}_ingot`]: 2 }, craftingToolId: 'anvil', levelRequired: levelReq };
  });

  // Weapons & Armor
  const swordId = `${tierName.toLowerCase()}_sword`;
  const armorId = `${tierName.toLowerCase()}_armor`;
  ITEMS[swordId] = { id: swordId, name: `${tierName} Sword`, type: 'weapon', sellPrice: 100 * Math.pow(4, tier - 2), description: `A ${tierName} sword.`, tier, damage: 10 + 15 * (tier - 1), icon: Sword };
  ITEMS[armorId] = { id: armorId, name: `${tierName} Armor`, type: 'armor', sellPrice: 120 * Math.pow(4, tier - 2), description: `A ${tierName} armor.`, tier, defense: 5 + 10 * (tier - 1), icon: Shield };
  RECIPES[`r_${swordId}`] = { id: `r_${swordId}`, name: `Craft ${tierName} Sword`, resultId: swordId, resultQuantity: 1, requirements: { [metal_ingot]: 5, [prev_metal_ingot]: 2 }, craftingToolId: 'anvil', levelRequired: levelReq };
  RECIPES[`r_${armorId}`] = { id: `r_${armorId}`, name: `Craft ${tierName} Armor`, resultId: armorId, resultQuantity: 1, requirements: { [metal_ingot]: 8, [prev_metal_ingot]: 3 }, craftingToolId: 'anvil', levelRequired: levelReq };
}

// --- ZONES ---
export const ZONES: Record<string, Zone> = {};
const rareItems = {
    mining: ['silver_ore', 'iron_ore', 'mithril_ore', 'obsidian_ore', 'dragon_ore', 'divine_ore'],
    woodcutting: ['hard_wood', 'hard_wood', 'hard_wood', 'hard_wood', 'hard_wood', 'hard_wood'], // Placeholder
    fishing: ['rare_fish', 'rare_fish', 'rare_fish', 'rare_fish', 'rare_fish', 'rare_fish'], // Placeholder
    hunting: ['tough_leather', 'tough_leather', 'tough_leather', 'tough_leather', 'tough_leather', 'tough_leather'] // Placeholder
};

for (let i = 1; i <= 27; i++) {
  const zoneId = `z${i}`;
  const toolTier = Math.ceil(i / 3);
  const toolTierName = getTierName(toolTier);
  const levelRequired = Math.max(1, (toolTier - 1) * 2); // Z1:1, Z4:3, Z7:5

  ZONES[zoneId] = {
    id: zoneId,
    name: `Area ${i}`,
    level: i,
    levelRequired: levelRequired,
    activities: {
      mining: {
        toolRequiredId: `${toolTierName.toLowerCase()}_pickaxe`,
        baseItem: 'stone',
        rareItem: rareItems.mining[toolTier - 1],
        rareChance: 0.01 * (i - (toolTier - 1) * 3 + 1),
      },
      woodcutting: {
        toolRequiredId: `${toolTierName.toLowerCase()}_axe`,
        baseItem: 'wood',
        rareItem: rareItems.woodcutting[toolTier - 1],
        rareChance: 0.01 * (i - (toolTier - 1) * 3 + 1),
      },
      fishing: {
        toolRequiredId: `${toolTierName.toLowerCase()}_rod`,
        baseItem: 'common_fish',
        rareItem: rareItems.fishing[toolTier - 1],
        rareChance: 0.01 * (i - (toolTier - 1) * 3 + 1),
      },
      hunting: {
        toolRequiredId: `${toolTierName.toLowerCase()}_knife`,
        baseItem: 'basic_leather',
        rareItem: rareItems.hunting[toolTier - 1],
        rareChance: 0.01 * (i - (toolTier - 1) * 3 + 1),
        riskChance: 0.01 + (0.01 * i), // Scales from 2% up to 28%
      },
    },
  };
}

// --- DUNGEONS ---
export const DUNGEONS: Record<string, Dungeon> = {};

for (let i = 1; i <= 27; i++) {
    const dungeonId = `d${i}`;
    const weaponTier = Math.ceil(i / 3);
    const weaponTierName = getTierName(weaponTier);
    const levelRequired = Math.max(1, (weaponTier - 1) * 5 + 2); // D1: 2, D4: 7, D7: 12...

    DUNGEONS[dungeonId] = {
        id: dungeonId,
        name: `Dungeon ${i}`,
        level: i,
        levelRequired,
        minWeaponId: `${weaponTierName.toLowerCase()}_sword`,
        enemies: [{ 
            name: `Minion ${i}`, 
            health: 20 + 15 * i, 
            attack: 4 + 3 * i, 
            defense: 1 + i,
            questItemDrop: {
                itemId: 'shadow_fragment',
                chance: 0.01,
            }
        }],
        boss: { name: `Boss ${i}`, health: 60 + 50 * i, attack: 8 + 6 * i, defense: 3 + 2 * i },
        rewards: {
            gold: (8 + 6 * i) * 5, // Based on boss attack
            xp: 50 * i,
        }
    };
}


// --- QUESTS ---
export const QUESTS: Record<string, Quest> = {
    'daily_farm_wood': {
        id: 'daily_farm_wood',
        name: 'Wood Scarcity',
        type: 'daily',
        objective: 'Gather 50 Soft Wood for the village.',
        target: { type: 'farm', itemId: 'wood', quantity: 50 },
        rewards: { xp: 100, gold: 25 },
    },
    'daily_farm_stone': {
        id: 'daily_farm_stone',
        name: 'Rock Solid',
        type: 'daily',
        objective: 'Gather 50 Stone for construction.',
        target: { type: 'farm', itemId: 'stone', quantity: 50 },
        rewards: { xp: 100, gold: 25 },
    },
    'daily_farm_fish': {
        id: 'daily_farm_fish',
        name: 'A Fishy Task',
        type: 'daily',
        objective: 'Gather 25 Common Fish for the daily meal.',
        target: { type: 'farm', itemId: 'common_fish', quantity: 25 },
        rewards: { xp: 120, gold: 35 },
    },
};

// --- INITIAL USER ---
export const initialUser: User = {
  id: 'user123',
  name: 'Adventurer',
  money: 100,
  level: 1,
  xp: 0,
  xpToNextLevel: getXpToNextLevel(1),
  currentHealth: 100,
  maxHealth: 100,
  inventory: {
    'stone': 10,
    'wood': 10,
  },
  equipment: {
    'main_hand': 'novice_sword',
    'mining': 'novice_pickaxe',
    'woodcutting': 'novice_axe',
    'fishing': 'novice_rod',
    'hunting': 'novice_knife',
    'chest': 'novice_armor',
  },
  lastLogin: new Date(0).toISOString(),
  dailyQuestsCompletedToday: 0,
};

    