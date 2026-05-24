# Preview and Download Parity Contract

This contract defines how the PDF preview and downloaded PDF must match.

## Shared Source

Preview and download must be generated from the same planned PDF document data:

- Same page count.
- Same page order.
- Same page type for each page.
- Same cover content.
- Same event menu content.
- Same pagination decisions.
- Same template, border, color, background, and watermark choices.

## Allowed Differences

The preview may differ from the downloaded file only in browser/PDF viewer chrome, viewport scaling, and rasterization details caused by the viewer. It must not differ in content or intentional layout decisions.

## Required Parity Checks

For each representative fixture:

1. Preview page count equals downloaded PDF page count.
2. Cover page appears first in both.
3. Event menus appear in the same order in both.
4. Continuation pages appear in the same locations in both.
5. Selected template is visible in both.
6. Selected title and section colors are visible in both.
7. Selected border style is visible in both.
8. Selected watermark mode is visible in both.
9. Menu-specific notes appear after menu sections/items in both.
10. No editor UI appears in either.

## Failure Conditions

The parity contract fails if:

- Preview shows a page that is missing from the downloaded PDF.
- Downloaded PDF includes a page not shown in preview.
- Preview and download disagree on page order.
- Preview and download disagree on selected template, colors, borders, or watermark.
- Preview hides overflow that appears clipped in download.
- Download produces blank or duplicate continuation pages.
