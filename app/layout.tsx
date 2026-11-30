import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "R440 — Suntik Sosmed Murah",
  description:
    "Followers, likes, views, sampai reaksi channel WhatsApp. Harga mulai Rp 500 per 1.000, proses cepat, bayar via QRIS.",
};

const WA_NUMBER = "6288245407107";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className="min-h-screen bg-zinc-950 text-zinc-100 antialiased">
        <header className="sticky top-0 z-40 border-b border-zinc-800 bg-zinc-950/90 backdrop-blur">
          <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
            <Link href="/" className="text-lg font-extrabold tracking-tight">
              R<span className="text-emerald-400">440</span>
            </Link>
            <nav className="flex items-center gap-1 text-sm font-medium">
              <Link
                href="/layanan"
                className="rounded-md px-3 py-2 text-zinc-300 hover:bg-zinc-800 hover:text-white"
              >
                Layanan
              </Link>
              <Link
                href="/lacak"
                className="rounded-md px-3 py-2 text-zinc-300 hover:bg-zinc-800 hover:text-white"
              >
                Lacak Order
              </Link>
              <a
                href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
                  "Halo R440, saya mau tanya-tanya dulu."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="ml-1 rounded-md bg-emerald-500 px-3 py-2 font-semibold text-zinc-950 hover:bg-emerald-400"
              >
                WhatsApp
              </a>
            </nav>
          </div>
        </header>

        <main>{children}</main>

        <footer className="border-t border-zinc-800 bg-zinc-950">
          <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-sm text-zinc-400 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-bold text-zinc-100">
                R<span className="text-emerald-400">440</span> — Suntik Sosmed
                Murah
              </p>
              <p className="mt-1 max-w-md text-xs leading-relaxed">
                Followers, likes, views, dan reaksi sosmed mulai Rp 500 per
                1.000. Kami tidak pernah meminta password akun Anda.
              </p>
            </div>
            <a
              href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
                "Halo R440, saya mau order."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2.5 font-semibold text-zinc-950 hover:bg-emerald-400"
            >
              Chat WhatsApp
            </a>
          </div>
          <p className="border-t border-zinc-900 py-3 text-center text-xs text-zinc-600">
            © 2026 R440. Layanan engagement pihak ketiga — penggunaan mengikuti
            aturan masing-masing platform.
          </p>
        </footer>
      </body>
    </html>
  );
}
