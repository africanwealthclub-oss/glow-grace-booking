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
  { id: "ama", name: "Ama", role: "Senior Braider", specialties: ["Braids & Hair"], photo: px(36538034, 800), photoAlt: "Ama, senior braider, smiling with braided hair" },
  { id: "efua", name: "Efua", role: "Nail Technician", specialties: ["Nails"], photo: px(4677856, 800), photoAlt: "Efua, nail technician, doing a manicure" },
  { id: "abena", name: "Abena", role: "Esthetician & Masseuse", specialties: ["Facials", "Massage & Spa"], photo: px(7446659, 800), photoAlt: "Abena, esthetician, giving a facial treatment" },
  { id: "kofi", name: "Kofi", role: "Master Barber", specialties: ["Barber"], photo: px(2061820, 800), photoAlt: "Kofi, master barber, cutting a client's hair" },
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
