import { useMemo, useState } from "react";
import type { FoodLibraryState, SavedDish } from "@/domain/food-library";
import { suggestDishes } from "@/domain/food-library-service";

export function DishSuggestionInput({
  library,
  onSelect
}: {
  library: FoodLibraryState;
  onSelect: (dish: SavedDish) => void;
}) {
  const [query, setQuery] = useState("");
  const suggestions = useMemo(() => suggestDishes(library, query), [library, query]);

  return (
    <div className="field">
      <span>Find Saved Dish</span>
      <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Type dish name" />
      {suggestions.length > 0 && (
        <div className="toolbar">
          {suggestions.map((dish) => (
            <button type="button" key={dish.id} onClick={() => onSelect(dish)}>
              {dish.name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
