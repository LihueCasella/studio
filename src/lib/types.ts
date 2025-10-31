export interface User {
  id: string;
  name: string;
  money: number;
  level: number;
  xp: number;
  xpToNextLevel: number;
  currentHealth: number;
  maxHealth: number;
  inventory: Record<string, number>; // itemId: quantity
  equipment: Record<string, string>; // slot: itemId
  lastLogin: string; // ISO string for daily quest reset
  dailyQuestsCompletedToday: number;
}

export interface Quest {
  id: string;
  name: string;
  type: 'daily' | 'dungeon';
  objective: string;
  target: {
    type: 'farm' | 'craft' | 'kill';
    itemId: string; // for farm/craft
    quantity: number;
  };
  rewards: {
    xp: number;
    gold?: number;
    items?: Record<string, number>;
  };
}

export interface AssignedQuest {
  questId: string;
  progress: number;
  status: 'active' | 'completed';
}

export type ActivityType = 'mining' | 'woodcutting' | 'fishing' | 'hunting';

export interface Item {
  id: string;
  name: string;
  type: 'raw_material' | 'weapon' | 'armor' | 'tool' | 'quest';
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
  levelRequired: number;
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
  levelRequired: number;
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
  levelRequired: number;
  minWeaponId: string;
  enemies: Enemy[];
  boss: Enemy;
  rewards: {
    gold: number;
    xp: number;
  }
}

export interface Enemy {
  name:string;
  attack: number;
  defense: number;
  health: number;
  questItemDrop?: {
    itemId: string;
    chance: number; // e.g., 0.01 for 1%
  };
}
