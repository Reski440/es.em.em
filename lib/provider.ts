import snapshot from "../data/services-snapshot.json";
import {
  withSelling,
  type ProviderService,
  type Service,
} from "./pricing";

const API_URL =
  process.env.SMM_API_URL || "https://smmpanelmu.com/api/v2";
const CACHE_MS = 10 * 60 * 1000; // 10 menit

let cache: { at: number; services: Service[] } | null = null;

export function snapshotServices(): Service[] {
  return (snapshot as ProviderService[]).map(withSelling);
}

async function providerPost(
  params: Record<string, string>
): Promise<unknown> {
  const key = process.env.SMM_API_KEY;
  if (!key) throw new Error("API key belum dikonfigurasi");
  const body = new URLSearchParams({ key, ...params });
  const res = await fetch(API_URL, {
    method: "POST",
    body,
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    cache: "no-store",
    signal: AbortSignal.timeout(15000),
  });
  return res.json();
}

/** Daftar layanan dari provider (live, di-cache 10 menit), fallback ke snapshot lokal. */
export async function getServices(): Promise<{
  services: Service[];
  source: "live" | "snapshot";
}> {
  if (cache && Date.now() - cache.at < CACHE_MS) {
    return { services: cache.services, source: "live" };
  }
  try {
    const data = await providerPost({ action: "services" });
    if (!Array.isArray(data)) {
      return { services: snapshotServices(), source: "snapshot" };
    }
    const services = (data as ProviderService[]).map(withSelling);
    cache = { at: Date.now(), services };
    return { services, source: "live" };
  } catch {
    return { services: snapshotServices(), source: "snapshot" };
  }
}

/** Status order provider berdasarkan ID order. Mengembalikan JSON provider apa adanya. */
export async function getOrderStatus(
  id: string
): Promise<Record<string, unknown>> {
  const data = await providerPost({ action: "status", order: id });
  if (data && typeof data === "object") return data as Record<string, unknown>;
  return { error: "Respons provider tidak dikenali." };
}
