import { useState } from "react";
import { ToolButton } from "@/components/shared/Controls";

export function CategorySettings({
  categories,
  onChange
}: {
  categories: string[];
  onChange: (categories: string[]) => void;
}) {
  const [draft, setDraft] = useState("");
  return (
    <section className="panel">
      <h2>Standard Categories</h2>
      <div className="toolbar">
        {categories.map((category) => (
          <button type="button" key={category} onClick={() => onChange(categories.filter((item) => item !== category))}>
            {category}
          </button>
        ))}
      </div>
      <div className="toolbar">
        <input value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="New category" />
        <ToolButton
          label="Add Category"
          onClick={() => {
            if (!draft.trim()) return;
            onChange([...categories, draft.trim()]);
            setDraft("");
          }}
        />
      </div>
    </section>
  );
}
