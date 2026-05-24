import type { FoodLibraryState, SavedCommonSection, SavedDish } from "@/domain/food-library";
import { emptyFoodLibrary } from "@/domain/food-library-service";
import { CURRENT_SCHEMA_VERSION, migrateEnvelope } from "./migrations";
import { browserStorage, readEnvelope, type StorageAdapter, writeEnvelope } from "./local-storage-adapter";

const LIBRARY_KEY = "menu-pdf-builder.food-library";

export class FoodLibraryStore {
  constructor(private readonly storage: StorageAdapter = browserStorage()) {}

  read(): FoodLibraryState {
    return migrateEnvelope(readEnvelope<FoodLibraryState>(this.storage, LIBRARY_KEY), emptyFoodLibrary());
  }

  write(state: FoodLibraryState): FoodLibraryState {
    writeEnvelope(this.storage, LIBRARY_KEY, CURRENT_SCHEMA_VERSION, state);
    return state;
  }

  saveDish(dish: SavedDish): FoodLibraryState {
    const state = this.read();
    return this.write({
      ...state,
      savedDishes: [dish, ...state.savedDishes.filter((item) => item.id !== dish.id)]
    });
  }

  saveCommonSection(section: SavedCommonSection): FoodLibraryState {
    const state = this.read();
    return this.write({
      ...state,
      commonSections: [section, ...state.commonSections.filter((item) => item.id !== section.id)]
    });
  }
}
