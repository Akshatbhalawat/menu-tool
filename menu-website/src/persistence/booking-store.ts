import type { EventBooking } from "@/domain/booking";
import { duplicateBooking, saveBookingState } from "@/domain/booking-factory";
import { defaultPdfStylePreferences } from "@/domain/templates";
import { CURRENT_SCHEMA_VERSION, migrateEnvelope, type Migration } from "./migrations";
import { browserStorage, readEnvelope, type StorageAdapter, writeEnvelope } from "./local-storage-adapter";

const BOOKINGS_KEY = "menu-pdf-builder.bookings";

const withPdfDefaults = (booking: EventBooking): EventBooking => ({
  ...booking,
  pdfStyle: { ...defaultPdfStylePreferences, ...(booking.pdfStyle ?? {}) },
  watermarkImage: booking.watermarkImage ?? "",
  eventMenus: booking.eventMenus.map((menu) => ({
    ...menu,
    sections: menu.sections.map((section) => ({
      ...section,
      subSections: section.subSections ?? []
    }))
  }))
});

const bookingMigrations: Record<number, Migration<EventBooking[]>> = {
  1: (data: unknown): EventBooking[] => (Array.isArray(data) ? (data as EventBooking[]).map(withPdfDefaults) : [])
};

export class BookingStore {
  constructor(private readonly storage: StorageAdapter = browserStorage()) {}

  list(): EventBooking[] {
    return migrateEnvelope(readEnvelope<EventBooking[]>(this.storage, BOOKINGS_KEY), [], bookingMigrations).map(withPdfDefaults);
  }

  get(id: string): EventBooking | undefined {
    return this.list().find((booking) => booking.id === id);
  }

  save(booking: EventBooking): EventBooking {
    const saved = saveBookingState(booking);
    const next = [saved, ...this.list().filter((item) => item.id !== saved.id)];
    writeEnvelope(this.storage, BOOKINGS_KEY, CURRENT_SCHEMA_VERSION, next);
    return saved;
  }

  update(booking: EventBooking): EventBooking {
    const next = [booking, ...this.list().filter((item) => item.id !== booking.id)];
    writeEnvelope(this.storage, BOOKINGS_KEY, CURRENT_SCHEMA_VERSION, next);
    return booking;
  }

  delete(id: string): void {
    writeEnvelope(
      this.storage,
      BOOKINGS_KEY,
      CURRENT_SCHEMA_VERSION,
      this.list().filter((booking) => booking.id !== id)
    );
  }

  duplicate(id: string): EventBooking | undefined {
    const source = this.get(id);
    if (!source) return undefined;
    return this.save(duplicateBooking(source));
  }
}
