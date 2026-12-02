export type DeviceType = "iPhone" | "Samsung" | "Tecno" | "Infinix" | "Laptop" | "Tablet" | "Game Console" | "Other";
export type ProblemType =
  | "Screen Break"
  | "Battery"
  | "Charging Port"
  | "Water Damage"
  | "Board"
  | "Software"
  | "Other";

export type BookingStatus =
  | "Booked"
  | "Phone Received"
  | "Diagnosing"
  | "Repairing"
  | "Ready for Pickup"
  | "Completed";

export interface RepairService {
  id: string;
  name: string;
  fromPrice: number;
  duration: string;
  warrantyDays: number;
  afterDiagnosis?: boolean;
  devices: DeviceType[];
  problems: ProblemType[];
}

export interface Repairer {
  id: string;
  slug: string;
  name: string;
  ownerName: string;
  shopNumber: string;
  location: string;
  phone: string;
  whatsapp: string;
  rating: number;
  repairsDone: number;
  successRate: number;
  avgMinutes: number;
  warrantyDays: number;
  verified: boolean;
  photoInitials: string;
  experienceYears: number;
  devices: DeviceType[];
  services: RepairService[];
  rentActive: boolean;
  nextRentDate: string;
  bio: string;
}

export interface RepairReview {
  id: string;
  repairerId: string;
  customerName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface RepairBooking {
  id: string;
  repairerId: string;
  customerName: string;
  device: DeviceType;
  problem: ProblemType;
  description: string;
  deposit: number;
  estimatedPrice: number;
  status: BookingStatus;
  date: string;
  timeSlot: string;
  pickup: "walk-in" | "pickup";
  createdAt: string;
}

export const BOOKING_DEPOSIT = 1000;
export const PLATFORM_COMMISSION_RATE = 0.05;
export const MONTHLY_RENT = 3000;

export const repairers: Repairer[] = [
  {
    id: "fixit-lab",
    slug: "fixit-lab",
    name: "FixIt Lab",
    ownerName: "Chinedu Okoro",
    shopNumber: "Block L Shop 14",
    location: "Robinson Plaza, Warri",
    phone: "08123456789",
    whatsapp: "2348123456789",
    rating: 4.9,
    repairsDone: 312,
    successRate: 98,
    avgMinutes: 45,
    warrantyDays: 30,
    verified: true,
    photoInitials: "FL",
    experienceYears: 8,
    devices: ["iPhone", "Samsung", "Tecno", "Infinix", "Laptop", "Tablet"],
    rentActive: true,
    nextRentDate: "2027-01-01",
    bio: "Screen, battery and board repairs with same-day service for most phones.",
    services: [
      { id: "fl-iphone-screen", name: "iPhone Screen Replacement", fromPrice: 35000, duration: "45 mins", warrantyDays: 30, devices: ["iPhone"], problems: ["Screen Break"] },
      { id: "fl-samsung-screen", name: "Samsung Screen Replacement", fromPrice: 28000, duration: "45 mins", warrantyDays: 30, devices: ["Samsung"], problems: ["Screen Break"] },
      { id: "fl-battery", name: "Battery Change", fromPrice: 15000, duration: "20 mins", warrantyDays: 30, devices: ["iPhone", "Samsung", "Tecno", "Infinix"], problems: ["Battery"] },
      { id: "fl-port", name: "Charging Port Repair", fromPrice: 8000, duration: "30 mins", warrantyDays: 30, devices: ["iPhone", "Samsung", "Tecno", "Infinix"], problems: ["Charging Port"] },
      { id: "fl-board", name: "Board / Motherboard Repair", fromPrice: 20000, duration: "2 days", warrantyDays: 30, afterDiagnosis: true, devices: ["iPhone", "Samsung", "Laptop"], problems: ["Board"] },
      { id: "fl-water", name: "Water Damage Repair", fromPrice: 20000, duration: "1–2 days", warrantyDays: 14, afterDiagnosis: true, devices: ["iPhone", "Samsung", "Tecno"], problems: ["Water Damage"] },
      { id: "fl-software", name: "Software / Unlock / FRP", fromPrice: 5000, duration: "15 mins", warrantyDays: 7, devices: ["iPhone", "Samsung", "Tecno", "Infinix"], problems: ["Software"] },
      { id: "fl-laptop", name: "Laptop Screen / Keyboard / Battery", fromPrice: 25000, duration: "1–3 days", warrantyDays: 30, devices: ["Laptop"], problems: ["Screen Break", "Battery", "Other"] },
    ],
  },
  {
    id: "p-boy",
    slug: "p-boy-repairs",
    name: "P-Boy Repairs",
    ownerName: "Precious B.",
    shopNumber: "Block C Shop 07",
    location: "Robinson Plaza, Warri",
    phone: "08035551234",
    whatsapp: "2348035551234",
    rating: 4.8,
    repairsDone: 248,
    successRate: 97,
    avgMinutes: 40,
    warrantyDays: 30,
    verified: true,
    photoInitials: "PB",
    experienceYears: 6,
    devices: ["iPhone", "Samsung", "Tecno", "Infinix"],
    rentActive: true,
    nextRentDate: "2027-01-05",
    bio: "Fast phone repairs with honest diagnosis and clear pricing.",
    services: [
      { id: "pb-screen", name: "Phone Screen Replacement", fromPrice: 22000, duration: "40 mins", warrantyDays: 30, devices: ["Samsung", "Tecno", "Infinix", "iPhone"], problems: ["Screen Break"] },
      { id: "pb-battery", name: "Battery Replacement", fromPrice: 12000, duration: "25 mins", warrantyDays: 30, devices: ["Samsung", "Tecno", "Infinix", "iPhone"], problems: ["Battery"] },
      { id: "pb-port", name: "Charging Port Fix", fromPrice: 7000, duration: "30 mins", warrantyDays: 21, devices: ["Samsung", "Tecno", "Infinix"], problems: ["Charging Port"] },
      { id: "pb-soft", name: "FRP / Software Unlock", fromPrice: 4000, duration: "20 mins", warrantyDays: 7, devices: ["Samsung", "Tecno", "Infinix"], problems: ["Software"] },
    ],
  },
  {
    id: "d4tech",
    slug: "d4tech-repairs",
    name: "D4Tech Repairs",
    ownerName: "David A.",
    shopNumber: "Block B Shop 21",
    location: "Robinson Plaza, Warri",
    phone: "08145559876",
    whatsapp: "2348145559876",
    rating: 4.7,
    repairsDone: 190,
    successRate: 96,
    avgMinutes: 55,
    warrantyDays: 30,
    verified: true,
    photoInitials: "D4",
    experienceYears: 5,
    devices: ["iPhone", "Samsung", "Laptop", "Tablet"],
    rentActive: true,
    nextRentDate: "2026-12-20",
    bio: "Board-level and complex phone/laptop repairs.",
    services: [
      { id: "d4-iphone", name: "iPhone Screen / Battery", fromPrice: 32000, duration: "50 mins", warrantyDays: 30, devices: ["iPhone"], problems: ["Screen Break", "Battery"] },
      { id: "d4-board", name: "Board Repair", fromPrice: 25000, duration: "2–4 days", warrantyDays: 30, afterDiagnosis: true, devices: ["iPhone", "Samsung", "Laptop"], problems: ["Board"] },
      { id: "d4-laptop", name: "Laptop Repair", fromPrice: 28000, duration: "1–3 days", warrantyDays: 30, devices: ["Laptop"], problems: ["Screen Break", "Battery", "Other"] },
    ],
  },
  {
    id: "gadget-doctor",
    slug: "gadget-doctor",
    name: "Gadget Doctor",
    ownerName: "Rita M.",
    shopNumber: "Block A Shop 03",
    location: "Robinson Plaza, Warri",
    phone: "07082223344",
    whatsapp: "2347082223344",
    rating: 4.85,
    repairsDone: 276,
    successRate: 98,
    avgMinutes: 35,
    warrantyDays: 30,
    verified: true,
    photoInitials: "GD",
    experienceYears: 7,
    devices: ["iPhone", "Samsung", "Tecno", "Infinix", "Tablet", "Game Console"],
    rentActive: true,
    nextRentDate: "2027-01-12",
    bio: "Quick turnaround for screens, batteries and consoles.",
    services: [
      { id: "gd-screen", name: "Screen Replacement", fromPrice: 24000, duration: "35 mins", warrantyDays: 30, devices: ["iPhone", "Samsung", "Tecno", "Infinix", "Tablet"], problems: ["Screen Break"] },
      { id: "gd-battery", name: "Battery Service", fromPrice: 13000, duration: "20 mins", warrantyDays: 30, devices: ["iPhone", "Samsung", "Tecno", "Infinix"], problems: ["Battery"] },
      { id: "gd-console", name: "Game Console Service", fromPrice: 18000, duration: "1 day", warrantyDays: 14, devices: ["Game Console"], problems: ["Other", "Software"] },
    ],
  },
  {
    id: "phone-clinic",
    slug: "phone-clinic-warri",
    name: "Phone Clinic Warri",
    ownerName: "Kelvin U.",
    shopNumber: "Block D Shop 11",
    location: "Robinson Plaza, Warri",
    phone: "09016667788",
    whatsapp: "2349016667788",
    rating: 4.6,
    repairsDone: 154,
    successRate: 95,
    avgMinutes: 50,
    warrantyDays: 21,
    verified: true,
    photoInitials: "PC",
    experienceYears: 4,
    devices: ["Samsung", "Tecno", "Infinix", "iPhone"],
    rentActive: true,
    nextRentDate: "2026-12-28",
    bio: "Affordable Android repairs with walk-in service.",
    services: [
      { id: "pc-screen", name: "Android Screen Fix", fromPrice: 18000, duration: "45 mins", warrantyDays: 21, devices: ["Samsung", "Tecno", "Infinix"], problems: ["Screen Break"] },
      { id: "pc-port", name: "Charging Issues", fromPrice: 6000, duration: "30 mins", warrantyDays: 14, devices: ["Samsung", "Tecno", "Infinix"], problems: ["Charging Port"] },
      { id: "pc-soft", name: "Software / FRP", fromPrice: 3500, duration: "15 mins", warrantyDays: 7, devices: ["Samsung", "Tecno", "Infinix"], problems: ["Software"] },
    ],
  },
  {
    id: "laptop-hospital",
    slug: "laptop-hospital",
    name: "Laptop Hospital",
    ownerName: "Sola A.",
    shopNumber: "Block E Shop 09",
    location: "Robinson Plaza, Warri",
    phone: "08190001122",
    whatsapp: "2348190001122",
    rating: 4.75,
    repairsDone: 132,
    successRate: 96,
    avgMinutes: 120,
    warrantyDays: 30,
    verified: true,
    photoInitials: "LH",
    experienceYears: 9,
    devices: ["Laptop", "Tablet"],
    rentActive: true,
    nextRentDate: "2027-01-08",
    bio: "Specialist laptop and tablet repairs inside the plaza.",
    services: [
      { id: "lh-screen", name: "Laptop Screen Replacement", fromPrice: 45000, duration: "1–2 days", warrantyDays: 30, devices: ["Laptop"], problems: ["Screen Break"] },
      { id: "lh-keyboard", name: "Keyboard / Battery", fromPrice: 25000, duration: "1 day", warrantyDays: 30, devices: ["Laptop"], problems: ["Battery", "Other"] },
      { id: "lh-board", name: "Motherboard Diagnosis", fromPrice: 30000, duration: "2–5 days", warrantyDays: 30, afterDiagnosis: true, devices: ["Laptop"], problems: ["Board"] },
    ],
  },
];

export const repairReviews: RepairReview[] = [
  { id: "r1", repairerId: "fixit-lab", customerName: "Amaka N.", rating: 5, comment: "Fixed my iPhone 12 screen in 30 mins, very good.", date: "2 days ago" },
  { id: "r2", repairerId: "fixit-lab", customerName: "Tunde A.", rating: 5, comment: "Honest price and solid warranty. Will return.", date: "1 week ago" },
  { id: "r3", repairerId: "p-boy", customerName: "Blessing E.", rating: 5, comment: "Battery change was fast and phone lasts longer now.", date: "3 days ago" },
  { id: "r4", repairerId: "gadget-doctor", customerName: "Ibrahim K.", rating: 4, comment: "Good work on my Samsung screen. Shop is easy to find.", date: "5 days ago" },
  { id: "r5", repairerId: "laptop-hospital", customerName: "Ruth S.", rating: 5, comment: "Laptop keyboard fixed same day. Recommended.", date: "1 week ago" },
  { id: "r6", repairerId: "d4tech", customerName: "Chidi O.", rating: 5, comment: "Board repair worked after water damage. Patient team.", date: "2 weeks ago" },
];

const BOOKINGS_KEY = "rp-repair-bookings";
const REPAIRER_SESSION_KEY = "rp-repairer-session";

export function formatNaira(amount: number) {
  return new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 }).format(amount);
}

export function getRepairer(slugOrId: string) {
  return repairers.find((r) => r.slug === slugOrId || r.id === slugOrId);
}

export function getRepairerReviews(repairerId: string) {
  return repairReviews.filter((r) => r.repairerId === repairerId);
}

export function estimateServicePrice(repairer: Repairer, device: DeviceType, problem: ProblemType) {
  const match = repairer.services.find(
    (s) => s.devices.includes(device) && s.problems.includes(problem),
  );
  if (match) return match;
  return repairer.services[0];
}

export function loadBookings(): RepairBooking[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(BOOKINGS_KEY);
    return raw ? (JSON.parse(raw) as RepairBooking[]) : [];
  } catch {
    return [];
  }
}

export function saveBooking(booking: RepairBooking) {
  const current = loadBookings();
  current.unshift(booking);
  localStorage.setItem(BOOKINGS_KEY, JSON.stringify(current));
  return booking;
}

export function updateBookingStatus(id: string, status: BookingStatus) {
  const current = loadBookings().map((b) => (b.id === id ? { ...b, status } : b));
  localStorage.setItem(BOOKINGS_KEY, JSON.stringify(current));
  return current.find((b) => b.id === id);
}

export function getBooking(id: string) {
  return loadBookings().find((b) => b.id === id);
}

export function nextBookingId() {
  const n = loadBookings().length + 1;
  return `RPR-${String(n).padStart(3, "0")}`;
}

export function setRepairerSession(repairerId: string) {
  localStorage.setItem(REPAIRER_SESSION_KEY, repairerId);
}

export function getRepairerSession() {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(REPAIRER_SESSION_KEY);
}

export function clearRepairerSession() {
  localStorage.removeItem(REPAIRER_SESSION_KEY);
}

/** Simulated Paystack split summary */
export function splitDeposit(amount = BOOKING_DEPOSIT) {
  const platform = Math.round(amount * 0.5);
  const repairer = amount - platform;
  return { platform, repairer, total: amount };
}

export function splitFullRepair(amount: number) {
  const platform = Math.round(amount * PLATFORM_COMMISSION_RATE);
  const repairer = amount - platform;
  const paystackFee = Math.round(amount * 0.015) + 100;
  return { platform, repairer, paystackFee, total: amount };
}
