import type { CompanyProfile } from "@/domain/company-profile";
import { emptyCompanyProfile } from "@/domain/company-profile";
import { CURRENT_SCHEMA_VERSION, migrateEnvelope, type Migration } from "./migrations";
import { browserStorage, readEnvelope, type StorageAdapter, writeEnvelope } from "./local-storage-adapter";

const DEFAULTS_KEY = "menu-pdf-builder.defaults";

export interface DefaultsState {
  companyProfile: CompanyProfile;
  footerNote: string;
  standardCategories: string[];
}

export const defaultCategories = [
  "Sweets",
  "Savory",
  "Beverages",
  "Salad",
  "Welcome Drinks",
  "Vegetables",
  "Indian Bread",
  "Rice / Pulao",
  "Live Counters",
  "Stalls",
  "Cold Counter",
  "Other",
  "Notes"
];

export const initialDefaults = (): DefaultsState => ({
  companyProfile: emptyCompanyProfile(),
  footerNote: "",
  standardCategories: defaultCategories
});

const defaultsMigrations: Record<number, Migration<DefaultsState>> = {
  1: (data: unknown): DefaultsState => ({ ...initialDefaults(), ...(typeof data === "object" && data ? (data as Partial<DefaultsState>) : {}) })
};

export class DefaultsStore {
  constructor(private readonly storage: StorageAdapter = browserStorage()) {}

  read(): DefaultsState {
    return migrateEnvelope(readEnvelope<DefaultsState>(this.storage, DEFAULTS_KEY), initialDefaults(), defaultsMigrations);
  }

  write(defaults: DefaultsState): DefaultsState {
    writeEnvelope(this.storage, DEFAULTS_KEY, CURRENT_SCHEMA_VERSION, defaults);
    return defaults;
  }
}
