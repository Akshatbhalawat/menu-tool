import type { FoodItem } from "@/domain/booking";
import type { FoodLibraryState } from "@/domain/food-library";
import { suggestDishes, savedDishToIndependentItem } from "@/domain/food-library-service";
import { FormField } from "@/components/shared/FormField";
import { ToolButton } from "@/components/shared/Controls";

interface Props {
  item: FoodItem;
  library?: FoodLibraryState;
  onChange: (item: FoodItem) => void;
  onRemove: () => void;
}

export function FoodItemEditor({ item, library, onChange, onRemove }: Props) {
  const suggestions = library ? suggestDishes(library, item.name) : [];

  return (
    <div className="food-item-editor">
      <FormField label="Dish" value={item.name} onChange={(name) => onChange({ ...item, name })} />
      <FormField label="Description" value={item.description} onChange={(description) => onChange({ ...item, description })} />
      {suggestions.length > 0 && (
        <div className="toolbar" aria-label="Dish suggestions">
          {suggestions.map((dish) => (
            <ToolButton key={dish.id} label={dish.name} variant="ghost" onClick={() => onChange(savedDishToIndependentItem(dish))} />
          ))}
        </div>
      )}
      <ToolButton label="Remove Dish" variant="ghost" onClick={onRemove} />
    </div>
  );
}
