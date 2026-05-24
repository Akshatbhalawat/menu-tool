import { useState } from "react";
import { ToolButton } from "@/components/shared/Controls";
import { CategorySettings } from "@/components/settings/CategorySettings";
import { CommonSectionsPanel } from "@/components/settings/CommonSectionsPanel";
import { CompanyProfileSettings } from "@/components/settings/CompanyProfileSettings";
import { LogoSettings } from "@/components/settings/LogoSettings";
import { SavedDishesPanel } from "@/components/settings/SavedDishesPanel";
import type { AppStores } from ".";

export function SettingsRoute({ stores }: { stores: AppStores }) {
  const [defaults, setDefaults] = useState(stores.defaults.read());
  const [library, setLibrary] = useState(stores.library.read());

  const save = () => {
    stores.defaults.write(defaults);
    stores.library.write(library);
  };

  return (
    <div className="settings-grid">
      <div className="field-grid">
        <div className="toolbar">
          <ToolButton label="Save Settings" variant="primary" onClick={save} />
        </div>
        <CompanyProfileSettings profile={defaults.companyProfile} onChange={(companyProfile) => setDefaults({ ...defaults, companyProfile })} />
        <LogoSettings logo={defaults.companyProfile.logo} onChange={(logo) => setDefaults({ ...defaults, companyProfile: { ...defaults.companyProfile, logo } })} />
        <CategorySettings categories={defaults.standardCategories} onChange={(standardCategories) => setDefaults({ ...defaults, standardCategories })} />
      </div>
      <div className="field-grid">
        <SavedDishesPanel library={library} onChange={setLibrary} />
        <CommonSectionsPanel library={library} onChange={setLibrary} />
      </div>
    </div>
  );
}
