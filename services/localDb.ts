
import { openDB, IDBPDatabase } from 'idb';
import { PredictionResult } from '../types';

const DB_NAME = 'PulseBridgeDB';
const STORE_NAME = 'match_predictions';
const USER_STORE = 'users';
const VERSION = 2;

export interface CachedPrediction {
  id: string; // key: type-item-bloodGroup-location
  data: PredictionResult;
  timestamp: number;
}

export interface LocalUser {
  email: string;
  name: string;
  bloodGroup: string;
  password?: string; // In a real app we'd hash this, but for local mock it's fine
  isLoggedIn: boolean;
}

export async function initDB(): Promise<IDBPDatabase> {
  return openDB(DB_NAME, VERSION, {
    upgrade(db, oldVersion) {
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(USER_STORE)) {
        db.createObjectStore(USER_STORE, { keyPath: 'email' });
      }
    },
  });
}

export async function saveUser(user: LocalUser) {
  const db = await initDB();
  await db.put(USER_STORE, user);
}

export async function getUser(email: string): Promise<LocalUser | null> {
  const db = await initDB();
  return db.get(USER_STORE, email);
}

export async function getCurrentUser(): Promise<LocalUser | null> {
  const db = await initDB();
  const users = await db.getAll(USER_STORE);
  return users.find(u => u.isLoggedIn) || null;
}

export async function logoutAll() {
  const db = await initDB();
  const users = await db.getAll(USER_STORE);
  for (const user of users) {
    user.isLoggedIn = false;
    await db.put(USER_STORE, user);
  }
}

export async function savePrediction(
  type: string,
  item: string,
  bloodGroup: string,
  location: string,
  data: PredictionResult
) {
  const db = await initDB();
  const id = `${type}-${item}-${bloodGroup}-${location}`.toLowerCase();
  await db.put(STORE_NAME, {
    id,
    data,
    timestamp: Date.now(),
  });
}

export async function getPrediction(
  type: string,
  item: string,
  bloodGroup: string,
  location: string
): Promise<PredictionResult | null> {
  const db = await initDB();
  const id = `${type}-${item}-${bloodGroup}-${location}`.toLowerCase();
  const cached = await db.get(STORE_NAME, id);
  return cached ? cached.data : null;
}

export async function getAllCachedPredictions(): Promise<CachedPrediction[]> {
  const db = await initDB();
  return db.getAll(STORE_NAME);
}

export async function clearCache() {
  const db = await initDB();
  await db.clear(STORE_NAME);
}
