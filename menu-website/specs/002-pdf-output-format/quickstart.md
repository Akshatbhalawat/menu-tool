# Quickstart: PDF Output Format

This quickstart describes how to verify the PDF-output-only improvement after implementation tasks are generated and completed.

## Prerequisites

- Node.js LTS runtime.
- Project dependencies installed.
- Modern browser for preview/download checks.
- A PDF viewer capable of page count and visual inspection.

## Expected Developer Commands

```bash
npm install
npm run dev
npm run build
```

## Manual Verification Flow

1. Start the local development server.
2. Open the menu website in a browser.
3. Create or load a booking with company details, cover details, and at least three event menus.
4. Select the Classic template, a subtle watermark, professional title/section colors, a warm background, and a border style.
5. Confirm the preview shows one cover page followed by event menus in order.
6. Download the PDF.
7. Confirm the downloaded PDF page order, content, styling, watermark, and borders match the preview.
8. Switch templates through Premium Wedding, Corporate, Simple Print, and Festival Special.
9. For each template, confirm the PDF visibly changes while staying readable.
10. Test watermark modes: logo, pattern, image, and none.
11. Create a long menu with at least 60 food items and long item names.
12. Confirm long menus continue cleanly, continuation pages are labeled, and no empty duplicate pages appear.
13. Remove optional fields such as logo, menu time, guest count, service note, and venue address.
14. Confirm missing optional fields do not leave awkward gaps or empty labels.

## Acceptance Test Targets

- Cover page appears first and looks like a professional event summary.
- Event pages include only appropriate menu-level details, not the full venue/event summary.
- Section headings and food items are visually distinct.
- Menu notes appear at the end of the relevant menu content.
- Page numbers appear in subtle footers.
- Two-column layout is used for larger menus where helpful.
- Single-column layout is used for short/simple menus where helpful.
- Preview and downloaded PDF match for visible content and major layout decisions.
- Watermarks appear behind content and do not hurt readability.
- No website controls appear in preview or downloaded PDF.

## Fixture Suggestions

- Short single-menu booking.
- Three-menu event booking.
- Multi-day booking with breakfast, lunch, snacks, and dinner.
- Long menu with at least 60 food items.
- Booking with each template style.
- Booking with each watermark mode.
- Booking with missing optional fields.
- Booking with long food item names and notes.

## Notes

- This feature should not add login, dashboard, saved-menu, dish-library, pricing, translation, customer approval, import, backend, or mobile-app functionality.
- The exact sample PDF path originally supplied was unavailable during specification, but the nearby `example-menu-output.pdf` and referenced visual HTML sample remain useful visual references.
- Visual HTML reference: `/Users/akshaakj/Documents/Codex/2026-05-02/files-mentioned-by-the-user-menu/menu-pdf-app.html`
- Nearby sample PDF: `/Users/akshaakj/Documents/Codex/2026-05-02/files-mentioned-by-the-user-menu/example-menu-output.pdf`
- Verification blocker: `npm install` failed in the sandbox because the npm registry could not be resolved, so `npm run build` and `npm run lint` could not be completed here.
