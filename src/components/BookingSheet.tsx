import DressArt from "./DressArt";
import { BookingStatusBadge } from "./Badges";
import { Booking, BookingStatus, currency, formatLong, getDress } from "../data";
import { useStore } from "../store";

type Action = { label: string; status: BookingStatus; kind: "primary" | "ghost" | "danger" };

function actionsFor(status: BookingStatus): Action[] {
  switch (status) {
    case "pending":
      return [
        { label: "Approve booking", status: "approved", kind: "primary" },
        { label: "Decline", status: "cancelled", kind: "danger" },
      ];
    case "approved":
      return [
        { label: "Mark picked up", status: "picked-up", kind: "primary" },
        { label: "Cancel booking", status: "cancelled", kind: "danger" },
      ];
    case "picked-up":
      return [{ label: "Mark returned", status: "returned", kind: "primary" }];
    case "returned":
      return [{ label: "Mark cleaned", status: "cleaned", kind: "primary" }];
    default:
      return [];
  }
}

export default function BookingSheet({
  booking,
  onClose,
}: {
  booking: Booking | null;
  onClose: () => void;
}) {
  const { updateBookingStatus } = useStore();
  if (!booking) return null;
  const dress = getDress(booking.dressId);
  const actions = actionsFor(booking.status);

  return (
    <div className="sheet-backdrop" onClick={onClose}>
      <div
        className="sheet"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-label="Booking details"
      >
        <div className="sheet-handle" />
        <button className="sheet-close" onClick={onClose} aria-label="Close">
          ✕
        </button>

        <div className="sheet-head">
          <div className="sheet-img">
            {dress && (
              <DressArt palette={dress.palette} silhouette={dress.silhouette} />
            )}
          </div>
          <div>
            <h3>{dress?.name}</h3>
            <span className="designer">Booking #{booking.id}</span>
            <div className="sheet-badge">
              <BookingStatusBadge status={booking.status} />
            </div>
          </div>
        </div>

        <div className="sheet-section">
          <span className="sheet-label">Customer</span>
          <div className="sheet-customer">
            <strong>{booking.customerName}</strong>
            <a href={`tel:${booking.phone}`}>{booking.phone}</a>
            <a href={`mailto:${booking.email}`}>{booking.email}</a>
          </div>
        </div>

        <div className="sheet-grid">
          <div>
            <span className="sheet-label">Dress</span>
            <strong>{dress?.name}</strong>
          </div>
          <div>
            <span className="sheet-label">Size</span>
            <strong>{booking.size}</strong>
          </div>
          <div>
            <span className="sheet-label">Pickup</span>
            <strong>{formatLong(booking.startDate)}</strong>
          </div>
          <div>
            <span className="sheet-label">Return</span>
            <strong>{formatLong(booking.endDate)}</strong>
          </div>
        </div>

        <div className="sheet-pay">
          <div className={`pay-chip ${booking.paymentStatus}`}>
            <span>Payment</span>
            <strong>
              {booking.paymentStatus === "paid"
                ? `Paid · ${currency(booking.rentalPrice)}`
                : "Unpaid"}
            </strong>
          </div>
          <div className={`pay-chip dep-${booking.depositStatus}`}>
            <span>Deposit</span>
            <strong>
              {booking.depositStatus === "held" && `Held · ${currency(booking.deposit)}`}
              {booking.depositStatus === "released" && `Released · ${currency(booking.deposit)}`}
              {booking.depositStatus === "unpaid" && "Unpaid"}
            </strong>
          </div>
        </div>

        {actions.length > 0 ? (
          <div className="sheet-actions">
            {actions.map((a) => (
              <button
                key={a.status}
                className={`btn btn-block ${
                  a.kind === "primary"
                    ? "btn-lg"
                    : a.kind === "danger"
                    ? "btn-danger"
                    : "btn-ghost"
                }`}
                onClick={() => {
                  updateBookingStatus(booking.id, a.status);
                  onClose();
                }}
              >
                {a.label}
              </button>
            ))}
          </div>
        ) : (
          <p className="sheet-done">
            {booking.status === "cancelled"
              ? "This booking was cancelled."
              : "This rental is complete. 🎉"}
          </p>
        )}
      </div>
    </div>
  );
}
