export const templateStyles = [
  "classic",
  "premium-wedding",
  "corporate",
  "simple-print",
  "festival-special"
] as const;

export type TemplateStyle = (typeof templateStyles)[number];

export const watermarkOptions = ["logo-watermark", "pattern-watermark", "image-watermark", "none"] as const;

export type WatermarkOption = (typeof watermarkOptions)[number];

export const borderStyles = [
  "none",
  "thin-single",
  "double",
  "inner-frame",
  "premium-wedding",
  "simple-print"
] as const;

export type BorderStyle = (typeof borderStyles)[number];

export interface PdfStylePreferences {
  eventTitleColor: string;
  sectionTitleColor: string;
  backgroundColor: string;
  borderStyle: BorderStyle;
}

export const templateLabels: Record<TemplateStyle, string> = {
  classic: "Classic",
  "premium-wedding": "Premium Wedding",
  corporate: "Corporate",
  "simple-print": "Simple Print",
  "festival-special": "Festival"
};

export const watermarkLabels: Record<WatermarkOption, string> = {
  "logo-watermark": "Logo",
  "pattern-watermark": "Pattern",
  "image-watermark": "Image",
  none: "None"
};

export const borderStyleLabels: Record<BorderStyle, string> = {
  none: "None",
  "thin-single": "Thin",
  double: "Double",
  "inner-frame": "Inner Frame",
  "premium-wedding": "Wedding",
  "simple-print": "Print"
};

export const professionalColorPresets = ["#6f2b1f", "#0b5b52", "#254b69", "#7e2d41", "#151515"] as const;

export const defaultPdfStylePreferences: PdfStylePreferences = {
  eventTitleColor: "#6f2b1f",
  sectionTitleColor: "#0b5b52",
  backgroundColor: "#fffaf0",
  borderStyle: "thin-single"
};

export const templateDefaultStyles: Record<TemplateStyle, PdfStylePreferences> = {
  classic: defaultPdfStylePreferences,
  "premium-wedding": {
    eventTitleColor: "#7e2d41",
    sectionTitleColor: "#624210",
    backgroundColor: "#fff7f8",
    borderStyle: "premium-wedding"
  },
  corporate: {
    eventTitleColor: "#254b69",
    sectionTitleColor: "#233648",
    backgroundColor: "#f8fbfd",
    borderStyle: "thin-single"
  },
  "simple-print": {
    eventTitleColor: "#151515",
    sectionTitleColor: "#262626",
    backgroundColor: "#ffffff",
    borderStyle: "simple-print"
  },
  "festival-special": {
    eventTitleColor: "#8f4713",
    sectionTitleColor: "#0b5b52",
    backgroundColor: "#fff8ed",
    borderStyle: "thin-single"
  }
};

export const normalizeHexColor = (value: string | undefined, fallback: string): string => {
  const candidate = value?.trim();
  if (!candidate) return fallback;
  if (/^#[0-9a-f]{6}$/i.test(candidate)) return candidate;
  if (/^#[0-9a-f]{3}$/i.test(candidate)) {
    return `#${candidate
      .slice(1)
      .split("")
      .map((char) => `${char}${char}`)
      .join("")}`;
  }
  return fallback;
};

const relativeLuminance = (hex: string): number => {
  const normalized = normalizeHexColor(hex, "#000000").slice(1);
  const channels = [0, 2, 4].map((index) => parseInt(normalized.slice(index, index + 2), 16) / 255);
  const linear = channels.map((channel) =>
    channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
  );
  return linear[0] * 0.2126 + linear[1] * 0.7152 + linear[2] * 0.0722;
};

export const contrastRatio = (foreground: string, background: string): number => {
  const first = relativeLuminance(foreground);
  const second = relativeLuminance(background);
  const lighter = Math.max(first, second);
  const darker = Math.min(first, second);
  return (lighter + 0.05) / (darker + 0.05);
};

export const isReadableColorPair = (foreground: string, background: string): boolean =>
  contrastRatio(foreground, background) >= 3;

export const resolvePdfStylePreferences = (
  templateStyle: TemplateStyle,
  preferences?: Partial<PdfStylePreferences>
): PdfStylePreferences => {
  const defaults = templateDefaultStyles[templateStyle];
  return {
    eventTitleColor: normalizeHexColor(preferences?.eventTitleColor, defaults.eventTitleColor),
    sectionTitleColor: normalizeHexColor(preferences?.sectionTitleColor, defaults.sectionTitleColor),
    backgroundColor: normalizeHexColor(preferences?.backgroundColor, defaults.backgroundColor),
    borderStyle: preferences?.borderStyle ?? defaults.borderStyle
  };
};
