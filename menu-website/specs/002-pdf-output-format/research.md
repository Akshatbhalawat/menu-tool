# Research: PDF Output Format

## Decision: Keep the existing browser-first PDF generation stack

**Rationale**: The feature is limited to PDF output and preview quality. The current app already generates PDFs in-browser through the existing `PdfDocument` and `jspdf` path, so keeping that stack avoids backend, deployment, and data-flow expansion.

**Alternatives considered**:

- Server-side PDF rendering: rejected because it adds backend scope, hosting, and account/security concerns outside this feature.
- Browser print-only output: rejected because the app already supports direct PDF download and the user specifically wants the downloaded PDF improved.
- Replacing the app with the standalone reference HTML: rejected because the feature should improve the existing website rather than create a separate tool.

## Decision: Use a shared planned layout model for preview and download

**Rationale**: The spec requires preview and downloaded PDF parity. A shared model should represent page type, frame, colors, watermark, header, footer, content blocks, and pagination decisions before either preview or download rendering occurs.

**Alternatives considered**:

- Separate preview HTML and PDF layout logic: rejected because it risks drift between preview and download.
- Rendering directly from raw booking data in `PdfPreview` and `render-pdf`: rejected because pagination and styling decisions would be duplicated.

## Decision: Separate cover page, menu page, frame, watermark, border, header, and footer rendering

**Rationale**: The current renderer is too linear for the desired output. Separate rendering responsibilities let cover pages and menu pages have different hierarchy while keeping consistent page frames, backgrounds, borders, watermarks, and footers.

**Alternatives considered**:

- One monolithic renderer function: rejected because template, watermark, and pagination rules would become hard to test and maintain.
- Full template engine abstraction: deferred because the feature has five known templates and should stay focused.

## Decision: Paginate by measured layout height instead of fixed block count

**Rationale**: The existing pagination uses a fixed block count, which cannot reliably avoid empty pages, stranded headings, or ugly breaks. Pagination should estimate text wrapping, block height, section heading grouping, notes placement, and remaining space.

**Alternatives considered**:

- Fixed item-count thresholds: rejected because long item names and notes vary greatly in height.
- Letting the PDF renderer overflow naturally: rejected because it can create clipped or unreadable output.

## Decision: Treat notes as end-of-content blocks

**Rationale**: The spec requires cover/general notes near the bottom or end of the cover page, and menu-specific notes after all sections/items for that menu. This prevents notes from interrupting menu sections.

**Alternatives considered**:

- Keeping section notes interleaved in the current block order: rejected for menu-specific notes because the output should put notes at the end.
- Dropping notes on overflow: rejected because notes are user-entered event/menu content.

## Decision: Add image watermark as a first-class watermark option

**Rationale**: The feature requires image watermark support in addition to logo, pattern, and none. The domain should distinguish image watermark mode and carry the uploaded/selected image reference through preview and final PDF rendering.

**Alternatives considered**:

- Reusing logo watermark for all images: rejected because logo and user-selected image watermarks have different fallback and placement expectations.
- Deferring image watermark: rejected because it is explicitly required by the spec.

## Decision: Enforce readability for user-selected colors and watermarks

**Rationale**: The feature permits custom colors and watermarks but requires that they not reduce readability. Validation and fallback/warning behavior should check color contrast and watermark opacity before final output.

**Alternatives considered**:

- Allowing any color/image without warning: rejected because unreadable PDFs would violate the feature success criteria.
- Limiting users only to presets: rejected because the spec allows custom color selection if possible.
