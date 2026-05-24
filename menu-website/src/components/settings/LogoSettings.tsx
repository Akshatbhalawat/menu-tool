import { FormField } from "@/components/shared/FormField";

export function LogoSettings({ logo, onChange }: { logo?: string; onChange: (logo: string) => void }) {
  return (
    <section className="panel">
      <h2>Logo</h2>
      <FormField label="Logo Reference" value={logo} onChange={onChange} placeholder="URL or data URL" />
      {logo && <img src={logo} alt="Company logo preview" style={{ maxWidth: 160, marginTop: 12 }} />}
    </section>
  );
}
