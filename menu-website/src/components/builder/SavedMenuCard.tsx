import type { EventBooking } from "@/domain/booking";
import { ToolButton } from "@/components/shared/Controls";

export function SavedMenuCard({
  booking,
  onOpen,
  onCopy,
  onDelete,
  onDownload
}: {
  booking: EventBooking;
  onOpen: () => void;
  onCopy: () => void;
  onDelete: () => void;
  onDownload: () => void;
}) {
  return (
    <article className="saved-card">
      <h2>{booking.title}</h2>
      <p>{booking.eventSummary.eventName || "Untitled event"}</p>
      <p>{booking.eventMenus.length} menu(s) | Updated {new Date(booking.updatedAt).toLocaleString()}</p>
      <div className="toolbar">
        <ToolButton label="Open" variant="primary" onClick={onOpen} />
        <ToolButton label="Copy" onClick={onCopy} />
        <ToolButton label="Download" onClick={onDownload} />
        <ToolButton label="Delete" variant="danger" onClick={onDelete} />
      </div>
    </article>
  );
}
