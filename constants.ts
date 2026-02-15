
import { Rarity, Mutation } from './types';

export const RARITY_CONFIG = {
  [Rarity.COMMON]: {
    color: 'text-slate-400',
    bg: 'bg-slate-400/10',
    border: 'border-slate-400/30',
    glow: 'shadow-slate-400/20',
    weight: 600,
    price: 100,
    farmRate: 1 // coins per minute at level 1
  },
  [Rarity.UNCOMMON]: {
    color: 'text-green-400',
    bg: 'bg-green-400/10',
    border: 'border-green-400/30',
    glow: 'shadow-green-400/20',
    weight: 250,
    price: 250,
    farmRate: 3
  },
  [Rarity.RARE]: {
    color: 'text-blue-400',
    bg: 'bg-blue-400/10',
    border: 'border-blue-400/30',
    glow: 'shadow-blue-400/20',
    weight: 100,
    price: 600,
    farmRate: 8
  },
  [Rarity.EPIC]: {
    color: 'text-purple-400',
    bg: 'bg-purple-400/10',
    border: 'border-purple-400/30',
    glow: 'shadow-purple-400/20',
    weight: 40,
    price: 1500,
    farmRate: 20
  },
  [Rarity.LEGENDARY]: {
    color: 'text-amber-400',
    bg: 'bg-amber-400/10',
    border: 'border-amber-400/30',
    glow: 'shadow-amber-400/40',
    weight: 10,
    price: 5000,
    farmRate: 60
  },
  [Rarity.LIMITADOS]: {
    color: 'text-rose-400',
    bg: 'bg-rose-400/10',
    border: 'border-rose-400/50',
    glow: 'shadow-rose-500/50',
    weight: 5,
    price: 25000,
    farmRate: 200
  }
};

export const MUTATIONS: Mutation[] = [
  { id: 'shiny', name: 'Shiny', description: 'Increases farm rate by 50%', bonus: 1.5, color: 'text-yellow-200' },
  { id: 'holographic', name: 'Holographic', description: 'Double card value', bonus: 2.0, color: 'text-indigo-300' },
  { id: 'shadow', name: 'Shadow', description: 'Attack +50', bonus: 1.3, color: 'text-gray-500' },
  { id: 'radiant', name: 'Radiant', description: 'Defense +50', bonus: 1.3, color: 'text-blue-200' },
  { id: 'golden', name: 'Golden', description: 'Farm rate x3', bonus: 3.0, color: 'text-amber-500' },
  { id: 'glitch', name: 'Glitch', description: 'Random stats boost', bonus: 1.8, color: 'text-fuchsia-400' },
  { id: 'void', name: 'Void', description: 'Claim coins 2x faster', bonus: 2.0, color: 'text-purple-900' },
  { id: 'cyber', name: 'Cybernetic', description: 'Level up cost -20%', bonus: 0.8, color: 'text-cyan-400' },
  { id: 'ancient', name: 'Ancient', description: 'Immortalized status', bonus: 2.5, color: 'text-emerald-700' },
  { id: 'mythic', name: 'Mythic', description: 'Universal multiplier x5', bonus: 5.0, color: 'text-rose-600' }
];

export const INITIAL_USER: any = {
  id: 'user-1',
  username: 'Player1',
  isAdmin: false,
  inventory: [],
  coins: 50000, // Starting with more for testing
  language: 'pt'
};

export const ADMIN_CREDENTIALS = {
  username: 'ADM',
  password: '221'
};

export const LEVEL_UP_BASE_COST = 500;
