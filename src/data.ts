// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export type DressStatus = "available" | "booked" | "cleaning" | "maintenance";

export type Palette = {
  bg1: string;
  bg2: string;
  fabric1: string;
  fabric2: string;
  accent: string;
};

export type Dress = {
  id: string;
  name: string;
  designer: string;
  category: string;
  sizes: string[];
  rentalPrice: number;
  deposit: number;
  shortDescription: string;
  description: string;
  status: DressStatus;
  silhouette: SilhouetteType;
  palette: Palette;
  gallery: Palette[]; // color variants shown in the detail gallery
};

export type SilhouetteType = "gown" | "aline" | "slip" | "cocktail" | "wrap";

export type BookingStatus =
  | "pending"
  | "approved"
  | "picked-up"
  | "returned"
  | "cleaned"
  | "cancelled";

export type Booking = {
  id: string;
  dressId: string;
  customerName: string;
  email: string;
  phone: string;
  size: string;
  startDate: string; // ISO yyyy-mm-dd
  endDate: string; // ISO yyyy-mm-dd
  rentalPrice: number;
  deposit: number;
  total: number;
  status: BookingStatus;
  paymentStatus: "paid" | "unpaid";
  depositStatus: "held" | "released" | "unpaid";
  createdAt: string;
};

export type AppNotification = {
  id: string;
  type:
    | "confirmation"
    | "reminder"
    | "return-reminder"
    | "deposit"
    | "status";
  title: string;
  message: string;
  channel: "email" | "sms";
  recipient: string;
  time: string; // human friendly
  read: boolean;
};

// ---------------------------------------------------------------------------
// Date helpers
// ---------------------------------------------------------------------------

export const iso = (d: Date): string => {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
};

export const addDays = (base: Date, days: number): Date => {
  const d = new Date(base);
  d.setDate(d.getDate() + days);
  return d;
};

export const today = (): Date => {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
};

export const parseISO = (s: string): Date => {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
};

export const formatPretty = (s: string): string =>
  parseISO(s).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });

export const formatLong = (s: string): string =>
  parseISO(s).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

export const daysBetween = (a: string, b: string): number => {
  const ms = parseISO(b).getTime() - parseISO(a).getTime();
  return Math.round(ms / 86400000);
};

// ---------------------------------------------------------------------------
// Palettes — soft, boutique-friendly color stories
// ---------------------------------------------------------------------------

const P = {
  rose: { bg1: "#F6E9E7", bg2: "#EAD3CE", fabric1: "#D98C86", fabric2: "#C06A63", accent: "#B8945F" },
  blush: { bg1: "#F7ECEC", bg2: "#EDD6D6", fabric1: "#E3A9A3", fabric2: "#CE817A", accent: "#C9A96A" },
  sage: { bg1: "#EDF0EA", bg2: "#D9E0D0", fabric1: "#9DB08C", fabric2: "#7C9268", accent: "#B8945F" },
  midnight: { bg1: "#E7E9F0", bg2: "#CDD2E0", fabric1: "#4A5573", fabric2: "#333C57", accent: "#C9A96A" },
  champagne: { bg1: "#F7F1E6", bg2: "#EBDFC8", fabric1: "#D9C08A", fabric2: "#C4A567", accent: "#A6824A" },
  ivory: { bg1: "#F9F6F0", bg2: "#ECE5D8", fabric1: "#EDE6D6", fabric2: "#D8CBB2", accent: "#C9A96A" },
  emerald: { bg1: "#E6EFEA", bg2: "#CBDED3", fabric1: "#3F7A63", fabric2: "#2C5C4A", accent: "#C9A96A" },
  plum: { bg1: "#EFE8EE", bg2: "#DCCCD9", fabric1: "#8A5F80", fabric2: "#6C4463", accent: "#C9A96A" },
  slate: { bg1: "#EBECEE", bg2: "#D5D7DC", fabric1: "#6B7078", fabric2: "#4C5058", accent: "#B8945F" },
  terracotta: { bg1: "#F6EAE2", bg2: "#EBD3C4", fabric1: "#C77E5A", fabric2: "#A85E3C", accent: "#B8945F" },
};

// ---------------------------------------------------------------------------
// Dresses
// ---------------------------------------------------------------------------

export const dresses: Dress[] = [
  {
    id: "d1",
    name: "Seraphine Gown",
    designer: "Maison Lune",
    category: "Evening Gown",
    sizes: ["XS", "S", "M", "L"],
    rentalPrice: 145,
    deposit: 200,
    shortDescription: "A flowing silk-blend gown with a draped bodice.",
    description:
      "The Seraphine is our signature floor-length gown, cut from a fluid silk blend that moves beautifully on camera and on the dance floor. A gently draped bodice and open back make it a favourite for galas, black-tie weddings, and milestone celebrations.",
    status: "available",
    silhouette: "gown",
    palette: P.rose,
    gallery: [P.rose, P.midnight, P.emerald],
  },
  {
    id: "d2",
    name: "Odette Slip",
    designer: "Étoile Atelier",
    category: "Slip Dress",
    sizes: ["XS", "S", "M"],
    rentalPrice: 95,
    deposit: 120,
    shortDescription: "Bias-cut satin slip with delicate straps.",
    description:
      "Effortless and elegant, the Odette is a bias-cut satin slip that skims the body and catches the light. Perfect for intimate dinners, engagement parties, and summer soirées where understated luxury is the goal.",
    status: "available",
    silhouette: "slip",
    palette: P.champagne,
    gallery: [P.champagne, P.blush, P.slate],
  },
  {
    id: "d3",
    name: "Colette Cocktail",
    designer: "Rue Vivienne",
    category: "Cocktail Dress",
    sizes: ["S", "M", "L", "XL"],
    rentalPrice: 110,
    deposit: 150,
    shortDescription: "Structured fit-and-flare with a scalloped hem.",
    description:
      "A playful yet polished cocktail dress with a fitted waist, flared skirt, and hand-finished scalloped hem. The Colette is made for cocktail hours, garden parties, and celebrations that call for a twirl.",
    status: "booked",
    silhouette: "cocktail",
    palette: P.blush,
    gallery: [P.blush, P.sage, P.plum],
  },
  {
    id: "d4",
    name: "Vivienne Wrap",
    designer: "Maison Lune",
    category: "Wrap Dress",
    sizes: ["XS", "S", "M", "L"],
    rentalPrice: 85,
    deposit: 100,
    shortDescription: "Timeless wrap silhouette in crepe.",
    description:
      "The Vivienne is a universally flattering wrap dress in a soft, weighty crepe. A true wardrobe hero for daytime weddings, work events, and anywhere you want to feel put-together without effort.",
    status: "available",
    silhouette: "wrap",
    palette: P.emerald,
    gallery: [P.emerald, P.terracotta, P.midnight],
  },
  {
    id: "d5",
    name: "Aurelia Ballgown",
    designer: "Étoile Atelier",
    category: "Ball Gown",
    sizes: ["S", "M", "L"],
    rentalPrice: 190,
    deposit: 280,
    shortDescription: "Full-skirted showstopper in tulle.",
    description:
      "For the moments that deserve a grand entrance. The Aurelia pairs a fitted corseted bodice with a voluminous tulle skirt for unforgettable red-carpet and gala presence.",
    status: "cleaning",
    silhouette: "gown",
    palette: P.midnight,
    gallery: [P.midnight, P.plum, P.rose],
  },
  {
    id: "d6",
    name: "Margaux A-Line",
    designer: "Rue Vivienne",
    category: "A-Line Dress",
    sizes: ["XS", "S", "M", "L", "XL"],
    rentalPrice: 100,
    deposit: 130,
    shortDescription: "Classic A-line with a sweetheart neckline.",
    description:
      "A refined A-line dress with a sweetheart neckline and a tea-length skirt. The Margaux is a graceful choice for bridesmaids, christenings, and afternoon celebrations.",
    status: "available",
    silhouette: "aline",
    palette: P.sage,
    gallery: [P.sage, P.champagne, P.blush],
  },
  {
    id: "d7",
    name: "Isolde Column",
    designer: "Maison Lune",
    category: "Column Gown",
    sizes: ["XS", "S", "M"],
    rentalPrice: 160,
    deposit: 220,
    shortDescription: "Sleek floor-length column in matte crepe.",
    description:
      "Architectural and modern, the Isolde is a floor-grazing column gown in matte crepe with a subtle thigh slit. A minimalist statement for awards nights and modern black-tie affairs.",
    status: "maintenance",
    silhouette: "slip",
    palette: P.slate,
    gallery: [P.slate, P.emerald, P.midnight],
  },
  {
    id: "d8",
    name: "Beatrice Tea Dress",
    designer: "Étoile Atelier",
    category: "Tea Dress",
    sizes: ["S", "M", "L"],
    rentalPrice: 80,
    deposit: 90,
    shortDescription: "Romantic midi with puff sleeves.",
    description:
      "A romantic midi tea dress with delicate puff sleeves and a nipped waist. The Beatrice is made for garden weddings, brunches, and the kind of days that call for something a little dreamy.",
    status: "available",
    silhouette: "cocktail",
    palette: P.terracotta,
    gallery: [P.terracotta, P.blush, P.sage],
  },
];

export const getDress = (id: string): Dress | undefined =>
  dresses.find((d) => d.id === id);

// ---------------------------------------------------------------------------
// Seed bookings — anchored to the real "today" so the owner dashboard always
// has meaningful pickups / returns / upcoming items.
// ---------------------------------------------------------------------------

const t = today();

export const seedBookings: Booking[] = [
  {
    id: "b1001",
    dressId: "d3",
    customerName: "Amara Bennett",
    email: "amara.b@example.com",
    phone: "(415) 555-0142",
    size: "M",
    startDate: iso(t), // picks up today
    endDate: iso(addDays(t, 3)),
    rentalPrice: 110,
    deposit: 150,
    total: 260,
    status: "approved",
    paymentStatus: "paid",
    depositStatus: "held",
    createdAt: iso(addDays(t, -4)),
  },
  {
    id: "b1002",
    dressId: "d1",
    customerName: "Priya Nair",
    email: "priya.nair@example.com",
    phone: "(628) 555-0199",
    size: "S",
    startDate: iso(addDays(t, -3)),
    endDate: iso(t), // returns today
    rentalPrice: 145,
    deposit: 200,
    total: 345,
    status: "picked-up",
    paymentStatus: "paid",
    depositStatus: "held",
    createdAt: iso(addDays(t, -8)),
  },
  {
    id: "b1003",
    dressId: "d5",
    customerName: "Sofia Marchetti",
    email: "sofia.m@example.com",
    phone: "(510) 555-0170",
    size: "M",
    startDate: iso(addDays(t, 2)),
    endDate: iso(addDays(t, 5)),
    rentalPrice: 190,
    deposit: 280,
    total: 470,
    status: "pending",
    paymentStatus: "paid",
    depositStatus: "held",
    createdAt: iso(addDays(t, -1)),
  },
  {
    id: "b1004",
    dressId: "d2",
    customerName: "Hannah Cole",
    email: "hannah.cole@example.com",
    phone: "(415) 555-0188",
    size: "S",
    startDate: iso(addDays(t, 6)),
    endDate: iso(addDays(t, 8)),
    rentalPrice: 95,
    deposit: 120,
    total: 215,
    status: "approved",
    paymentStatus: "paid",
    depositStatus: "held",
    createdAt: iso(addDays(t, -2)),
  },
  {
    id: "b1005",
    dressId: "d6",
    customerName: "Elena Rossi",
    email: "elena.rossi@example.com",
    phone: "(707) 555-0133",
    size: "L",
    startDate: iso(t), // picks up today
    endDate: iso(addDays(t, 2)),
    rentalPrice: 100,
    deposit: 130,
    total: 230,
    status: "approved",
    paymentStatus: "paid",
    depositStatus: "held",
    createdAt: iso(addDays(t, -3)),
  },
  {
    id: "b1006",
    dressId: "d7",
    customerName: "Grace Kim",
    email: "grace.kim@example.com",
    phone: "(628) 555-0155",
    size: "S",
    startDate: iso(addDays(t, -5)),
    endDate: iso(t), // returns today
    rentalPrice: 160,
    deposit: 220,
    total: 380,
    status: "picked-up",
    paymentStatus: "paid",
    depositStatus: "held",
    createdAt: iso(addDays(t, -9)),
  },
  {
    id: "b1007",
    dressId: "d4",
    customerName: "Naomi Clarke",
    email: "naomi.clarke@example.com",
    phone: "(415) 555-0121",
    size: "M",
    startDate: iso(addDays(t, 10)),
    endDate: iso(addDays(t, 12)),
    rentalPrice: 85,
    deposit: 100,
    total: 185,
    status: "approved",
    paymentStatus: "paid",
    depositStatus: "held",
    createdAt: iso(addDays(t, -1)),
  },
  {
    id: "b1008",
    dressId: "d8",
    customerName: "Lucia Ferrari",
    email: "lucia.f@example.com",
    phone: "(510) 555-0166",
    size: "M",
    startDate: iso(addDays(t, -10)),
    endDate: iso(addDays(t, -7)),
    rentalPrice: 80,
    deposit: 90,
    total: 170,
    status: "cleaned",
    paymentStatus: "paid",
    depositStatus: "released",
    createdAt: iso(addDays(t, -14)),
  },
];

// Booked date ranges per dress, used to block the customer calendar.
export const bookedRangesFor = (
  dressId: string,
  bookings: Booking[]
): { start: string; end: string }[] =>
  bookings
    .filter(
      (b) =>
        b.dressId === dressId &&
        b.status !== "cancelled" &&
        b.status !== "returned" &&
        b.status !== "cleaned"
    )
    .map((b) => ({ start: b.startDate, end: b.endDate }));

export const currency = (n: number): string =>
  `$${n.toLocaleString("en-US", { minimumFractionDigits: 0 })}`;
