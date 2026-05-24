export type EntityId = string;
export type IsoDate = string;
export type IsoDateTime = string;

export type ValidationIssueSeverity = "error" | "warning";

export interface ValidationIssue {
  path: string;
  message: string;
  severity: ValidationIssueSeverity;
}

export interface Result<T> {
  ok: boolean;
  value?: T;
  issues?: ValidationIssue[];
}

export const nowIso = (): IsoDateTime => new Date().toISOString();

export const createId = (prefix = "id"): EntityId => {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return `${prefix}-${crypto.randomUUID()}`;
  }

  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`;
};

export const normalizeText = (value: string | undefined | null): string => value?.trim() ?? "";

export const hasText = (value: string | undefined | null): boolean => normalizeText(value).length > 0;

export const displayDate = (value: string | undefined | null): string => {
  const text = normalizeText(value);
  const match = text.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return text;

  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December"
  ];
  const month = months[Number(match[2]) - 1];
  return month ? `${Number(match[3])} ${month} ${match[1]}` : text;
};

export const displayDateRange = (start: string | undefined | null, end: string | undefined | null): string =>
  [displayDate(start), displayDate(end)].filter(Boolean).join(" to ");

export const formatGuestCount = (value: string | undefined | null): string => {
  const text = normalizeText(value);
  if (!text) return "";
  return /\b(member|members|guest|guests)\b/i.test(text) ? text : `${text} guests`;
};

export const requiredIssue = (path: string, message: string): ValidationIssue => ({
  path,
  message,
  severity: "error"
});
