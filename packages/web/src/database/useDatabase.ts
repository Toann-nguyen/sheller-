let databaseName = "OresDatabase";

export let dbInstance: IDBDatabase | null = null;
let version = 4;

export enum DatabaseStores {
    Conversation = 'conversation',
    Message = 'message',
    Contact = "contact",
    Customer = "customer",
}

export enum IndexKeyDatabase {
    messageConversationIdIndex = 'messageConversationIdIndex',
    conversationAccountIdIndex = 'conversationAccountIdIndex',
}

const tables = [
    'conversation',
    "message",
    "contact",
    "customer",
];

const openDatabase = async (): Promise<IDBDatabase> => {
    return new Promise((resolve, reject) => {
        if (dbInstance) {
            resolve(dbInstance);
            return;
        }

        const request = window.indexedDB.open(databaseName, version);

        request.onupgradeneeded = () => {
            const db = request.result;
            console.log("Upgrade needed, creating object stores...");
            tables.forEach(table => {
                if (!db.objectStoreNames.contains(table)) {
                    const objectStore = db.createObjectStore(table, { keyPath: 'id' });
                    if (table === "message") {
                        objectStore.createIndex(IndexKeyDatabase.messageConversationIdIndex, 'conversation_id');
                    }
                    if (table === "conversation") {
                        objectStore.createIndex(IndexKeyDatabase.conversationAccountIdIndex, 'sns_account_id');
                    }
                }
            });
        };

        request.onsuccess = () => {
            dbInstance = request.result;
            resolve(dbInstance);
        };

        request.onerror = () => {
            console.error("Failed to open database:", request.error);
            reject(request.error);
        };

        request.onblocked = () => {
            console.error("Database open blocked by another connection");
        };
    });
};

// Example usage of database opening before a transaction
const useTransaction = async (storeName: string, mode: IDBTransactionMode) => {
    try {
        const db = await openDatabase();
        const transaction = db.transaction(storeName, mode);
        return transaction;
    } catch (error) {
        console.error("Failed to create transaction:", error);
        throw error;
    }
};

export const clearIndexedDB = async () => {
    try {
        const db = await openDatabase();
        const clearPromises = tables.map(async (table) => {
            const transaction = db.transaction([table], "readwrite");
            const objectStore = transaction.objectStore(table);
            return objectStore.clear();
        });
        await Promise.all(clearPromises);
    } catch (error) {
        console.error("Failed to clear IndexedDB:", error);
    }
};

export const initDB = async (): Promise<boolean> => {
    try {
        await openDatabase();
        return true;
    } catch (error) {
        console.error("Failed to initialize IndexedDB:", error);
        return false;
    }
};

const getAll = async <T>(storeName: DatabaseStores): Promise<T[]> => {
    try {
        const db = await openDatabase();
        const transaction = db.transaction(storeName, 'readonly');
        const store = transaction.objectStore(storeName);
        const request = store.getAll();
        return new Promise((resolve, reject) => {
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    } catch (error) {
        console.error("Failed to get all data:", error);
        return [];
    }
};

const getQuery = async <T>(storeName: DatabaseStores, value: number, key: IndexKeyDatabase): Promise<T[]> => {
    try {
        const db = await openDatabase();
        const transaction = db.transaction(storeName, 'readonly');
        const store = transaction.objectStore(storeName);
        const index = store.index(key);
        const request = index.openCursor(IDBKeyRange.only(value));
        const data: T[] = [];

        return new Promise((resolve, reject) => {
            request.onsuccess = (event) => {
                const cursor: any = (event.target as IDBRequest<IDBCursor>).result;
                if (cursor) {
                    data.push(cursor.value);
                    cursor.continue();
                } else {
                    resolve(data);
                }
            };
            request.onerror = () => reject(request.error);
        });
    } catch (error) {
        console.error("Failed to query data:", error);
        return [];
    }
};

const getDetail = async <T>(storeName: DatabaseStores, key: string | number): Promise<T | null> => {
    try {
        const db = await openDatabase();
        const transaction = db.transaction(storeName, 'readonly');
        const store = transaction.objectStore(storeName);
        const request = store.get(key);

        return new Promise((resolve, reject) => {
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    } catch (error) {
        console.error("Failed to get detail:", error);
        return null;
    }
};

const add = async <T>(storeName: string, data: T[]): Promise<T[] | string | null> => {
    if (!data || data.length === 0) return null;

    try {
        const db = await openDatabase();
        const transaction = db.transaction(storeName, 'readwrite');
        const store = transaction.objectStore(storeName);

        const addOrUpdatePromises = data.map(item => {
            const getRequest = store.get((item as any).id);

            return new Promise((resolve, reject) => {
                getRequest.onsuccess = () => {
                    const exists = getRequest.result;
                    const request = exists ? store.put(item) : store.add(item);
                    request.onsuccess = () => resolve(item);
                    request.onerror = () => reject(request.error?.message || "Error during add/update");
                };
                getRequest.onerror = () => reject(getRequest.error);
            });
        });

        await Promise.all(addOrUpdatePromises);
        return data;
    } catch (error) {
        console.error("Failed to add data:", error);
        return error instanceof Error ? error.message : "Unknown error";
    }
};

const update = async <T>(storeName: string, data: T): Promise<T | string | null> => {
    try {
        const db = await openDatabase();
        const transaction = db.transaction(storeName, 'readwrite');
        const store = transaction.objectStore(storeName);
        store.put(data);
        return data;
    } catch (error) {
        console.error("Failed to update data:", error);
        return error instanceof Error ? error.message : "Unknown error";
    }
};

const deleteRow = async (storeName: string, key: string | number): Promise<boolean> => {
    try {
        const db = await openDatabase();
        const transaction = db.transaction(storeName, 'readwrite');
        const store = transaction.objectStore(storeName);
        const request = store.delete(key);

        return new Promise((resolve, reject) => {
            request.onsuccess = () => resolve(true);
            request.onerror = () => reject(false);
        });
    } catch (error) {
        console.error("Failed to delete row:", error);
        return false;
    }
};

export const useDatabase = () => {
    return {
        getAll,
        getDetail,
        add,
        deleteRow,
        update,
        getQuery,
    };
};
