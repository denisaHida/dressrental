import { BookingStatus, DressStatus } from "../data";

const dressLabels: Record<DressStatus, string> = {
  available: "Available",
  booked: "Booked",
  cleaning: "Cleaning",
  maintenance: "Maintenance",
};

export function DressStatusBadge({ status }: { status: DressStatus }) {
  return (
    <span className={`badge badge-${status}`}>
      <i className="badge-dot" />
      {dressLabels[status]}
    </span>
  );
}

const bookingLabels: Record<BookingStatus, string> = {
  pending: "Pending approval",
  approved: "Approved",
  "picked-up": "Picked up",
  returned: "Returned",
  cleaned: "Cleaned",
  cancelled: "Cancelled",
};

export function BookingStatusBadge({ status }: { status: BookingStatus }) {
  return (
    <span className={`badge b-${status}`}>
      <i className="badge-dot" />
      {bookingLabels[status]}
    </span>
  );
}

export function AvailabilityBadge({ status }: { status: DressStatus }) {
  const available = status === "available";
  return (
    <span className={`avail-badge ${available ? "yes" : "no"}`}>
      {available ? "Available now" : dressLabels[status]}
    </span>
  );
}
