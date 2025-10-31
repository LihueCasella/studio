export interface User {
  id: string;
  name: string;
  money: number;
  currentHealth: number;
  maxHealth: number;
  inventory: Record<string, number>; // itemId: quantity
  equipment: Record<string, string>; // slot: itemId
}

export interface Item {
  id: string;
  name: string;
  type: 'mining' | 'woodcutting' | 'consumable' | 'raw_material' | 'weapon' | 'armor' | 'tool';
  sellPrice: number;
  description: string;
  icon?: React.ComponentType<{ className?: string }>;
  // For tools/weapons/armor
  tier?: number;
  damage?: number;
  defense?: number;
  recipeId?: string;
  maxZone?: number;
}

export interface Recipe {
  id: string;
  name: string;
  resultId: string;
  resultQuantity: number;
  requirements: Record<string, number>; // itemId: quantity
  craftingToolId: string;
}

export interface Zone {
  id: string;
  name: string;
  type: 'mining' | 'woodcutting';
  levelRequired: number;
  toolRequiredId: string;
  baseItem: string;
  rareItem: string;
  rareChance: number; // e.g., 0.07 for 7%
  riskChance: number; // e.g., 0.05 for 5%
}

export interface Dungeon {
  id: string;
  name: string;
  minWeaponId: string;
  enemies: Enemy[];
  boss: Enemy;
}

export interface Enemy {
  name:string;
  attack: number;
  defense: number;
  health: number;
}
