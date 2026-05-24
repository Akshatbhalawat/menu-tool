import type { FoodItem } from "./booking";
import type { EntityId, IsoDateTime } from "./shared";

export interface SavedDish {
  id: EntityId;
  name: string;
  description?: string;
  tags?: string[];
  usageCount?: number;
  updatedAt: IsoDateTime;
}

export interface SavedCommonSection {
  id: EntityId;
  name: string;
  items: SavedDish[];
  updatedAt: IsoDateTime;
}

export interface FoodLibraryState {
  savedDishes: SavedDish[];
  commonSections: SavedCommonSection[];
}

export const savedDishToFoodItem = (dish: SavedDish): FoodItem => ({
  id: `item-${dish.id}`,
  name: dish.name,
  description: dish.description,
  tags: dish.tags ?? [],
  source: "saved-dish"
});
