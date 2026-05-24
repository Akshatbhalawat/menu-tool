import type { PdfCoverContent, PdfDocument, PdfMenuContent, PdfPage, PdfPageFrame, PdfSectionGroup } from "@/domain/pdf-document";
import { hasText } from "@/domain/shared";

const PAGE = {
  width: 595,
  height: 842,
  margin: 48,
  inner: 36,
  footerY: 802
};

const MENU_COLUMN_HEIGHT = 518;

export const pdfDocumentToText = (document: PdfDocument): string =>
  document.pages
    .map((page) => [`Page ${page.pageNumber}: ${page.title}`, ...page.blocks.map((block) => block.text)].join("\n"))
    .join("\n\n");

const pdfSafe = (value: string): string =>
  value
    .replace(/\u2022/g, "\\200")
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)")
    .replace(/[^\x09\x0A\x0D\x20-\x7E]/g, "");

const wrapPdfText = (text: string, max = 82): string[] => {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let line = "";
  for (const word of words) {
    if (`${line} ${word}`.trim().length > max) {
      if (line) lines.push(line);
      line = word;
    } else {
      line = `${line} ${word}`.trim();
    }
  }
  if (line) lines.push(line);
  return lines.length ? lines : [""];
};

const createSimplePdf = (document: PdfDocument): string => {
  const objects: string[] = [];
  const addObject = (body: string): number => {
    objects.push(body);
    return objects.length;
  };

  const fontId = addObject("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>");
  const pageIds: number[] = [];

  document.pages.forEach((page) => {
    const commands = ["BT", "/F1 18 Tf", "50 790 Td"];
    const lines = [page.title, ...page.blocks.map((block) => block.text)].flatMap((line) => wrapPdfText(line));
    lines.forEach((line, index) => {
      if (index > 0) commands.push("0 -18 Td");
      commands.push(index === 0 ? "/F1 16 Tf" : "/F1 11 Tf", `(${pdfSafe(line)}) Tj`);
    });
    commands.push("ET");
    const stream = commands.join("\n");
    const contentId = addObject(`<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`);
    const pageId = addObject(
      `<< /Type /Page /Parent 0 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 ${fontId} 0 R >> >> /Contents ${contentId} 0 R >>`
    );
    pageIds.push(pageId);
  });

  const pagesId = addObject(`<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(" ")}] /Count ${pageIds.length} >>`);
  const catalogId = addObject(`<< /Type /Catalog /Pages ${pagesId} 0 R >>`);

  pageIds.forEach((pageId) => {
    objects[pageId - 1] = objects[pageId - 1].replace("/Parent 0 0 R", `/Parent ${pagesId} 0 R`);
  });

  let pdf = "%PDF-1.4\n";
  const offsets = [0];
  objects.forEach((body, index) => {
    offsets.push(pdf.length);
    pdf += `${index + 1} 0 obj\n${body}\nendobj\n`;
  });
  const xrefStart = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  offsets.slice(1).forEach((offset) => {
    pdf += `${String(offset).padStart(10, "0")} 00000 n \n`;
  });
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root ${catalogId} 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;
  return pdf;
};

type JsPdfLike = {
  addPage: () => void;
  addImage: (...args: unknown[]) => void;
  line: (x1: number, y1: number, x2: number, y2: number) => void;
  output: (type: "blob") => Blob;
  rect: (x: number, y: number, w: number, h: number, style?: string) => void;
  roundedRect?: (x: number, y: number, w: number, h: number, rx: number, ry: number, style?: string) => void;
  setDrawColor: (...args: unknown[]) => void;
  setFillColor: (...args: unknown[]) => void;
  setFont: (name: string, style?: string) => void;
  setFontSize: (size: number) => void;
  setGState?: (state: unknown) => void;
  setLineWidth: (width: number) => void;
  setTextColor: (...args: unknown[]) => void;
  splitTextToSize: (text: string, size: number) => string[];
  text: (text: string | string[], x: number, y: number, options?: Record<string, unknown>) => void;
};

const setColor = (pdf: JsPdfLike, kind: "draw" | "fill" | "text", color: string) => {
  if (kind === "draw") pdf.setDrawColor(color);
  if (kind === "fill") pdf.setFillColor(color);
  if (kind === "text") pdf.setTextColor(color);
};

const darkenHexColor = (color: string, amount = 0.14): string => {
  if (!/^#[0-9a-f]{6}$/i.test(color)) return color;
  const channels = [1, 3, 5].map((index) => Math.max(0, Math.round(parseInt(color.slice(index, index + 2), 16) * (1 - amount))));
  return `#${channels.map((channel) => channel.toString(16).padStart(2, "0")).join("")}`;
};

const withOpacity = (pdf: JsPdfLike, opacity: number, draw: () => void) => {
  const ctor = (pdf as unknown as { GState?: new (state: { opacity: number }) => unknown }).GState;
  if (pdf.setGState && ctor) {
    pdf.setGState(new ctor({ opacity }));
    draw();
    pdf.setGState(new ctor({ opacity: 1 }));
    return;
  }
  draw();
};

const imageFormat = (value: string): "PNG" | "JPEG" => (value.startsWith("data:image/jpeg") || value.startsWith("data:image/jpg") ? "JPEG" : "PNG");

const drawBullet = (pdf: JsPdfLike, x: number, y: number) => {
  pdf.text("\u2022", x, y);
};

const drawWatermark = (pdf: JsPdfLike, frame: PdfPageFrame) => {
  if (frame.watermarkOption === "none") return;
  if ((frame.watermarkOption === "image-watermark" || frame.watermarkOption === "logo-watermark") && frame.watermarkImage) {
    try {
      withOpacity(pdf, 0.07, () => pdf.addImage(frame.watermarkImage ?? "", imageFormat(frame.watermarkImage ?? ""), 208, 300, 180, 180));
      return;
    } catch {
      // Fall through to text watermark if an image URL cannot be embedded by jsPDF.
    }
  }

  if (frame.watermarkOption === "pattern-watermark") {
    setColor(pdf, "draw", "#eadfce");
    pdf.setLineWidth(0.5);
    for (let y = 150; y < 720; y += 64) {
      pdf.line(92, y, 503, y + 80);
    }
    return;
  }

  const text = frame.watermarkText || "MENU";
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(48);
  setColor(pdf, "text", "#eadfce");
  pdf.text(text.slice(0, 28).toUpperCase(), PAGE.width / 2, 430, { align: "center", angle: -18 });
};

const drawBorder = (pdf: JsPdfLike, frame: PdfPageFrame) => {
  if (frame.borderStyle === "none") return;
  setColor(pdf, "draw", frame.borderStyle === "simple-print" ? "#222222" : frame.eventTitleColor);
  pdf.setLineWidth(frame.borderStyle === "simple-print" ? 0.55 : 0.65);
  pdf.rect(PAGE.inner, PAGE.inner, PAGE.width - PAGE.inner * 2, PAGE.height - PAGE.inner * 2);
};

const drawFrame = (pdf: JsPdfLike, page: PdfPage, document: PdfDocument) => {
  const frame = page.frame;
  setColor(pdf, "fill", frame.backgroundColor);
  pdf.rect(0, 0, PAGE.width, PAGE.height, "F");
  drawWatermark(pdf, frame);
  drawBorder(pdf, frame);
  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(9);
  setColor(pdf, "text", "#6f6a60");
  pdf.text(`${document.title} | Page ${page.pageNumber}`, PAGE.width / 2, PAGE.footerY, { align: "center" });
};

const drawMultiline = (pdf: JsPdfLike, text: string, x: number, y: number, width: number, lineHeight: number): number => {
  const lines = pdf.splitTextToSize(text, width);
  pdf.text(lines, x, y);
  return y + lines.length * lineHeight;
};

const drawCenteredMultiline = (pdf: JsPdfLike, text: string, x: number, y: number, width: number, lineHeight: number): number => {
  const lines = pdf.splitTextToSize(text, width);
  pdf.text(lines, x, y, { align: "center" });
  return y + lines.length * lineHeight;
};

const renderCoverPage = (pdf: JsPdfLike, page: PdfPage) => {
  const cover = page.cover as PdfCoverContent;
  const frame = page.frame;
  let y = 88;

  pdf.setFont("times", "bold");
  pdf.setFontSize(28);
  setColor(pdf, "text", darkenHexColor(frame.eventTitleColor));
  y = drawCenteredMultiline(pdf, cover.companyName, PAGE.width / 2, y, 430, 34);

  if (cover.phone || cover.personName) {
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(10);
    setColor(pdf, "text", "#4d433a");
    const contactParts = [cover.personName, cover.phone].filter(Boolean);
    pdf.text(contactParts.join("  |  "), PAGE.width / 2, y + 10, { align: "center" });
    y += 18;
  }

  setColor(pdf, "draw", frame.eventTitleColor);
  pdf.setLineWidth(0.7);
  pdf.line(112, y + 12, PAGE.width - 112, y + 12);
  y += 72;

  if (cover.logo) {
    try {
      pdf.addImage(cover.logo, imageFormat(cover.logo), PAGE.width / 2 - 34, y - 44, 68, 68);
      y += 42;
    } catch {
      y += 2;
    }
  }

  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(20);
  setColor(pdf, "text", darkenHexColor(frame.eventTitleColor));
  pdf.text(cover.eventName, PAGE.width / 2, y, { align: "center" });
  y += 18;
  y += 12;

  const boxWidth = 216;
  const boxHeight = 62;
  cover.details.forEach((detail, index) => {
    const col = index % 2;
    const row = Math.floor(index / 2);
    const x = PAGE.margin + col * (boxWidth + 28);
    const boxY = y + row * (boxHeight + 16);
    setColor(pdf, "draw", "#d7c3a4");
    setColor(pdf, "fill", "#fffdf8");
    pdf.setLineWidth(0.45);
    if (pdf.roundedRect) {
      pdf.roundedRect(x, boxY, boxWidth, boxHeight, 6, 6, "FD");
    } else {
      pdf.rect(x, boxY, boxWidth, boxHeight, "FD");
    }
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(9);
    setColor(pdf, "text", frame.sectionTitleColor);
    pdf.text(detail.label.toUpperCase(), x + 14, boxY + 19);
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(11);
    setColor(pdf, "text", "#1f1915");
    pdf.text(pdf.splitTextToSize(detail.value, boxWidth - 28), x + 14, boxY + 38);
  });

  y += Math.ceil(cover.details.length / 2) * (boxHeight + 16) + 22;

  if (cover.notes) {
    setColor(pdf, "draw", "#d7c3a4");
    pdf.setLineWidth(0.45);
    pdf.line(PAGE.margin, Math.max(y, 640), PAGE.width - PAGE.margin, Math.max(y, 640));
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(10);
    setColor(pdf, "text", frame.sectionTitleColor);
    pdf.text("NOTES", PAGE.margin, Math.max(y, 640) + 22);
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(10);
    setColor(pdf, "text", "#2b221c");
    drawMultiline(pdf, cover.notes, PAGE.margin, Math.max(y, 640) + 40, PAGE.width - PAGE.margin * 2, 13);
  }
};

const renderSection = (pdf: JsPdfLike, section: PdfSectionGroup, x: number, y: number, width: number, frame: PdfPageFrame): number => {
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(12);
  setColor(pdf, "text", frame.sectionTitleColor);
  pdf.text(section.title.toUpperCase(), x, y);
  setColor(pdf, "draw", "#d7c3a4");
  pdf.setLineWidth(0.35);
  pdf.line(x, y + 5, x + width, y + 5);
  y += 18;

  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(11);
  setColor(pdf, "text", "#1f1915");
  section.items.forEach((item) => {
    drawBullet(pdf, x, y);
    y = drawMultiline(pdf, item.displayText, x + 12, y, width - 12, 13.5) + 3;
  });

  (section.subSections ?? []).forEach((subSection) => {
    y += 5;
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(10.5);
    setColor(pdf, "text", darkenHexColor(frame.eventTitleColor));
    pdf.text(subSection.title, x + 10, y);
    y += 13;
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(11);
    setColor(pdf, "text", "#1f1915");
    subSection.items.forEach((item) => {
      drawBullet(pdf, x + 10, y);
      y = drawMultiline(pdf, item.displayText, x + 22, y, width - 22, 13.5) + 3;
    });
    if (hasText(subSection.sectionNote)) {
      pdf.setFont("helvetica", "italic");
      pdf.setFontSize(10);
      setColor(pdf, "text", "#4d433a");
      y = drawMultiline(pdf, subSection.sectionNote ?? "", x + 10, y + 4, width - 10, 12);
    }
  });

  if (hasText(section.sectionNote)) {
    pdf.setFont("helvetica", "italic");
    pdf.setFontSize(10);
    setColor(pdf, "text", "#4d433a");
    y = drawMultiline(pdf, section.sectionNote ?? "", x, y + 4, width, 12);
  }

  return y + 10;
};

const renderMenuHeader = (pdf: JsPdfLike, menu: PdfMenuContent, page: PdfPage) => {
  const frame = page.frame;

  pdf.setFont("times", "bold");
  pdf.setFontSize(22);
  setColor(pdf, "text", darkenHexColor(frame.eventTitleColor));
  pdf.text(menu.companyName || "Company", PAGE.margin, 82);

  if (menu.companySubline) {
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(10);
    setColor(pdf, "text", "#4d433a");
    pdf.text(pdf.splitTextToSize(menu.companySubline, 260), PAGE.margin, 100);
  }

  pdf.setFont("times", "bold");
  pdf.setFontSize(20);
  setColor(pdf, "text", darkenHexColor(frame.eventTitleColor));
  pdf.text(`${menu.mealName}${menu.continued ? " (continued)" : ""}`, PAGE.width - PAGE.margin, 78, { align: "right" });
  const meta = [menu.menuDate, menu.menuTime, menu.guestCount, menu.serviceNote].filter(Boolean).join("  |  ");
  if (meta) {
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(9);
    setColor(pdf, "text", "#4a3a2d");
    pdf.text(pdf.splitTextToSize(meta, 230), PAGE.width - PAGE.margin, 98, { align: "right" });
  }

  setColor(pdf, "draw", frame.eventTitleColor);
  pdf.setLineWidth(0.85);
  pdf.line(PAGE.margin, 122, PAGE.width - PAGE.margin, 122);

  const chips = [menu.guestCount, menu.menuTime, menu.serviceNote].filter(Boolean);
  let chipX = PAGE.margin;
  const chipY = 146;
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(10);
  chips.forEach((chip) => {
    const width = Math.min((pdf as JsPdfLike & { getTextWidth?: (text: string) => number }).getTextWidth?.(chip) ?? chip.length * 5.2, 450) + 20;
    setColor(pdf, "fill", "#fffdf8");
    setColor(pdf, "draw", "#d7c3a4");
    pdf.setLineWidth(0.45);
    if (pdf.roundedRect) pdf.roundedRect(chipX, chipY - 13, width, 20, 10, 10, "FD");
    else pdf.rect(chipX, chipY - 13, width, 20, "FD");
    setColor(pdf, "text", "#4a3524");
    pdf.text(chip, chipX + 10, chipY);
    chipX += width + 8;
  });
};

const renderMenuPage = (pdf: JsPdfLike, page: PdfPage) => {
  const menu = page.menu as PdfMenuContent;
  renderMenuHeader(pdf, menu, page);
  const columns = page.layout === "two-column" ? 2 : 1;
  const gap = 30;
  const width = columns === 2 ? (PAGE.width - PAGE.margin * 2 - gap) / 2 : PAGE.width - PAGE.margin * 2;
  const xPositions = columns === 2 ? [PAGE.margin, PAGE.margin + width + gap] : [PAGE.margin];
  const yPositions = [178, 178];

  let activeColumn = 0;
  let activeColumnHeight = 0;
  menu.sections.forEach((section, index) => {
    if (columns === 2 && activeColumn === 0 && index > 0 && activeColumnHeight + section.estimatedHeight > MENU_COLUMN_HEIGHT) {
      activeColumn = 1;
      activeColumnHeight = 0;
    }
    const column = columns === 1 ? 0 : activeColumn;
    const x = xPositions[column];
    const y = yPositions[column];
    yPositions[column] = renderSection(pdf, section, x, y, width, page.frame);
    activeColumnHeight += section.estimatedHeight;
  });

  if (menu.menuNotes) {
    const y = Math.max(...yPositions) + 10;
    pdf.setFont("helvetica", "italic");
    pdf.setFontSize(9);
    setColor(pdf, "text", "#3b3028");
    setColor(pdf, "draw", "#d7c3a4");
    pdf.setLineWidth(0.45);
    pdf.line(PAGE.margin, y, PAGE.width - PAGE.margin, y);
    drawMultiline(pdf, menu.menuNotes, PAGE.margin, y + 18, PAGE.width - PAGE.margin * 2, 12);
  }
};

export const createPdfBlob = async (pdfDocument: PdfDocument): Promise<Blob> => {
  try {
    const { jsPDF } = await import("jspdf");
    const pdf = new jsPDF({ unit: "pt", format: "a4" }) as JsPdfLike;
    pdfDocument.pages.forEach((page, pageIndex) => {
      if (pageIndex > 0) pdf.addPage();
      drawFrame(pdf, page, pdfDocument);
      if (page.type === "cover") renderCoverPage(pdf, page);
      if (page.type === "menu") renderMenuPage(pdf, page);
    });
    return pdf.output("blob");
  } catch {
    return new Blob([createSimplePdf(pdfDocument)], { type: "application/pdf" });
  }
};

export const downloadPdfDocument = async (pdfDocument: PdfDocument): Promise<void> => {
  const fileName = `${pdfDocument.title || "event-menu"}.pdf`.replace(/[^a-z0-9.-]+/gi, "-").toLowerCase();
  const blob = await createPdfBlob(pdfDocument);
  const url = URL.createObjectURL(blob);
  const link = globalThis.document.createElement("a");
  link.href = url;
  link.download = fileName;
  link.click();
  URL.revokeObjectURL(url);
};
