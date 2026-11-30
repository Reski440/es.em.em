# es.em.em — Jualan Suntik Sosmed Tanpa Ribet

es.em.em itu **website buat jualan layanan sosmed** — followers, likes, views, reaksi channel WhatsApp, dan 500+ layanan lainnya. Kamu jadi reseller: beli murah dari provider, jual lebih mahal, selisihnya jadi untung kamu.

Cocok buat kamu yang mau mulai jualan suntik sosmed tapi nggak mau bikin website dari nol.

## Cara kerjanya (dan cara kamu dapat duit)

1. Orang buka website kamu, pilih layanan, isi link target + jumlah.
2. Dia klik **Pesan via WhatsApp** — chat langsung masuk ke nomor WA kamu.
3. Kamu konfirmasi ordernya, dia **bayar dulu ke kamu** (transfer / DANA / QRIS, terserah kamu).
4. Kamu teruskan ordernya ke provider (SMMPanelMu) pakai saldo panel kamu.
5. Provider yang kirim layanannya. Customer bisa lacak sendiri di halaman **Lacak Pesanan**.

**Contoh untungnya:** orang beli 1.000 reaksi channel WhatsApp, dia bayar Rp 1.100 ke kamu. Kamu keluar Rp 509 ke provider. **Untung kamu sekitar Rp 590** per order. Makin banyak order, makin besar untungnya.

> Order di website ini **sengaja manual lewat WhatsApp**, bukan otomatis. Tujuannya biar orang asing nggak bisa nguras saldo panel kamu seenaknya. Kamu yang pegang kendali penuh.

## Yang kamu butuhkan (3 hal)

1. **Akun SMMPanelMu** (providernya) — daftar gratis di [smmpanelmu.com](https://smmpanelmu.com). Ini tempat kamu beli layanannya.
2. **Akun Vercel** (tempat websitenya di-hosting) — daftar gratis di [vercel.com](https://vercel.com). Nggak perlu kartu kredit.
3. **Nomor WhatsApp** — buat nerima order dari customer.

## Cara pasang (10 menit)

### Langkah 1 — Ambil API key dari SMMPanelMu

API key itu semacam "kata sandi" biar website kamu bisa ngobrol sama SMMPanelMu.

1. Login ke [smmpanelmu.com](https://smmpanelmu.com).
2. Buka menu **API** (atau langsung ke smmpanelmu.com/api).
3. Klik **Generate API Key**.
4. Salin key-nya, simpan baik-baik. **Jangan dishare ke siapa pun** — key ini sama kayak password.

### Langkah 2 — Deploy website ke Vercel (1 klik)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/Reski440/es.em.em)

1. Klik tombol **Deploy with Vercel** di atas.
2. Login Vercel (kalau belum), lalu klik **Create**.
3. Waktu ditanya Environment Variables, isi dua ini:
   - `SMM_API_KEY` → tempel API key dari Langkah 1
   - `SMM_API_URL` → `https://smmpanelmu.com/api/v2`
4. Klik **Deploy**, tunggu sampai selesai. Website kamu langsung online.

### Langkah 3 — Ganti nomor WhatsApp jadi nomor kamu

Secara default, tombol order di website ini mengarah ke nomor contoh. Ganti dengan nomor kamu:

1. Di GitHub repo ini, buka file-file berikut dan ganti angkanya:
   - `app/order/page.tsx` (baris 8)
   - `app/layout.tsx` (baris 11)
   - `app/page.tsx` (baris 6)
2. Cari tulisan `const WA_NUMBER = "6288245407107"` dan ganti `6288245407107` dengan nomor WA kamu **tanpa tanda + dan tanpa spasi** (contoh: `6281234567890`).
3. Simpan. Vercel akan update websitenya sendiri dalam 1–2 menit.

### Langkah 4 — Top-up saldo panel

Sebelum ada order yang bisa diproses, saldo SMMPanelMu kamu harus ada isinya.

1. Login ke SMMPanelMu, buka halaman **Deposit**.
2. Top-up via **QRIS** (bisa bayar pakai GoPay, OVO, DANA, ShopeePay, m-banking).
3. Minimal top-up **Rp 1.000**, saldo masuk **instan otomatis**.
4. Catatan: ada biaya admin QRIS 0,7% + Rp 500. Jadi top-up Rp 1.000 total bayarnya Rp 1.507. **Lebih hemat top-up Rp 10.000 sekaligus** (total Rp 10.570) daripada Rp 1.000 berkali-kali.

> Saldo deposit **tidak bisa di-refund**, jadi top-up secukupnya dulu. Mulai dari Rp 10.000–Rp 20.000 buat ngetes.

## Cara ubah harga jual

Harga jual di website ini = **harga provider × 2**, dibulatkan ke atas ke kelipatan Rp 100, minimal Rp 500 per 1.000.

Mau ubah? Buka file `lib/pricing.ts`, baris 36:

```ts
return Math.max(500, Math.ceil((r * 2) / 100) * 100);
```

- Ganti angka `2` kalau mau ubah kelipatannya (misal `1.5` buat untung lebih tipis tapi harga lebih murah).
- Ganti angka `500` kalau mau ubah harga minimalnya.

## Fitur-fiturnya

- **Halaman utama** — layanan populer, cara order, FAQ
- **/layanan** — katalog lengkap 544 layanan, bisa dicari dan difilter per platform (Instagram, TikTok, WhatsApp, YouTube, dan lain-lain)
- **/order** — form order: isi link + jumlah, harga total langsung kelihatan, lanjut ke WhatsApp
- **/lacak** — customer bisa cek status ordernya pakai ID order dari provider
- **Harga live** — katalog diambil langsung dari provider, jadi kalau provider update harga, website ikut update (ada cadangan lokal kalau provider lagi nggak merespons)

## Yang perlu kamu tahu

- **Tanpa modal pun bisa**, tapi lebih lambat: customer bayar kamu dulu, baru kamu top-up panel pakai uang itu, lalu teruskan ordernya. Kumpulin beberapa bayaran dulu baru top-up Rp 10.000+ sekaligus biar biayanya kecil. Kasih tahu customer prosesnya butuh beberapa jam, bukan instan.
- **Saldo panel itu uang kamu.** Tiap order motong saldo. Jangan top-up besar-besaran sebelum ada customer.
- **API key jangan pernah di-share atau di-commit ke repo.** Key cuma disimpan di setting Vercel (Environment Variables) dan file `.env.local` di komputermu — keduanya tidak ikut ter-upload ke GitHub.
- Layanan SMM kadang bisa berkurang sendiri (misal followers turun). Cek di SMMPanelMu layanan mana yang ada garansi/refill sebelum kamu jual.

## Buat yang ngerti coding

- Next.js 14 (App Router) + TypeScript + Tailwind CSS
- Semua komunikasi ke provider terjadi **server-side** (`lib/provider.ts` + API routes) — API key tidak pernah sampai ke browser
- API routes: `GET /api/services` (katalog + harga jual, cache 10 menit, fallback ke `data/services-snapshot.json`), `GET /api/order-status?id=XXX` (status order)
- Tidak ada endpoint pembuatan order — sengaja, biar saldo tidak bisa terkuras otomatis
- Jalankan lokal: `npm install`, salin `.env.example` jadi `.env.local` dan isi `SMM_API_KEY`, lalu `npm run dev`

## Lisensi

MIT — silakan dipakai, diubah, dan dibagikan.
