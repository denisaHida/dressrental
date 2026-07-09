import {
  createContext,
  useContext,
  useMemo,
  useState,
  ReactNode,
} from "react";
import {
  AppNotification,
  Booking,
  BookingStatus,
  Dress,
  DressStatus,
  dresses as seedDresses,
  getDress,
  seedBookings,
} from "./data";

type Role = "customer" | "owner";

export type BookingDraft = {
  dressId: string;
  size: string;
  startDate: string;
  endDate: string;
  customerName: string;
  email: string;
  phone: string;
};

type Store = {
  role: Role;
  setRole: (r: Role) => void;

  dresses: Dress[];
  dressStatus: (id: string) => DressStatus;
  setDressStatus: (id: string, status: DressStatus) => void;

  bookings: Booking[];
  addBooking: (b: Booking) => void;
  updateBookingStatus: (id: string, status: BookingStatus) => void;

  notifications: AppNotification[];
  markAllRead: () => void;

  draft: Partial<BookingDraft>;
  setDraft: (d: Partial<BookingDraft>) => void;
  clearDraft: () => void;
};

const StoreContext = createContext<Store | null>(null);

let notifCounter = 0;
const nid = () => `n${Date.now()}_${notifCounter++}`;

const startingNotifications: AppNotification[] = [
  {
    id: nid(),
    type: "confirmation",
    title: "Booking confirmed — Colette Cocktail",
    message:
      "Hi Amara, your rental of the Colette Cocktail is confirmed. Pickup details to follow. Thank you for choosing Atelier!",
    channel: "email",
    recipient: "amara.b@example.com",
    time: "2 days ago",
    read: true,
  },
  {
    id: nid(),
    type: "deposit",
    title: "Deposit received — $150",
    message:
      "We've securely placed a hold on your $150 refundable deposit. It will be released within 3 days of return.",
    channel: "sms",
    recipient: "(415) 555-0142",
    time: "2 days ago",
    read: true,
  },
  {
    id: nid(),
    type: "reminder",
    title: "Pickup reminder — Elena Rossi",
    message:
      "Reminder: your Margaux A-Line is ready for pickup today between 10am–6pm at Atelier, 24 Marigold Lane.",
    channel: "sms",
    recipient: "(707) 555-0133",
    time: "This morning",
    read: false,
  },
  {
    id: nid(),
    type: "return-reminder",
    title: "Return reminder — Priya Nair",
    message:
      "Hi Priya, just a gentle reminder that the Seraphine Gown is due back today. Cleaning is on us!",
    channel: "email",
    recipient: "priya.nair@example.com",
    time: "This morning",
    read: false,
  },
];

export function StoreProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<Role>("customer");
  const [bookings, setBookings] = useState<Booking[]>(seedBookings);
  const [statusOverrides, setStatusOverrides] = useState<
    Record<string, DressStatus>
  >({});
  const [notifications, setNotifications] = useState<AppNotification[]>(
    startingNotifications
  );
  const [draft, setDraftState] = useState<Partial<BookingDraft>>({});

  const dressStatus = (id: string): DressStatus =>
    statusOverrides[id] ?? getDress(id)?.status ?? "available";

  const setDressStatus = (id: string, status: DressStatus) =>
    setStatusOverrides((s) => ({ ...s, [id]: status }));

  const pushNotification = (n: Omit<AppNotification, "id">) =>
    setNotifications((list) => [{ ...n, id: nid() }, ...list]);

  const addBooking = (b: Booking) => {
    setBookings((list) => [b, ...list]);
    const dress = getDress(b.dressId);
    pushNotification({
      type: "confirmation",
      title: `Booking confirmed — ${dress?.name ?? "Your dress"}`,
      message: `Hi ${b.customerName.split(" ")[0]}, your rental is confirmed for ${b.startDate} to ${b.endDate}. A confirmation email is on its way.`,
      channel: "email",
      recipient: b.email,
      time: "Just now",
      read: false,
    });
    pushNotification({
      type: "deposit",
      title: `Deposit received — $${b.deposit}`,
      message: `A hold of $${b.deposit} has been placed on your card. It's fully refundable and released after your return.`,
      channel: "sms",
      recipient: b.phone,
      time: "Just now",
      read: false,
    });
  };

  const updateBookingStatus = (id: string, status: BookingStatus) => {
    setBookings((list) =>
      list.map((b) => {
        if (b.id !== id) return b;
        const updated: Booking = { ...b, status };
        if (status === "returned") updated.depositStatus = "released";
        return updated;
      })
    );

    const booking = bookings.find((b) => b.id === id);
    const dress = booking ? getDress(booking.dressId) : undefined;
    if (!booking || !dress) return;

    // Keep inventory status roughly in sync with booking lifecycle.
    if (status === "picked-up") setDressStatus(dress.id, "booked");
    if (status === "returned") setDressStatus(dress.id, "cleaning");
    if (status === "cleaned") setDressStatus(dress.id, "available");
    if (status === "cancelled") setDressStatus(dress.id, "available");

    const firstName = booking.customerName.split(" ")[0];
    if (status === "approved") {
      pushNotification({
        type: "confirmation",
        title: `Booking approved — ${dress.name}`,
        message: `Hi ${firstName}, great news! Your booking has been approved. We'll see you on ${booking.startDate}.`,
        channel: "email",
        recipient: booking.email,
        time: "Just now",
        read: false,
      });
    }
    if (status === "picked-up") {
      pushNotification({
        type: "return-reminder",
        title: `Return reminder scheduled — ${dress.name}`,
        message: `Enjoy the ${dress.name}, ${firstName}! We'll remind you 24 hours before your ${booking.endDate} return.`,
        channel: "sms",
        recipient: booking.phone,
        time: "Just now",
        read: false,
      });
    }
    if (status === "returned") {
      pushNotification({
        type: "deposit",
        title: `Deposit released — $${booking.deposit}`,
        message: `Thanks for returning the ${dress.name}, ${firstName}. Your $${booking.deposit} deposit has been released back to your card.`,
        channel: "sms",
        recipient: booking.phone,
        time: "Just now",
        read: false,
      });
    }
    if (status === "cancelled") {
      pushNotification({
        type: "status",
        title: `Booking cancelled — ${dress.name}`,
        message: `Hi ${firstName}, your booking has been cancelled and any hold will be released. We hope to see you again soon.`,
        channel: "email",
        recipient: booking.email,
        time: "Just now",
        read: false,
      });
    }
  };

  const markAllRead = () =>
    setNotifications((list) => list.map((n) => ({ ...n, read: true })));

  const setDraft = (d: Partial<BookingDraft>) =>
    setDraftState((prev) => ({ ...prev, ...d }));
  const clearDraft = () => setDraftState({});

  const value = useMemo<Store>(
    () => ({
      role,
      setRole,
      dresses: seedDresses,
      dressStatus,
      setDressStatus,
      bookings,
      addBooking,
      updateBookingStatus,
      notifications,
      markAllRead,
      draft,
      setDraft,
      clearDraft,
    }),
    [role, bookings, statusOverrides, notifications, draft]
  );

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
}

export function useStore(): Store {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}
