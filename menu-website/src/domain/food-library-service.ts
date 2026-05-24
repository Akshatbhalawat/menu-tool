import type { FoodItem, MenuSection } from "./booking";
import type { FoodLibraryState, SavedCommonSection, SavedDish } from "./food-library";
import { createId, hasText, nowIso, normalizeText } from "./shared";

export const emptyFoodLibrary = (): FoodLibraryState => ({
  savedDishes: [],
  commonSections: []
});

export const createSavedDish = (name: string, description = ""): SavedDish => ({
  id: createId("dish"),
  name: normalizeText(name),
  description,
  tags: [],
  usageCount: 0,
  updatedAt: nowIso()
});

export const upsertSavedDish = (state: FoodLibraryState, dish: SavedDish): FoodLibraryState => {
  if (!hasText(dish.name)) return state;
  const normalized = dish.name.toLowerCase();
  const existing = state.savedDishes.find((item) => item.name.toLowerCase() === normalized);
  const nextDish = { ...(existing ?? dish), ...dish, updatedAt: nowIso() };
  return {
    ...state,
    savedDishes: [nextDish, ...state.savedDishes.filter((item) => item.id !== nextDish.id)]
  };
};

export const suggestDishes = (state: FoodLibraryState, query: string): SavedDish[] => {
  const q = normalizeText(query).toLowerCase();
  if (!q) return [];
  return state.savedDishes
    .filter((dish) => dish.name.toLowerCase().includes(q))
    .sort((a, b) => (b.usageCount ?? 0) - (a.usageCount ?? 0))
    .slice(0, 8);
};

export const savedDishToIndependentItem = (dish: SavedDish): FoodItem => ({
  id: createId("item"),
  name: dish.name,
  description: dish.description,
  tags: dish.tags ?? [],
  source: "saved-dish"
});

export const createSavedCommonSection = (section: MenuSection): SavedCommonSection => ({
  id: createId("common-section"),
  name: section.name,
  items: section.items.filter((item) => hasText(item.name)).map((item) => createSavedDish(item.name, item.description)),
  updatedAt: nowIso()
});

export const insertCommonSectionCopy = (section: SavedCommonSection): MenuSection => ({
  id: createId("section"),
  name: section.name,
  sectionNote: "",
  items: section.items.map((dish) => ({
    ...savedDishToIndependentItem(dish),
    source: "saved-section"
  }))
});
