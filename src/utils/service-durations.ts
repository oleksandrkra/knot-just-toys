import { eventTimeSlots } from "@wix/bookings";
import { auth } from "@wix/essentials";

// CLASS services don't persist a session length on the service record — the
// Services API ignores `availabilityConstraints.sessionDurations` for CLASS
// (see .agents/skills/wix-manage/references/bookings/create-class-service.md),
// so the real duration lives only on the scheduled calendar events. One
// batched listEventTimeSlots call resolves it for any number of services.
//
// Returns minutes keyed by serviceId; a service with no upcoming session is
// simply absent (callers hide the duration rather than guessing).

const pad = (n: number) => String(n).padStart(2, "0");
// Local date string YYYY-MM-DDThh:mm:ss (no Z) — the time-slots APIs expect
// local time (same format as AvailabilityCalendar.tsx).
const localDateString = (d: Date) =>
  `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;

const LOOKAHEAD_DAYS = 120;

export async function fetchSessionDurations(
  serviceIds: string[],
): Promise<Record<string, number>> {
  const durations: Record<string, number> = {};
  const ids = serviceIds.filter(Boolean);
  if (ids.length === 0) return durations;

  try {
    const from = new Date();
    const to = new Date(from.getTime() + LOOKAHEAD_DAYS * 24 * 60 * 60 * 1000);
    const result = await auth.elevate(eventTimeSlots.listEventTimeSlots)({
      serviceIds: ids,
      fromLocalDate: localDateString(from),
      toLocalDate: localDateString(to),
      timeZone: "UTC",
      includeNonBookable: true,
      cursorPaging: { limit: 100 },
    });
    for (const slot of result.timeSlots ?? []) {
      const id = slot.serviceId;
      if (!id || durations[id] || !slot.localStartDate || !slot.localEndDate) continue;
      const minutes = Math.round(
        (new Date(slot.localEndDate).getTime() - new Date(slot.localStartDate).getTime()) / 60000,
      );
      if (minutes > 0) durations[id] = minutes;
    }
  } catch (err) {
    console.error("[bookings] session duration lookup failed:", err);
  }
  return durations;
}

// Fallback chain shared by every page that shows a duration: the service's own
// sessionDurations (populated for APPOINTMENT services) → event-derived map →
// undefined (hide the label; never show a made-up "60 min").
export function serviceDuration(
  service: any,
  eventDurations: Record<string, number>,
): number | undefined {
  return (
    service?.schedule?.availabilityConstraints?.sessionDurations?.[0] ??
    eventDurations[service?._id] ??
    undefined
  );
}

// Human label shared by cards and the detail page — "2 h" reads better than
// "120 min" for the whole-hour sessions this site schedules.
export function formatDuration(minutes?: number): string | undefined {
  if (!minutes || minutes <= 0) return undefined;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h && m) return `${h} h ${m} min`;
  if (h) return `${h} h`;
  return `${m} min`;
}
