import { useState } from "react";
import DressArt from "../components/DressArt";
import { DressStatusBadge } from "../components/Badges";
import { DressStatus, currency } from "../data";
import { useStore } from "../store";

const statusCycle: DressStatus[] = [
  "available",
  "booked",
  "cleaning",
  "maintenance",
];

export default function OwnerInventory() {
  const { dresses, dressStatus, setDressStatus } = useStore();
  const [editing, setEditing] = useState<string | null>(null);

  const counts = statusCycle.reduce(
    (acc, s) => {
      acc[s] = dresses.filter((d) => dressStatus(d.id) === s).length;
      return acc;
    },
    {} as Record<DressStatus, number>
  );

  return (
    <div className="owner-page">
      <header className="owner-head">
        <div>
          <span className="owner-greeting">Your rail</span>
          <h1>Inventory</h1>
        </div>
      </header>

      <div className="inv-summary">
        {statusCycle.map((s) => (
          <div key={s} className={`inv-stat inv-${s}`}>
            <strong>{counts[s]}</strong>
            <span>{s}</span>
          </div>
        ))}
      </div>

      <div className="inv-list">
        {dresses.map((d) => {
          const status = dressStatus(d.id);
          const open = editing === d.id;
          return (
            <div key={d.id} className="inv-item">
              <div className="inv-img">
                <DressArt palette={d.palette} silhouette={d.silhouette} />
              </div>
              <div className="inv-body">
                <div className="inv-top">
                  <div>
                    <h3>{d.name}</h3>
                    <span className="designer">
                      {d.designer} · {currency(d.rentalPrice)}
                    </span>
                  </div>
                  <DressStatusBadge status={status} />
                </div>
                <div className="inv-sizes">
                  {d.sizes.map((s) => (
                    <span key={s} className="size-pill sm">
                      {s}
                    </span>
                  ))}
                </div>

                <button
                  className="inv-edit-toggle"
                  onClick={() => setEditing(open ? null : d.id)}
                >
                  {open ? "Close" : "Update status"}
                </button>

                {open && (
                  <div className="inv-status-picker">
                    {statusCycle.map((s) => (
                      <button
                        key={s}
                        className={`status-opt s-${s} ${
                          status === s ? "active" : ""
                        }`}
                        onClick={() => {
                          setDressStatus(d.id, s);
                          setEditing(null);
                        }}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
