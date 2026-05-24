# PDF Output Contract: Menu PDF Builder

This contract defines the expected client-facing PDF output for the first version.

## Document Structure

Every generated PDF must contain:

1. Exactly one cover page as the first page.
2. One or more event menu pages after the cover page.
3. Event menus in the order selected by the user.
4. No editor controls, form controls, dashboard controls, or internal-only labels.

## Cover Page

The cover page must include available booking-level details:

- Company logo when provided.
- Company name.
- Company contact details when provided.
- Event name.
- Event date range.
- Total days or timing when provided.
- Approximate members when provided.
- Venue details when provided.
- General notes when provided.

The cover page must be readable on a phone screen and suitable for printing.

## Event Menu Pages

Each event menu page must include:

- Menu date.
- Menu time when provided.
- Meal or service name.
- Guest count when provided.
- Service note when provided.
- Menu sections in selected order.
- Food items in selected order.
- Menu-specific notes when provided.
- Light owner/company identity such as logo, company name, contact line, or footer note.

Event menu pages must not repeat the full venue details and general event summary from the cover page.

## Long Menu Continuation

When an event menu cannot fit on one page:

- The menu may continue onto additional pages.
- Continuation pages must preserve enough menu heading context to identify the date and meal/service.
- Section headings must not be visually detached from their items when avoidable.
- Owner/company identity must remain present in a light professional way.
- The layout must remain professional and readable.

## Template Styles

The selected template style must be reflected consistently in preview and PDF:

- Classic menu.
- Premium wedding or engagement.
- Corporate.
- Simple print.
- Festival or special event.

Template styles must not hide required event details or reduce readability.

## Watermark Options

The selected watermark option must be reflected consistently in preview and PDF:

- Logo watermark.
- Pattern watermark.
- No watermark.

Watermarks must remain subtle and must not interfere with text readability in mobile or print review.

## Validation Before Download

The app must prevent final download or clearly identify missing information when:

- No event menu exists.
- Required event summary details are missing.
- An event menu has no visible menu content.
- Logo watermark is selected but no usable logo is available and no fallback is defined.

## Acceptance Fixtures

Planning and implementation should include representative PDF checks for:

- One short booking with one event menu.
- One multi-day booking with breakfast, lunch, snacks, and dinner.
- One long menu with at least 60 food items across multiple sections.
- One booking using each template style.
- One booking using each watermark option.
