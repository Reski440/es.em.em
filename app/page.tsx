import Link from "next/link";
import ServiceCard from "@/components/ServiceCard";
import { formatIDR } from "@/lib/pricing";
import { snapshotServices } from "@/lib/provider";

const WA_NUMBER = "6288245407107";
const POPULAR_IDS = [99, 691, 116, 13, 189, 409];
const PLATFORM_CHIPS = [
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
];

const FAQS = [
  {
    q: "Apakah aman untuk akun saya?",
    a: "Aman — kami tidak pernah meminta password akun Anda. Yang dibutuhkan hanya link postingan, username, atau link channel yang mau disuntik.",
  },
  {
    q: "Apa itu refill / garansi?",
    a: "Layanan bertanda Refill punya garansi: kalau jumlahnya turun dalam masa garansi, kami isi ulang gratis. Layanan tanpa refill harganya lebih murah tapi tidak bergaransi.",
  },
  {
    q: "Berapa lama prosesnya?",
    a: "Tergantung layanan dan antrean. Umumnya pesanan mulai diproses beberapa menit setelah pembayaran dikonfirmasi. Layanan besar (puluhan ribu) bisa butuh waktu lebih lama.",
  },
  {
    q: "Bagaimana cara bayar?",
    a: "Bayar via QRIS atau transfer bank. Setelah order lewat WhatsApp, Anda akan dikasih instruksi pembayaran, lalu pesanan diproses setelah pembayaran dikonfirmasi.",
  },
];

export default function Home() {
  const all = snapshotServices();
  const popular = POPULAR_IDS.map((id) => all.find((s) => s.service === id))
    .filter((s): s is NonNullable<typeof s> => Boolean(s))
    .slice(0, 6);
  const cheapest = Math.min(...all.map((s) => s.sellingPricePer1000));

  return (
    <div>
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-4 pb-10 pt-14 sm:pt-20">
        <span className="inline-block rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-400">
          {all.length}+ layanan aktif
        </span>
        <h1 className="mt-4 max-w-2xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
          R440 — Suntik Sosmed{" "}
          <span className="text-emerald-400">Murah</span>
        </h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
          Followers, likes, views, sampai reaksi channel WhatsApp. Harga mulai{" "}
          {formatIDR(cheapest)} per 1.000, proses cepat, bayar via QRIS.
        </p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/layanan"
            className="rounded-lg bg-emerald-500 px-6 py-3 text-center font-semibold text-zinc-950 hover:bg-emerald-400"
          >
            Lihat Layanan
          </Link>
          <a
            href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
              "Halo R440, saya mau order."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-zinc-700 px-6 py-3 text-center font-semibold text-zinc-100 hover:bg-zinc-800"
          >
            Pesan via WhatsApp
          </a>
        </div>

        {/* Stats */}
        <div className="mt-12 grid grid-cols-3 gap-3">
          <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-4">
            <p className="text-xl font-bold text-emerald-400 sm:text-2xl">
              {all.length}+
            </p>
            <p className="mt-1 text-xs text-zinc-400 sm:text-sm">Layanan</p>
          </div>
          <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-4">
            <p className="text-xl font-bold text-emerald-400 sm:text-2xl">
              {formatIDR(cheapest)}
            </p>
            <p className="mt-1 text-xs text-zinc-400 sm:text-sm">
              Harga mulai / 1.000
            </p>
          </div>
          <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-4">
            <p className="text-xl font-bold text-emerald-400 sm:text-2xl">
              {PLATFORM_CHIPS.length}
            </p>
            <p className="mt-1 text-xs text-zinc-400 sm:text-sm">Platform</p>
          </div>
        </div>

        {/* Platform chips */}
        <div className="mt-6 flex flex-wrap gap-2">
          {PLATFORM_CHIPS.map((p) => (
            <Link
              key={p}
              href={`/layanan?platform=${encodeURIComponent(p)}`}
              className="rounded-full border border-zinc-700 px-3.5 py-1.5 text-sm text-zinc-300 hover:border-emerald-500 hover:text-emerald-400"
            >
              {p}
            </Link>
          ))}
        </div>
      </section>

      {/* Layanan Populer */}
      <section className="mx-auto max-w-6xl px-4 py-10">
        <div className="flex items-end justify-between">
          <h2 className="text-2xl font-bold tracking-tight">
            Layanan Populer
          </h2>
          <Link
            href="/layanan"
            className="text-sm font-semibold text-emerald-400 hover:text-emerald-300"
          >
            Lihat semua →
          </Link>
        </div>
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {popular.map((s) => (
            <ServiceCard key={s.service} service={s} />
          ))}
        </div>
      </section>

      {/* Cara Order */}
      <section className="mx-auto max-w-6xl px-4 py-10">
        <h2 className="text-2xl font-bold tracking-tight">Cara Order</h2>
        <div className="mt-6 grid gap-3 md:grid-cols-3">
          {[
            {
              n: "1",
              t: "Pilih layanan",
              d: "Cari layanan yang kamu butuhkan di katalog — followers, likes, views, atau reaksi channel.",
            },
            {
              n: "2",
              t: "Isi link & jumlah",
              d: "Masukkan link postingan / username / link channel dan jumlah yang diinginkan, sesuai batas min–max.",
            },
            {
              n: "3",
              t: "Bayar & konfirmasi",
              d: "Bayar via QRIS atau transfer, lalu konfirmasi ke WhatsApp. Pesanan diproses setelah pembayaran dikonfirmasi.",
            },
          ].map((s) => (
            <div
              key={s.n}
              className="rounded-xl border border-zinc-800 bg-zinc-900 p-5"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-500 text-base font-bold text-zinc-950">
                {s.n}
              </span>
              <h3 className="mt-3 font-semibold">{s.t}</h3>
              <p className="mt-1 text-sm leading-relaxed text-zinc-400">
                {s.d}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-6xl px-4 py-10">
        <h2 className="text-2xl font-bold tracking-tight">
          Pertanyaan Umum
        </h2>
        <div className="mt-6 space-y-3">
          {FAQS.map((f) => (
            <details
              key={f.q}
              className="rounded-xl border border-zinc-800 bg-zinc-900 p-4"
            >
              <summary className="cursor-pointer font-semibold">
                {f.q}
              </summary>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                {f.a}
              </p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
