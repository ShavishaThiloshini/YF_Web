import { sampleMemos } from '../data/sampleMemos';

const DB_NAME = 'yf_memo_walls_db';
const DB_VERSION = 1;
const MEMOS_STORE = 'memos';
const META_STORE = 'meta';
const SEEDED_KEY = 'initial_samples_seeded';

let dbPromise = null;

function openDatabase() {
  if (typeof window === 'undefined' || !('indexedDB' in window)) {
    return Promise.reject(new Error('IndexedDB is not supported in this browser.'));
  }

  if (dbPromise) return dbPromise;

  dbPromise = new Promise((resolve, reject) => {
    const request = window.indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(MEMOS_STORE)) {
        db.createObjectStore(MEMOS_STORE, { keyPath: 'memo_id' });
      }
      if (!db.objectStoreNames.contains(META_STORE)) {
        db.createObjectStore(META_STORE, { keyPath: 'key' });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => {
      dbPromise = null;
      reject(request.error ?? new Error('Failed to open IndexedDB.'));
    };
  });

  return dbPromise;
}

function requestToPromise(request) {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

function sortNewestFirst(records) {
  return [...records].sort((a, b) => {
    const aTime = Date.parse(a.created_at ?? '') || 0;
    const bTime = Date.parse(b.created_at ?? '') || 0;
    return bTime - aTime;
  });
}

/**
 * Load all saved memos from IndexedDB.
 * Seeds sample memos once on first visit only, so deleting memos persists
 * permanently across refreshes (deleted samples will never reappear).
 */
export async function loadPersistedMemos() {
  const db = await openDatabase();

  const metaTx = db.transaction(META_STORE, 'readonly');
  const seededRecord = await requestToPromise(metaTx.objectStore(META_STORE).get(SEEDED_KEY));

  if (!seededRecord) {
    const seedTx = db.transaction([MEMOS_STORE, META_STORE], 'readwrite');
    const memoStore = seedTx.objectStore(MEMOS_STORE);
    const metaStore = seedTx.objectStore(META_STORE);

    for (const memo of sampleMemos) {
      memoStore.put({
        memo_id: memo.memo_id,
        contributor_name: memo.contributor_name,
        note_text: memo.note_text ?? null,
        image_blob: null,
        image_url: memo.image_url ?? null,
        created_at: memo.created_at,
      });
    }
    metaStore.put({ key: SEEDED_KEY, value: true });

    await new Promise((resolve, reject) => {
      seedTx.oncomplete = () => resolve();
      seedTx.onerror = () => reject(seedTx.error);
    });
  }

  const readTx = db.transaction(MEMOS_STORE, 'readonly');
  const allRecords = await requestToPromise(readTx.objectStore(MEMOS_STORE).getAll());
  return sortNewestFirst(allRecords);
}

/**
 * Persist a new or edited memo record (including optional image Blob).
 */
export async function savePersistedMemo(memo) {
  const db = await openDatabase();
  const tx = db.transaction(MEMOS_STORE, 'readwrite');
  const store = tx.objectStore(MEMOS_STORE);

  store.put({
    memo_id: memo.memo_id,
    contributor_name: memo.contributor_name,
    note_text: memo.note_text ?? null,
    image_blob: memo.image_blob ?? null,
    image_url: memo.image_blob ? null : (memo.image_url ?? null),
    created_at: memo.created_at,
  });

  await new Promise((resolve, reject) => {
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

/**
 * Permanently delete a memo record from IndexedDB.
 */
export async function deletePersistedMemo(memoId) {
  const db = await openDatabase();
  const tx = db.transaction(MEMOS_STORE, 'readwrite');
  tx.objectStore(MEMOS_STORE).delete(memoId);

  await new Promise((resolve, reject) => {
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}
