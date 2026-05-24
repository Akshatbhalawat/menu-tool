import { useMemo, useState } from "react";
import type { EventBooking, EventMenu } from "@/domain/booking";
import { createBooking, createEventMenu, markDownloaded, touchBooking } from "@/domain/booking-factory";
import { validateBookingForDownload } from "@/domain/booking-validation";
import { buildPdfDocument } from "@/pdf/layout-model";
import { downloadPdfDocument } from "@/pdf/render-pdf";
import { ToolButton } from "@/components/shared/Controls";
import { CoverDetailsForm } from "@/components/builder/CoverDetailsForm";
import { EventMenuBuilder } from "@/components/builder/EventMenuBuilder";
import { TemplateWatermarkPicker } from "@/components/builder/TemplateWatermarkPicker";
import { PdfPreview } from "@/components/preview/PdfPreview";
import { DownloadGuard } from "@/components/builder/DownloadGuard";
import { UnsavedChangesGuard } from "@/components/builder/UnsavedChangesGuard";
import type { AppStores } from ".";

export function BuilderRoute({
  stores,
  bookingId,
  onSaved
}: {
  stores: AppStores;
  bookingId?: string;
  onSaved: () => void;
}) {
  const initial = useMemo<EventBooking>(() => {
    const existing = bookingId ? stores.bookings.get(bookingId) : undefined;
    return existing ?? createBooking(stores.defaults.read());
  }, [bookingId, stores]);
  const [booking, setBooking] = useState(initial);
  const [dirty, setDirty] = useState(false);
  const library = stores.library.read();
  const document = buildPdfDocument(booking);

  const update = (next: EventBooking) => {
    setBooking(touchBooking(next));
    setDirty(true);
  };

  const updateMenu = (index: number, menu: EventMenu) => {
    const eventMenus = [...booking.eventMenus];
    eventMenus[index] = menu;
    update({ ...booking, eventMenus });
  };

  const save = () => {
    setBooking(stores.bookings.save(booking));
    setDirty(false);
    onSaved();
  };

  const download = async () => {
    if (validateBookingForDownload(booking).length > 0) return;
    await downloadPdfDocument(document);
    setBooking(stores.bookings.save(markDownloaded(booking)));
    setDirty(false);
  };

  return (
    <div className="builder-grid">
      <UnsavedChangesGuard dirty={dirty} />
      <div className="builder-editor field-grid">
        <div className="toolbar">
          <ToolButton label="Save Booking" variant="primary" onClick={save} />
          <ToolButton label="Download PDF" onClick={download} />
          <ToolButton
            label="Add Event Menu"
            onClick={() => {
              const nextMenu = createEventMenu("Dinner");
              update({ ...booking, eventMenus: [...booking.eventMenus, { ...nextMenu, menuDate: booking.eventSummary.dateRangeStart || "2024-07-19" }] });
            }}
          />
        </div>
        <DownloadGuard booking={booking} />
        <CoverDetailsForm
          companyProfile={booking.companyProfile}
          eventSummary={booking.eventSummary}
          onCompanyChange={(companyProfile) => update({ ...booking, companyProfile })}
          onSummaryChange={(eventSummary) => update({ ...booking, eventSummary })}
        />
        <TemplateWatermarkPicker
          templateStyle={booking.templateStyle}
          watermarkOption={booking.watermarkOption}
          pdfStyle={booking.pdfStyle}
          watermarkImage={booking.watermarkImage}
          onTemplateChange={(templateStyle) => update({ ...booking, templateStyle })}
          onWatermarkChange={(watermarkOption) => update({ ...booking, watermarkOption })}
          onStyleChange={(pdfStyle) => update({ ...booking, pdfStyle })}
          onWatermarkImageChange={(watermarkImage) => update({ ...booking, watermarkImage })}
        />
        {booking.eventMenus.map((menu, index) => (
          <EventMenuBuilder
            key={menu.id}
            menu={menu}
            library={library}
            onChange={(next) => updateMenu(index, next)}
            onRemove={() => update({ ...booking, eventMenus: booking.eventMenus.filter((_, i) => i !== index) })}
          />
        ))}
      </div>
      <PdfPreview document={document} />
    </div>
  );
}
