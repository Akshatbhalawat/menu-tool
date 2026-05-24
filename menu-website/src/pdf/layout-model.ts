import type { EventBooking } from "@/domain/booking";
import { companyContactLine } from "@/domain/company-profile";
import type { PdfBlock, PdfCoverContent, PdfDocument, PdfPage, PdfPageFrame } from "@/domain/pdf-document";
import { displayDateRange, hasText, normalizeText, nowIso } from "@/domain/shared";
import { resolvePdfStylePreferences } from "@/domain/templates";
import { menuHasVisibleContent, paginateMenu } from "./pagination";

const coverBlocks = (cover: PdfCoverContent): PdfBlock[] => [
  { kind: "heading", text: cover.eventName },
  { kind: "identity", text: [cover.companyName, cover.contactLine].filter(Boolean).join(" | ") },
  ...cover.details.map((detail) => ({ kind: "meta" as const, text: `${detail.label}: ${detail.value}` })),
  ...(hasText(cover.notes) ? [{ kind: "note" as const, text: cover.notes ?? "" }] : [])
];

const buildFrame = (booking: EventBooking): PdfPageFrame => {
  const style = resolvePdfStylePreferences(booking.templateStyle, booking.pdfStyle);
  return {
    backgroundColor: style.backgroundColor,
    eventTitleColor: style.eventTitleColor,
    sectionTitleColor: style.sectionTitleColor,
    borderStyle: style.borderStyle,
    watermarkOption: booking.watermarkOption,
    watermarkImage: booking.watermarkOption === "image-watermark" ? booking.watermarkImage : booking.companyProfile.logo,
    watermarkText: booking.companyProfile.companyName || booking.eventSummary.eventName || booking.title
  };
};

const buildCoverContent = (booking: EventBooking): PdfCoverContent => {
  const { companyProfile, eventSummary } = booking;
  return {
    companyName: normalizeText(companyProfile.companyName) || "Company",
    contactLine: companyContactLine(companyProfile),
    personName: normalizeText(companyProfile.personName),
    phone: normalizeText(companyProfile.phone),
    logo: normalizeText(companyProfile.logo),
    eventName: normalizeText(eventSummary.eventName) || booking.title || "Untitled Event",
    details: [
      { label: "Date", value: displayDateRange(eventSummary.dateRangeStart, eventSummary.dateRangeEnd) },
      { label: "Timing", value: normalizeText(eventSummary.totalTiming) },
      {
        label: "Venue",
        value: [eventSummary.venueName, eventSummary.venueAddress, eventSummary.venueCity].map(normalizeText).filter(Boolean).join(", ")
      }
    ].filter((detail) => hasText(detail.value)),
    notes: [eventSummary.venueNotes, eventSummary.generalNotes].map(normalizeText).filter(Boolean).join("\n")
  };
};

const buildCoverPage = (booking: EventBooking, frame: PdfPageFrame): PdfPage => {
  const cover = buildCoverContent(booking);
  return {
    id: "cover",
    pageNumber: 1,
    type: "cover",
    title: cover.eventName,
    blocks: coverBlocks(cover),
    layout: "single-column",
    frame,
    cover
  };
};

export const buildPdfDocument = (booking: EventBooking): PdfDocument => {
  const frame = buildFrame(booking);
  const cover = buildCoverPage(booking, frame);
  const menus = booking.eventMenus.filter(menuHasVisibleContent);
  const menuPages = menus.reduce<PdfPage[]>((all, menu) => {
    all.push(...paginateMenu(menu, booking.companyProfile, frame, all.length + 2));
    return all;
  }, []);
  const stylePreferences = resolvePdfStylePreferences(booking.templateStyle, booking.pdfStyle);

  return {
    bookingId: booking.id,
    title: booking.title || cover.title || "menu",
    templateStyle: booking.templateStyle,
    watermarkOption: booking.watermarkOption,
    stylePreferences,
    watermarkImage: booking.watermarkImage,
    generatedAt: nowIso(),
    pages: [cover, ...menuPages],
    source: booking
  };
};
