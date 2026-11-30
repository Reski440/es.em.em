"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import ServiceCard from "@/components/ServiceCard";
import { PLATFORMS, type Service } from "@/lib/pricing";

function Catalog() {
  const searchParams = useSearchParams();
  const [services, setServices] = useState<Service[]>([]);
  const [source, setSource] = useState<"live" | "snapshot" | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [platform, setPlatform] = useState(
    searchParams.get("platform") || "Semua"
  );

  useEffect(() => {
    fetch("/api/services")
      .then((r) => r.json())
      .then((d) => {
        setServices(d.services ?? []);
        setSource(d.source ?? "snapshot");
      })
      .catch(() => setError("Gagal memuat layanan. Coba muat ulang halaman."))
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return services.filter((s) => {
      if (platform !== "Semua" && s.platform !== platform) return false;
      if (!q) return true;
      return (
        s.name.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q)
      );
    });
  }, [services, query, platform]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
        Semua Layanan
      </h1>
      <p className="mt-1 text-sm text-zinc-400">
        Harga per 1.000 — sudah termasuk markup. Klik Pesan untuk order via
        WhatsApp.
      </p>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Cari layanan, misal: followers instagram…"
          className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-emerald-500 focus:outline-none"
        />
        <select
          value={platform}
          onChange={(e) => setPlatform(e.target.value)}
          className="rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2.5 text-sm text-zinc-100 focus:border-emerald-500 focus:outline-none"
        >
          <option value="Semua">Semua platform</option>
          {PLATFORMS.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
      </div>

      {loading && (
        <p className="mt-8 text-center text-sm text-zinc-400">
          Memuat layanan…
        </p>
      )}
      {error && (
        <p className="mt-8 rounded-lg border border-red-500/40 bg-red-500/10 p-4 text-center text-sm text-red-400">
          {error}
        </p>
      )}
      {!loading && !error && (
        <>
          <p className="mt-6 text-xs text-zinc-500">
            Menampilkan {filtered.length} dari {services.length} layanan
            {source === "snapshot" ? " (data snapshot — provider tidak merespons)" : ""}
          </p>
          {filtered.length === 0 ? (
            <p className="mt-8 rounded-lg border border-zinc-800 bg-zinc-900 p-6 text-center text-sm text-zinc-400">
              Tidak ada layanan yang cocok. Coba kata kunci atau platform lain.
            </p>
          ) : (
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((s) => (
                <ServiceCard key={s.service} service={s} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default function LayananPage() {
  return (
    <Suspense>
      <Catalog />
    </Suspense>
  );
}
