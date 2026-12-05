import { site } from "@/config/site";

/** « 09:30 » → « 9 h 30 », « 19:00 » → « 19 h » */
export function formatTime(time: string): string {
  const [h, m] = time.split(":");
  return m === "00" ? `${Number(h)} h` : `${Number(h)} h ${m}`;
}

export function formatHours(opens: string | null, closes: string | null): string {
  return opens && closes ? `${formatTime(opens)} – ${formatTime(closes)}` : "Fermé";
}

export const fullAddress = `${site.contact.street}, ${site.contact.postalCode} ${site.contact.city}`;
