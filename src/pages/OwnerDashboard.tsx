import { useMemo, useState } from "react";
import DressArt from "../components/DressArt";
import BookingSheet from "../components/BookingSheet";
import { BookingStatusBadge } from "../components/Badges";
import {
  Booking,
  formatPretty,
  getDress,
  iso,
  today,
} from "../data";
import { useStore } from "../store";

function BookingRow({
  b,
  onClick,
  tag,
}: {
  b: Booking;
  onClick: () => void;
  tag?: string;
}) {
  const dress = getDress(b.dressId);
  return (
    <button className="b-row" onClick={onClick}>
      <div className="b-row-img">
        {dress && (
          <DressArt palette={dress.palette} silhouette={dress.silhouette} />
        )}
      </div>
      <div className="b-row-main">
        <div className="b-row-top">
          <strong>{b.customerName}</strong>
          {tag && <span className="b-time">{tag}</span>}
        </div>
        <span className="b-row-sub">
          {dress?.name} · {formatPretty(b.startDate)} → {formatPretty(b.endDate)}
        </span>
        <BookingStatusBadge status={b.status} />
      </div>
      <span className="b-row-chev">›</span>
    </button>
  );
}

export default function OwnerDashboard() {
  const { bookings } = useStore();
  const [active, setActive] = useState<Booking | null>(null);
  const todayISO = iso(today());

  const { pickups, returns, upcoming, pending } = useMemo(() => {
    const live = bookings.filter((b) => b.status !== "cancelled");
    return {
      pickups: live.filter(
        (b) => b.startDate === todayISO && b.status !== "returned" && b.status !== "cleaned"
      ),
      returns: live.filter(
        (b) => b.endDate === todayISO && (b.status === "picked-up" || b.status === "approved")
      ),
      upcoming: live
        .filter((b) => b.startDate > todayISO)
        .sort((a, b) => a.startDate.localeCompare(b.startDate)),
      pending: live.filter((b) => b.status === "pending"),
    };
  }, [bookings, todayISO]);

  const activeCount = bookings.filter(
    (b) => b.status === "picked-up" || b.status === "approved"
  ).length;

  return (
    <div className="owner-page">
      <header className="owner-head">
        <div>
          <span className="owner-greeting">Good morning, Camille</span>
          <h1>Dashboard</h1>
        </div>
        <div className="owner-date">
          {today().toLocaleDateString("en-US", {
            weekday: "long",
            month: "long",
            day: "numeric",
          })}
        </div>
      </header>

      <div className="stat-row">
        <div className="stat">
          <strong>{pickups.length}</strong>
          <span>Today's pickups</span>
        </div>
        <div className="stat">
          <strong>{returns.length}</strong>
          <span>Today's returns</span>
        </div>
        <div className="stat">
          <strong>{activeCount}</strong>
          <span>Active rentals</span>
        </div>
        <div className="stat accent">
          <strong>{pending.length}</strong>
          <span>Need approval</span>
        </div>
      </div>

      {pending.length > 0 && (
        <section className="owner-section">
          <div className="owner-section-head">
            <h2>Awaiting your approval</h2>
            <span className="count-pill">{pending.length}</span>
          </div>
          <div className="b-list">
            {pending.map((b) => (
              <BookingRow key={b.id} b={b} onClick={() => setActive(b)} tag="New" />
            ))}
          </div>
        </section>
      )}

      <section className="owner-section">
        <div className="owner-section-head">
          <h2>Today's pickups</h2>
        </div>
        {pickups.length ? (
          <div className="b-list">
            {pickups.map((b) => (
              <BookingRow
                key={b.id}
                b={b}
                onClick={() => setActive(b)}
                tag="Pickup"
              />
            ))}
          </div>
        ) : (
          <p className="empty-note small">No pickups scheduled today.</p>
        )}
      </section>

      <section className="owner-section">
        <div className="owner-section-head">
          <h2>Today's returns</h2>
        </div>
        {returns.length ? (
          <div className="b-list">
            {returns.map((b) => (
              <BookingRow
                key={b.id}
                b={b}
                onClick={() => setActive(b)}
                tag="Return"
              />
            ))}
          </div>
        ) : (
          <p className="empty-note small">No returns due today.</p>
        )}
      </section>

      <section className="owner-section">
        <div className="owner-section-head">
          <h2>Upcoming bookings</h2>
        </div>
        {upcoming.length ? (
          <div className="b-list">
            {upcoming.map((b) => (
              <BookingRow
                key={b.id}
                b={b}
                onClick={() => setActive(b)}
                tag={formatPretty(b.startDate)}
              />
            ))}
          </div>
        ) : (
          <p className="empty-note small">No upcoming bookings.</p>
        )}
      </section>

      <BookingSheet booking={active} onClose={() => setActive(null)} />
    </div>
  );
}
