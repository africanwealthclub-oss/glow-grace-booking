// Sample data only — Glow & Grace is a fictional salon, created for a demo.
// All prices are SAMPLE GHS prices. No real firm's name, logo or photos.

export type Service = {
  id: string;
  category: string;
  name: string;
  description: string;
  priceGhs: number;
  durationMin: number;
};

export type Staff = {
  id: string;
  name: string;
  role: string;
  specialties: string[];
};

export const SERVICES: Service[] = [
  { id: "knotless-braids", category: "Braids & Hair", name: "Knotless Braids", description: "Neat, lightweight braids in any length, with edges laid.", priceGhs: 350, durationMin: 180 },
  { id: "silk-press", category: "Braids & Hair", name: "Silk Press", description: "Smooth, shiny blow-out finish on natural or relaxed hair.", priceGhs: 180, durationMin: 90 },
  { id: "bridal-hair-makeup", category: "Braids & Hair", name: "Bridal Hair & Makeup", description: "Full bridal glam — hair styling plus soft-glam makeup.", priceGhs: 800, durationMin: 180 },
  { id: "classic-mani-pedi", category: "Nails", name: "Classic Manicure & Pedicure", description: "Soak, shape, cuticle care and polish — hands and feet.", priceGhs: 180, durationMin: 90 },
  { id: "gel-nails", category: "Nails", name: "Gel Nails", description: "Gel extensions or overlay with your choice of colour.", priceGhs: 220, durationMin: 120 },
  { id: "signature-facial", category: "Facials", name: "Signature Facial", description: "Deep cleanse, exfoliation, mask and head massage.", priceGhs: 250, durationMin: 60 },
  { id: "full-body-massage", category: "Massage & Spa", name: "Full Body Massage", description: "One hour of relaxing Swedish massage, head to toe.", priceGhs: 300, durationMin: 60 },
  { id: "gentlemans-cut", category: "Barber", name: "Gentleman's Cut & Beard", description: "Sharp fade or taper, beard shape-up and hot-towel finish.", priceGhs: 120, durationMin: 45 },
];

export const STAFF: Staff[] = [
  { id: "ama", name: "Ama", role: "Senior Braider", specialties: ["Braids & Hair"] },
  { id: "efua", name: "Efua", role: "Nail Technician", specialties: ["Nails"] },
  { id: "abena", name: "Abena", role: "Esthetician & Masseuse", specialties: ["Facials", "Massage & Spa"] },
  { id: "kofi", name: "Kofi", role: "Master Barber", specialties: ["Barber"] },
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
  return `GH₵ ${ghs}`;
}

export function formatDuration(min: number): string {
  if (min < 60) return `${min} min`;
  const h = Math.floor(min / 60);
  const m = min % 60;
  return m === 0 ? `${h} hr` : `${h} hr ${m} min`;
}
