// Sample data only — Glow & Grace is a fictional salon, created for a demo.
// All prices are SAMPLE GHS prices. No real firm's name, logo or photos.
// Photos: real Pexels stock photos (free licence). Every URL below was
// verified to return HTTP 200 + image/jpeg before use (6 Dec 2026).

export type Service = {
  id: string;
  category: string;
  name: string;
  description: string;
  priceGhs: number;
  durationMin: number;
  photo: string;
  photoAlt: string;
};

export type Staff = {
  id: string;
  name: string;
  role: string;
  tagline: string;
  specialties: string[];
  photo: string;
  photoAlt: string;
};

// Pexels CDN image. All IDs verified 200 + image/jpeg on 6 Dec 2026.
const px = (id: number, w = 1200): string =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

// Hero: braided hairstyle portrait (tall crop) — the salon's signature work.
export const HERO_PHOTO = px(10398045, 1000);
export const HERO_PHOTO_ALT = "Woman with neat box braids, smiling against a warm brown background";

export const SERVICES: Service[] = [
  { id: "knotless-braids", category: "Braids & Hair", name: "Knotless Braids", description: "Neat, lightweight braids in any length, with edges laid.", priceGhs: 350, durationMin: 180, photo: px(9385074), photoAlt: "Stylist braiding a client's hair in a salon chair" },
  { id: "silk-press", category: "Braids & Hair", name: "Silk Press", description: "Smooth, shiny blow-out finish on natural or relaxed hair.", priceGhs: 180, durationMin: 90, photo: px(8467969), photoAlt: "Hair being smoothed with a flat iron and comb" },
  { id: "bridal-hair-makeup", category: "Braids & Hair", name: "Bridal Hair & Makeup", description: "Full bridal glam — hair styling plus soft-glam makeup.", priceGhs: 800, durationMin: 180, photo: px(20181205), photoAlt: "Bride having her makeup done before her wedding" },
  { id: "classic-mani-pedi", category: "Nails", name: "Classic Manicure & Pedicure", description: "Soak, shape, cuticle care and polish — hands and feet.", priceGhs: 180, durationMin: 90, photo: px(16041434), photoAlt: "Nail technician doing a manicure in a salon" },
  { id: "gel-nails", category: "Nails", name: "Gel Nails", description: "Gel extensions or overlay with your choice of colour.", priceGhs: 220, durationMin: 120, photo: px(9099607), photoAlt: "Manicured hand curing under a UV lamp for gel polish" },
  { id: "signature-facial", category: "Facials", name: "Signature Facial", description: "Deep cleanse, exfoliation, mask and head massage.", priceGhs: 250, durationMin: 60, photo: px(5069432), photoAlt: "Beautician applying skincare product during a facial" },
  { id: "full-body-massage", category: "Massage & Spa", name: "Full Body Massage", description: "One hour of relaxing Swedish massage, head to toe.", priceGhs: 300, durationMin: 60, photo: px(4599400), photoAlt: "Woman enjoying a relaxing back massage at a spa" },
  { id: "gentlemans-cut", category: "Barber", name: "Gentleman's Cut & Beard", description: "Sharp fade or taper, beard shape-up and hot-towel finish.", priceGhs: 120, durationMin: 45, photo: px(9992816), photoAlt: "Barber cutting a man's hair with scissors and comb" },
];

export const STAFF: Staff[] = [
  { id: "ama", name: "Ama", role: "Senior Braider", tagline: "Braids & Natural Hair", specialties: ["Braids & Hair"], photo: px(36538034, 800), photoAlt: "Ama, senior braider, smiling with braided hair" },
  { id: "efua", name: "Efua", role: "Nail Technician", tagline: "Colour & Silk Press", specialties: ["Nails"], photo: px(4677856, 800), photoAlt: "Efua, nail technician, doing a manicure" },
  { id: "abena", name: "Abena", role: "Esthetician & Masseuse", tagline: "Nails & Skin", specialties: ["Facials", "Massage & Spa"], photo: px(7446659, 800), photoAlt: "Abena, esthetician, giving a facial treatment" },
  { id: "kofi", name: "Kofi", role: "Master Barber", tagline: "Barbering", specialties: ["Barber"], photo: px(2061820, 800), photoAlt: "Kofi, master barber, cutting a client's hair" },
];

// Hourly slots, 9:00 – 17:00 (last booking starts 17:00, salon closes 18:00+).
export const TIME_SLOTS = ["09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00"];

export const DEPOSIT_GHS = 100;

export const SALON_PHONE_DISPLAY = "+233 24 000 0000";
export const SALON_WHATSAPP = "233240000000"; // sample number, fictional salon

export function serviceById(id: string): Service | undefined {
  return SERVICES.find((s) => s.id === id);
}

export function staffById(id: string): Staff | undefined {
  return STAFF.find((s) => s.id === id);
}

export function staffForService(service: Service): Staff[] {
  return STAFF.filter((s) => s.specialties.includes(service.category));
}

export function formatPrice(ghs: number): string {
  return new Intl.NumberFormat("en-GH", {
    style: "currency",
    currency: "GHS",
    maximumFractionDigits: 0,
  }).format(ghs);
}

export function formatDuration(min: number): string {
  if (min < 60) return `${min} min`;
  const h = Math.floor(min / 60);
  const m = min % 60;
  return m === 0 ? `${h} hr` : `${h} hr ${m} min`;
}

// --- Figma design content (6 Dec 2026) ------------------------------------
// Before / after pair, testimonial avatars and gallery photos. All Pexels
// IDs verified 200 + image/jpeg on 6 Dec 2026.
export const BEFORE_PHOTO = px(1036623, 1000);
export const BEFORE_PHOTO_ALT = "Hair before styling — long, unstyled natural hair";
export const AFTER_PHOTO = px(1130626, 1000);
export const AFTER_PHOTO_ALT = "Hair after styling — glossy waves with warm highlights";

export type Testimonial = { quote: string; name: string; service: string; avatar: string };
export const TESTIMONIALS: Testimonial[] = [
  { quote: "My braids lasted six weeks and still looked fresh. I booked my next visit before I even left the chair.", name: "Adwoa Asante", service: "Knotless Braids", avatar: px(774909, 200) },
  { quote: "I showed a photo and the colour came out exactly like it. First salon that got it right the first time.", name: "Efua Mensah", service: "Silk Press", avatar: px(1065084, 200) },
  { quote: "Booked on my phone in two minutes and the WhatsApp confirmation came straight away. No calling around.", name: "Abena Osei", service: "Signature Facial", avatar: px(1239291, 200) },
];

export type GalleryPhoto = { photo: string; alt: string; tag: "TRENDING" | "NEW LOOK" | null };
export const GALLERY_PHOTOS: GalleryPhoto[] = [
  { photo: px(2076930, 800), alt: "Braided hairstyle from behind", tag: "TRENDING" },
  { photo: px(2065200, 800), alt: "Styled wavy hair in the salon", tag: null },
  { photo: px(3993324, 800), alt: "Fresh manicure with soft pink polish", tag: "NEW LOOK" },
  { photo: px(4041393, 800), alt: "Bridal hair styling in progress", tag: null },
  { photo: px(1813272, 800), alt: "Salon interior with styling chairs", tag: "TRENDING" },
  { photo: px(3762879, 800), alt: "Relaxing spa treatment room", tag: null },
];

export type ServiceGroup = { id: string; label: string; blurb: string; photo: string; alt: string; categories: string[] };
export const SERVICE_GROUPS: ServiceGroup[] = [
  { id: "braids-hair", label: "Braids & Hair", blurb: "Braids, silk press and bridal glam.", photo: px(9385074, 900), alt: "Stylist braiding a client's hair in a salon chair", categories: ["Braids & Hair"] },
  { id: "nails", label: "Nails", blurb: "Manicures, pedicures and gel.", photo: px(9099607, 900), alt: "Manicured hand curing under a UV lamp for gel polish", categories: ["Nails"] },
  { id: "skin-spa", label: "Skin & Spa", blurb: "Facials, massage and self-care.", photo: px(5069432, 900), alt: "Beautician applying skincare product during a facial", categories: ["Facials", "Massage & Spa"] },
];

// --- Admin dashboard sample data (as designed in Figma, 6 Dec 2026) --------
export const REVENUE_MONTHS = [
  { month: "Jul", value: 1800 },
  { month: "Aug", value: 2600 },
  { month: "Sep", value: 2100 },
  { month: "Oct", value: 3400 },
  { month: "Nov", value: 3900 },
  { month: "Dec", value: 4700 },
];

export type RebookRow = { name: string; cycle: string; lastVisit: string; status: "OVERDUE 6d" | "OVERDUE 4d" | "OVERDUE 3d" | "DUE SOON" };
export const REBOOK_ROWS: RebookRow[] = [
  { name: "Sophie Turner", cycle: "every 6 weeks", lastVisit: "10 Jun 2026", status: "OVERDUE 6d" },
  { name: "Jasmine Lee", cycle: "every 6 weeks", lastVisit: "29 May 2026", status: "OVERDUE 4d" },
  { name: "Maria Gomez", cycle: "every 4 weeks", lastVisit: "13 Jun 2026", status: "OVERDUE 3d" },
  { name: "Priya Anand", cycle: "every 8 weeks", lastVisit: "22 May 2026", status: "DUE SOON" },
];

export const SNAPSHOT = { totalRevenue: 9150, totalExpenses: 1430, netProfit: 7720 };

export const TOP_SERVICES = [
  { name: "Knotless Braids", revenue: 3500 },
  { name: "Silk Press", revenue: 2160 },
  { name: "Gel Nails", revenue: 1980 },
];

// --- Customer "My Bookings" sample data (as designed in Figma) -------------
export type CustomerDemoBooking = {
  id: string;
  serviceId: string;
  staffId: string;
  dateLabel: string;
  date: string;
  time: string;
  status: "CONFIRMED" | "PENDING" | "COMPLETED";
  priceGhs: number;
  durationMin: number;
  depositPaid: boolean;
};

export const CUSTOMER_UPCOMING: CustomerDemoBooking[] = [
  { id: "c1", serviceId: "signature-facial", staffId: "abena", dateLabel: "Sat 6 Dec 2026", date: "2026-12-06", time: "13:00", status: "CONFIRMED", priceGhs: 250, durationMin: 60, depositPaid: true },
  { id: "c2", serviceId: "knotless-braids", staffId: "ama", dateLabel: "Sat 13 Dec 2026", date: "2026-12-13", time: "10:00", status: "CONFIRMED", priceGhs: 350, durationMin: 180, depositPaid: true },
  { id: "c3", serviceId: "gel-nails", staffId: "efua", dateLabel: "Tue 16 Dec 2026", date: "2026-12-16", time: "11:00", status: "PENDING", priceGhs: 220, durationMin: 120, depositPaid: false },
];

export const CUSTOMER_PAST: CustomerDemoBooking[] = [
  { id: "p1", serviceId: "silk-press", staffId: "efua", dateLabel: "Sat 29 Nov 2026", date: "2026-11-29", time: "10:00", status: "COMPLETED", priceGhs: 180, durationMin: 90, depositPaid: true },
  { id: "p2", serviceId: "classic-mani-pedi", staffId: "efua", dateLabel: "Sat 15 Nov 2026", date: "2026-11-15", time: "12:00", status: "COMPLETED", priceGhs: 180, durationMin: 90, depositPaid: true },
  { id: "p3", serviceId: "full-body-massage", staffId: "abena", dateLabel: "Sat 1 Nov 2026", date: "2026-11-01", time: "15:00", status: "COMPLETED", priceGhs: 300, durationMin: 60, depositPaid: true },
];
