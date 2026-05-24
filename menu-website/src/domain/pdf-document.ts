import type { EventBooking } from "./booking";
import type { BorderStyle, PdfStylePreferences, TemplateStyle, WatermarkOption } from "./templates";

export type PdfBlockKind = "heading" | "meta" | "section" | "item" | "note" | "identity";

export interface PdfBlock {
  kind: PdfBlockKind;
  text: string;
  sectionId?: string;
  menuId?: string;
}

export interface PdfPageFrame {
  backgroundColor: string;
  eventTitleColor: string;
  sectionTitleColor: string;
  borderStyle: BorderStyle;
  watermarkOption: WatermarkOption;
  watermarkImage?: string;
  watermarkText?: string;
}

export interface PdfCoverDetail {
  label: string;
  value: string;
}

export interface PdfCoverContent {
  companyName: string;
  contactLine?: string;
  personName?: string;
  phone?: string;
  logo?: string;
  eventName: string;
  details: PdfCoverDetail[];
  notes?: string;
}

export interface PdfFoodItemLine {
  itemId: string;
  name: string;
  description?: string;
  displayText: string;
  wrappedLines: string[];
}

export interface PdfSectionGroup {
  sectionId: string;
  title: string;
  items: PdfFoodItemLine[];
  subSections?: PdfSubSectionGroup[];
  sectionNote?: string;
  estimatedHeight: number;
}

export interface PdfSubSectionGroup {
  sectionId: string;
  title: string;
  items: PdfFoodItemLine[];
  sectionNote?: string;
  estimatedHeight: number;
}

export interface PdfMenuContent {
  menuId: string;
  mealName: string;
  continued: boolean;
  menuDate: string;
  menuTime?: string;
  guestCount?: string;
  serviceNote?: string;
  companyName: string;
  companySubline?: string;
  companyIdentity: string;
  sections: PdfSectionGroup[];
  menuNotes?: string;
}

export interface PdfPage {
  id: string;
  pageNumber: number;
  type: "cover" | "menu";
  title: string;
  subtitle?: string;
  blocks: PdfBlock[];
  menuId?: string;
  layout: "single-column" | "two-column";
  frame: PdfPageFrame;
  cover?: PdfCoverContent;
  menu?: PdfMenuContent;
}

export interface PdfDocument {
  bookingId: string;
  title: string;
  templateStyle: TemplateStyle;
  watermarkOption: WatermarkOption;
  stylePreferences: PdfStylePreferences;
  watermarkImage?: string;
  generatedAt: string;
  pages: PdfPage[];
  source: EventBooking;
}

export interface PdfRenderState {
  document: PdfDocument;
  selectedPageId?: string;
}
