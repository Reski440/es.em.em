"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { formatIDR, totalFor, type Service } from "@/lib/pricing";

const WA_NUMBER = "6288245407107";

function OrderForm() {
  const searchParams = useSearchParams();
  const serviceParam = searchParams.get("service") ?? "";
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedId, setSelectedId] = useState(serviceParam);
  const [link, setLink] = useState("");
  const [qty, setQty] = useState("");

  useEffect(() => {
    fetch("/api/services")
      .then((r) => r.json())
      .then((d) => setServices(d.services ?? []))
      .catch(() => setServices([]))
      .finally(() => setLoading(false));
  }, []);

  const service = useMemo(
    () => services.find((s) => String(s.service) === selectedId),
    [services, selectedId]
  );

  const min = service ? parseInt(service.min, 10) : 0;
  const max = service ? parseInt(service.max, 10) : 0;
  const qtyNum = parseInt(qty.replace(/\D/g, ""), 10);
  const qtyValid =
    service !== undefined &&
    Number.isFinite(qtyNum) &&
    qtyNum >= min &&
    qtyNum <= max;
  const total =
    service && Number.isFinite(qtyNum)
      ? totalFor(service.sellingPricePer1000, qtyNum)
      : 0;

  const waText = service
    ? `Halo R440, saya mau order:\nLayanan: ${service.name}\nLink: ${link}\nJumlah: ${qtyNum}\nTotal: ${formatIDR(total)}`
    : "";
  const waUrl = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(waText)}`;
  const ready = Boolean(service) && link.trim().length > 0 && qtyValid;

  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
        Buat Order
      </h1>
      <p className="mt-1 text-sm text-zinc-400">
        Isi form di bawah, lalu lanjutkan ke WhatsApp untuk pembayaran.
      </p>

      <div className="mt-6 space-y-5 rounded-xl border border-zinc-800 bg-zinc-900 p-5">
        <div>
          <label className="mb-1.5 block text-sm font-semibold">
            Layanan
          </label>
          {loading ? (
            <p className="text-sm text-zinc-400">Memuat layanan…</p>
          ) : (
            <select
              value={selectedId}
              onChange={(e) => setSelectedId(e.target.value)}
              className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-sm focus:border-emerald-500 focus:outline-none"
            >
              <option value="">— Pilih layanan —</option>
              {services.map((s) => (
                <option key={s.service} value={s.service}>
                  {s.platform} — {s.name} ({formatIDR(s.sellingPricePer1000)}
                  /1.000)
                </option>
              ))}
            </select>
          )}
          {service && (
            <div className="mt-3 rounded-lg bg-zinc-950 p-3 text-sm">
              <p className="font-semibold">{service.name}</p>
              <p className="mt-1 text-xs text-zinc-400">
                {service.platform} · Min{" "}
                {min.toLocaleString("id-ID")} – Max {max.toLocaleString("id-ID")}
                {service.refill ? " · Refill (garansi)" : " · Tanpa refill"}
              </p>
              <p className="mt-1 text-emerald-400">
                {formatIDR(service.sellingPricePer1000)} / 1.000
              </p>
            </div>
          )}
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-semibold">
            Link target
          </label>
          <input
            type="text"
            value={link}
            onChange={(e) => setLink(e.target.value)}
            placeholder="https://instagram.com/username atau link postingan/channel"
            className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-sm placeholder:text-zinc-500 focus:border-emerald-500 focus:outline-none"
          />
          <p className="mt-1 text-xs text-zinc-500">
            Link postingan, username, atau link channel — sesuai layanan yang
            dipilih. Jangan pernah kirim password.
          </p>
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-semibold">
            Jumlah
          </label>
          <input
            type="number"
            inputMode="numeric"
            value={qty}
            onChange={(e) => setQty(e.target.value)}
            placeholder={service ? `Min ${min} – Max ${max}` : "Pilih layanan dulu"}
            min={service ? min : undefined}
            max={service ? max : undefined}
            className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-sm placeholder:text-zinc-500 focus:border-emerald-500 focus:outline-none"
          />
          {service && qty && !qtyValid && (
            <p className="mt-1 text-xs text-red-400">
              Jumlah harus antara {min.toLocaleString("id-ID")} dan{" "}
              {max.toLocaleString("id-ID")}.
            </p>
          )}
        </div>

        <div className="flex items-center justify-between rounded-lg bg-zinc-950 px-4 py-3">
          <span className="text-sm text-zinc-400">Total bayar</span>
          <span className="text-xl font-bold text-emerald-400">
            {service && Number.isFinite(qtyNum) && qtyNum > 0
              ? formatIDR(total)
              : "—"}
          </span>
        </div>

        {ready ? (
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="block rounded-lg bg-emerald-500 px-6 py-3 text-center font-semibold text-zinc-950 hover:bg-emerald-400"
          >
            Pesan via WhatsApp
          </a>
        ) : (
          <button
            disabled
            className="w-full cursor-not-allowed rounded-lg bg-zinc-700 px-6 py-3 font-semibold text-zinc-400"
          >
            Pesan via WhatsApp
          </button>
        )}
        {!ready && (
          <p className="text-center text-xs text-zinc-500">
            Lengkapi layanan, link, dan jumlah yang valid untuk melanjutkan.
          </p>
        )}

        <p className="rounded-lg border border-zinc-800 bg-zinc-950 p-3 text-xs leading-relaxed text-zinc-400">
          Bayar via QRIS/transfer, lalu konfirmasi ke WhatsApp. Pesanan
          diproses setelah pembayaran dikonfirmasi.
        </p>

        <p className="text-center text-xs text-zinc-500">
          Sudah order?{" "}
          <Link href="/lacak" className="font-semibold text-emerald-400">
            Lacak status order
          </Link>
        </p>
      </div>
    </div>
  );
}

export default function OrderPage() {
  return (
    <Suspense>
      <OrderForm />
    </Suspense>
  );
}
