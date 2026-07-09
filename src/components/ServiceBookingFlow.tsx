import { useCallback, useEffect, useState } from "react";
import AvailabilityCalendar, { type StaffMemberOption, type LocationOption } from "./AvailabilityCalendar";
import UpcomingSlots from "./UpcomingSlots";
import BookingForm, { type BookingFormField } from "./BookingForm";
import type { SelectedSlot } from "./bookingDriver";

// ServiceBookingFlow.tsx — client:only="react" coordinator island. Holds the
// selected-slot state shared between the pickers and the form, transitions
// between them, and redirects to the confirmation page on success. The flow
// leads with UpcomingSlots (the next bookable dates as one-click cards) and
// swaps to the full AvailabilityCalendar on request — or automatically when
// the upcoming window is empty — with a back link to return. Picking a slot
// opens BookingForm in a modal over the picker (backdrop / ✕ / Esc all
// close it), so "choose another time" never loses the visitor's place on the
// page. The SSR detail page passes the full `service` (the driver reads its
// payment/policy), the booking-form `fields` (the @wix/forms schema), the
// service's `staffMembers` (for the optional instructor picker), the
// service's business `locations` + the catalog-chosen `locationId` (so
// availability scopes to one location) through to both.

interface Props {
  service: any;
  serviceName: string;
  serviceType: "APPOINTMENT" | "CLASS";
  fields: BookingFormField[];
  staffMembers?: StaffMemberOption[];
  locations?: LocationOption[];
  locationId?: string;
}

export default function ServiceBookingFlow({
  service,
  serviceName,
  serviceType,
  fields,
  staffMembers,
  locations,
  locationId,
}: Props) {
  const [selectedSlot, setSelectedSlot] = useState<SelectedSlot | null>(null);
  const [view, setView] = useState<"upcoming" | "calendar">("upcoming");

  const handleSuccess = (_orderId: string, startDate?: string) => {
    const params = new URLSearchParams();
    if (startDate) params.set("startDate", startDate);
    if (serviceName) params.set("service", serviceName);
    window.location.href = `/booking-confirmation?${params.toString()}`;
  };

  const closeModal = useCallback(() => setSelectedSlot(null), []);

  // Modal manners while a slot is picked: Esc closes, page scroll locks.
  useEffect(() => {
    if (!selectedSlot) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [selectedSlot, closeModal]);

  // Same location defaulting the calendar applies: the carried catalog choice
  // when it's one of the service's locations, else the first.
  const defaultLocationId =
    locationId && (locations ?? []).some((l) => l._id === locationId)
      ? locationId
      : locations?.[0]?._id;

  return (
    <>
      {view === "upcoming" ? (
        <UpcomingSlots
          serviceId={service._id}
          serviceType={serviceType}
          locationId={defaultLocationId}
          onSlotSelected={setSelectedSlot}
          onBrowseCalendar={() => setView("calendar")}
        />
      ) : (
        <div className="availability-calendar-wrap">
          <button type="button" className="availability-back" onClick={() => setView("upcoming")}>
            ← Back to next available dates
          </button>
          <AvailabilityCalendar
            serviceId={service._id}
            serviceName={serviceName}
            serviceType={serviceType}
            staffMembers={staffMembers}
            locations={locations}
            locationId={locationId}
            onSlotSelected={setSelectedSlot}
          />
        </div>
      )}
      {selectedSlot && (
        <div className="booking-modal-overlay" onClick={closeModal} role="presentation">
          <div
            className="booking-modal"
            role="dialog"
            aria-modal="true"
            aria-label={`Reserve ${serviceName}`}
            onClick={(e) => e.stopPropagation()}
          >
            <button type="button" className="booking-modal-close" aria-label="Close" onClick={closeModal}>
              ✕
            </button>
            <BookingForm
              service={service}
              serviceName={serviceName}
              slot={selectedSlot}
              fields={fields}
              onSuccess={handleSuccess}
              onCancel={closeModal}
            />
          </div>
        </div>
      )}
    </>
  );
}
