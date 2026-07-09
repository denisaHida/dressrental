import { Link, useParams } from "react-router-dom";
import DressArt from "../components/DressArt";
import { CustomerHeader } from "../components/Layout";
import { currency, formatLong } from "../data";
import { useStore } from "../store";

export default function Confirmation() {
  const { id = "" } = useParams();
  const { bookings, dresses, clearDraft } = useStore();
  const booking = bookings.find((b) => b.id === id);
  const dress = booking ? dresses.find((d) => d.id === booking.dressId) : null;

  if (!booking || !dress) {
    return (
      <div className="page-customer">
        <CustomerHeader />
        <div className="catalog-hero">
          <h1>Booking not found</h1>
          <Link to="/catalog" className="btn">
            Back to collection
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page-customer">
      <CustomerHeader />

      <div className="confirm-wrap">
        <div className="confirm-check">✓</div>
        <span className="eyebrow">Payment successful</span>
        <h1>You're all booked!</h1>
        <p className="confirm-lead">
          Thank you, {booking.customerName.split(" ")[0]}. Your reservation for
          the <strong>{dress.name}</strong> is confirmed.
        </p>

        <div className="card confirm-card">
          <div className="confirm-dress">
            <div className="confirm-img">
              <DressArt palette={dress.palette} silhouette={dress.silhouette} />
            </div>
            <div>
              <h3>{dress.name}</h3>
              <span className="designer">{dress.designer}</span>
              <div className="confirm-ref">Booking ref · #{booking.id}</div>
            </div>
          </div>
          <div className="confirm-rows">
            <div>
              <span>Size</span>
              <strong>{booking.size}</strong>
            </div>
            <div>
              <span>Pickup</span>
              <strong>{formatLong(booking.startDate)}</strong>
            </div>
            <div>
              <span>Return</span>
              <strong>{formatLong(booking.endDate)}</strong>
            </div>
            <div>
              <span>Paid today</span>
              <strong>{currency(booking.total)}</strong>
            </div>
          </div>
        </div>

        <div className="confirm-notices">
          <div className="notice">
            <span className="notice-icon">✉</span>
            <div>
              <strong>Confirmation email sent</strong>
              <p>A receipt and pickup details are on their way to {booking.email}.</p>
            </div>
          </div>
          <div className="notice">
            <span className="notice-icon">⏰</span>
            <div>
              <strong>Reminder scheduled</strong>
              <p>We'll text you 24 hours before pickup at {booking.phone}.</p>
            </div>
          </div>
          <div className="notice">
            <span className="notice-icon">↩</span>
            <div>
              <strong>Return reminder</strong>
              <p>
                We'll remind you the day before your {formatLong(booking.endDate)}{" "}
                return. Cleaning is included.
              </p>
            </div>
          </div>
        </div>

        <div className="confirm-cta">
          <Link to="/catalog" className="btn btn-lg" onClick={() => clearDraft()}>
            Browse more dresses
          </Link>
          <Link to="/" className="btn btn-ghost btn-lg" onClick={() => clearDraft()}>
            Back to home
          </Link>
        </div>
      </div>
    </div>
  );
}
