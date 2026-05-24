# Tasks: PDF Output Format

**Input**: Design documents from `specs/002-pdf-output-format/`
**Prerequisites**: [plan.md](./plan.md), [spec.md](./spec.md), [research.md](./research.md), [data-model.md](./data-model.md), [contracts/](./contracts/), [quickstart.md](./quickstart.md)

**Tests**: Formal TDD tasks are not generated because the feature specification did not explicitly request TDD. Verification tasks are included in the final phase and should be run after each story checkpoint where practical.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel because it touches different files and has no dependency on an incomplete task.
- **[Story]**: User story label, used only in user story phases.
- Every task includes an exact file path.

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Confirm the existing app surface and capture fixture expectations before modifying PDF behavior.

- [x] T001 Review the current PDF generation flow in `src/domain/pdf-document.ts`, `src/pdf/layout-model.ts`, `src/pdf/pagination.ts`, `src/pdf/render-pdf.ts`, and `src/components/preview/PdfPreview.tsx`
- [x] T002 [P] Create a fixture checklist for short, three-menu, long-menu, missing-optional-fields, template, and watermark cases in `specs/002-pdf-output-format/fixture-checklist.md`
- [x] T003 [P] Record available visual reference paths and missing original sample PDF note in `specs/002-pdf-output-format/quickstart.md`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Build the shared data and layout foundation used by preview and download.

**CRITICAL**: No user story work should begin until this phase is complete.

- [x] T004 Extend template, border, color, and image-watermark option types in `src/domain/templates.ts`
- [x] T005 Extend booking-level PDF style and watermark fields in `src/domain/booking.ts`
- [x] T006 Update default booking/style values for new PDF styling fields in `src/domain/booking-factory.ts`
- [x] T007 Update local persistence migration/default handling for new PDF styling fields in `src/persistence/migrations.ts`
- [x] T008 Expand planned PDF document, page, frame, section group, food item line, style preference, and watermark preference types in `src/domain/pdf-document.ts`
- [x] T009 Refactor shared PDF layout constants, spacing, page boxes, text metrics, and style resolution helpers in `src/pdf/layout-model.ts`
- [x] T010 Update download validation for missing required menu content, unreadable color choices, and invalid image watermark state in `src/domain/booking-validation.ts`

**Checkpoint**: The app has a shared PDF data model and validation foundation ready for story implementation.

---

## Phase 3: User Story 1 - Generate a Professional Combined Menu PDF (Priority: P1) MVP

**Goal**: Download one polished, client-ready combined PDF with a designed cover page followed by event menus in order.

**Independent Test**: Create a booking with company details, cover details, and at least three event menus, download the PDF, and verify page 1 is a designed cover page followed by the first, second, and third event menus in order.

### Implementation for User Story 1

- [x] T011 [US1] Build a cover page planning function that emits event name, company identity, contact details, event details, venue summary, and bottom/end notes in `src/pdf/layout-model.ts`
- [x] T012 [US1] Update `buildPdfDocument` to create one cover page first and preserve non-empty event menu order in `src/pdf/layout-model.ts`
- [x] T013 [US1] Implement reusable PDF page frame rendering with background, safe content bounds, and subtle footer area in `src/pdf/render-pdf.ts`
- [x] T014 [US1] Implement `renderCoverPage` with professional event summary blocks, centered company identity, and no repeated company name in `src/pdf/render-pdf.ts`
- [x] T015 [US1] Update PDF filename/title generation for client-ready combined documents in `src/pdf/render-pdf.ts`
- [x] T016 [US1] Ensure `PdfPreview` uses the same generated PDF blob as download without alternate layout logic in `src/components/preview/PdfPreview.tsx`
- [ ] T017 [US1] Verify the US1 cover-first combined PDF flow against `specs/002-pdf-output-format/contracts/pdf-output-contract.md`

**Checkpoint**: User Story 1 is independently complete and demoable as the MVP.

---

## Phase 4: User Story 2 - Read Event Menus With Strong Visual Hierarchy (Priority: P1)

**Goal**: Event menu pages read like professional menus with clear headers, metadata, section headings, item lists, notes, and page numbers.

**Independent Test**: Create short, medium, and long event menus, then verify preview and downloaded PDF show clear menu headers, strong section headings, readable item lists, and subtle footers without full event or venue repetition.

### Implementation for User Story 2

- [x] T018 [US2] Replace flat menu blocks with planned menu page sections, item lines, menu metadata, and end notes in `src/pdf/layout-model.ts`
- [x] T019 [US2] Remove full venue/event summary repetition from event menu page planning in `src/pdf/layout-model.ts`
- [x] T020 [US2] Implement `renderMenuPage` with small company identity, meal/service title, date/time/guest/service metadata, and footer page number in `src/pdf/render-pdf.ts`
- [x] T021 [US2] Render section headings with stronger hierarchy than food items in `src/pdf/render-pdf.ts`
- [x] T022 [US2] Render food items as clean bullet lists with wrapping that preserves item boundaries in `src/pdf/render-pdf.ts`
- [x] T023 [US2] Place menu-specific notes after all sections/items for each event menu in `src/pdf/layout-model.ts`

**Checkpoint**: User Story 2 is independently complete and event pages are visually readable.

---

## Phase 5: User Story 3 - Apply Visible PDF Styling Choices (Priority: P2)

**Goal**: Users can apply visible, readable PDF styling choices for title color, section color, background, border, template, and watermark.

**Independent Test**: Select each template, border option, and watermark option, then confirm preview and downloaded PDF visibly reflect the choices while remaining readable.

### Implementation for User Story 3

- [x] T024 [US3] Add event title color, section title color, background color, border style, and image watermark controls to `src/components/builder/TemplateWatermarkPicker.tsx`
- [x] T025 [US3] Add professional preset values and custom color normalization for PDF styling in `src/domain/templates.ts`
- [x] T026 [US3] Add image watermark data handling to booking state updates in `src/app/routes/BuilderRoute.tsx`
- [x] T027 [US3] Persist and restore new style and image watermark fields in `src/persistence/booking-store.ts`
- [x] T028 [US3] Resolve template-derived colors, border defaults, heading treatment, and accent treatment in `src/pdf/layout-model.ts`
- [x] T029 [US3] Render event title color, section title color, background color, and all border styles in `src/pdf/render-pdf.ts`
- [x] T030 [US3] Render logo, pattern, image, and none watermark modes behind content with subtle opacity in `src/pdf/render-pdf.ts`
- [x] T031 [US3] Surface unreadable color or invalid watermark warnings in the builder/download guard in `src/components/builder/DownloadGuard.tsx`

**Checkpoint**: User Story 3 is independently complete and styling choices visibly affect preview and download.

---

## Phase 6: User Story 4 - Avoid Awkward Page Breaks and Empty Pages (Priority: P2)

**Goal**: Long menus paginate cleanly without empty pages, stranded headings, clipped item names, or confusing continuation pages.

**Independent Test**: Create a long event menu with many sections, long item names, and notes, then verify page breaks are based on available space, continuation pages are labeled, headings stay with items where possible, and no empty duplicate pages appear.

### Implementation for User Story 4

- [x] T032 [US4] Replace fixed block-count pagination with available-height pagination in `src/pdf/pagination.ts`
- [x] T033 [US4] Add text wrapping and estimated height calculations for headings, metadata, items, and notes in `src/pdf/pagination.ts`
- [x] T034 [US4] Keep section headings with at least a few items whenever available page space allows in `src/pdf/pagination.ts`
- [x] T035 [US4] Omit empty sections and skip empty or nearly empty event menu pages in `src/pdf/pagination.ts`
- [x] T036 [US4] Add continuation page metadata and `(continued)` meal/service labels in `src/pdf/pagination.ts`
- [x] T037 [US4] Support single-column layout for short/simple menus and two-column layout for larger menus in `src/pdf/layout-model.ts`
- [x] T038 [US4] Ensure continuation pages render the same designed frame, header identity, footer, and watermark as first menu pages in `src/pdf/render-pdf.ts`

**Checkpoint**: User Story 4 is independently complete and long-menu output is clean.

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Validate preview/download parity, documentation, and production readiness across all selected stories.

- [x] T039 [P] Update manual verification notes for all fixtures in `specs/002-pdf-output-format/fixture-checklist.md`
- [x] T040 [P] Update PDF output implementation notes in `specs/002-pdf-output-format/quickstart.md`
- [ ] T041 Run the TypeScript production build and record any blockers in `package.json`
- [ ] T042 Run linting and fix PDF-related lint issues in `src/pdf/render-pdf.ts`, `src/pdf/pagination.ts`, and `src/pdf/layout-model.ts`
- [ ] T043 Verify preview/download parity for cover page, page order, templates, colors, borders, watermarks, notes, and no editor UI against `specs/002-pdf-output-format/contracts/preview-download-parity-contract.md`
- [ ] T044 Verify downloaded PDF output against short, three-menu, long-menu, missing-optional-fields, template, and watermark fixture cases in `specs/002-pdf-output-format/fixture-checklist.md`
- [x] T045 Update task completion status as implementation proceeds in `specs/002-pdf-output-format/tasks.md`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 Setup**: No dependencies.
- **Phase 2 Foundational**: Depends on Phase 1; blocks all user stories.
- **Phase 3 US1**: Depends on Phase 2; provides the MVP combined PDF path.
- **Phase 4 US2**: Depends on Phase 2; can run after or alongside US1 once shared model decisions are stable, but final verification should include US1 output.
- **Phase 5 US3**: Depends on Phase 2; integrates with US1/US2 rendering for visible styles.
- **Phase 6 US4**: Depends on Phase 2; integrates with US2 menu page planning and renderer.
- **Phase 7 Polish**: Depends on all implemented user stories selected for delivery.

### User Story Dependencies

- **US1 (P1)**: MVP, no dependency on other stories after foundational work.
- **US2 (P1)**: No dependency on US3/US4, but shares renderer/model files with US1.
- **US3 (P2)**: Depends on foundational style fields and benefits from US1/US2 renderer surfaces.
- **US4 (P2)**: Depends on foundational planned page model and benefits from US2 section/item planning.

### Parallel Opportunities

- T002 and T003 can run in parallel during setup.
- T004, T005, T008, and T009 touch separate type/layout areas but should be reconciled before T010.
- T024 and T025 can begin in parallel after foundational model fields are agreed.
- T039 and T040 can run in parallel during polish.
- Different user stories can be implemented in parallel by separate workers only if ownership of shared files is coordinated, especially `src/pdf/layout-model.ts` and `src/pdf/render-pdf.ts`.

---

## Parallel Example: User Story 3

```text
Task: "T024 [US3] Add event title color, section title color, background color, border style, and image watermark controls to src/components/builder/TemplateWatermarkPicker.tsx"
Task: "T025 [US3] Add professional preset values and custom color normalization for PDF styling in src/domain/templates.ts"
Task: "T027 [US3] Persist and restore new style and image watermark fields in src/persistence/booking-store.ts"
```

## Parallel Example: Polish

```text
Task: "T039 Update manual verification notes for all fixtures in specs/002-pdf-output-format/fixture-checklist.md"
Task: "T040 Update PDF output implementation notes in specs/002-pdf-output-format/quickstart.md"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1 setup.
2. Complete Phase 2 foundational model and validation work.
3. Complete Phase 3 User Story 1.
4. Validate a cover-first combined PDF with at least three event menus.
5. Stop and demo the MVP before adding styling and pagination enhancements.

### Incremental Delivery

1. Add US1 to establish the professional combined PDF.
2. Add US2 to improve event menu hierarchy.
3. Add US3 to expose visible styling, templates, borders, and watermarks.
4. Add US4 to harden pagination and long-menu behavior.
5. Run Phase 7 verification across all selected stories.

### Ownership Notes

- Coordinate edits to `src/pdf/layout-model.ts`, `src/pdf/pagination.ts`, and `src/pdf/render-pdf.ts`; these are the highest-conflict files.
- Keep scope limited to PDF preview/download behavior and the controls required to drive that output.
- Do not add login, dashboard, saved-menu, dish-library, pricing, translation, customer approval, import, backend, or mobile-app functionality.
