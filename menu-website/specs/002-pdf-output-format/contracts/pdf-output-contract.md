# PDF Output Contract: PDF Output Format

This contract defines the observable behavior of the downloaded menu PDF.

## Document Structure

Every downloaded PDF must contain:

1. Exactly one cover page as page 1.
2. Zero or more event menu pages after the cover page, with one or more pages for every non-empty event menu.
3. Event menus in source booking order.
4. Each event menu starting on a new page.
5. No website buttons, form fields, editor controls, dashboard controls, or internal labels.

## Cover Page

The cover page must present available booking-level details:

- Company logo when available.
- Company or owner name once in a prominent, intentional location.
- Contact details when available.
- Event name near the top of the first page.
- Event date range.
- Total timing or number of days when available.
- Approximate total members when available.
- Venue name and venue address or city when available.
- General notes near the bottom or end after main event details.

The cover page must use a professional frame, spacing, alignment, and background treatment suitable for client sharing.

## Event Menu Pages

Each event menu page must present:

- Small company identity in the header.
- Meal, service, or occasion name.
- Menu date.
- Menu time when available.
- Guest count when available.
- Service note when available.
- Section headings.
- Food items under each section.
- Menu-specific notes after all sections/items for that menu.
- Page number in the footer.

Event menu pages must not repeat:

- Full venue details.
- Full event summary.
- Large company profile blocks.
- Empty sections.

## Continuation Pages

When one event menu spans multiple pages:

- Continuation pages must use the same designed page frame.
- The heading must identify the meal or service and mark it as continued.
- Section headings must not be left alone at the bottom of a page when avoidable.
- Long item names must wrap cleanly.
- No empty continuation page may be generated.

## Template Styles

The selected template must visibly affect downloaded PDF output:

- Classic: warm, neutral, suitable for normal catering menus.
- Premium Wedding: elegant, formal, premium.
- Corporate: clean, simple, business-like.
- Simple Print: minimal color, high readability, print-friendly.
- Festival Special: slightly decorative but still professional.

Templates must affect colors, border style, heading style, and accent treatment without reducing readability.

## Styling Controls

The PDF must reflect user-selected:

- Event title color.
- Section title color.
- Background color.
- Border style.
- Watermark behavior.

The output must prevent or clearly warn against styling choices that make text hard to read.

## Watermarks

Supported watermark modes:

- Logo watermark.
- Pattern watermark.
- Image watermark.
- None.

Watermarks must appear behind content, use subtle opacity by default, and remain consistent across all pages. Image watermark mode must use the selected or uploaded image when available.

## Acceptance Fixtures

Planning and implementation should verify:

- One short booking with one event menu.
- One booking with cover page and at least three event menus.
- One long menu with at least 60 food items across multiple sections.
- One booking using each template style.
- One booking using each watermark mode.
- One booking with missing optional fields.
- One booking with long food item names.
