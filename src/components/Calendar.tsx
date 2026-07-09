import { useState } from "react";
import { addDays, iso, parseISO, today } from "../data";

type Range = { start: string; end: string };

type Props = {
  bookedRanges: Range[];
  startDate?: string;
  endDate?: string;
  onSelect: (start?: string, end?: string) => void;
};

const WEEKDAYS = ["S", "M", "T", "W", "T", "F", "S"];

function isBooked(dateISO: string, ranges: Range[]): boolean {
  const t = parseISO(dateISO).getTime();
  return ranges.some(
    (r) => t >= parseISO(r.start).getTime() && t <= parseISO(r.end).getTime()
  );
}

// Does the inclusive range [a,b] overlap any booked range?
function rangeHasConflict(a: string, b: string, ranges: Range[]): boolean {
  const start = parseISO(a).getTime();
  const end = parseISO(b).getTime();
  return ranges.some((r) => {
    const rs = parseISO(r.start).getTime();
    const re = parseISO(r.end).getTime();
    return start <= re && end >= rs;
  });
}

export default function Calendar({
  bookedRanges,
  startDate,
  endDate,
  onSelect,
}: Props) {
  const t = today();
  const [view, setView] = useState(new Date(t.getFullYear(), t.getMonth(), 1));

  const monthStart = new Date(view.getFullYear(), view.getMonth(), 1);
  const daysInMonth = new Date(
    view.getFullYear(),
    view.getMonth() + 1,
    0
  ).getDate();
  const leadingBlanks = monthStart.getDay();

  const cells: (Date | null)[] = [];
  for (let i = 0; i < leadingBlanks; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++)
    cells.push(new Date(view.getFullYear(), view.getMonth(), d));

  const handleClick = (dateISO: string) => {
    // Fresh selection: no start, or a full range already chosen.
    if (!startDate || (startDate && endDate)) {
      onSelect(dateISO, undefined);
      return;
    }
    // Second click: set the end (order it correctly).
    if (parseISO(dateISO).getTime() < parseISO(startDate).getTime()) {
      onSelect(dateISO, undefined);
      return;
    }
    if (rangeHasConflict(startDate, dateISO, bookedRanges)) {
      // A booked day sits inside the chosen span — restart from this click.
      onSelect(dateISO, undefined);
      return;
    }
    onSelect(startDate, dateISO);
  };

  const inSelectedRange = (dISO: string): boolean => {
    if (!startDate || !endDate) return false;
    const t0 = parseISO(dISO).getTime();
    return (
      t0 >= parseISO(startDate).getTime() && t0 <= parseISO(endDate).getTime()
    );
  };

  const canGoPrev =
    view.getFullYear() > t.getFullYear() ||
    (view.getFullYear() === t.getFullYear() && view.getMonth() > t.getMonth());

  return (
    <div className="calendar">
      <div className="calendar-head">
        <button
          className="cal-nav"
          disabled={!canGoPrev}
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

      <div className="calendar-grid">
        {WEEKDAYS.map((w, i) => (
          <div key={`wd${i}`} className="cal-weekday">
            {w}
          </div>
        ))}
        {cells.map((date, i) => {
          if (!date) return <div key={`b${i}`} className="cal-cell empty" />;
          const dISO = iso(date);
          const past =
            date.getTime() < t.getTime();
          const booked = isBooked(dISO, bookedRanges);
          const disabled = past || booked;
          const isStart = dISO === startDate;
          const isEnd = dISO === endDate;
          const selected = inSelectedRange(dISO);
          const isToday = dISO === iso(t);

          const cls = [
            "cal-cell",
            "day",
            disabled ? "disabled" : "",
            booked ? "booked" : "",
            selected ? "selected" : "",
            isStart ? "range-start" : "",
            isEnd ? "range-end" : "",
            isToday ? "today" : "",
          ]
            .filter(Boolean)
            .join(" ");

          return (
            <button
              key={dISO}
              className={cls}
              disabled={disabled}
              onClick={() => handleClick(dISO)}
            >
              {date.getDate()}
            </button>
          );
        })}
      </div>

      <div className="calendar-legend">
        <span>
          <i className="dot dot-avail" /> Available
        </span>
        <span>
          <i className="dot dot-booked" /> Booked
        </span>
        <span>
          <i className="dot dot-sel" /> Your dates
        </span>
      </div>
    </div>
  );
}
