
import { Card, User, Trade, SystemMessage } from './types';

const DB_PREFIX = 'mythic_v2_cloud_';
const LATENCY = 300;

async function mockFetch<T>(key: string): Promise<T | null> {
  await new Promise(r => setTimeout(r, LATENCY));
  const data = localStorage.getItem(DB_PREFIX + key);
  return data ? JSON.parse(data) : null;
}

async function mockSave(key: string, data: any): Promise<void> {
  await new Promise(r => setTimeout(r, LATENCY));
  localStorage.setItem(DB_PREFIX + key, JSON.stringify(data));
}

export const db = {
  async fetchCards(): Promise<Card[]> {
    return await mockFetch<Card[]>('cards') || [];
  },
  async saveCards(cards: Card[]): Promise<void> {
    await mockSave('cards', cards);
  },
  async fetchUsers(): Promise<User[]> {
    return await mockFetch<User[]>('users') || [];
  },
  async saveUsers(users: User[]): Promise<void> {
    await mockSave('users', users);
  },
  async fetchShopStatus(): Promise<boolean> {
    const status = await mockFetch<boolean>('shop_active');
    return status === null ? true : status;
  },
  async saveShopStatus(active: boolean): Promise<void> {
    await mockSave('shop_active', active);
  },
  async fetchTrades(): Promise<Trade[]> {
    return await mockFetch<Trade[]>('trades') || [];
  },
  async saveTrades(trades: Trade[]): Promise<void> {
    await mockSave('trades', trades);
  },
  async fetchSystemMessages(): Promise<SystemMessage[]> {
    return await mockFetch<SystemMessage[]>('messages') || [];
  },
  async saveSystemMessages(msgs: SystemMessage[]): Promise<void> {
    await mockSave('messages', msgs);
  }
};
