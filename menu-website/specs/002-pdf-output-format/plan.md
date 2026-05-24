# Implementation Plan: PDF Output Format

**Branch**: `001-menu-pdf-builder` | **Date**: 2026-05-02 | **Spec**: [spec.md](./spec.md)  
**Input**: Feature specification from `specs/002-pdf-output-format/spec.md`

**Note**: The Spec Kit setup script reports the current Git branch as `001-menu-pdf-builder` because the prior feature branch hook could not write Git metadata in the sandbox. The active feature directory is pinned by `.specify/feature.json`.

## Summary

Improve only the generated menu PDF output and PDF preview so client-facing documents look polished, readable, and professionally designed. The implementation will keep the existing local-first web app and `PdfDocument` pipeline, but expand the PDF document model, layout planning, pagination, preview, and renderer so cover pages, event menu pages, templates, colors, borders, watermarks, and continuation pages are represented consistently in both preview and downloaded PDF.

## Technical Context

**Language/Version**: TypeScript with current Node.js LTS development runtime  
**Primary Dependencies**: React 18, Vite, jsPDF, existing local domain and persistence modules  
**Storage**: Existing browser-local booking data; no new backend storage. Additional PDF styling fields live on booking/profile-derived domain state and must persist through existing local persistence if they become user-selectable.  
**Testing**: TypeScript build, focused unit tests for PDF layout/pagination when test harness exists, manual PDF fixture review, browser preview/download verification  
**Target Platform**: Modern desktop and mobile web browsers; downloaded PDFs must be readable on phones and printable on standard A4 output  
**Project Type**: Single-page web application  
**Performance Goals**: Representative booking with cover plus at least three event menus previews/downloads within 10 seconds; preview refresh remains responsive for typical edits; long menus with at least 60 food items remain readable  
**Constraints**: PDF-output-only scope; no login, dashboard, saved-menu, dish-library, pricing, translation, customer approval, import, backend, or mobile-app expansion; preview and downloaded PDF must match; watermarks and colors must not reduce readability  
**Scale/Scope**: One existing public website, one PDF document generation path, five template styles, at least four watermark modes including image watermark, multiple border choices, cover page plus any number of event menu pages

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

The constitution file currently contains placeholder principles and no enforceable project-specific gates. This plan applies the active Spec Kit quality bar:

- User value remains primary: PASS. The plan is centered on the client-facing PDF and preview outcome requested by the user.
- Scope remains bounded: PASS. The work is explicitly limited to PDF output and preview behavior.
- Simplicity first: PASS. The existing app, data flow, and PDF generation dependency remain in place; no backend or new product surface is introduced.
- Testable increments: PASS. Cover layout, menu layout, styling choices, watermark behavior, and pagination can be verified independently with fixtures.
- Preview/download parity: PASS. A shared PDF layout model is planned as the source for both preview and final PDF rendering.

No constitution violations require justification.

## Project Structure

### Documentation (this feature)

```text
specs/002-pdf-output-format/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   ├── pdf-output-contract.md
│   └── preview-download-parity-contract.md
├── checklists/
│   └── requirements.md
└── tasks.md
```

### Source Code (repository root)

```text
src/
├── components/
│   ├── builder/
│   │   └── TemplateWatermarkPicker.tsx
│   └── preview/
│       └── PdfPreview.tsx
├── domain/
│   ├── booking.ts
│   ├── booking-validation.ts
│   ├── pdf-document.ts
│   └── templates.ts
├── pdf/
│   ├── layout-model.ts
│   ├── pagination.ts
│   └── render-pdf.ts
├── persistence/
│   ├── booking-store.ts
│   ├── defaults-store.ts
│   └── migrations.ts
└── styles/
    ├── print.css
    └── templates.css

tests/ or src/test/
├── fixtures/
├── unit/
└── e2e/
```

**Structure Decision**: Keep the feature inside the existing single-page TypeScript app. Strengthen the existing `src/pdf` boundary so layout planning, pagination, and rendering are separated, while `PdfPreview` and download both consume the same planned document output.

## Phase 0: Research

Research decisions are captured in [research.md](./research.md). All technical unknowns for this feature are resolved there.

## Phase 1: Design & Contracts

Design artifacts generated for this plan:

- [data-model.md](./data-model.md)
- [contracts/pdf-output-contract.md](./contracts/pdf-output-contract.md)
- [contracts/preview-download-parity-contract.md](./contracts/preview-download-parity-contract.md)
- [quickstart.md](./quickstart.md)

## Post-Design Constitution Check

The Phase 1 design still passes the available quality gates:

- User value remains primary: PASS. Contracts describe observable PDF and preview outcomes, not internal refactors alone.
- Scope remains bounded: PASS. No new account, dashboard, pricing, translation, saved-library, or backend workflow was introduced.
- Simplicity first: PASS. The plan reuses the existing app and `jspdf` renderer, adding structured layout helpers only where needed for quality and parity.
- Testable increments: PASS. The contracts define fixture-level checks for cover page, menu pages, templates, watermarks, and pagination.
- Preview/download parity: PASS. The design requires a shared layout model consumed by both preview and PDF download paths.

No constitution violations require complexity tracking.

## Complexity Tracking

No constitution violations.
