import { X } from "lucide-react";
import type { EventMenu } from "@/domain/booking";
import type { FoodLibraryState } from "@/domain/food-library";
import { createMenuSection } from "@/domain/booking-factory";
import { FormField } from "@/components/shared/FormField";
import { ToolButton } from "@/components/shared/Controls";
import { MenuSectionEditor } from "./MenuSectionEditor";
import { CommonSectionPicker } from "./CommonSectionPicker";

interface Props {
  menu: EventMenu;
  library: FoodLibraryState;
  onChange: (menu: EventMenu) => void;
  onRemove: () => void;
}

export function EventMenuBuilder({ menu, library, onChange, onRemove }: Props) {
  return (
    <section className="panel deletable">
      <button className="icon-delete" type="button" title="Delete menu" aria-label="Delete menu" onClick={onRemove}>
        <X size={16} strokeWidth={2.4} aria-hidden="true" />
      </button>
      <h2>{menu.mealName || "Event Menu"}</h2>
      <div className="field-grid">
        <FormField label="Menu Date" type="date" value={menu.menuDate} onChange={(menuDate) => onChange({ ...menu, menuDate })} />
        <FormField label="Menu Time" value={menu.menuTime} onChange={(menuTime) => onChange({ ...menu, menuTime })} />
        <FormField label="Meal Name" value={menu.mealName} onChange={(mealName) => onChange({ ...menu, mealName })} />
        <FormField label="Guest Count" value={menu.guestCount} onChange={(guestCount) => onChange({ ...menu, guestCount })} />
        <FormField label="Service Note" value={menu.serviceNote} onChange={(serviceNote) => onChange({ ...menu, serviceNote })} />
        <CommonSectionPicker library={library} onInsert={(section) => onChange({ ...menu, sections: [...menu.sections, section] })} />
        {menu.sections.map((section, index) => (
          <MenuSectionEditor
            key={section.id}
            section={section}
            library={library}
            onChange={(nextSection) => {
              const sections = [...menu.sections];
              sections[index] = nextSection;
              onChange({ ...menu, sections });
            }}
            onRemove={() => onChange({ ...menu, sections: menu.sections.filter((_, i) => i !== index) })}
          />
        ))}
        <FormField label="Menu Notes" value={menu.notes} onChange={(notes) => onChange({ ...menu, notes })} multiline />
        <div className="toolbar">
          <ToolButton label="Add Section" onClick={() => onChange({ ...menu, sections: [...menu.sections, createMenuSection("Other")] })} />
        </div>
      </div>
    </section>
  );
}
