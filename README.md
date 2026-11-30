# R440 — Suntik Sosmed Murah

Storefront reseller SMM panel (followers, likes, views, reaksi channel WhatsApp,
dan 500+ layanan lainnya). Katalog diambil live dari provider via API v2, dengan
fallback ke snapshot lokal kalau provider tidak merespons.

Order v1 dilakukan lewat WhatsApp (tanpa auto-fulfillment) — pesanan diproses
manual setelah pembayaran dikonfirmasi.

## Fitur

- Landing page: hero, statistik, chip platform, layanan populer, cara order, FAQ
- `/layanan`: katalog lengkap 544 layanan — cari berdasarkan nama + filter platform
- `/order?service=ID`: form order (link target, jumlah min–max, total harga live)
  lalu lanjut ke WhatsApp dengan pesan terisi otomatis
- `/lacak`: cek status order berdasarkan ID order provider
- Harga jual = tarif provider × 2, dibulatkan ke atas ke kelipatan Rp 100,
  minimal Rp 500 per 1.000 unit

## Setup

```bash
npm install
cp .env.example .env.local
# isi SMM_API_KEY di .env.local dengan API key provider Anda
npm run dev
```

Buka http://localhost:3000

## Environment variables

| Variabel | Keterangan |
| --- | --- |
| `SMM_API_KEY` | API key provider SMM (wajib, server-side saja) |
| `SMM_API_URL` | Endpoint API provider, default `https://smmpanelmu.com/api/v2` |

**Keamanan:** API key hanya dibaca server-side (`process.env` di `lib/provider.ts`
dan API routes). Key TIDAK PERNAH dikirim ke browser, tidak ada di kode, README,
atau file yang di-commit. `.env*` sudah masuk `.gitignore`.

## API routes (server-side)

- `GET /api/services` — daftar layanan + `sellingPricePer1000`, cache 10 menit,
  fallback ke `data/services-snapshot.json`
- `GET /api/order-status?id=XXX` — status order dari provider

Tidak ada endpoint yang membuat order — v1 sengaja tanpa auto-fulfillment agar
saldo provider tidak bisa terkuras otomatis.

## Deploy

```bash
npm run build
npm run start
```

Di Vercel: import repo, lalu set environment variables `SMM_API_KEY` dan
`SMM_API_URL` di dashboard (jangan commit `.env.local`).

## Struktur

```
app/
  page.tsx            landing
  layanan/page.tsx    katalog + pencarian + filter platform
  order/page.tsx      form order -> WhatsApp
  lacak/page.tsx      lacak status order
  api/services/       proxy live ke provider (cache 10 menit)
  api/order-status/   proxy status order
components/ServiceCard.tsx
data/services-snapshot.json   snapshot 544 layanan (fallback)
lib/pricing.ts        harga jual, format IDR, klasifikasi platform
lib/provider.ts       komunikasi server-side ke provider
```
