import { AppNotification } from "../data";
import { useStore } from "../store";

const typeMeta: Record<
  AppNotification["type"],
  { icon: string; label: string }
> = {
  confirmation: { icon: "✓", label: "Booking confirmation" },
  reminder: { icon: "⏰", label: "24-hour reminder" },
  "return-reminder": { icon: "↩", label: "Return reminder" },
  deposit: { icon: "$", label: "Deposit update" },
  status: { icon: "✦", label: "Status update" },
};

export default function OwnerNotifications() {
  const { notifications, markAllRead } = useStore();
  const unread = notifications.filter((n) => !n.read).length;

  return (
    <div className="owner-page">
      <header className="owner-head">
        <div>
          <span className="owner-greeting">Automated messaging</span>
          <h1>Notifications</h1>
        </div>
        {unread > 0 && (
          <button className="btn btn-mini ghost" onClick={markAllRead}>
            Mark all read
          </button>
        )}
      </header>

      <div className="notif-intro card">
        <p>
          These messages are sent to your customers <strong>automatically</strong>{" "}
          — confirmations, reminders, and deposit updates. No manual texting
          required.
        </p>
        <span className="fine">Simulated for this demo — nothing is actually sent.</span>
      </div>

      <div className="notif-list">
        {notifications.map((n) => {
          const meta = typeMeta[n.type];
          return (
            <div key={n.id} className={`notif ${n.read ? "" : "unread"}`}>
              <div className={`notif-icon type-${n.type}`}>{meta.icon}</div>
              <div className="notif-body">
                <div className="notif-top">
                  <span className="notif-type">{meta.label}</span>
                  <span className={`notif-channel ch-${n.channel}`}>
                    {n.channel === "email" ? "✉ Email" : "✱ SMS"}
                  </span>
                </div>
                <strong className="notif-title">{n.title}</strong>
                <p className="notif-msg">{n.message}</p>
                <div className="notif-foot">
                  <span>To {n.recipient}</span>
                  <span>{n.time}</span>
                </div>
              </div>
              {!n.read && <span className="notif-unread-dot" />}
            </div>
          );
        })}
      </div>
    </div>
  );
}
