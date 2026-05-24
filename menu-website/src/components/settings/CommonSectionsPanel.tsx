import { useState } from "react";
import type { FoodLibraryState, SavedDish } from "@/domain/food-library";
import { createSavedDish } from "@/domain/food-library-service";
import { createId, nowIso } from "@/domain/shared";
import { ToolButton } from "@/components/shared/Controls";

export function CommonSectionsPanel({
  library,
  onChange
}: {
  library: FoodLibraryState;
  onChange: (library: FoodLibraryState) => void;
}) {
  const [name, setName] = useState("");
  const [items, setItems] = useState("");

  return (
    <section className="panel">
      <h2>Common Sections</h2>
      <div className="field-grid">
        <input value={name} onChange={(event) => setName(event.target.value)} placeholder="Section name" />
        <textarea value={items} onChange={(event) => setItems(event.target.value)} placeholder="One dish per line" rows={3} />
        <ToolButton
          label="Save Section"
          onClick={() => {
            const sectionItems: SavedDish[] = items
              .replace(/\\n/g, "\n")
              .split(/(?:,|\r?\n)+/)
              .map((item) => item.trim())
              .filter(Boolean)
              .map((item) => createSavedDish(item));
            onChange({
              ...library,
              commonSections: [
                { id: createId("common-section"), name: name.trim(), items: sectionItems, updatedAt: nowIso() },
                ...library.commonSections
              ]
            });
            setName("");
            setItems("");
          }}
        />
      </div>
      <ul>
        {library.commonSections.map((section) => (
          <li key={section.id}>
            {section.name} ({section.items.length})
          </li>
        ))}
      </ul>
    </section>
  );
}
