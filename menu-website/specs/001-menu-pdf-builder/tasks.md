# Tasks: Menu PDF Builder

**Input**: Design documents from `specs/001-menu-pdf-builder/`  
**Prerequisites**: [plan.md](./plan.md), [spec.md](./spec.md), [research.md](./research.md), [data-model.md](./data-model.md), [contracts/](./contracts/), [quickstart.md](./quickstart.md)

**Tests**: Removed by request. Validation is manual only.

**Organization**: Tasks are grouped by user story so each story can be implemented and checked independently after the shared foundation is complete.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel because it touches different files and does not depend on incomplete tasks.
- **[Story]**: User story label for story-phase tasks only.
- Every task includes concrete file paths.

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Initialize the single TypeScript web app and common project scaffolding.

- [X] T001 Initialize package metadata and scripts for dev and build in package.json
- [X] T002 Configure TypeScript compiler options and path aliases in tsconfig.json
- [X] T003 Configure Vite app entry and development server settings in vite.config.ts
- [X] T004 [P] Add HTML app shell with root mount point in index.html
- [X] T005 [P] Remove automated test runner configuration from project root
- [X] T006 [P] Remove browser automation test configuration from project root
- [X] T007 [P] Configure linting and formatting rules in eslint.config.js and .prettierrc
- [X] T008 Create planned source directory structure under src/
- [X] T009 [P] Remove shared test setup and DOM testing utilities

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core domain, persistence, routing, styling, and PDF infrastructure required by every user story.

**Critical**: No user story work should begin until this phase is complete.

- [X] T010 [P] Define shared identifiers, timestamps, result, and validation helper types in src/domain/shared.ts
- [X] T011 [P] Define company profile and contact data types in src/domain/company-profile.ts
- [X] T012 [P] Define event summary, event menu, menu section, food item, booking status, and event booking types in src/domain/booking.ts
- [X] T013 [P] Define template style and watermark option enumerations in src/domain/templates.ts
- [X] T014 [P] Define saved dish and saved common section types in src/domain/food-library.ts
- [X] T015 Define PDF document, page, block, and render-state types in src/domain/pdf-document.ts
- [X] T016 Implement booking factory and cloning utilities in src/domain/booking-factory.ts
- [X] T017 Implement booking validation rules for required cover details, menus, sections, items, and logo watermark fallback in src/domain/booking-validation.ts
- [X] T018 Implement local persistence adapter and schema version handling in src/persistence/local-storage-adapter.ts
- [X] T019 Implement persistence migrations registry in src/persistence/migrations.ts
- [X] T020 Implement booking store interface and local booking store shell in src/persistence/booking-store.ts
- [X] T021 Implement defaults store interface and local defaults store shell in src/persistence/defaults-store.ts
- [X] T022 [P] Create shared form controls and validation message components in src/components/shared/FormField.tsx
- [X] T023 [P] Create icon button, toolbar button, and segmented option controls in src/components/shared/Controls.tsx
- [X] T024 [P] Create modal, empty state, and confirm dialog components in src/components/shared/Overlays.tsx
- [X] T025 [P] Create base responsive layout styles in src/styles/base.css
- [X] T026 [P] Create template and watermark style tokens in src/styles/templates.css
- [X] T027 [P] Create print and PDF preview styles in src/styles/print.css
- [X] T028 Implement app shell, navigation state, and route placeholders in src/app/App.tsx and src/app/routes/index.tsx
- [X] T029 [P] Remove representative test fixtures from src/test/fixtures/bookings.ts
- [X] T030 [P] Remove booking validation unit tests from tests/unit/booking-validation.test.ts
- [X] T031 [P] Remove persistence migration unit tests from tests/unit/persistence-migrations.test.ts

**Checkpoint**: Foundation ready. User story implementation can now proceed.

---

## Phase 3: User Story 1 - Create a Complete Event Menu PDF (Priority: P1)

**Goal**: A user can create a booking with cover details and event menus, preview it, and download one polished English PDF.

**Independent Test**: Create a new booking with cover details, two event menus, grouped dishes, selected template and watermark, preview it, and download a PDF containing the cover page followed by all event menu pages in order.

### Manual Checks for User Story 1

- [X] T032 [P] [US1] Remove cover page component test file tests/component/cover-details.test.tsx
- [X] T033 [P] [US1] Remove event menu component test file tests/component/event-menu-builder.test.tsx
- [X] T034 [P] [US1] Remove PDF document unit test file tests/unit/pdf-document.test.ts
- [X] T035 [P] [US1] Remove pagination unit test file tests/unit/pdf-pagination.test.ts
- [X] T036 [P] [US1] Remove create-preview-download e2e test file tests/e2e/create-menu-pdf.spec.ts

### Implementation for User Story 1

- [X] T037 [US1] Implement cover details form and company/event summary editing in src/components/builder/CoverDetailsForm.tsx
- [X] T038 [US1] Implement event menu editor container in src/components/builder/EventMenuBuilder.tsx
- [X] T039 [P] [US1] Implement menu section editor in src/components/builder/MenuSectionEditor.tsx
- [X] T040 [P] [US1] Implement food item editor in src/components/builder/FoodItemEditor.tsx
- [X] T041 [US1] Implement booking builder page orchestration in src/app/routes/BuilderRoute.tsx
- [X] T042 [US1] Implement template and watermark selection controls in src/components/builder/TemplateWatermarkPicker.tsx
- [X] T043 [US1] Implement canonical PDF layout model conversion from booking data in src/pdf/layout-model.ts
- [X] T044 [US1] Implement deterministic menu pagination for long menus in src/pdf/pagination.ts
- [X] T045 [US1] Implement client-facing preview renderer using the canonical PDF layout in src/components/preview/PdfPreview.tsx
- [X] T046 [US1] Implement PDF generation and download adapter in src/pdf/render-pdf.ts
- [X] T047 [US1] Wire preview and download actions into the builder route in src/app/routes/BuilderRoute.tsx
- [X] T048 [US1] Add validation blocking and visible missing-information messages before download in src/components/builder/DownloadGuard.tsx
- [X] T049 [US1] Apply responsive preview, template, watermark, and print styling in src/styles/templates.css and src/styles/print.css
- [X] T050 [US1] Remove PDF sample artifact expectation test file src/test/pdf-samples/README.md

**Checkpoint**: MVP complete. A complete event menu PDF can be created, previewed, and downloaded independently.

---

## Phase 4: User Story 2 - Reuse Saved Dishes and Sections (Priority: P2)

**Goal**: A user can save dishes and common sections, receive dish suggestions while typing, and insert saved common sections as editable copies.

**Independent Test**: Save dishes and one reusable section, start a new event menu, type part of a dish name, insert a suggestion, insert the saved section, edit inserted content, and confirm the saved library is not unexpectedly mutated.

### Manual Checks for User Story 2

- [X] T051 [P] [US2] Remove food library unit test file tests/unit/food-library.test.ts
- [X] T052 [P] [US2] Remove dish suggestions component test file tests/component/dish-suggestions.test.tsx
- [X] T053 [P] [US2] Remove common section component test file tests/component/common-section-insert.test.tsx
- [X] T054 [P] [US2] Remove saved dish and common section e2e test file tests/e2e/reuse-dishes-sections.spec.ts

### Implementation for User Story 2

- [X] T055 [US2] Implement saved dish and common section library operations in src/domain/food-library-service.ts
- [X] T056 [US2] Implement local food library persistence in src/persistence/food-library-store.ts
- [X] T057 [US2] Implement dish suggestion autocomplete component in src/components/builder/DishSuggestionInput.tsx
- [X] T058 [US2] Integrate dish suggestions into food item editing in src/components/builder/FoodItemEditor.tsx
- [X] T059 [US2] Implement saved dish management panel in src/components/settings/SavedDishesPanel.tsx
- [X] T060 [US2] Implement common section management panel in src/components/settings/CommonSectionsPanel.tsx
- [X] T061 [US2] Implement insert saved common section flow in src/components/builder/CommonSectionPicker.tsx
- [X] T062 [US2] Ensure reused dishes and sections become independent booking copies in src/domain/food-library-service.ts

**Checkpoint**: Saved dishes and reusable sections work independently and speed up menu creation.

---

## Phase 5: User Story 3 - Save, Copy, and Reopen Event Bookings (Priority: P3)

**Goal**: A user can save bookings, reopen old bookings, copy a booking, edit the copy, and download it without changing the original.

**Independent Test**: Save a booking, reopen it from saved menus, duplicate it, change event details in the duplicate, download it, and confirm the original booking remains unchanged.

### Manual Checks for User Story 3

- [X] T063 [P] [US3] Remove booking store unit test file tests/unit/booking-store.test.ts
- [X] T064 [P] [US3] Remove saved menus dashboard component test file tests/component/saved-menus-dashboard.test.tsx
- [X] T065 [P] [US3] Remove saved bookings e2e test file tests/e2e/saved-bookings.spec.ts

### Implementation for User Story 3

- [X] T066 [US3] Complete booking store save, list, get, update, delete, and duplicate operations in src/persistence/booking-store.ts
- [X] T067 [US3] Implement dashboard route with saved bookings and draft listings in src/app/routes/DashboardRoute.tsx
- [X] T068 [US3] Implement saved menu card actions for open, copy, edit, delete, and download in src/components/builder/SavedMenuCard.tsx
- [X] T069 [US3] Wire dashboard navigation to builder editing and copied booking creation in src/app/routes/index.tsx
- [X] T070 [US3] Implement unsaved changes detection and leave confirmation in src/components/builder/UnsavedChangesGuard.tsx
- [X] T071 [US3] Record draft, saved, updated, and downloaded timestamps in src/domain/booking-factory.ts and src/persistence/booking-store.ts

**Checkpoint**: Saved bookings can be reopened and copied without data leakage between original and copied records.

---

## Phase 6: User Story 4 - Manage Defaults and Branding (Priority: P4)

**Goal**: A catering owner can maintain default company details, logo, contact information, footer note, standard categories, saved dishes, and common sections for future bookings.

**Independent Test**: Update company defaults and standard categories, create a new booking, and confirm the new booking starts with the saved defaults and categories available.

### Manual Checks for User Story 4

- [X] T072 [P] [US4] Remove defaults store unit test file tests/unit/defaults-store.test.ts
- [X] T073 [P] [US4] Remove settings defaults component test file tests/component/settings-defaults.test.tsx
- [X] T074 [P] [US4] Remove settings defaults e2e test file tests/e2e/settings-defaults.spec.ts

### Implementation for User Story 4

- [X] T075 [US4] Complete defaults store operations for company profile, footer note, and standard categories in src/persistence/defaults-store.ts
- [X] T076 [US4] Implement settings route container in src/app/routes/SettingsRoute.tsx
- [X] T077 [US4] Implement company branding settings form in src/components/settings/CompanyProfileSettings.tsx
- [X] T078 [US4] Implement logo reference handling and preview in src/components/settings/LogoSettings.tsx
- [X] T079 [US4] Implement standard menu category management in src/components/settings/CategorySettings.tsx
- [X] T080 [US4] Apply saved defaults when creating a new booking in src/domain/booking-factory.ts
- [X] T081 [US4] Ensure cover pages and menu page identity use available default branding in src/pdf/layout-model.ts

**Checkpoint**: Defaults and branding settings are saved and available to future bookings.

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Final quality, accessibility, documentation, and acceptance verification across all completed stories.

- [X] T082 [P] Add accessibility labels, keyboard navigation checks, and focus states across shared controls in src/components/shared/Controls.tsx and src/styles/base.css
- [X] T083 [P] Add responsive layout refinements for mobile builder and preview views in src/styles/base.css and src/styles/print.css
- [X] T084 Remove representative PDF fixture e2e test file tests/e2e/pdf-output.spec.ts
- [X] T085 Add quickstart validation notes and command results to specs/001-menu-pdf-builder/quickstart.md
- [X] T086 [P] Add project README with setup, commands, and feature scope in README.md
- [X] T087 Run no-test validation commands and fix failures in package.json and src/
- [X] T088 Review generated PDF output against specs/001-menu-pdf-builder/contracts/pdf-output-contract.md and record any accepted limitations in specs/001-menu-pdf-builder/quickstart.md

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1: Setup** has no dependencies.
- **Phase 2: Foundational** depends on Phase 1 and blocks all user stories.
- **Phase 3: User Story 1** depends on Phase 2 and is the MVP.
- **Phase 4: User Story 2** depends on Phase 2 and can run after or alongside US1 once shared builder structures exist.
- **Phase 5: User Story 3** depends on Phase 2 and can run after or alongside US1 once booking store contracts are stable.
- **Phase 6: User Story 4** depends on Phase 2 and can run after or alongside US2/US3 once settings route conventions exist.
- **Phase 7: Polish** depends on the desired user stories being complete.

### User Story Dependencies

- **US1 Create a Complete Event Menu PDF**: No dependency on other stories after Phase 2; recommended MVP.
- **US2 Reuse Saved Dishes and Sections**: Depends on food item and section editing foundations from Phase 2; integrates with US1 editor components when available.
- **US3 Save, Copy, and Reopen Event Bookings**: Depends on booking domain and persistence foundations from Phase 2; integrates with US1 download and builder routes when available.
- **US4 Manage Defaults and Branding**: Depends on defaults store foundations from Phase 2; integrates with US1 cover/PDF output and US2 libraries when available.

### Within Each User Story

- Manual checks are listed before implementation notes for traceability.
- Domain and persistence tasks should complete before UI integration tasks in the same story.
- UI tasks should complete before e2e validation is expected to pass.
- Each story checkpoint should be validated before moving to the next priority if working sequentially.

---

## Parallel Opportunities

- Setup tasks T004, T005, T006, T007, and T009 can run in parallel after T001 starts.
- Foundational type/style/component tasks T010 through T014 and T022 through T027 can run in parallel.
- Manual-check cleanup tasks within each user story can run in parallel because they target separate files.
- US2, US3, and US4 can proceed in parallel after Phase 2 if the team coordinates shared files called out in each task.
- Polish tasks T082, T083, and T086 can run in parallel after core UI files exist.

## Parallel Example: User Story 1

```text
Task: T032 Remove cover page component test file tests/component/cover-details.test.tsx
Task: T033 Remove event menu component test file tests/component/event-menu-builder.test.tsx
Task: T034 Remove PDF document unit test file tests/unit/pdf-document.test.ts
Task: T035 Remove pagination unit test file tests/unit/pdf-pagination.test.ts
```

## Parallel Example: User Story 2

```text
Task: T051 Remove food library unit test file tests/unit/food-library.test.ts
Task: T052 Remove dish suggestions component test file tests/component/dish-suggestions.test.tsx
Task: T053 Remove common section component test file tests/component/common-section-insert.test.tsx
```

## Parallel Example: User Story 3

```text
Task: T063 Remove booking store unit test file tests/unit/booking-store.test.ts
Task: T064 Remove saved menus dashboard component test file tests/component/saved-menus-dashboard.test.tsx
Task: T065 Remove saved bookings e2e test file tests/e2e/saved-bookings.spec.ts
```

## Parallel Example: User Story 4

```text
Task: T072 Remove defaults store unit test file tests/unit/defaults-store.test.ts
Task: T073 Remove settings defaults component test file tests/component/settings-defaults.test.tsx
Task: T074 Remove settings defaults e2e test file tests/e2e/settings-defaults.spec.ts
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1 setup.
2. Complete Phase 2 foundation.
3. Complete Phase 3 User Story 1.
4. Validate create-preview-download manually.
5. Demo a PDF containing one cover page and multiple event menus.

### Incremental Delivery

1. Deliver US1 so the core PDF builder works.
2. Add US2 to speed up menu creation with reusable dishes and sections.
3. Add US3 so users can save, copy, and reopen bookings.
4. Add US4 so future bookings can start from saved defaults and branding.
5. Finish polish and full quickstart validation.

### Parallel Team Strategy

1. Complete setup and foundation together.
2. Split by story after Phase 2: US1 builder/PDF, US2 reuse library, US3 saved bookings, US4 settings/defaults.
3. Coordinate tasks touching shared files: src/components/builder/FoodItemEditor.tsx, src/domain/booking-factory.ts, src/pdf/layout-model.ts, and src/app/routes/index.tsx.
4. Merge and validate each story checkpoint before final polish.
