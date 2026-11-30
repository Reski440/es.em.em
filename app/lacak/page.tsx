"use client";

import { useState } from "react";

type StatusResult = {
  status?: string;
  remains?: string;
  currency?: string;
  error?: string;
  [key: string]: unknown;
};

const STATUS_LABEL: Record<string, string> = {
  Pending: "Menunggu diproses",
  Processing: "Sedang diproses",
  Inprogress: "Sedang diproses",
  InProgress: "Sedang diproses",
  Completed: "Selesai",
  Partial: "Selesai sebagian",
  Canceled: "Dibatalkan",
  Cancelled: "Dibatalkan",
  Refunded: "Dana dikembalikan",
};

export default function LacakPage() {
  const [orderId, setOrderId] = useState("");
  const [result, setResult] = useState<StatusResult | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function check() {
    const id = orderId.trim();
    if (!/^\d+$/.test(id)) {
      setError("Masukkan ID order berupa angka.");
      setResult(null);
      return;
    }
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const res = await fetch(`/api/order-status?id=${encodeURIComponent(id)}`);
      const data = await res.json();
      if (!res.ok || data.error) {
        setError(
          typeof data.error === "string"
            ? data.error
            : "Order tidak ditemukan. Periksa lagi ID order Anda."
        );
      } else {
        setResult(data as StatusResult);
      }
    } catch {
      setError("Gagal menghubungi server. Coba lagi sebentar lagi.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-xl px-4 py-8">
      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
        Lacak Order
      </h1>
      <p className="mt-1 text-sm text-zinc-400">
        Masukkan ID order yang Anda terima setelah konfirmasi pembayaran.
      </p>

      <div className="mt-6 flex gap-2">
        <input
          type="text"
          inputMode="numeric"
          value={orderId}
          onChange={(e) => setOrderId(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && check()}
          placeholder="Contoh: 123456"
          className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2.5 text-sm placeholder:text-zinc-500 focus:border-emerald-500 focus:outline-none"
        />
        <button
          onClick={check}
          disabled={loading}
          className="shrink-0 rounded-lg bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 hover:bg-emerald-400 disabled:opacity-60"
        >
          {loading ? "Mengecek…" : "Lacak"}
        </button>
      </div>

      {error && (
        <p className="mt-4 rounded-lg border border-red-500/40 bg-red-500/10 p-4 text-sm text-red-400">
          {error}
        </p>
      )}

      {result && (
        <div className="mt-4 rounded-xl border border-zinc-800 bg-zinc-900 p-5">
          <p className="text-sm text-zinc-400">Status order #{orderId.trim()}</p>
          <p className="mt-1 text-xl font-bold text-emerald-400">
            {STATUS_LABEL[String(result.status ?? "")] ??
              String(result.status ?? "Tidak diketahui")}
          </p>
          {result.remains !== undefined && (
            <p className="mt-2 text-sm text-zinc-300">
              Sisa antrean:{" "}
              <span className="font-semibold">
                {Number(result.remains).toLocaleString("id-ID")}
              </span>
            </p>
          )}
          {result.currency && (
            <p className="mt-1 text-xs text-zinc-500">
              Mata uang: {String(result.currency)}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
