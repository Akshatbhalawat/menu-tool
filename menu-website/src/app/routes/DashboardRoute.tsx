import { useState } from "react";
import { buildPdfDocument } from "@/pdf/layout-model";
import { downloadPdfDocument } from "@/pdf/render-pdf";
import { ToolButton } from "@/components/shared/Controls";
import { EmptyState } from "@/components/shared/Overlays";
import { SavedMenuCard } from "@/components/builder/SavedMenuCard";
import type { AppStores } from ".";

export function DashboardRoute({
  stores,
  onCreate,
  onOpen
}: {
  stores: AppStores;
  onCreate: () => void;
  onOpen: (id: string) => void;
}) {
  const [, refresh] = useState(0);
  const bookings = stores.bookings.list();

  return (
    <section className="field-grid">
      <div className="toolbar">
        <ToolButton label="Create New Event PDF" variant="primary" onClick={onCreate} />
      </div>
      {bookings.length === 0 ? (
        <EmptyState title="No saved menus yet">
          <ToolButton label="Create First Booking" variant="primary" onClick={onCreate} />
        </EmptyState>
      ) : (
        <div className="dashboard-grid">
          {bookings.map((booking) => (
            <SavedMenuCard
              key={booking.id}
              booking={booking}
              onOpen={() => onOpen(booking.id)}
              onCopy={() => {
                const copy = stores.bookings.duplicate(booking.id);
                if (copy) onOpen(copy.id);
              }}
              onDelete={() => {
                stores.bookings.delete(booking.id);
                refresh((value) => value + 1);
              }}
              onDownload={() => void downloadPdfDocument(buildPdfDocument(booking))}
            />
          ))}
        </div>
      )}
    </section>
  );
}
