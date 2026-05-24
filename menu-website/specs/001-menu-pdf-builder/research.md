# Research: Menu PDF Builder

## Decision: Single Browser-First Web Application

**Rationale**: The first version is public and does not require login, staff permissions, customer approval, pricing, translation, spreadsheet import, or a mobile app. A single web application keeps the primary create-preview-download workflow simple and lets users begin work immediately.

**Alternatives considered**:

- **Backend web service**: Rejected for v1 because accounts, shared storage, customer links, and permissions are explicitly future enhancements.
- **Desktop app**: Rejected because the spec asks for a website and easy sharing workflows.
- **Mobile app**: Rejected because a mobile app is explicitly listed as a future enhancement.

## Decision: TypeScript-Based Frontend

**Rationale**: The feature has rich structured data, many editable nested entities, template choices, PDF output, and validation rules. TypeScript supports explicit domain models and safer refactoring as the menu builder grows.

**Alternatives considered**:

- **Plain JavaScript**: Simpler at first, but weaker for maintaining nested booking, menu, section, and PDF layout structures.
- **Server-rendered app only**: Adds server dependency without matching v1 accountless/local-first requirements.

## Decision: Component-Based UI with Dedicated Domain and PDF Layers

**Rationale**: The app needs repeated controls for bookings, event menus, sections, food items, settings, previews, and templates. Separating UI components from domain logic and PDF layout keeps the preview/download behavior testable and reduces risk that visual editor changes break generated PDFs.

**Alternatives considered**:

- **One large builder component**: Rejected because it would make nested edit flows, reuse, and PDF parity difficult to test.
- **Separate apps for dashboard, builder, and settings**: Rejected as unnecessary complexity for v1.

## Decision: Browser-Local Persistent Storage for v1

**Rationale**: The spec requires saved menus, drafts, saved dishes, common sections, and defaults, while also stating no login or access restriction for v1. Browser-local persistent storage satisfies same-device reuse without introducing server accounts or permissions.

**Alternatives considered**:

- **Online account-backed storage**: Rejected for v1 because accounts and permissions are future enhancements.
- **Download-only files**: Rejected because the spec requires a dashboard, saved menus, dish suggestions, and reusable sections.
- **Temporary memory only**: Rejected because drafts and saved records must survive sessions.

## Decision: One Canonical Booking Model Drives Both Preview and PDF

**Rationale**: The spec requires preview and downloaded PDF output to match. A shared document/layout model for preview and PDF generation reduces mismatch risk and gives tests a single representation to verify.

**Alternatives considered**:

- **Separate preview and PDF layouts**: Rejected because it increases the chance of mismatched page order, missing details, or inconsistent template/watermark behavior.
- **Screenshot-based PDF only**: Rejected as the only strategy because long-menu pagination and print readability need deterministic checks.

## Decision: Explicit Pagination Rules for Long Menus

**Rationale**: Long event menus are a core edge case. The design must preserve section headings, item grouping, menu title, guest count, and company identity when a menu continues across pages.

**Alternatives considered**:

- **Let browser print layout decide all breaks**: Rejected because it can split headings from items and weaken acceptance-test reliability.
- **Force each menu to one page**: Rejected because the spec requires continuation pages for long menus.

## Decision: Template and Watermark Choices as Controlled Enumerations

**Rationale**: The first version names five template styles and three watermark options. Controlled choices keep the UI simple, make PDF output predictable, and support clear acceptance tests.

**Alternatives considered**:

- **Fully custom design editor**: Rejected because the main goal is to avoid design work each time.
- **Single fixed template**: Rejected because the spec requires multiple professional templates and watermark choices.

## Decision: Layered Test Strategy

**Rationale**: The riskiest areas are nested data editing, reuse behavior, saved/copy workflows, preview/PDF parity, and pagination. Unit tests, component tests, browser workflow tests, and representative PDF artifact checks cover those risks at the right levels.

**Alternatives considered**:

- **Only manual testing**: Rejected because output parity and long-menu pagination can regress easily.
- **Only unit tests**: Rejected because user workflows and generated artifacts need end-to-end verification.
