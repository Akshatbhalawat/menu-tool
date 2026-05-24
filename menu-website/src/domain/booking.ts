import type { CompanyProfile } from "./company-profile";
import type { EntityId, IsoDate, IsoDateTime } from "./shared";
import type { PdfStylePreferences, TemplateStyle, WatermarkOption } from "./templates";

export type BookingStatus = "draft" | "saved";
export type FoodItemSource = "manual" | "saved-dish" | "saved-section";

export interface FoodItem {
  id: EntityId;
  name: string;
  description?: string;
  tags?: string[];
  source: FoodItemSource;
}

export interface MenuSection {
  id: EntityId;
  name: string;
  items: FoodItem[];
  subSections?: MenuSubSection[];
  sectionNote?: string;
}

export interface MenuSubSection {
  id: EntityId;
  name: string;
  items: FoodItem[];
  sectionNote?: string;
}

export interface EventMenu {
  id: EntityId;
  menuDate: IsoDate;
  menuTime?: string;
  mealName: string;
  guestCount?: string;
  serviceNote?: string;
  sections: MenuSection[];
  notes?: string;
}

export interface EventSummary {
  eventName: string;
  dateRangeStart: IsoDate;
  dateRangeEnd?: IsoDate;
  totalTiming?: string;
  approximateMembers?: string;
  venueName?: string;
  venueAddress?: string;
  venueCity?: string;
  venueNotes?: string;
  generalNotes?: string;
}

export interface EventBooking {
  id: EntityId;
  title: string;
  companyProfile: CompanyProfile;
  eventSummary: EventSummary;
  eventMenus: EventMenu[];
  templateStyle: TemplateStyle;
  watermarkOption: WatermarkOption;
  pdfStyle: PdfStylePreferences;
  watermarkImage?: string;
  status: BookingStatus;
  createdAt: IsoDateTime;
  updatedAt: IsoDateTime;
  lastDownloadedAt?: IsoDateTime;
}
