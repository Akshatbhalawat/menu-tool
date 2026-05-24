import type { EventBooking, EventMenu, MenuSection } from "./booking";
import { hasText, requiredIssue, type ValidationIssue } from "./shared";
import { isReadableColorPair, resolvePdfStylePreferences } from "./templates";

const sectionHasVisibleContent = (section: MenuSection): boolean =>
  hasText(section.name) &&
  (section.items.some((item) => hasText(item.name)) ||
    (section.subSections ?? []).some((subSection) => hasText(subSection.name) && (subSection.items.some((item) => hasText(item.name)) || hasText(subSection.sectionNote))) ||
    hasText(section.sectionNote));

export const validateEventMenu = (menu: EventMenu, index = 0): ValidationIssue[] => {
  const path = `eventMenus.${index}`;
  const issues: ValidationIssue[] = [];
  if (!hasText(menu.menuDate)) issues.push(requiredIssue(`${path}.menuDate`, "Menu date is required."));
  if (!hasText(menu.mealName)) issues.push(requiredIssue(`${path}.mealName`, "Meal or service name is required."));
  if (!menu.sections.some(sectionHasVisibleContent)) {
    issues.push(requiredIssue(`${path}.sections`, "Add at least one menu section with visible content."));
  }
  return issues;
};

export const validateBookingForDownload = (booking: EventBooking): ValidationIssue[] => {
  const issues: ValidationIssue[] = [];
  if (!hasText(booking.companyProfile.companyName)) {
    issues.push(requiredIssue("companyProfile.companyName", "Company name is required."));
  }
  if (!hasText(booking.eventSummary.eventName)) {
    issues.push(requiredIssue("eventSummary.eventName", "Event name is required."));
  }
  if (!hasText(booking.eventSummary.dateRangeStart)) {
    issues.push(requiredIssue("eventSummary.dateRangeStart", "Event start date is required."));
  }
  if (booking.eventMenus.length === 0) {
    issues.push(requiredIssue("eventMenus", "Add at least one event menu."));
  }
  booking.eventMenus.forEach((menu, index) => issues.push(...validateEventMenu(menu, index)));
  if (booking.watermarkOption === "logo-watermark" && !hasText(booking.companyProfile.logo)) {
    issues.push(requiredIssue("watermarkOption", "Logo watermark requires a company logo."));
  }
  if (booking.watermarkOption === "image-watermark" && !hasText(booking.watermarkImage)) {
    issues.push(requiredIssue("watermarkImage", "Image watermark requires an uploaded or selected image."));
  }
  const style = resolvePdfStylePreferences(booking.templateStyle, booking.pdfStyle);
  if (!isReadableColorPair(style.eventTitleColor, style.backgroundColor)) {
    issues.push(requiredIssue("pdfStyle.eventTitleColor", "Event title color needs more contrast with the PDF background."));
  }
  if (!isReadableColorPair(style.sectionTitleColor, style.backgroundColor)) {
    issues.push(requiredIssue("pdfStyle.sectionTitleColor", "Section title color needs more contrast with the PDF background."));
  }
  return issues;
};

export const canDownloadBooking = (booking: EventBooking): boolean =>
  validateBookingForDownload(booking).every((issue) => issue.severity !== "error");
