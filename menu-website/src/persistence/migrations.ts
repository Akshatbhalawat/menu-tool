import type { StoredEnvelope } from "./local-storage-adapter";

export const CURRENT_SCHEMA_VERSION = 2;

export type Migration<T> = (data: unknown) => T;

export const migrateEnvelope = <T>(
  envelope: StoredEnvelope<T> | null,
  fallback: T,
  migrations: Record<number, Migration<T>> = {}
): T => {
  if (!envelope) return fallback;
  if (envelope.version === CURRENT_SCHEMA_VERSION) return envelope.data;
  const migration = migrations[envelope.version];
  return migration ? migration(envelope.data) : fallback;
};
