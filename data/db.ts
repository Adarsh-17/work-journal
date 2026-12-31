import type { JournalEntry } from '../types';

let dbPromise: Promise<IDBDatabase> | undefined;

export function openDatabaseConnection(): Promise<IDBDatabase> {
  if (!dbPromise) {
    dbPromise = new Promise<IDBDatabase>((resolve, reject) => {
      const request = indexedDB.open('work-journal-db', 2);

      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains('entries')) {
          db.createObjectStore('entries');
        }
      };

      request.onsuccess = () => resolve(request.result);
      request.onerror = () => {
        dbPromise = undefined;   // allow a retry after a failure
        reject(request.error);
      };
    });
  }
  return dbPromise;
}

export async function write(day: string, data: JournalEntry): Promise<void> {
  const db = await openDatabaseConnection();          
  const tx = db.transaction('entries', 'readwrite');  
  const store = tx.objectStore('entries');            
  store.put(data, day);                               

  return new Promise<void>((resolve, reject) => {          
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error);
  });
}


export async function read(day: string): Promise<JournalEntry | undefined> {
  const db = await openDatabaseConnection();
  const tx = db.transaction('entries', 'readonly');   
  const store = tx.objectStore('entries');
  const request = store.get(day);                     

  return new Promise<JournalEntry | undefined>((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}