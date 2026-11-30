export interface ProviderService {
  service: number;
  name: string;
  type: string;
  category: string;
  rate: string;
  min: string;
  max: string;
  refill: boolean;
  cancel: boolean;
}

export interface Service extends ProviderService {
  sellingPricePer1000: number;
  platform: string;
}

export const PLATFORMS = [
  "Instagram",
  "TikTok",
  "YouTube",
  "WhatsApp",
  "Telegram",
  "Facebook",
  "X",
  "Shopee",
  "Spotify",
  "Threads",
  "Lainnya",
] as const;

/** Harga jual = tarif provider x 2, dibulatkan ke atas ke kelipatan Rp 100, minimal Rp 500 / 1000. */
export function sellingPricePer1000(rate: string | number): number {
  const r = typeof rate === "string" ? parseFloat(rate) : rate;
  if (!isFinite(r) || r <= 0) return 500;
  return Math.max(500, Math.ceil((r * 2) / 100) * 100);
}

export function formatIDR(n: number): string {
  return "Rp " + new Intl.NumberFormat("id-ID").format(Math.round(n));
}

/** Total bayar untuk sejumlah kuantitas dari harga per 1000. */
export function totalFor(sellingPer1000: number, qty: number): number {
  return (sellingPer1000 / 1000) * qty;
}

export function platformOf(s: { name: string; category: string }): string {
  const t = `${s.category} ${s.name}`.toLowerCase();
  if (t.includes("whatsapp")) return "WhatsApp";
  if (t.includes("instagram")) return "Instagram";
  if (t.includes("tiktok")) return "TikTok";
  if (t.includes("youtube") || t.includes("you tube")) return "YouTube";
  if (t.includes("telegram")) return "Telegram";
  if (t.includes("facebook")) return "Facebook";
  if (t.includes("twitter")) return "X";
  if (t.includes("shopee")) return "Shopee";
  if (t.includes("spotify")) return "Spotify";
  if (t.includes("threads")) return "Threads";
  return "Lainnya";
}

export function withSelling(s: ProviderService): Service {
  return {
    ...s,
    sellingPricePer1000: sellingPricePer1000(s.rate),
    platform: platformOf(s),
  };
}
