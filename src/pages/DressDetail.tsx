import { useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import DressArt from "../components/DressArt";
import Calendar from "../components/Calendar";
import { AvailabilityBadge } from "../components/Badges";
import { CustomerHeader } from "../components/Layout";
import { bookedRangesFor, currency, daysBetween, formatLong } from "../data";
import { useStore } from "../store";

export default function DressDetail() {
  const { id = "" } = useParams();
  const navigate = useNavigate();
  const { dresses, dressStatus, bookings, setDraft } = useStore();
  const dress = dresses.find((d) => d.id === id);

  const [galleryIdx, setGalleryIdx] = useState(0);
  const [size, setSize] = useState<string>("");
  const [start, setStart] = useState<string>();
  const [end, setEnd] = useState<string>();

  const bookedRanges = useMemo(
    () => bookedRangesFor(id, bookings),
    [id, bookings]
  );

  if (!dress) {
    return (
      <div className="page-customer">
        <CustomerHeader />
        <div className="catalog-hero">
          <h1>Dress not found</h1>
          <Link to="/catalog" className="btn">
            Back to collection
          </Link>
        </div>
      </div>
    );
  }

  const status = dressStatus(dress.id);
  const nights = start && end ? daysBetween(start, end) + 1 : 0;
  const activePalette = dress.gallery[galleryIdx] ?? dress.palette;

  const canContinue = size && start && end;

  const handleContinue = () => {
    if (!canContinue) return;
    setDraft({
      dressId: dress.id,
      size,
      startDate: start,
      endDate: end,
    });
    navigate(`/book/${dress.id}`);
  };

  return (
    <div className="page-customer">
      <CustomerHeader />

      <div className="detail-crumbs">
        <Link to="/catalog">← Back to collection</Link>
      </div>

      <div className="detail-layout">
        <div className="detail-gallery">
          <div className="detail-main-img">
            <DressArt palette={activePalette} silhouette={dress.silhouette} />
            <div className="detail-badge">
              <AvailabilityBadge status={status} />
            </div>
          </div>
          <div className="thumb-row">
            {dress.gallery.map((p, i) => (
              <button
                key={i}
                className={`thumb ${i === galleryIdx ? "active" : ""}`}
                onClick={() => setGalleryIdx(i)}
                aria-label={`View colour ${i + 1}`}
              >
                <DressArt palette={p} silhouette={dress.silhouette} />
              </button>
            ))}
          </div>
        </div>

        <div className="detail-info">
          <span className="designer">{dress.designer}</span>
          <h1>{dress.name}</h1>
          <div className="detail-price-row">
            <span className="detail-price">{currency(dress.rentalPrice)}</span>
            <span className="per">per rental</span>
          </div>
          <p className="detail-desc">{dress.description}</p>

          <div className="detail-block">
            <label className="detail-label">Select size</label>
            <div className="size-select">
              {dress.sizes.map((s) => (
                <button
                  key={s}
                  className={`size-opt ${size === s ? "active" : ""}`}
                  onClick={() => setSize(s)}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="detail-block">
            <label className="detail-label">Choose your rental dates</label>
            <Calendar
              bookedRanges={bookedRanges}
              startDate={start}
              endDate={end}
              onSelect={(s, e) => {
                setStart(s);
                setEnd(e);
              }}
            />
          </div>

          <div className="detail-summary">
            <div className="ds-row">
              <span>Pickup</span>
              <strong>{start ? formatLong(start) : "—"}</strong>
            </div>
            <div className="ds-row">
              <span>Return</span>
              <strong>{end ? formatLong(end) : "—"}</strong>
            </div>
            <div className="ds-row">
              <span>Rental length</span>
              <strong>{nights ? `${nights} day${nights > 1 ? "s" : ""}` : "—"}</strong>
            </div>
            <div className="ds-row total">
              <span>Rental price</span>
              <strong>{currency(dress.rentalPrice)}</strong>
            </div>
            <div className="ds-row muted">
              <span>Refundable deposit</span>
              <strong>{currency(dress.deposit)}</strong>
            </div>
          </div>

          <button
            className="btn btn-lg btn-block"
            disabled={!canContinue}
            onClick={handleContinue}
          >
            {canContinue ? "Continue to booking" : "Select size & dates"}
          </button>
          {status !== "available" && (
            <p className="soft-warning">
              This dress is currently {status}. You can still request dates —
              the boutique will confirm availability.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
