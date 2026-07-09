import { useMemo, useState } from "react";
import DressArt from "../components/DressArt";
import BookingSheet from "../components/BookingSheet";
import { BookingStatusBadge } from "../components/Badges";
import {
  Booking,
  formatLong,
  getDress,
  iso,
  parseISO,
  today,
} from "../data";
import { useStore } from "../store";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

// A booking "occupies" a day if that day falls within its pickup→return span.
function bookingsOnDay(dISO: string, bookings: Booking[]): Booking[] {
  const t = parseISO(dISO).getTime();
  return bookings.filter(
    (b) =>
      b.status !== "cancelled" &&
      t >= parseISO(b.startDate).getTime() &&
      t <= parseISO(b.endDate).getTime()
  );
}

export default function OwnerCalendar() {
  const { bookings } = useStore();
  const t = today();
  const [view, setView] = useState(new Date(t.getFullYear(), t.getMonth(), 1));
  const [selected, setSelected] = useState<string>(iso(t));
  const [active, setActive] = useState<Booking | null>(null);

  const monthStart = new Date(view.getFullYear(), view.getMonth(), 1);
  const daysInMonth = new Date(
    view.getFullYear(),
    view.getMonth() + 1,
    0
  ).getDate();
  const leading = monthStart.getDay();

  const cells: (Date | null)[] = [];
  for (let i = 0; i < leading; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++)
    cells.push(new Date(view.getFullYear(), view.getMonth(), d));

  const dayBookings = useMemo(
    () => bookingsOnDay(selected, bookings),
    [selected, bookings]
  );

  return (
    <div className="owner-page">
      <header className="owner-head">
        <div>
          <span className="owner-greeting">Bookings</span>
          <h1>Calendar</h1>
        </div>
      </header>

      <div className="card owner-cal">
        <div className="calendar-head">
          <button
            className="cal-nav"
            onClick={() =>
              setView(new Date(view.getFullYear(), view.getMonth() - 1, 1))
            }
            aria-label="Previous month"
          >
            ‹
          </button>
          <span className="calendar-month">
            {view.toLocaleDateString("en-US", {
              month: "long",
              year: "numeric",
            })}
          </span>
          <button
            className="cal-nav"
            onClick={() =>
              setView(new Date(view.getFullYear(), view.getMonth() + 1, 1))
            }
            aria-label="Next month"
          >
            ›
          </button>
        </div>

        <div className="owner-cal-grid">
          {WEEKDAYS.map((w) => (
            <div key={w} className="cal-weekday">
              {w[0]}
            </div>
          ))}
          {cells.map((date, i) => {
            if (!date) return <div key={`b${i}`} className="cal-cell empty" />;
            const dISO = iso(date);
            const items = bookingsOnDay(dISO, bookings);
            const isToday = dISO === iso(t);
            const isSel = dISO === selected;
            return (
              <button
                key={dISO}
                className={`ocal-cell ${isSel ? "selected" : ""} ${
                  isToday ? "today" : ""
                }`}
                onClick={() => setSelected(dISO)}
              >
                <span className="ocal-num">{date.getDate()}</span>
                {items.length > 0 && (
                  <span className="ocal-dots">
                    {items.slice(0, 3).map((b) => (
                      <i
                        key={b.id}
                        className="ocal-dot"
                        style={{
                          background: getDress(b.dressId)?.palette.fabric2,
                        }}
                      />
                    ))}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="owner-section">
        <div className="owner-section-head">
          <h2>{formatLong(selected)}</h2>
          <span className="count-pill">{dayBookings.length}</span>
        </div>
        {dayBookings.length ? (
          <div className="b-list">
            {dayBookings.map((b) => {
              const dress = getDress(b.dressId);
              const isPickup = b.startDate === selected;
              const isReturn = b.endDate === selected;
              return (
                <button
                  key={b.id}
                  className="b-row"
                  onClick={() => setActive(b)}
                >
                  <div className="b-row-img">
                    {dress && (
                      <DressArt
                        palette={dress.palette}
                        silhouette={dress.silhouette}
                      />
                    )}
                  </div>
                  <div className="b-row-main">
                    <div className="b-row-top">
                      <strong>{b.customerName}</strong>
                      {isPickup && <span className="b-time">Pickup</span>}
                      {isReturn && !isPickup && (
                        <span className="b-time return">Return</span>
                      )}
                    </div>
                    <span className="b-row-sub">{dress?.name}</span>
                    <BookingStatusBadge status={b.status} />
                  </div>
                  <span className="b-row-chev">›</span>
                </button>
              );
            })}
          </div>
        ) : (
          <p className="empty-note small">No bookings on this day.</p>
        )}
      </div>

      <BookingSheet booking={active} onClose={() => setActive(null)} />
    </div>
  );
}
