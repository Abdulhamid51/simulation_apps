// Lokal kesh: IndexedDB (rasmlar sig'ishi uchun localStorage emas).
const DB = 'simulation-apps'
const STORE = 'sims'

let dbPromise: Promise<IDBDatabase> | null = null

function open() {
  dbPromise ??= new Promise<IDBDatabase>((resolve, reject) => {
    const req = indexedDB.open(DB, 1)
    req.onupgradeneeded = () => req.result.createObjectStore(STORE)
    req.onsuccess = () => resolve(req.result)
    req.onerror = () => reject(req.error)
  })
  return dbPromise
}

async function run<T>(mode: IDBTransactionMode, op: (s: IDBObjectStore) => IDBRequest<T>) {
  const db = await open()
  return new Promise<T>((resolve, reject) => {
    const tr = db.transaction(STORE, mode)
    const req = op(tr.objectStore(STORE))
    tr.oncomplete = () => resolve(req.result)
    tr.onerror = tr.onabort = () => reject(tr.error)
  })
}

export const loadData = <T,>(key: string) =>
  run<T | undefined>('readonly', (s) => s.get(key)).catch(() => undefined)

export const saveData = (key: string, value: unknown) =>
  run('readwrite', (s) => s.put(value, key)).catch((e) => console.warn('save failed', e))

export const removeData = (key: string) =>
  run('readwrite', (s) => s.delete(key)).catch((e) => console.warn('remove failed', e))
