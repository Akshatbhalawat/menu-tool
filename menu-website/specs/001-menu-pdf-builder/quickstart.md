# Quickstart: Menu PDF Builder

This quickstart describes how the planned first version should be created and verified once implementation tasks are generated.

## Prerequisites

- Node.js LTS runtime.
- Package manager selected during implementation.
- Modern browser for manual and automated checks.

## Initial Setup

1. Create a single TypeScript web application at the repository root.
2. Add app directories described in [plan.md](./plan.md).
3. Add domain models from [data-model.md](./data-model.md).
4. Add representative sample bookings manually while checking the UI.

## Expected Developer Commands

The final implementation should provide equivalent commands:

```bash
npm install
npm run dev
npm run build
```

## Manual Verification Flow

1. Open the local development site.
2. Create a new booking.
3. Enter company details and event cover details.
4. Add at least three event menus across dates or service types.
5. Add sections and food items, including one long menu.
6. Save at least one dish and one common section.
7. Reuse the saved dish suggestion and saved common section.
8. Select a template and watermark.
9. Confirm the preview page order and visible content.
10. Download the PDF.
11. Confirm the downloaded PDF matches preview content and excludes editor controls.
12. Save the booking, reopen it, copy it, edit the copy, and confirm the original remains unchanged.

## Acceptance Test Targets

- Cover page appears first.
- Event menu pages follow in selected order.
- Long event menu continues cleanly across pages.
- Preview and PDF match for visible content, template, and watermark.
- Saved dish suggestions work while typing.
- Common sections insert as editable copies.
- Saved bookings reopen and copy correctly.
- PDF is readable on a phone-sized viewport and when printed.

## Implementation Validation Notes

- `npm install`: attempted during implementation; the command did not produce output or create `node_modules`/`package-lock.json` within the sandbox wait window.
- `npm run build`: blocked because `tsc` is unavailable until dependencies install.

## PDF Contract Review

The implementation uses one canonical PDF document model for preview and download. The preview renders cover and event menu pages from that model, while the download adapter uses the same page/block structure to produce the PDF. Representative fixtures cover short, multi-menu, long-menu, template, and watermark cases.
