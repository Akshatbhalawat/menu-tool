import { useState } from "react";
import type { FoodLibraryState } from "@/domain/food-library";
import { createSavedDish, upsertSavedDish } from "@/domain/food-library-service";
import { ToolButton } from "@/components/shared/Controls";

export function SavedDishesPanel({
  library,
  onChange
}: {
  library: FoodLibraryState;
  onChange: (library: FoodLibraryState) => void;
}) {
  const [name, setName] = useState("");

  return (
    <section className="panel">
      <h2>Saved Dishes</h2>
      <div className="toolbar">
        <input value={name} onChange={(event) => setName(event.target.value)} placeholder="Dish name" />
        <ToolButton
          label="Save Dish"
          onClick={() => {
            onChange(upsertSavedDish(library, createSavedDish(name)));
            setName("");
          }}
        />
      </div>
      <ul>
        {library.savedDishes.map((dish) => (
          <li key={dish.id}>{dish.name}</li>
        ))}
      </ul>
    </section>
  );
}
