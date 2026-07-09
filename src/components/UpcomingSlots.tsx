import { useEffect, useState } from "react";
import { fetchSlots } from "./AvailabilityCalendar";
import type { SelectedSlot } from "./bookingDriver";

// UpcomingSlots.tsx — the reservation section's lead view on the workshop
// detail page: the next few bookable dates as one-click cards, fetched in a
// single range call (no week paging). Picking a card selects the slot exactly
// like the calendar does; "browse the full calendar" hands over to
// AvailabilityCalendar for anyone planning further ahead. When the window
// holds nothing (or the quick fetch fails) it hands over automatically — the
// calendar owns the harder cases (forward probing, retry).

interface Props {
  serviceId: string;
  serviceType: "APPOINTMENT" | "CLASS";
  locationId?: string; // the default business-location scope (same as the calendar's)
  count?: number;
  onSlotSelected: (slot: SelectedSlot) => void;
  onBrowseCalendar: () => void;
}

const DAY_MS = 86_400_000;
const LOOKAHEAD_DAYS = 42; // one call covers ~6 weeks; anything beyond → calendar

const dayLabel = (iso: string) =>
  new Date(iso).toLocaleDateString([], { weekday: "long" });
const dateLabel = (iso: string) =>
  new Date(iso).toLocaleDateString([], { day: "numeric", month: "short" });
const timeLabel = (iso: string) =>
  new Date(iso).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

export default function UpcomingSlots({
  serviceId,
  serviceType,
  locationId,
  count = 8,
  onSlotSelected,
  onBrowseCalendar,
}: Props) {
  const [slots, setSlots] = useState<SelectedSlot[]>([]);
  const [status, setStatus] = useState<"loading" | "ready">("loading");

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const from = new Date();
        const to = new Date(from.getTime() + LOOKAHEAD_DAYS * DAY_MS);
        const raw = await fetchSlots(serviceId, serviceType, from, to, { locationId });
        if (cancelled) return;
        // fetchSlots includes full sessions (the calendar shows them as
        // "Full") — the quick-pick list only offers actually bookable dates.
        const sorted = raw
          .filter((s) => s.localStartDate)
          .filter((s) => s.bookable !== false && (s.remainingCapacity == null || s.remainingCapacity > 0))
          .sort((a, b) => a.localStartDate!.localeCompare(b.localStartDate!));
        if (sorted.length === 0) {
          onBrowseCalendar();
          return;
        }
        setSlots(sorted.slice(0, count));
        setStatus("ready");
      } catch (err) {
        console.error("[upcoming-slots] fetch failed:", err);
        if (!cancelled) onBrowseCalendar();
      }
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- fetch once per mount config
  }, [serviceId, serviceType, locationId, count]);

  if (status === "loading") {
    return <p className="availability-loading">Finding the next available dates…</p>;
  }

  return (
    <div className="upcoming-slots">
      <div className="upcoming-slots-grid" role="group" aria-label="Next available dates">
        {slots.map((s) => {
          const id = s.serviceType === "CLASS" ? s.eventId : s.scheduleId;
          return (
            <button
              key={`${s.localStartDate}|${id}`}
              type="button"
              className="upcoming-slot"
              onClick={() => onSlotSelected(s)}
            >
              <span className="upcoming-slot-day">{dayLabel(s.localStartDate!)}</span>
              <span className="upcoming-slot-date">{dateLabel(s.localStartDate!)}</span>
              <span className="upcoming-slot-time">
                {timeLabel(s.localStartDate!)}
                {s.localEndDate ? ` – ${timeLabel(s.localEndDate)}` : ""}
              </span>
              {s.remainingCapacity != null && (
                <span
                  className={
                    "upcoming-slot-spots" + (s.remainingCapacity <= 3 ? " is-low" : "")
                  }
                >
                  {s.remainingCapacity === 1
                    ? "1 spot left"
                    : `${s.remainingCapacity} spots left`}
                </span>
              )}
            </button>
          );
        })}
      </div>
      <div className="upcoming-slots-foot">
        <p className="upcoming-slots-hint">Pick a date to reserve — it takes a minute.</p>
        <button type="button" className="link-arrow upcoming-slots-more" onClick={onBrowseCalendar}>
          Browse the full calendar
        </button>
      </div>
    </div>
  );
}
