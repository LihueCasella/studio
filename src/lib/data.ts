import type { User, Item, Recipe, Zone, Dungeon } from './types';
import { Sword, Pickaxe, Shield, Apple } from 'lucide-react';

export const ITEMS: Record<string, Item> = {
  'stone': { id: 'stone', name: 'Stone', type: 'raw_material', sellPrice: 1, description: 'A common piece of rock.' },
  'wood': { id: 'wood', name: 'Wood', type: 'raw_material', sellPrice: 1, description: 'A sturdy log of wood.' },
  'iron_ore': { id: 'iron_ore', name: 'Iron Ore', type: 'raw_material', sellPrice: 5, description: 'A chunk of unrefined iron.' },
  'gold_ore': { id: 'gold_ore', name: 'Gold Ore', type: 'raw_material', sellPrice: 20, description: 'A shiny, precious ore.' },
  'iron_ingot': { id: 'iron_ingot', name: 'Iron Ingot', type: 'raw_material', sellPrice: 10, description: 'A bar of refined iron.', recipeId: 'r_iron_ingot' },
  'gold_ingot': { id: 'gold_ingot', name: 'Gold Ingot', type: 'raw_material', sellPrice: 40, description: 'A bar of pure gold.', recipeId: 'r_gold_ingot' },
  'leather_strip': { id: 'leather_strip', name: 'Leather Strip', type: 'raw_material', sellPrice: 8, description: 'A strip of tanned leather.' },
  
  'novice_pickaxe': { id: 'novice_pickaxe', name: 'Novice Pickaxe', type: 'tool', sellPrice: 10, description: 'A basic pickaxe for mining.', tier: 1, maxZone: 1, icon: Pickaxe },
  'iron_pickaxe': { id: 'iron_pickaxe', name: 'Iron Pickaxe', type: 'tool', sellPrice: 50, description: 'A sturdy iron pickaxe.', tier: 2, maxZone: 2, icon: Pickaxe, recipeId: 'r_iron_pickaxe' },
  
  'short_sword': { id: 'short_sword', name: 'Short Sword', type: 'weapon', sellPrice: 25, description: 'A simple, short blade.', tier: 1, damage: 10, icon: Sword },
  'iron_sword': { id: 'iron_sword', name: 'Iron Sword', type: 'weapon', sellPrice: 100, description: 'A well-crafted iron sword.', tier: 2, damage: 20, icon: Sword, recipeId: 'r_iron_sword' },
  
  'leather_armor': { id: 'leather_armor', name: 'Leather Armor', type: 'armor', sellPrice: 20, description: 'Basic protection.', tier: 1, defense: 5, icon: Shield },
  'iron_armor': { id: 'iron_armor', name: 'Iron Armor', type: 'armor', sellPrice: 120, description: 'Solid iron plating.', tier: 2, defense: 10, icon: Shield, recipeId: 'r_iron_armor' },
  
  'healing_potion': { id: 'healing_potion', name: 'Healing Potion', type: 'consumable', sellPrice: 15, description: 'Restores a small amount of health.', icon: Apple },
};

export const RECIPES: Record<string, Recipe> = {
  'r_iron_ingot': { id: 'r_iron_ingot', name: 'Craft Iron Ingot', resultId: 'iron_ingot', resultQuantity: 1, requirements: { 'iron_ore': 2 }, craftingToolId: 'furnace' },
  'r_gold_ingot': { id: 'r_gold_ingot', name: 'Craft Gold Ingot', resultId: 'gold_ingot', resultQuantity: 1, requirements: { 'gold_ore': 2 }, craftingToolId: 'furnace' },
  'r_iron_pickaxe': { id: 'r_iron_pickaxe', name: 'Craft Iron Pickaxe', resultId: 'iron_pickaxe', resultQuantity: 1, requirements: { 'iron_ingot': 3, 'wood': 2 }, craftingToolId: 'anvil' },
  'r_iron_sword': { id: 'r_iron_sword', name: 'Craft Iron Sword', resultId: 'iron_sword', resultQuantity: 1, requirements: { 'iron_ingot': 5, 'leather_strip': 1 }, craftingToolId: 'anvil' },
  'r_iron_armor': { id: 'r_iron_armor', name: 'Craft Iron Armor', resultId: 'iron_armor', resultQuantity: 1, requirements: { 'iron_ingot': 8 }, craftingToolId: 'anvil' },
};

export const ZONES: Record<string, Zone> = {
  'z1': { id: 'z1', name: 'Rocky Outcrop', type: 'mining', levelRequired: 1, toolRequiredId: 'novice_pickaxe', baseItem: 'stone', rareItem: 'iron_ore', rareChance: 0.1, riskChance: 0.02 },
  'z2': { id: 'z2', name: 'Deep Quarry', type: 'mining', levelRequired: 5, toolRequiredId: 'iron_pickaxe', baseItem: 'iron_ore', rareItem: 'gold_ore', rareChance: 0.05, riskChance: 0.05 },
};

export const DUNGEONS: Record<string, Dungeon> = {
  'd1': {
    id: 'd1', name: 'Goblin Cave', minWeaponId: 'short_sword',
    enemies: [{ name: 'Goblin', health: 30, attack: 5, defense: 2 }],
    boss: { name: 'Goblin Chief', health: 80, attack: 10, defense: 5 },
  },
  'd2': {
    id: 'd2', name: 'Orc Stronghold', minWeaponId: 'iron_sword',
    enemies: [{ name: 'Orc Grunt', health: 60, attack: 12, defense: 8 }],
    boss: { name: 'Orc Warlord', health: 200, attack: 25, defense: 15 },
  }
};

export const initialUser: User = {
  id: 'user123',
  name: 'Adventurer',
  money: 100,
  currentHealth: 100,
  maxHealth: 100,
  inventory: {
    'stone': 10,
    'wood': 5,
    'iron_ore': 2,
    'leather_strip': 2,
  },
  equipment: {
    'main_hand': 'short_sword',
    'tool': 'novice_pickaxe',
    'chest': 'leather_armor',
  },
};
