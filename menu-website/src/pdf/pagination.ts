import type { EventMenu } from "@/domain/booking";
import { companyContactLine, personContactLine, type CompanyProfile } from "@/domain/company-profile";
import type { PdfBlock, PdfFoodItemLine, PdfMenuContent, PdfPage, PdfPageFrame, PdfSectionGroup, PdfSubSectionGroup } from "@/domain/pdf-document";
import { displayDate, formatGuestCount, hasText, normalizeText } from "@/domain/shared";

const PAGE_BODY_HEIGHT = 610;
const MENU_HEADER_HEIGHT = 92;
const SECTION_HEADING_HEIGHT = 24;
const SUBSECTION_HEADING_HEIGHT = 20;
const ITEM_LINE_HEIGHT = 16;
const ITEM_GAP = 4;
const SECTION_GAP = 14;
const NOTE_LINE_HEIGHT = 14;
const NOTE_TOP_GAP = 16;
const SINGLE_COLUMN_ITEM_THRESHOLD = 12;

const wordsToLines = (text: string, maxChars: number): string[] => {
  const words = normalizeText(text).split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let line = "";
  for (const word of words) {
    const next = `${line} ${word}`.trim();
    if (next.length > maxChars && line) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }
  if (line) lines.push(line);
  return lines.length ? lines : [""];
};

const estimateItem = (text: string, twoColumn: boolean): string[] => wordsToLines(text, twoColumn ? 36 : 72);

const estimateNoteHeight = (note: string, twoColumn: boolean): number =>
  hasText(note) ? NOTE_TOP_GAP + wordsToLines(note, twoColumn ? 46 : 92).length * NOTE_LINE_HEIGHT : 0;

const estimateSectionHeight = (section: PdfSectionGroup): number =>
  SECTION_HEADING_HEIGHT +
  section.items.reduce((height, item) => height + item.wrappedLines.length * ITEM_LINE_HEIGHT + ITEM_GAP, 0) +
  (section.subSections ?? []).reduce((height, subSection) => height + subSection.estimatedHeight, 0) +
  (hasText(section.sectionNote) ? estimateNoteHeight(section.sectionNote ?? "", false) : 0) +
  SECTION_GAP;

const toItemLine = (item: EventMenu["sections"][number]["items"][number], twoColumn: boolean): PdfFoodItemLine | undefined => {
  if (!hasText(item.name)) return undefined;
  const displayText = item.description ? `${item.name} - ${item.description}` : item.name;
  return {
    itemId: item.id,
    name: normalizeText(item.name),
    description: normalizeText(item.description),
    displayText,
    wrappedLines: estimateItem(displayText, twoColumn)
  };
};

const buildSections = (menu: EventMenu, twoColumn: boolean): PdfSectionGroup[] =>
  menu.sections
    .map((section) => {
      const items = section.items.map((item) => toItemLine(item, twoColumn)).filter((item): item is PdfFoodItemLine => Boolean(item));
      const subSections = (section.subSections ?? [])
        .map((subSection): PdfSubSectionGroup | undefined => {
          const subItems = subSection.items.map((item) => toItemLine(item, twoColumn)).filter((item): item is PdfFoodItemLine => Boolean(item));
          if (!hasText(subSection.name) || (subItems.length === 0 && !hasText(subSection.sectionNote))) return undefined;
          const group = {
            sectionId: subSection.id,
            title: normalizeText(subSection.name),
            items: subItems,
            sectionNote: normalizeText(subSection.sectionNote),
            estimatedHeight: 0
          };
          return {
            ...group,
            estimatedHeight:
              SUBSECTION_HEADING_HEIGHT +
              subItems.reduce((height, item) => height + item.wrappedLines.length * ITEM_LINE_HEIGHT + ITEM_GAP, 0) +
              (hasText(group.sectionNote) ? estimateNoteHeight(group.sectionNote ?? "", false) : 0) +
              8
          };
        })
        .filter((subSection): subSection is PdfSubSectionGroup => Boolean(subSection));
      if (!hasText(section.name) || (items.length === 0 && subSections.length === 0 && !hasText(section.sectionNote))) return undefined;
      const group: PdfSectionGroup = {
        sectionId: section.id,
        title: normalizeText(section.name),
        items,
        subSections,
        sectionNote: normalizeText(section.sectionNote),
        estimatedHeight: 0
      };
      return { ...group, estimatedHeight: estimateSectionHeight(group) };
    })
    .filter((section): section is PdfSectionGroup => Boolean(section));

const cloneSectionWithItems = (section: PdfSectionGroup, items: PdfFoodItemLine[]): PdfSectionGroup => {
  const next = { ...section, items, subSections: items.length === section.items.length ? section.subSections : [], sectionNote: items.length === section.items.length ? section.sectionNote : "" };
  return { ...next, estimatedHeight: estimateSectionHeight(next) };
};

const sectionToBlocks = (section: PdfSectionGroup, menuId: string): PdfBlock[] => [
  { kind: "section", text: section.title, sectionId: section.sectionId, menuId },
  ...section.items.map((item) => ({
    kind: "item" as const,
    text: item.displayText,
    sectionId: section.sectionId,
    menuId
  })),
  ...(section.subSections ?? []).flatMap((subSection) => [
    { kind: "section" as const, text: subSection.title, sectionId: subSection.sectionId, menuId },
    ...subSection.items.map((item) => ({ kind: "item" as const, text: item.displayText, sectionId: subSection.sectionId, menuId })),
    ...(hasText(subSection.sectionNote) ? [{ kind: "note" as const, text: subSection.sectionNote ?? "", sectionId: subSection.sectionId, menuId }] : [])
  ]),
  ...(hasText(section.sectionNote) ? [{ kind: "note" as const, text: section.sectionNote ?? "", sectionId: section.sectionId, menuId }] : [])
];

const menuBlocks = (content: PdfMenuContent): PdfBlock[] => [
  { kind: "identity", text: content.companyIdentity, menuId: content.menuId },
  { kind: "heading", text: `${content.mealName}${content.continued ? " (continued)" : ""}`, menuId: content.menuId },
  {
    kind: "meta",
    text: [content.menuDate, content.menuTime, content.guestCount, content.serviceNote]
      .filter(Boolean)
      .join(" | "),
    menuId: content.menuId
  },
  ...content.sections.flatMap((section) => sectionToBlocks(section, content.menuId)),
  ...(hasText(content.menuNotes) ? [{ kind: "note" as const, text: content.menuNotes ?? "", menuId: content.menuId }] : [])
].filter((block) => hasText(block.text));

const makePage = (
  menu: EventMenu,
  profile: CompanyProfile,
  frame: PdfPageFrame,
  pageNumber: number,
  pageIndex: number,
  sections: PdfSectionGroup[],
  menuNotes: string,
  layout: PdfPage["layout"]
): PdfPage => {
  const content: PdfMenuContent = {
    menuId: menu.id,
    mealName: normalizeText(menu.mealName) || "Menu",
    continued: pageIndex > 0,
    menuDate: displayDate(menu.menuDate),
    menuTime: normalizeText(menu.menuTime),
    guestCount: formatGuestCount(menu.guestCount),
    serviceNote: normalizeText(menu.serviceNote),
    companyName: normalizeText(profile.companyName) || "Company",
    companySubline: personContactLine(profile),
    companyIdentity: [profile.companyName, companyContactLine(profile)].filter(Boolean).join(" | "),
    sections,
    menuNotes
  };

  return {
    id: `${menu.id}-page-${pageIndex + 1}`,
    pageNumber,
    type: "menu",
    title: content.mealName,
    subtitle: content.menuDate,
    menuId: menu.id,
    blocks: menuBlocks(content),
    layout,
    frame,
    menu: content
  };
};

export const menuHasVisibleContent = (menu: EventMenu): boolean =>
  hasText(menu.mealName) &&
  menu.sections.some(
    (section) =>
      hasText(section.name) &&
      (section.items.some((item) => hasText(item.name)) || (section.subSections ?? []).some((subSection) => hasText(subSection.name) && subSection.items.some((item) => hasText(item.name))))
  );

export const paginateMenu = (menu: EventMenu, profile: CompanyProfile, frame: PdfPageFrame, startPage: number): PdfPage[] => {
  const totalItems = menu.sections.reduce(
    (count, section) => count + section.items.filter((item) => hasText(item.name)).length + (section.subSections ?? []).reduce((subCount, subSection) => subCount + subSection.items.filter((item) => hasText(item.name)).length, 0),
    0
  );
  const visibleSectionCount = menu.sections.filter(
    (section) =>
      hasText(section.name) &&
      (section.items.some((item) => hasText(item.name)) || (section.subSections ?? []).some((subSection) => hasText(subSection.name) && subSection.items.some((item) => hasText(item.name))))
  ).length;
  const shouldUseTwoColumns = visibleSectionCount > 1 || totalItems > SINGLE_COLUMN_ITEM_THRESHOLD;
  const layout: PdfPage["layout"] = shouldUseTwoColumns ? "two-column" : "single-column";
  const sections = buildSections(menu, shouldUseTwoColumns);
  if (!sections.length) return [];

  const pageCapacity = PAGE_BODY_HEIGHT - MENU_HEADER_HEIGHT;
  const pages: PdfPage[] = [];
  let pageSections: PdfSectionGroup[] = [];
  let remaining = shouldUseTwoColumns ? pageCapacity * 2 : pageCapacity;
  const flush = (menuNotes = "") => {
    if (!pageSections.length && !hasText(menuNotes)) return;
    pages.push(makePage(menu, profile, frame, startPage + pages.length, pages.length, pageSections, menuNotes, layout));
    pageSections = [];
    remaining = shouldUseTwoColumns ? pageCapacity * 2 : pageCapacity;
  };

  sections.forEach((section) => {
    if (section.estimatedHeight <= remaining || pageSections.length === 0) {
      if (section.estimatedHeight <= remaining) {
        pageSections.push(section);
        remaining -= section.estimatedHeight;
        return;
      }

      if (section.items.length === 0) {
        pageSections.push(section);
        flush();
        return;
      }

      let currentItems: PdfFoodItemLine[] = [];
      let currentHeight = SECTION_HEADING_HEIGHT + SECTION_GAP;
      section.items.forEach((item) => {
        const itemHeight = item.wrappedLines.length * ITEM_LINE_HEIGHT + ITEM_GAP;
        if (currentItems.length >= 2 && currentHeight + itemHeight > remaining) {
          pageSections.push(cloneSectionWithItems(section, currentItems));
          flush();
          currentItems = [];
          currentHeight = SECTION_HEADING_HEIGHT + SECTION_GAP;
        }
        currentItems.push(item);
        currentHeight += itemHeight;
      });
      if (currentItems.length) {
        const partial = cloneSectionWithItems(section, currentItems);
        pageSections.push(partial);
        remaining -= partial.estimatedHeight;
      }
      return;
    }

    flush();
    pageSections.push(section);
    remaining -= section.estimatedHeight;
  });

  const notes = normalizeText(menu.notes);
  if (notes) {
    const noteHeight = estimateNoteHeight(notes, twoColumn);
    if (noteHeight > remaining && pageSections.length > 0) flush();
    flush(notes);
  } else {
    flush();
  }

  return pages;
};
