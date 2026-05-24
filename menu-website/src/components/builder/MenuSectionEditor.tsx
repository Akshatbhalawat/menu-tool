import { X } from "lucide-react";
import type { MenuSection, MenuSubSection } from "@/domain/booking";
import type { FoodLibraryState } from "@/domain/food-library";
import { createFoodItem, createMenuSubSection } from "@/domain/booking-factory";
import { FormField } from "@/components/shared/FormField";
import { ToolButton } from "@/components/shared/Controls";
import { FoodItemEditor } from "./FoodItemEditor";

interface Props {
  section: MenuSection;
  library?: FoodLibraryState;
  onChange: (section: MenuSection) => void;
  onRemove: () => void;
}

export function MenuSectionEditor({ section, library, onChange, onRemove }: Props) {
  const updateItem = (index: number, item: MenuSection["items"][number]) => {
    const items = [...section.items];
    items[index] = item;
    onChange({ ...section, items });
  };

  const updateSubSection = (index: number, subSection: MenuSubSection) => {
    const subSections = [...(section.subSections ?? [])];
    subSections[index] = subSection;
    onChange({ ...section, subSections });
  };

  const updateSubSectionItem = (subSectionIndex: number, itemIndex: number, item: MenuSubSection["items"][number]) => {
    const subSection = (section.subSections ?? [])[subSectionIndex];
    if (!subSection) return;
    const items = [...subSection.items];
    items[itemIndex] = item;
    updateSubSection(subSectionIndex, { ...subSection, items });
  };

  return (
    <section className="menu-card deletable">
      <button className="icon-delete" type="button" title="Delete section" aria-label="Delete section" onClick={onRemove}>
        <X size={16} strokeWidth={2.4} aria-hidden="true" />
      </button>
      <FormField label="Section" value={section.name} onChange={(name) => onChange({ ...section, name })} />
      <div className="field-grid">
        {section.items.map((item, index) => (
          <FoodItemEditor
            key={item.id}
            item={item}
            library={library}
            onChange={(next) => updateItem(index, next)}
            onRemove={() => onChange({ ...section, items: section.items.filter((_, i) => i !== index) })}
          />
        ))}
      </div>
      {(section.subSections ?? []).map((subSection, subSectionIndex) => (
        <section className="menu-card deletable subsection-card" key={subSection.id}>
          <button
            className="icon-delete"
            type="button"
            title="Delete sub section"
            aria-label="Delete sub section"
            onClick={() => onChange({ ...section, subSections: (section.subSections ?? []).filter((_, index) => index !== subSectionIndex) })}
          >
            <X size={16} strokeWidth={2.4} aria-hidden="true" />
          </button>
          <FormField label="Sub Section" value={subSection.name} onChange={(name) => updateSubSection(subSectionIndex, { ...subSection, name })} />
          <div className="field-grid">
            {subSection.items.map((item, itemIndex) => (
              <FoodItemEditor
                key={item.id}
                item={item}
                library={library}
                onChange={(next) => updateSubSectionItem(subSectionIndex, itemIndex, next)}
                onRemove={() => updateSubSection(subSectionIndex, { ...subSection, items: subSection.items.filter((_, index) => index !== itemIndex) })}
              />
            ))}
          </div>
          <FormField label="Sub Section Note" value={subSection.sectionNote} onChange={(sectionNote) => updateSubSection(subSectionIndex, { ...subSection, sectionNote })} />
          <div className="toolbar">
            <ToolButton label="Add Dish" onClick={() => updateSubSection(subSectionIndex, { ...subSection, items: [...subSection.items, createFoodItem()] })} />
          </div>
        </section>
      ))}
      <FormField label="Section Note" value={section.sectionNote} onChange={(sectionNote) => onChange({ ...section, sectionNote })} />
      <div className="toolbar">
        <ToolButton label="Add Dish" onClick={() => onChange({ ...section, items: [...section.items, createFoodItem()] })} />
        <ToolButton label="Add Sub Section" onClick={() => onChange({ ...section, subSections: [...(section.subSections ?? []), createMenuSubSection("Sub Section", [createFoodItem()])] })} />
      </div>
    </section>
  );
}
