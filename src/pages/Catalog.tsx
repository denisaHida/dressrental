import { useState } from "react";
import { Link } from "react-router-dom";
import DressArt from "../components/DressArt";
import { AvailabilityBadge } from "../components/Badges";
import { CustomerHeader } from "../components/Layout";
import { useStore } from "../store";

const filters = ["All", "Available", "Evening Gown", "Cocktail Dress", "Slip Dress"];

export default function Catalog() {
  const { dresses, dressStatus } = useStore();
  const [filter, setFilter] = useState("All");

  const visible = dresses.filter((d) => {
    if (filter === "All") return true;
    if (filter === "Available") return dressStatus(d.id) === "available";
    return d.category === filter;
  });

  return (
    <div className="page-customer">
      <CustomerHeader />

      <div className="catalog-hero">
        <span className="eyebrow">The Collection</span>
        <h1>Find your moment</h1>
        <p>
          Every piece is dry-cleaned, quality-checked, and ready to wear. Tap
          any dress to see availability and reserve your dates.
        </p>
      </div>

      <div className="filter-row">
        {filters.map((f) => (
          <button
            key={f}
            className={`chip ${filter === f ? "active" : ""}`}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="catalog-grid">
        {visible.map((d) => {
          const status = dressStatus(d.id);
          return (
            <Link to={`/dress/${d.id}`} key={d.id} className="dress-card">
              <div className="dress-card-img">
                <DressArt palette={d.palette} silhouette={d.silhouette} />
                <div className="dress-card-badge">
                  <AvailabilityBadge status={status} />
                </div>
              </div>
              <div className="dress-card-body">
                <div className="dress-card-top">
                  <h3>{d.name}</h3>
                  <span className="price">${d.rentalPrice}</span>
                </div>
                <span className="designer">{d.designer}</span>
                <p className="dress-card-desc">{d.shortDescription}</p>
                <div className="dress-card-foot">
                  <div className="sizes">
                    {d.sizes.map((s) => (
                      <span key={s} className="size-pill">
                        {s}
                      </span>
                    ))}
                  </div>
                  <span className="per">/ rental</span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {visible.length === 0 && (
        <p className="empty-note">No dresses match this filter right now.</p>
      )}
    </div>
  );
}
