import type { CSSProperties } from "react";
import type { PdfDocument, PdfMenuContent, PdfPage, PdfSectionGroup } from "@/domain/pdf-document";

const pageClass = (document: PdfDocument, page: PdfPage): string =>
  [
    "pdf-page",
    `template-${document.templateStyle}`,
    page.frame.watermarkOption === "none" ? "watermark-none" : "watermark-on"
  ].join(" ");

type PdfPageStyle = CSSProperties & {
  "--pdf-background-color": string;
  "--pdf-event-title-color": string;
  "--pdf-title-text-color": string;
  "--pdf-section-title-color": string;
};

const darkenHexColor = (color: string, amount = 0.14): string => {
  if (!/^#[0-9a-f]{6}$/i.test(color)) return color;
  const channels = [1, 3, 5].map((index) => Math.max(0, Math.round(parseInt(color.slice(index, index + 2), 16) * (1 - amount))));
  return `#${channels.map((channel) => channel.toString(16).padStart(2, "0")).join("")}`;
};

const pageStyle = (page: PdfPage): PdfPageStyle => ({
  "--pdf-background-color": page.frame.backgroundColor,
  "--pdf-event-title-color": page.frame.borderStyle === "simple-print" ? "#222222" : page.frame.eventTitleColor,
  "--pdf-title-text-color": darkenHexColor(page.frame.borderStyle === "simple-print" ? "#222222" : page.frame.eventTitleColor),
  "--pdf-section-title-color": page.frame.sectionTitleColor
});

function CoverPreview({ page, document }: { page: PdfPage; document: PdfDocument }) {
  const cover = page.cover;
  if (!cover) return null;

  return (
    <article
      className={pageClass(document, page)}
      data-border={page.frame.borderStyle}
      data-watermark={page.frame.watermarkText ?? ""}
      style={pageStyle(page)}
    >
      <div className="pdf-page-frame">
        <header className="pdf-cover-header">
          <h2>{cover.companyName}</h2>
          {(cover.phone || cover.personName) && (
            <div className="pdf-cover-contact-row">
              <span>{cover.personName}</span>
              <b>|</b>
              <span>{cover.phone}</span>
            </div>
          )}
          <div className="pdf-preview-rule" />
          <strong>{cover.eventName}</strong>
        </header>
        <div className="pdf-detail-grid">
          {cover.details.map((detail) => (
            <div className="pdf-detail" key={`${detail.label}-${detail.value}`}>
              <span>{detail.label}</span>
              <b>{detail.value}</b>
            </div>
          ))}
        </div>
        {cover.notes ? <p className="pdf-block-note">{cover.notes}</p> : null}
        <footer>Page {page.pageNumber}</footer>
      </div>
    </article>
  );
}

function SectionPreview({ section }: { section: PdfSectionGroup }) {
  return (
    <section>
      <h3>{section.title}</h3>
      <ul>
        {section.items.map((item) => (
          <li key={item.itemId}>{item.displayText}</li>
        ))}
      </ul>
      {(section.subSections ?? []).map((subSection) => (
        <div className="pdf-subsection" key={subSection.sectionId}>
          <h4>{subSection.title}</h4>
          <ul>
            {subSection.items.map((item) => (
              <li key={item.itemId}>{item.displayText}</li>
            ))}
          </ul>
          {subSection.sectionNote ? <p>{subSection.sectionNote}</p> : null}
        </div>
      ))}
      {section.sectionNote ? <p>{section.sectionNote}</p> : null}
    </section>
  );
}

const PREVIEW_COLUMN_HEIGHT = 518;

const splitSectionLanes = (sections: PdfSectionGroup[]): [PdfSectionGroup[], PdfSectionGroup[]] => {
  const lanes: [PdfSectionGroup[], PdfSectionGroup[]] = [[], []];
  let activeLane = 0;
  let activeHeight = 0;

  sections.forEach((section) => {
    if (activeLane === 0 && lanes[0].length > 0 && activeHeight + section.estimatedHeight > PREVIEW_COLUMN_HEIGHT) {
      activeLane = 1;
      activeHeight = 0;
    }
    lanes[activeLane].push(section);
    activeHeight += section.estimatedHeight;
  });

  return lanes;
};

function MenuPreview({ page, document }: { page: PdfPage; document: PdfDocument }) {
  const menu = page.menu as PdfMenuContent | undefined;
  if (!menu) return null;

  const meta = [menu.menuDate, menu.menuTime, menu.guestCount, menu.serviceNote].filter(Boolean).join(" | ");
  const chips = [menu.guestCount, menu.menuTime, menu.serviceNote].filter(Boolean);
  const twoColumn = page.layout === "two-column";
  const sectionLanes = twoColumn ? splitSectionLanes(menu.sections) : [menu.sections];

  return (
    <article
      className={pageClass(document, page)}
      data-border={page.frame.borderStyle}
      data-watermark={page.frame.watermarkText ?? ""}
      style={pageStyle(page)}
    >
      <div className="pdf-page-frame">
        <header className="pdf-menu-header">
          <div>
            <strong>{menu.companyName}</strong>
            {menu.companySubline ? <p>{menu.companySubline}</p> : null}
          </div>
          <div className="pdf-event-chip">
            <b>
              {menu.mealName}
              {menu.continued ? " (continued)" : ""}
            </b>
            <span>
              {meta}
            </span>
          </div>
        </header>
        <div className="pdf-menu-meta">
          {chips.map((chip) => (
            <span key={chip}>{chip}</span>
          ))}
        </div>
        <div className={`pdf-sections pdf-columns-${twoColumn ? "two" : "one"}`}>
          {sectionLanes.map((lane, laneIndex) => (
            <div className="pdf-section-column" key={`lane-${laneIndex}`}>
              {lane.map((section) => (
                <SectionPreview key={section.sectionId} section={section} />
              ))}
            </div>
          ))}
        </div>
        {menu.menuNotes ? <p className="pdf-block-note">{menu.menuNotes}</p> : null}
        <footer>Page {page.pageNumber}</footer>
      </div>
    </article>
  );
}

export function PdfPreview({ document }: { document: PdfDocument }) {
  return (
    <section className="pdf-preview printable" aria-label="Menu preview">
      {document.pages.map((page) =>
        page.type === "cover" ? (
          <CoverPreview key={page.id} page={page} document={document} />
        ) : (
          <MenuPreview key={page.id} page={page} document={document} />
        )
      )}
    </section>
  );
}
