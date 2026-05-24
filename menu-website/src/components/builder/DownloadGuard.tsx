import type { EventBooking } from "@/domain/booking";
import { validateBookingForDownload } from "@/domain/booking-validation";

export function DownloadGuard({ booking }: { booking: EventBooking }) {
  const issues = validateBookingForDownload(booking);
  if (issues.length === 0) return null;

  return (
    <section className="panel validation-list" aria-live="polite">
      <h2>Before Download</h2>
      <ul>
        {issues.map((issue) => (
          <li key={`${issue.path}-${issue.message}`}>{issue.message}</li>
        ))}
      </ul>
    </section>
  );
}
