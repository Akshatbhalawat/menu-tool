import type { FoodLibraryState } from "@/domain/food-library";
import { insertCommonSectionCopy } from "@/domain/food-library-service";
import type { MenuSection } from "@/domain/booking";

export function CommonSectionPicker({
  library,
  onInsert
}: {
  library: FoodLibraryState;
  onInsert: (section: MenuSection) => void;
}) {
  if (library.commonSections.length === 0) return null;

  return (
    <div className="toolbar" aria-label="Common sections">
      {library.commonSections.map((section) => (
        <button type="button" key={section.id} onClick={() => onInsert(insertCommonSectionCopy(section))}>
          Add {section.name}
        </button>
      ))}
    </div>
  );
}
