# UI Workflow Contract: Menu PDF Builder

This contract defines the user-visible behavior expected from the first version of the menu PDF builder.

## Public Access

**Given** a user opens the website  
**When** the app loads  
**Then** the user can access the dashboard and create a new booking without login.

## Dashboard

**Must show**:

- Saved bookings with enough identifying details to reopen them.
- Recent bookings or drafts when available.
- Entry points for new booking, saved dishes, common sections, and settings.

**Acceptance checks**:

- A saved booking can be reopened.
- A saved booking can be copied into a separate editable booking.
- Editing a copy does not mutate the original.

## Cover Page Details

**Must collect**:

- Company name and optional logo/contact details.
- Event name.
- Event date range.
- Total timing or total days.
- Approximate members.
- Venue details.
- General notes.

**Acceptance checks**:

- Required missing details are identified before final PDF download.
- Cover details appear on the first page of preview and PDF.
- Full venue/general summary details are not repeated on each event menu page.

## Event Menu Builder

**Must support**:

- Multiple event menus in one booking.
- Menu date, time, meal/service name, guest count, service note, notes.
- Add, edit, reorder, and remove sections.
- Add, edit, reorder, and remove food items.
- Flexible section headings including common catering categories and custom headings.

**Acceptance checks**:

- Multiple menus on the same date can be distinguished by time or service name.
- Empty or incomplete menus are clearly flagged before download.
- Section and item order in preview matches the user-selected order.

## Saved Dishes and Common Sections

**Must support**:

- Saving dishes for later reuse.
- Suggesting matching saved dishes while typing.
- Saving common sections with included dishes.
- Inserting a saved common section into a menu as an editable copy.

**Acceptance checks**:

- Typing part of a saved dish name shows a matching suggestion.
- Selecting a suggestion inserts the dish into the active section.
- Editing an inserted dish or section affects the booking copy only unless the user explicitly updates the saved library.

## Template and Watermark Selection

**Must support**:

- Classic menu template.
- Premium wedding template.
- Corporate template.
- Simple print template.
- Festival or special event template.
- Logo watermark.
- Pattern watermark.
- No watermark.

**Acceptance checks**:

- Changing template or watermark updates the preview.
- Selected template and watermark appear in downloaded PDF.
- Watermark choices remain readable in all test PDFs.

## Preview and Download

**Must support**:

- Complete preview of cover page and all event menu pages.
- Long menu continuation across additional pages.
- Direct PDF download.

**Acceptance checks**:

- Preview and PDF have the same page order and visible content.
- Editor controls are excluded from the PDF.
- Long menus keep section headings, item grouping, owner/company identity, and readable layout.

## Settings

**Must support**:

- Default company details.
- Logo reference.
- Contact details.
- Default footer note.
- Standard categories.
- Saved dishes.
- Saved common sections.

**Acceptance checks**:

- New bookings can start from saved defaults.
- Settings changes are available after the browser session is reopened.
