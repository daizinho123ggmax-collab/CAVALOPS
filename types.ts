
export enum Rarity {
  COMMON = 'Common',
  UNCOMMON = 'Uncommon',
  RARE = 'Rare',
  EPIC = 'Epic',
  LEGENDARY = 'Legendary',
  LIMITADOS = 'Limitados'
}

export type Language = 'en' | 'pt';

export interface Card {
  id: string;
  name: string;
  description: string;
  rarity: Rarity;
  maxOwners: number;
  currentOwners: string[];
  stats: {
    attack: number;
    defense: number;
  };
  level: number;
  price: number;
  mutation?: string;
  isFarming?: boolean;
  lastFarmClaim?: number;
}

export interface User {
  id: string;
  username: string;
  password?: string;
  isAdmin: boolean;
  inventory: string[];
  coins: number;
  language: Language;
}

export interface Trade {
  id: string;
  senderId: string;
  receiverId: string;
  senderCardIds: string[];
  receiverCardIds: string[];
  senderCoins: number;
  receiverCoins: number;
  status: 'pending' | 'accepted' | 'declined';
  timestamp: number;
}

export interface SystemMessage {
  id: string;
  text: string;
  type: 'info' | 'warning' | 'event';
  timestamp: number;
}

export interface Mutation {
  id: string;
  name: string;
  description: string;
  bonus: number;
  color: string;
}
