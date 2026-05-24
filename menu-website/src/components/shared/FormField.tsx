import type { ChangeEvent, ReactNode } from "react";

interface FieldProps {
  label: string;
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  type?: string;
  multiline?: boolean;
  error?: string;
}

export function FormField({
  label,
  value = "",
  onChange,
  placeholder,
  type = "text",
  multiline,
  error
}: FieldProps) {
  const id = label.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  const common = {
    id,
    value,
    placeholder,
    "aria-invalid": error ? true : undefined,
    onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      onChange?.(event.target.value)
  };

  return (
    <label className="field" htmlFor={id}>
      <span>{label}</span>
      {multiline ? <textarea {...common} rows={3} /> : <input {...common} type={type} />}
      {error && <small className="field-error">{error}</small>}
    </label>
  );
}

export function FieldGroup({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="panel">
      <h2>{title}</h2>
      <div className="field-grid">{children}</div>
    </section>
  );
}
