import type { CompanyProfile } from "@/domain/company-profile";
import { FieldGroup, FormField } from "@/components/shared/FormField";

export function CompanyProfileSettings({
  profile,
  onChange
}: {
  profile: CompanyProfile;
  onChange: (profile: CompanyProfile) => void;
}) {
  return (
    <FieldGroup title="Company Defaults">
      <FormField label="Company Name" value={profile.companyName} onChange={(companyName) => onChange({ ...profile, companyName })} />
      <FormField label="Person Name" value={profile.personName} onChange={(personName) => onChange({ ...profile, personName })} />
      <FormField label="Phone" value={profile.phone} onChange={(phone) => onChange({ ...profile, phone })} />
      <FormField label="WhatsApp" value={profile.whatsapp} onChange={(whatsapp) => onChange({ ...profile, whatsapp })} />
      <FormField label="Email" value={profile.email} onChange={(email) => onChange({ ...profile, email })} />
      <FormField label="Website" value={profile.website} onChange={(website) => onChange({ ...profile, website })} />
      <FormField label="Address" value={profile.address} onChange={(address) => onChange({ ...profile, address })} multiline />
      <FormField label="Footer Note" value={profile.footerNote} onChange={(footerNote) => onChange({ ...profile, footerNote })} multiline />
    </FieldGroup>
  );
}
