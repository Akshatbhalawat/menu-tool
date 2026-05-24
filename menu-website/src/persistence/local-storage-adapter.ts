export interface StorageAdapter {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

export const browserStorage = (): StorageAdapter => {
  if (typeof window === "undefined" || !window.localStorage) {
    const memory = new Map<string, string>();
    return {
      getItem: (key) => memory.get(key) ?? null,
      setItem: (key, value) => memory.set(key, value),
      removeItem: (key) => memory.delete(key)
    };
  }

  return window.localStorage;
};

export interface StoredEnvelope<T> {
  version: number;
  data: T;
}

export const readEnvelope = <T>(storage: StorageAdapter, key: string): StoredEnvelope<T> | null => {
  const raw = storage.getItem(key);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as StoredEnvelope<T>;
  } catch {
    return null;
  }
};

export const writeEnvelope = <T>(storage: StorageAdapter, key: string, version: number, data: T): void => {
  storage.setItem(key, JSON.stringify({ version, data }));
};
