# Data Model: Menu PDF Builder

## Entity: Event Booking

Represents one complete event PDF record.

**Fields**:

- `id`: Stable unique identifier.
- `title`: Human-readable booking label, usually derived from event name and date range.
- `companyProfile`: Company Profile used for this booking.
- `eventSummary`: Event Summary shown on the cover page.
- `eventMenus`: Ordered list of Event Menus.
- `templateStyle`: Selected Template Style.
- `watermarkOption`: Selected Watermark Option.
- `status`: `draft` or `saved`.
- `createdAt`: Creation timestamp.
- `updatedAt`: Last modification timestamp.
- `lastDownloadedAt`: Optional timestamp of last PDF download.

**Relationships**:

- Owns one Company Profile snapshot.
- Owns one Event Summary.
- Owns one or more Event Menus.
- References one Template Style and one Watermark Option.

**Validation Rules**:

- Must have enough cover details and at least one Event Menu before PDF download.
- Must preserve user-selected event menu order.
- Copying a booking creates a new `id` and timestamps while preserving editable content.

**State Transitions**:

- `draft` -> `saved`: User saves a draft or completes required booking details.
- `saved` -> `draft`: User edits a saved booking without saving changes.
- `saved` -> downloaded: User downloads a PDF; booking remains saved and records download timestamp.

## Entity: Company Profile

Represents owner/company identity used in settings, cover pages, and menu pages.

**Fields**:

- `companyName`: Required for branded PDFs.
- `logo`: Optional image reference.
- `phone`: Optional phone number.
- `whatsapp`: Optional WhatsApp number.
- `email`: Optional email address.
- `address`: Optional address.
- `website`: Optional website.
- `footerNote`: Optional default footer note.

**Relationships**:

- Can be stored as defaults.
- Can be snapshotted into Event Bookings.

**Validation Rules**:

- At least one visible identity value should be present for a professional PDF.
- Missing optional contact fields must not leave blank visual placeholders in the PDF.

## Entity: Event Summary

Represents booking-level event details shown only on the cover page.

**Fields**:

- `eventName`: Required event label.
- `dateRangeStart`: Required start date.
- `dateRangeEnd`: Optional end date.
- `totalTiming`: Optional overall timing or total days.
- `approximateMembers`: Optional total or summary guest count.
- `venueName`: Optional venue name.
- `venueAddress`: Optional venue address.
- `venueCity`: Optional city.
- `venueNotes`: Optional location notes.
- `generalNotes`: Optional notes that apply to the full booking.

**Relationships**:

- Belongs to one Event Booking.

**Validation Rules**:

- Required summary fields must be present before final download.
- Venue and general notes appear on the cover page only, not repeated as full details on every menu page.

## Entity: Event Menu

Represents one dated meal or service menu inside a booking.

**Fields**:

- `id`: Stable unique identifier.
- `menuDate`: Required date.
- `menuTime`: Optional time.
- `mealName`: Required meal or service name, such as Breakfast, Lunch, Dinner, Engagement Snacks, or Other.
- `guestCount`: Optional menu-specific guest count.
- `serviceNote`: Optional note such as buffet, traditional service, or live counters.
- `sections`: Ordered list of Menu Sections.
- `notes`: Optional menu-specific notes.

**Relationships**:

- Belongs to one Event Booking.
- Owns one or more Menu Sections.

**Validation Rules**:

- Must have a date, meal/service name, and at least one section with visible content before final download.
- Multiple menus may share the same date if their time or service name differs.
- Long menus may span pages while keeping their heading context clear.

## Entity: Menu Section

Represents a grouping of dishes or notes in an Event Menu.

**Fields**:

- `id`: Stable unique identifier.
- `name`: Required section heading.
- `items`: Ordered list of Food Items.
- `sectionNote`: Optional note for the section.

**Relationships**:

- Belongs to one Event Menu or one Saved Common Section.
- Owns zero or more Food Items, except final-download menus require visible content.

**Validation Rules**:

- Empty sections may exist while editing but should be flagged before download.
- Section order must be preserved in preview and PDF.

## Entity: Food Item

Represents a dish or menu entry.

**Fields**:

- `id`: Stable unique identifier.
- `name`: Required dish name.
- `description`: Optional short detail.
- `tags`: Optional labels for search or grouping.
- `source`: `manual`, `saved-dish`, or `saved-section`.

**Relationships**:

- Belongs to one Menu Section when used in a booking.
- May also exist in the saved dish library.

**Validation Rules**:

- Name must contain visible text.
- Suggestions should match saved dish names while typing.
- Editing a copied dish inside a booking must not unexpectedly modify unrelated saved records.

## Entity: Saved Dish

Represents a reusable dish suggestion.

**Fields**:

- `id`: Stable unique identifier.
- `name`: Required dish name.
- `description`: Optional short detail.
- `tags`: Optional labels.
- `usageCount`: Optional count for ordering suggestions.
- `updatedAt`: Last modification timestamp.

**Relationships**:

- Can be inserted into Menu Sections as Food Items.

**Validation Rules**:

- Duplicate names should be detected and clearly handled.
- A saved dish inserted into a booking becomes editable within that booking.

## Entity: Saved Common Section

Represents a reusable section with included dishes.

**Fields**:

- `id`: Stable unique identifier.
- `name`: Required section heading.
- `items`: Ordered list of Saved Dishes or dish snapshots.
- `updatedAt`: Last modification timestamp.

**Relationships**:

- Can be inserted into Event Menus as editable Menu Sections.

**Validation Rules**:

- Must have a section name.
- Inserted sections become independent editable copies inside the booking.

## Entity: Template Style

Represents a PDF design style.

**Values**:

- `classic`
- `premium-wedding`
- `corporate`
- `simple-print`
- `festival-special`

**Validation Rules**:

- Every booking must have exactly one selected template.
- Template changes must update preview and final PDF consistently.

## Entity: Watermark Option

Represents background watermark behavior.

**Values**:

- `logo-watermark`
- `pattern-watermark`
- `none`

**Validation Rules**:

- Every booking must have exactly one selected watermark option.
- Watermark output must not reduce text readability.
- If logo watermark is selected without a logo, the user must see a clear fallback or validation message.

## Entity: PDF Document

Represents the generated client-facing document.

**Fields**:

- `coverPage`: One cover page generated from Company Profile and Event Summary.
- `menuPages`: Ordered pages generated from Event Menus.
- `templateStyle`: Applied Template Style.
- `watermarkOption`: Applied Watermark Option.
- `generatedAt`: Generation timestamp.

**Relationships**:

- Derived from one Event Booking.

**Validation Rules**:

- Cover page must be first.
- Every Event Menu must be represented.
- Editor controls must never appear.
- Preview and downloaded PDF must match visible content and order.
