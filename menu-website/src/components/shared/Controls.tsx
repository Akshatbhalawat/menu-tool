import type { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon?: ReactNode;
  label: string;
  variant?: "primary" | "secondary" | "ghost" | "danger";
}

export function ToolButton({ icon, label, variant = "secondary", ...props }: ButtonProps) {
  return (
    <button className={`button button-${variant}`} type="button" aria-label={label} title={label} {...props}>
      {icon}
      <span>{label}</span>
    </button>
  );
}

interface SegmentedControlProps<T extends string> {
  label: string;
  value: T;
  options: readonly T[];
  labels: Record<T, string>;
  onChange: (value: T) => void;
}

export function SegmentedControl<T extends string>({
  label,
  value,
  options,
  labels,
  onChange
}: SegmentedControlProps<T>) {
  return (
    <fieldset className="segmented">
      <legend>{label}</legend>
      <div>
        {options.map((option) => (
          <button
            type="button"
            key={option}
            className={option === value ? "active" : ""}
            onClick={() => onChange(option)}
          >
            {labels[option]}
          </button>
        ))}
      </div>
    </fieldset>
  );
}
