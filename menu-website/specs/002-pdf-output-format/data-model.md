# Data Model: PDF Output Format

## Entity: PDF Document

Represents the complete generated client-facing PDF for one booking.

**Fields**:

- `bookingId`: Booking identifier used to trace the source booking.
- `title`: Download title and document title.
- `templateStyle`: Selected template style.
- `stylePreferences`: Applied PDF style preferences.
- `watermarkPreference`: Applied watermark behavior.
- `generatedAt`: Generation timestamp.
- `pages`: Ordered list of planned PDF pages.
- `source`: Source booking snapshot used for generation.

**Relationships**:

- Derived from one Event Booking.
- Owns one Cover Page and zero or more Event Menu Pages.

**Validation Rules**:

- Cover page must be first.
- Event menu pages must follow booking menu order.
- Empty event menus must not produce blank pages.
- Preview and download must consume equivalent page data.

## Entity: Cover Page

Represents the first page of the PDF and summarizes the event.

**Fields**:

- `companyIdentity`: Company logo, company/owner name, and contact details when available.
- `eventName`: Main event title.
- `dateRange`: Start and optional end date.
- `eventDuration`: Total timing or number of days when available.
- `approximateMembers`: Total member or guest estimate when available.
- `venueSummary`: Venue name, address, or city when available.
- `generalNotes`: Booking-level notes placed near the end of the cover page.
- `frame`: Applied background, border, and watermark treatment.

**Relationships**:

- Derived from Company Profile and Event Summary.

**Validation Rules**:

- Company/owner name should not be repeated in multiple prominent areas.
- Optional missing fields must not leave empty labels.
- General notes must appear after main event details.

## Entity: Event Menu Page

Represents one rendered page for an event menu, including continuation pages.

**Fields**:

- `menuId`: Source event menu identifier.
- `pageNumber`: Visible page number.
- `mealName`: Meal, service, or occasion name.
- `continued`: Indicates whether the page is a continuation of a previous page for the same menu.
- `menuDate`: Menu date.
- `menuTime`: Optional menu time.
- `guestCount`: Optional menu-specific guest count.
- `serviceNote`: Optional service note.
- `sections`: Visible section groups on this page.
- `menuNotes`: Menu-specific notes when they fit at the end of the menu.
- `frame`: Applied background, border, and watermark treatment.

**Relationships**:

- Derived from one Event Menu.
- Owns visible Section Groups for the page.

**Validation Rules**:

- Every event menu starts on a new page.
- Continuation pages must identify the meal or service as continued.
- Full venue and full event summary must not repeat on menu pages.
- Page number must be present in the footer.

## Entity: Section Group

Represents a visible menu section and the food items assigned to it on a page.

**Fields**:

- `sectionId`: Source section identifier.
- `title`: Section heading.
- `items`: Ordered visible food items.
- `sectionNote`: Optional note if retained with the section.
- `estimatedHeight`: Height used for pagination planning.

**Relationships**:

- Belongs to one Event Menu Page.
- Derived from one Menu Section.

**Validation Rules**:

- Empty sections must be omitted.
- Section headings should stay with at least a few items whenever possible.
- Section order must match the source menu.

## Entity: Food Item Line

Represents one rendered food item.

**Fields**:

- `itemId`: Source item identifier.
- `name`: Required visible item name.
- `description`: Optional item description.
- `displayText`: Combined readable text.
- `wrappedLines`: Lines calculated for layout.

**Relationships**:

- Belongs to one Section Group.

**Validation Rules**:

- Item name must contain visible text.
- Long item names must wrap without clipping or overlap.
- Item order must match the source section.

## Entity: PDF Style Preferences

Represents user-selected and template-derived visual styling.

**Fields**:

- `templateStyle`: Classic, Premium Wedding, Corporate, Simple Print, or Festival Special.
- `eventTitleColor`: Color for event titles and main event headings.
- `sectionTitleColor`: Color for section headings.
- `backgroundColor`: Page background color.
- `borderStyle`: No border, thin single, double, inner decorative frame, premium wedding, or simple print.
- `accentTreatment`: Template-derived heading, rule, and metadata styling.

**Relationships**:

- Belongs to one PDF Document.
- Applied to all Cover Page and Event Menu Page frames, with page-specific title/section use.

**Validation Rules**:

- Selected colors must keep text readable.
- Template changes must visibly affect the PDF.
- Border must not overlap content.
- Simple Print must support plain white, high-readability output.

## Entity: Watermark Preference

Represents watermark behavior for all PDF pages.

**Fields**:

- `mode`: Logo watermark, pattern watermark, image watermark, or none.
- `imageSource`: Optional uploaded or selected image for image watermark.
- `opacity`: Low default opacity suitable for reading.
- `placement`: Centered or template-specific subtle placement.

**Relationships**:

- Belongs to one PDF Document.
- May reference Company Profile logo or uploaded/selected image data.

**Validation Rules**:

- Watermark must render behind content.
- Watermark must not reduce readability.
- Image watermark mode requires a usable image or a clear fallback/warning.
