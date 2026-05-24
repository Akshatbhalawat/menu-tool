# Feature Specification: Menu PDF Builder

**Feature Branch**: `001-menu-pdf-builder`  
**Created**: 2026-05-02  
**Status**: Draft  
**Input**: User description: "/Users/akshaakj/Documents/Codex/2026-05-02/files-mentioned-by-the-user-menu/menu-website-basic-specification-revised.md"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Create a Complete Event Menu PDF (Priority: P1)

A catering owner or office assistant opens the public menu builder, enters company and event summary details, adds one or more dated meal or service menus, reviews the combined preview, and downloads one polished English PDF for the full booking.

**Why this priority**: This is the core value of the product: replacing repeated manual menu formatting with a single repeatable workflow that produces a client-ready PDF.

**Independent Test**: Can be fully tested by creating a new booking with cover details, two event menus, grouped dishes, previewing the complete output, and downloading a PDF that includes all entered information in the expected order.

**Acceptance Scenarios**:

1. **Given** a user is on the public menu builder, **When** they enter company details, event details, and at least one event menu, **Then** the system shows a complete preview with a first-page summary followed by the event menu pages.
2. **Given** a complete booking has been previewed, **When** the user downloads the PDF, **Then** the PDF contains the cover page, each event menu, grouped menu items, selected template style, selected watermark option, and no editor controls.
3. **Given** an event menu contains more items than fit on one page, **When** the PDF is generated, **Then** the event menu continues onto another page while preserving readable headings, item grouping, and owner/company identity.

---

### User Story 2 - Reuse Saved Dishes and Sections (Priority: P2)

A user builds menus faster by selecting previously saved dishes, reusing common menu sections, and receiving matching dish suggestions while typing.

**Why this priority**: Reuse reduces data entry time for repeated catering menus and helps staff produce consistent menu wording.

**Independent Test**: Can be fully tested by saving dishes and a reusable section, starting a new event menu, typing part of a dish name, selecting a suggestion, and inserting a saved section with its dishes.

**Acceptance Scenarios**:

1. **Given** saved dishes exist, **When** the user starts typing a dish name, **Then** matching dish suggestions appear and can be inserted into the current menu section.
2. **Given** a common section has been saved with dishes, **When** the user adds that section to an event menu, **Then** the section heading and its dishes are added together and remain editable.
3. **Given** a user edits a reused dish or section inside one booking, **When** the change is saved for that booking, **Then** the booking reflects the change without unexpectedly changing unrelated saved records.

---

### User Story 3 - Save, Copy, and Reopen Event Bookings (Priority: P3)

A user saves complete event menu records, reopens old bookings, copies a previous booking to start a similar new event, edits the copy, and downloads it again.

**Why this priority**: Saved records support real business workflows where menus are revised, reused, and shared again after client discussions.

**Independent Test**: Can be fully tested by saving a booking, reopening it from saved menus, duplicating it, changing event details in the duplicate, and downloading the updated PDF.

**Acceptance Scenarios**:

1. **Given** a booking has been saved, **When** the user opens the saved menus page, **Then** the booking is listed with enough information to identify it.
2. **Given** a saved booking exists, **When** the user copies it, **Then** a separate editable booking is created with the same company details, event details, menus, template, and watermark settings.
3. **Given** the user edits a copied booking, **When** they save and download it, **Then** the copied booking reflects the new details without changing the original booking.

---

### User Story 4 - Manage Defaults and Branding (Priority: P4)

A catering owner maintains default company details, logo, contact information, footer notes, standard menu categories, saved dishes, and common sections so future PDFs start with consistent branding and menu structure.

**Why this priority**: Defaults improve consistency across generated menus and reduce setup work for each new booking.

**Independent Test**: Can be fully tested by updating default company details and menu categories, creating a new booking, and confirming the new booking starts with those defaults available.

**Acceptance Scenarios**:

1. **Given** company defaults have been saved, **When** the user creates a new booking, **Then** the cover page details and menu page identity can use those defaults.
2. **Given** standard categories are saved, **When** the user adds a section to an event menu, **Then** the saved categories are available for quick selection.

### Edge Cases

- A user attempts to preview or download without required cover details or without any event menus.
- A single event menu has a long list of sections and dishes that must continue across multiple pages.
- A booking includes multiple menus on the same date with different times or service names.
- The user chooses no watermark, a logo watermark, or a pattern watermark and the PDF must remain readable.
- A logo or contact field is missing and the PDF must still look professional.
- A saved dish or section name duplicates an existing item.
- A user opens a saved record, makes changes, and leaves before saving.
- A PDF is viewed on a phone screen and printed on paper.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The system MUST allow public access to the menu builder without requiring login for the first version.
- **FR-002**: Users MUST be able to create, edit, save, reopen, copy, and download complete event bookings.
- **FR-003**: Users MUST be able to enter owner/company information including company name, logo, contact details, address, website, and optional footer note.
- **FR-004**: Users MUST be able to enter cover page event details including event name, event date range, total days or timing, approximate members, venue details, and general notes.
- **FR-005**: The generated PDF MUST use a first page as the booking summary and MUST NOT repeat the full venue and general event summary on every event menu page.
- **FR-006**: Users MUST be able to add multiple event menus to one booking, each with menu date, menu time, meal or service name, guest count, service note, menu sections, food items, and menu-specific notes.
- **FR-007**: Users MUST be able to add, edit, reorder, and remove menu sections and food items within each event menu.
- **FR-008**: Event menu pages MUST show light owner/company identity such as logo, company name, contact line, or footer note.
- **FR-009**: The system MUST support flexible menu sections including sweets, savory, beverages, salad, welcome drinks, vegetables, Indian bread, rice or pulao, live counters, stalls, cold counter, other, and notes.
- **FR-010**: Users MUST be able to save common dishes and receive matching saved dish suggestions while typing dish names.
- **FR-011**: Users MUST be able to save and reuse common menu sections with their included dishes.
- **FR-012**: Users MUST be able to choose from professional template styles for classic menus, premium wedding or engagement events, corporate events, simple printing, and festival or special events.
- **FR-013**: Users MUST be able to choose a watermark option from light logo watermark, subtle pattern watermark, or no watermark.
- **FR-014**: Watermarks MUST remain subtle enough that all menu text is easy to read on screen and in print.
- **FR-015**: The system MUST provide a complete preview of the cover page and all event menu pages before download.
- **FR-016**: The downloaded PDF MUST match the reviewed preview in page order, visible content, selected template, selected watermark, and readability.
- **FR-017**: If an event menu does not fit on one page, the PDF MUST continue it onto the next page without losing section headings, food items, or professional formatting.
- **FR-018**: The PDF MUST be readable when shared on mobile and suitable for physical printing.
- **FR-019**: The default PDF output language MUST be English.
- **FR-020**: The system MUST prevent download or clearly identify missing required information when a booking lacks minimum details needed for a useful PDF.
- **FR-021**: Users MUST be able to save menu drafts before final PDF generation.
- **FR-022**: The first version MUST exclude customer approval links, pricing and costing, staff accounts and permissions, bilingual output, automatic translation, spreadsheet import, and mobile app functionality.

### Key Entities

- **Event Booking**: A complete menu PDF record containing company details, event summary, event menus, template choice, watermark choice, draft or saved status, and generated output history.
- **Company Profile**: Reusable owner/company identity details including name, logo, contact information, address, website, and default footer note.
- **Event Summary**: Booking-level event information shown on the cover page, including event name, date range, total timing, approximate members, venue details, and general notes.
- **Event Menu**: A dated meal or service menu within a booking, including date, time, meal or service name, guest count, service note, sections, food items, and menu-specific notes.
- **Menu Section**: A named grouping of food items or notes inside an event menu.
- **Food Item**: A dish or menu entry that can be added manually, suggested while typing, saved, and reused.
- **Template Style**: A selectable professional design style that controls the look of the generated menu.
- **Watermark Option**: A selectable background treatment such as logo watermark, pattern watermark, or no watermark.
- **Saved Common Section**: A reusable section name with a saved set of dishes that can be inserted into event menus.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A user can create a booking with one cover page and at least three event menus, preview it, and download the PDF in under 10 minutes after basic familiarity with the workflow.
- **SC-002**: 95% of generated PDFs in test bookings include the cover page first, followed by all event menus in the order selected by the user.
- **SC-003**: 100% of generated PDFs omit editor controls and include only client-facing menu content.
- **SC-004**: In usability testing, at least 90% of users can add a saved dish suggestion to a menu without assistance.
- **SC-005**: In usability testing, at least 90% of users can copy an old booking and download an edited version without changing the original booking.
- **SC-006**: Long event menus remain readable in 100% of test PDFs containing at least 60 food items across multiple sections.
- **SC-007**: At least 90% of reviewed test PDFs are rated professional and easy to read by catering staff or client reviewers.
- **SC-008**: The preview and downloaded PDF match for page order, visible booking details, menu items, template style, and watermark choice in 100% of acceptance tests.

## Assumptions

- First-version access is public for anyone who can open the website; staff accounts and permissions are future enhancements.
- Saved records, dishes, common sections, and defaults are available to users of the website and persist between sessions according to the product environment chosen during planning.
- English is the required output language for the first version; Hindi input, bilingual menus, and automatic translation are future enhancements.
- Professional templates and watermark options can start with a focused set that covers the five named styles and three watermark choices.
- Mobile readability and print suitability are required for the PDF output, while a dedicated mobile app is outside the first-version scope.
- WhatsApp sharing can be handled by users downloading the PDF and sharing it manually; a direct WhatsApp sharing button is a future enhancement.
