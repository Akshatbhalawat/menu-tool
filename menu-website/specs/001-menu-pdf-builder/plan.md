# Implementation Plan: Menu PDF Builder

**Branch**: `main` | **Date**: 2026-05-02 | **Spec**: [spec.md](./spec.md)  
**Input**: Feature specification from `specs/001-menu-pdf-builder/spec.md`

**Note**: The Spec Kit setup script reported `main` because the earlier feature-branch hook could not write Git metadata in the sandbox. The feature directory is pinned by `.specify/feature.json`.

## Summary

Build a public, browser-first menu PDF builder that lets catering staff create one combined English PDF for a full event booking. The app will support a cover page, multiple dated meal/service menus, reusable dishes and sections, saved bookings, template and watermark choices, live preview, and direct PDF download. The first implementation will use a single web application with local-first persistence so the core workflow can work without accounts or a backend service.

## Technical Context

**Language/Version**: TypeScript with a current Node.js LTS development runtime  
**Primary Dependencies**: React-style component UI, Vite-style development tooling, browser PDF generation, browser local persistence, form validation, test runner, DOM/component testing, browser automation testing  
**Storage**: Browser-local persistent storage for v1 records, dishes, common sections, company defaults, and drafts  
**Testing**: Unit tests for data transforms and validation, component tests for form workflows, browser tests for preview/download flows, visual or artifact checks for representative PDF outputs  
**Target Platform**: Modern desktop and mobile web browsers; generated PDF must be readable on phones and printable on standard paper  
**Project Type**: Single-page web application  
**Performance Goals**: Users can create and download a representative booking with cover page and at least three event menus in under 10 minutes; previews update within 1 second after typical edits; long-menu PDFs with at least 60 food items remain readable  
**Constraints**: No login for v1; English output by default; saved data remains available between sessions on the same browser profile; preview and PDF output must match; watermarks must not reduce readability; no customer approval, pricing, translation, import, or mobile app scope in v1  
**Scale/Scope**: One public website, one primary builder workflow, saved menu dashboard, settings/defaults management, five template styles, three watermark choices, reusable dish and section library

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

The constitution file currently contains placeholder principles and no enforceable project-specific gates. This plan therefore applies the default Spec Kit quality bar:

- User value remains primary: PASS. The plan centers the create-preview-download workflow and reuse features from the spec.
- Simplicity first: PASS. A single web app with local-first persistence avoids account, server, and permission complexity that are explicitly out of v1 scope.
- Testable increments: PASS. The user stories can be implemented and verified independently.
- Clear scope boundaries: PASS. Future features from the spec are excluded from v1 planning.

No constitution violations require justification.

## Project Structure

### Documentation (this feature)

```text
specs/001-menu-pdf-builder/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   ├── pdf-output-contract.md
│   └── ui-workflow-contract.md
├── checklists/
│   └── requirements.md
└── tasks.md
```

### Source Code (repository root)

```text
src/
├── app/
│   ├── App.tsx
│   └── routes/
├── components/
│   ├── builder/
│   ├── preview/
│   ├── settings/
│   └── shared/
├── domain/
│   ├── booking.ts
│   ├── company-profile.ts
│   ├── food-library.ts
│   ├── pdf-document.ts
│   └── templates.ts
├── persistence/
│   ├── booking-store.ts
│   ├── defaults-store.ts
│   └── migrations.ts
├── pdf/
│   ├── layout-model.ts
│   ├── pagination.ts
│   └── render-pdf.ts
├── styles/
│   ├── base.css
│   ├── templates.css
│   └── print.css
└── test/
    ├── fixtures/
    └── pdf-samples/

tests/
├── unit/
├── component/
└── e2e/
```

**Structure Decision**: Use one frontend application because v1 is public, accountless, and local-first. Keep domain models, persistence, PDF layout, and UI components separated so later features such as accounts, sharing links, import, or bilingual output can be added without rewriting the builder workflow.

## Phase 0: Research

Research decisions are captured in [research.md](./research.md). All technical unknowns from the planning context are resolved there.

## Phase 1: Design & Contracts

Design artifacts generated for this plan:

- [data-model.md](./data-model.md)
- [contracts/ui-workflow-contract.md](./contracts/ui-workflow-contract.md)
- [contracts/pdf-output-contract.md](./contracts/pdf-output-contract.md)
- [quickstart.md](./quickstart.md)

## Post-Design Constitution Check

The Phase 1 design still passes the available constitution gate:

- User value remains primary: PASS. Contracts map directly to user journeys and generated PDF outcomes.
- Simplicity first: PASS. No backend, authentication, pricing, translation, customer approval, or import path is introduced.
- Testable increments: PASS. UI workflow contracts and PDF output contracts provide acceptance targets for `/speckit-tasks`.
- Clear scope boundaries: PASS. Out-of-scope future enhancements remain excluded.

No constitution violations require complexity tracking.

## Complexity Tracking

No constitution violations.
