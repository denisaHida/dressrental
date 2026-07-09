import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useStore } from "../store";

export function Logo({ small }: { small?: boolean }) {
  return (
    <Link to="/" className={`logo ${small ? "logo-sm" : ""}`}>
      <span className="logo-mark">A</span>
      <span className="logo-text">
        Atelier
        <em>rental boutique</em>
      </span>
    </Link>
  );
}

export function CustomerHeader() {
  return (
    <header className="cust-header">
      <Logo small />
      <nav className="cust-nav">
        <NavLink to="/catalog">Collection</NavLink>
        <Link to="/catalog" className="btn btn-mini">
          Book a Dress
        </Link>
      </nav>
    </header>
  );
}

const ownerTabs = [
  { to: "/owner", label: "Dashboard", icon: "◆", end: true },
  { to: "/owner/calendar", label: "Calendar", icon: "▦", end: false },
  { to: "/owner/inventory", label: "Inventory", icon: "▤", end: false },
  { to: "/owner/notifications", label: "Alerts", icon: "✦", end: false },
];

export function OwnerTabBar() {
  const { notifications } = useStore();
  const unread = notifications.filter((n) => !n.read).length;
  return (
    <nav className="owner-tabs">
      {ownerTabs.map((t) => (
        <NavLink
          key={t.to}
          to={t.to}
          end={t.end}
          className={({ isActive }) => `owner-tab ${isActive ? "active" : ""}`}
        >
          <span className="owner-tab-icon">
            {t.icon}
            {t.label === "Alerts" && unread > 0 && (
              <span className="tab-badge">{unread}</span>
            )}
          </span>
          <span className="owner-tab-label">{t.label}</span>
        </NavLink>
      ))}
    </nav>
  );
}

// Floating demo control to jump between the two experiences.
export function RoleSwitcher() {
  const { role, setRole } = useStore();
  const navigate = useNavigate();
  const location = useLocation();
  const onOwner = location.pathname.startsWith("/owner");

  const go = (r: "customer" | "owner") => {
    setRole(r);
    navigate(r === "owner" ? "/owner" : "/");
  };

  return (
    <div className="role-switcher" role="group" aria-label="Switch demo view">
      <span className="role-switcher-label">Viewing as</span>
      <div className="role-toggle">
        <button
          className={!onOwner ? "active" : ""}
          onClick={() => go("customer")}
        >
          Customer
        </button>
        <button
          className={onOwner ? "active" : ""}
          onClick={() => go("owner")}
        >
          Owner
        </button>
      </div>
    </div>
  );
}
