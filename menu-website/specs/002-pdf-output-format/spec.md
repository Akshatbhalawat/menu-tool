# Feature Specification: PDF Output Format

**Feature Branch**: `002-pdf-output-format`  
**Created**: 2026-05-02  
**Status**: Draft  
**Input**: User description: "Improve only the generated PDF output and PDF preview format for the existing menu website, using the provided PDF output format notes and visual reference sample."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Generate a Professional Combined Menu PDF (Priority: P1)

A catering staff member can download one polished, client-ready event menu PDF that starts with a cover page and then includes every event menu in order, with each event menu beginning on a new page.

**Why this priority**: This is the core user value. The current output is too plain for client sharing, so the feature succeeds only if the downloaded PDF feels designed and professional.

**Independent Test**: Create a booking with company details, event details, and at least three event menus, then download the PDF and verify that it is one combined document with a premium cover page followed by correctly ordered menu pages.

**Acceptance Scenarios**:

1. **Given** a booking with cover details and three event menus, **When** the user downloads the PDF, **Then** the PDF contains a designed cover page followed by the first, second, and third event menu pages in that order.
2. **Given** company details are available, **When** the user views the cover page, **Then** the company identity and contact details appear once in a clean central area without awkward repetition.
3. **Given** event notes are available, **When** the user views the cover page, **Then** general notes appear near the end of the cover page after the main event detail blocks.

---

### User Story 2 - Read Event Menus With Strong Visual Hierarchy (Priority: P1)

A catering staff member can review each event menu page and quickly distinguish the company identity, meal or service name, date, time, guest count, service note, section headings, food items, menu-specific notes, and page number.

**Why this priority**: Event pages carry most of the menu content. They must read like a professional menu rather than a raw list of text.

**Independent Test**: Create event menus with short, medium, and long item lists, then verify that the preview and downloaded PDF show clear headers, elegant titles, strong section headings, readable bullet lists, and subtle footers.

**Acceptance Scenarios**:

1. **Given** an event menu with meal name, date, time, guest count, and service note, **When** the user views its PDF page, **Then** those details appear in a clear header area without repeating the full venue or full event summary.
2. **Given** an event menu with multiple sections and food items, **When** the user views the page, **Then** section headings stand apart from food items and food items are displayed as clean, readable lists.
3. **Given** an event menu includes menu-specific notes, **When** the user views that event's pages, **Then** the notes appear after all sections and items for that event.

---

### User Story 3 - Apply Visible PDF Styling Choices (Priority: P2)

A catering staff member can choose professional styling options so the PDF matches the event tone, including title color, section color, page background, border style, template, and watermark.

**Why this priority**: The existing template and watermark choices do not create a rich enough output. Visible styling controls let staff create a more suitable document for weddings, corporate events, simple print use, and festival menus.

**Independent Test**: Select each available template, border option, and watermark option, then verify that the preview and downloaded PDF visibly reflect the selected choices while preserving readability.

**Acceptance Scenarios**:

1. **Given** the user selects event title color, section title color, and background color, **When** they view the preview and downloaded PDF, **Then** those colors are applied consistently to the relevant PDF elements.
2. **Given** the user selects a border style, **When** they view any cover or menu page, **Then** the border appears consistently and never overlaps readable content.
3. **Given** the user selects a watermark or watermark image, **When** they view the preview and downloaded PDF, **Then** the watermark appears behind content at a subtle opacity and does not interfere with reading.

---

### User Story 4 - Avoid Awkward Page Breaks and Empty Pages (Priority: P2)

A catering staff member can trust that long menus paginate cleanly, without empty duplicate pages, stranded section headings, or confusing continuation pages.

**Why this priority**: Poor pagination directly reduces client confidence and makes otherwise good menu content look unfinished.

**Independent Test**: Create a long event menu with many sections, long food names, and menu notes, then verify that pages break by available space, headings stay with content where possible, continuation pages are identified, and no empty pages are generated.

**Acceptance Scenarios**:

1. **Given** an event menu is too long for one page, **When** the PDF is generated, **Then** the event continues onto another designed page whose heading identifies the meal or service as continued.
2. **Given** a section would otherwise start at the bottom of a page, **When** the PDF is generated, **Then** the section heading stays with at least a few items whenever space allows.
3. **Given** a booking has empty sections or very little content, **When** the PDF is generated, **Then** empty sections and empty duplicate pages are omitted.

### Edge Cases

- Empty or nearly empty event menus should not create blank event pages.
- Empty menu sections should be omitted from the PDF.
- Long food item names should wrap neatly without clipping, overlapping, or pushing nearby text into unreadable positions.
- Long event menus should continue across pages while preserving the selected visual style.
- Missing optional fields, such as logo, menu time, guest count, service note, venue address, or notes, should not leave awkward gaps or raw labels.
- Watermark images with high contrast should be displayed subtly enough to keep text readable.
- Color choices that would make text hard to read should be prevented or clearly warned against before PDF generation.
- Simple print styling should remain readable on plain white paper.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The system MUST generate one combined PDF document for a full event booking.
- **FR-002**: The combined PDF MUST place the cover page first, followed by event menu pages in the same order the user expects from the booking.
- **FR-003**: Each event menu MUST start on a new page.
- **FR-004**: If an event menu continues beyond one page, continuation pages MUST remain visually designed and identify the meal or service as continued.
- **FR-005**: The cover page MUST include available company logo, company or owner name, contact details, event name, event date range, total event timing or number of days, approximate total members, venue name, venue address or city, and general notes.
- **FR-006**: The cover page MUST organize event details into clean information blocks with professional spacing, alignment, and a tasteful border or frame.
- **FR-007**: The cover page MUST avoid repeating the same company or owner name in multiple prominent places.
- **FR-008**: General event notes MUST appear near the end of the cover page after the main event details.
- **FR-009**: Each event menu page MUST include a small company identity, meal or service name, menu date, menu time when available, guest count when available, service note when available, menu sections, food items, menu-specific notes when available, and page number.
- **FR-010**: Event menu pages MUST NOT repeat full venue details, the full event summary, or a large company identity block.
- **FR-011**: The PDF MUST present section headings with stronger visual emphasis than food items.
- **FR-012**: Food items MUST appear as clean, readable lists with wrapping that preserves item boundaries.
- **FR-013**: Larger menus MUST support a two-column layout when it improves readability and fit.
- **FR-014**: Short or simple menus MUST support a single-column layout when that improves readability.
- **FR-015**: The PDF preview MUST match the downloaded PDF in page order, content, colors, borders, watermarks, and major layout decisions.
- **FR-016**: Users MUST be able to choose the event title color used for event titles and main event headings.
- **FR-017**: Users MUST be able to choose the section title color used for menu section headings.
- **FR-018**: Users MUST be able to choose the PDF page background color, including professional presets and a plain white option.
- **FR-019**: Users MUST be able to choose from multiple professional border styles, including no border, thin single border, double border, inner decorative frame, premium wedding border, and simple print border.
- **FR-020**: Users MUST be able to select a watermark mode: logo watermark, pattern watermark, image watermark, or none.
- **FR-021**: Users MUST be able to use an uploaded or selected image as a subtle PDF watermark.
- **FR-022**: Watermarks MUST appear behind content and MUST NOT reduce menu readability.
- **FR-023**: The Classic template MUST create a warm, neutral, professional catering menu appearance.
- **FR-024**: The Premium Wedding template MUST create a more elegant, formal, premium appearance.
- **FR-025**: The Corporate template MUST create a clean, simple, business-like appearance.
- **FR-026**: The Simple Print template MUST prioritize minimal color and high readability.
- **FR-027**: The Festival Special template MUST create a slightly decorative but still professional appearance.
- **FR-028**: Templates MUST visibly affect colors, border style, heading style, and accent treatment without harming readability.
- **FR-029**: The PDF MUST NOT generate empty event pages or duplicated empty continuation pages.
- **FR-030**: The PDF MUST avoid leaving a section heading alone at the bottom of a page whenever enough content is available to move with it.
- **FR-031**: Page breaks MUST be based on available page space and readable layout, not only on a fixed count of food items.
- **FR-032**: Menu-specific notes MUST appear after all sections and items for that event menu.
- **FR-033**: No website buttons, form controls, editor labels, or other editing interface elements MUST appear in the previewed or downloaded PDF.

### Key Entities *(include if feature involves data)*

- **PDF Document**: The complete downloadable event menu packet, containing one cover page and one or more event menu pages.
- **Cover Page**: The opening page that summarizes the company identity, event details, venue details, total members, date range, timing, and general notes.
- **Event Menu Page**: A page for one meal, service, or occasion within the event, including metadata, sections, items, menu notes, and footer page number.
- **Menu Section**: A named grouping of food items, such as Sweets, Beverages, Vegetables, or Indian Bread.
- **Food Item**: A single menu item displayed under a section.
- **PDF Styling Preference**: User-selected visual choices for title colors, section colors, background, border style, and template.
- **Watermark Preference**: User-selected watermark mode and optional image used as subtle page background treatment.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100% of representative bookings with at least one cover page and three event menus generate as one combined PDF in the required page order.
- **SC-002**: In representative long-menu tests, the PDF produces zero empty event pages and zero duplicated empty continuation pages.
- **SC-003**: In representative pagination tests, at least 95% of section headings appear with accompanying items rather than alone at the bottom of a page.
- **SC-004**: Users can identify the event name, company identity, meal or service name, date, section headings, and page number within 5 seconds on each relevant page during review.
- **SC-005**: For every supported template and watermark option, the preview and downloaded PDF match in content, page order, selected colors, border treatment, watermark behavior, and major layout.
- **SC-006**: At least 90% of reviewed sample pages are rated client-ready by stakeholders using a simple pass/fail review against professionalism, readability, and visual hierarchy.
- **SC-007**: A representative booking with a cover page and at least three event menus can be previewed and downloaded in under 10 seconds after the user requests PDF output.

## Assumptions

- The existing menu website already captures the event, company, venue, menu, section, item, note, template, and watermark inputs needed for this feature.
- This feature changes only the PDF preview and downloaded PDF outcome; login, dashboards, saved menus, dish libraries, pricing, translation, customer approval, and broader website workflows remain out of scope.
- The PDF should use English output by default.
- The exact sample PDF path supplied in the request was unavailable at validation time, but a nearby `example-menu-output.pdf` and the referenced visual HTML sample were available as design direction.
- Optional fields may be absent, and the PDF should gracefully close gaps rather than showing empty labels.
- Readability takes precedence over decorative styling whenever colors, borders, templates, or watermarks conflict with clear menu presentation.
