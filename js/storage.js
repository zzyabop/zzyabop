import { ITEMS } from './data.js';

const DB_NAME = 'stellar-wishes-db';
const DB_VERSION = 1;
const STORE = 'wishes';
let databasePromise;

function openDatabase() {
  if (databasePromise) return databasePromise;
  databasePromise = new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE)) {
        const store = db.createObjectStore(STORE, { keyPath: 'seq' });
        store.createIndex('bannerId', 'bannerId', { unique: false });
        store.createIndex('rarity', 'rarity', { unique: false });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
    request.onblocked = () => reject(new Error('数据库被另一个页面占用，请关闭其他模拟器页面后重试'));
  });
  return databasePromise;
}

function requestPromise(request) {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function addWishes(records) {
  if (!records.length) return;
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE, 'readwrite');
    const store = transaction.objectStore(STORE);
    for (const record of records) store.put(record);
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error);
    transaction.onabort = () => reject(transaction.error);
  });
}

export async function fetchWishes({ bannerId = 'all', rarity = 'all', query = '', before = null, limit = 100 } = {}) {
  const db = await openDatabase();
  const transaction = db.transaction(STORE, 'readonly');
  const store = transaction.objectStore(STORE);
  const normalizedQuery = query.trim().toLocaleLowerCase('zh-CN');
  const range = Number.isFinite(before) ? IDBKeyRange.upperBound(before, true) : null;
  const request = store.openCursor(range, 'prev');
  const matches = [];
  return new Promise((resolve, reject) => {
    request.onsuccess = () => {
      const cursor = request.result;
      if (!cursor || matches.length > limit) {
        const hasMore = matches.length > limit;
        const records = matches.slice(0, limit);
        resolve({ records, hasMore, nextBefore: records.at(-1)?.seq ?? null });
        return;
      }
      const value = cursor.value;
      const bannerMatch = bannerId === 'all' || value.bannerId === bannerId ||
        (bannerId === 'character' && value.poolType === 'character');
      const rarityMatch = rarity === 'all' || String(value.rarity) === String(rarity);
      const canonicalName = ITEMS.get(value.itemId)?.name || value.name || '';
      const queryMatch = !normalizedQuery || canonicalName.toLocaleLowerCase('zh-CN').includes(normalizedQuery);
      if (bannerMatch && rarityMatch && queryMatch) matches.push(value);
      cursor.continue();
    };
    request.onerror = () => reject(request.error);
  });
}

export async function getAllWishes() {
  const db = await openDatabase();
  return requestPromise(db.transaction(STORE, 'readonly').objectStore(STORE).getAll());
}

export async function clearWishes() {
  const db = await openDatabase();
  return requestPromise(db.transaction(STORE, 'readwrite').objectStore(STORE).clear());
}

export function loadLocal(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

export function saveLocal(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function removeLocal(key) {
  localStorage.removeItem(key);
}
