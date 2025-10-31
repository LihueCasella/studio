export interface User {
  id: string;
  name: string;
  money: number;
  currentHealth: number;
  maxHealth: number;
  inventory: Record<string, number>; // itemId: quantity
  equipment: Record<string, string>; // slot: itemId
}

export type ActivityType = 'mining' | 'woodcutting' | 'fishing' | 'hunting';

export interface Item {
  id: string;
  name: string;
  type: 'raw_material' | 'weapon' | 'armor' | 'tool';
  sellPrice: number;
  description: string;
  icon?: React.ComponentType<{ className?: string }>;
  // For tools/weapons/armor
  tier?: number;
  damage?: number;
  defense?: number;
  recipeId?: string;
  // For tools
  activity?: ActivityType;
}

export interface Recipe {
  id: string;
  name: string;
  resultId: string;
  resultQuantity: number;
  requirements: Record<string, number>; // itemId: quantity
  craftingToolId: string; // e.g. 'anvil', 'workbench'
}

export interface ZoneActivity {
  toolRequiredId: string;
  baseItem: string;
  rareItem: string;
  rareChance: number; // Base chance, e.g., 0.01 for 1%
  riskChance?: number; // Only for hunting
}

export interface Zone {
  id: string;
  name: string;
  level: number;
  activities: {
    mining: ZoneActivity;
    woodcutting: ZoneActivity;
    fishing: ZoneActivity;
    hunting: ZoneActivity;
  };
}

export interface Dungeon {
  id: string;
  name: string;
  level: number;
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