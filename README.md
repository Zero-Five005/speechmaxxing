# speechmaxxing

_Speak slightly better than before._

Web latihan impromptu speech pribadi: pilih kata acak per kategori, riset
bertimer, catat kesimpulan, bicara di depan kamera, lalu evaluasi lewat AI
chat pilihanmu.

## Fitur

- **Pilih kata acak** dengan filter kategori (Kesehatan, Psikologi & Sosial,
  Lingkungan, Olahraga, Teknologi, Bisnis & Ekonomi, Politik & Pemerintahan,
  Sejarah, Pendidikan) — 150 istilah per kategori.
- **Timer riset** (10/12/15 menit) dan **timer bicara** (1 menit).
- **Input kesimpulan** (poin yang kamu catat di kertas) dan **input
  transkrip** (dari rekaman video).
- **Export prompt siap pakai** untuk ditempel ke AI chat gratis (Deepseek,
  dll), lalu tempel balik hasil penilaiannya untuk disimpan.
- **Riwayat & statistik** — total sesi, hari beruntun, kategori favorit.
- **Dark / light mode** dengan toggle, tersimpan otomatis.
- **Login sederhana** (1 akun) via Supabase Auth, data tersimpan permanen
  dan bisa diakses dari device manapun.

## 1. Setup Supabase

1. Buat akun & project baru di [supabase.com](https://supabase.com).
2. Buka **SQL Editor** → **New query** → salin-tempel seluruh isi file
   `supabase/schema.sql` di repo ini → klik **Run**.
3. Buka **Authentication → Providers**, pastikan provider **Email** aktif.
4. Buka **Authentication → Users → Add user**, buat 1 akun (email +
   password) untuk kamu sendiri. Centang "Auto Confirm User" supaya bisa
   langsung login tanpa verifikasi email.
5. Buka **Settings → API**, catat:
   - `Project URL` → jadi `NEXT_PUBLIC_SUPABASE_URL`
   - `anon public` key → jadi `NEXT_PUBLIC_SUPABASE_ANON_KEY`

## 2. Jalankan lokal (opsional, untuk cek dulu)

```bash
npm install
cp .env.example .env.local
# isi .env.local dengan URL & anon key dari Supabase
npm run dev
```

Buka `http://localhost:3000`.

## 3. Upload ke GitHub

```bash
git init
git add .
git commit -m "Initial commit: impromptu speech trainer"
git branch -M main
git remote add origin https://github.com/USERNAME/NAMA-REPO.git
git push -u origin main
```

(Atau upload manual lewat GitHub web UI kalau lebih nyaman — tinggal drag
seluruh isi folder project setelah di-extract dari zip.)

## 4. Deploy ke Vercel

1. Buka [vercel.com](https://vercel.com) → **Add New Project** → import
   repo GitHub yang baru dibuat.
2. Di bagian **Environment Variables**, tambahkan:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
3. Klik **Deploy**. Selesai — web-nya langsung live.

## Alur latihan harian

1. **Pilih kata** — filter kategori, tarik kata acak.
2. **Riset** — cari info di internet selama timer berjalan (10-15 menit),
   catat poin di kertas seperti biasa.
3. **Catat kesimpulan** — pindahkan poin dari kertas ke web.
4. **Bicara** — rekam dirimu menjelaskan topik selama 1 menit (timer di
   web cuma pengingat, rekam pakai HP/kamera terpisah).
5. **Transkrip** — tulis ulang / tempel apa yang kamu ucapkan.
6. **Feedback AI** — salin prompt yang sudah disiapkan, tempel ke AI chat
   gratis (Deepseek dsb), lalu tempel balik hasil penilaiannya.
7. Sesi tersimpan otomatis ke riwayat, bisa dipantau progresnya kapan saja.

## Menambah / mengubah wordlist

Edit langsung `lib/wordlists.js` — tambah kata baru ke array kategori yang
sesuai, atau buat kategori baru di `CATEGORIES` + `WORDLISTS`. Commit &
push, Vercel otomatis deploy ulang.

## Struktur proyek

```
app/                 → halaman (Next.js App Router)
  page.js            → halaman utama: alur sesi latihan
  login/page.js       → halaman login
  history/page.js     → riwayat & statistik
  categories/page.js  → lihat semua wordlist per kategori
components/          → komponen UI (Timer, WordPicker, SessionFlow, dll)
contexts/            → AuthContext (Supabase), ThemeContext (dark/light)
lib/                 → supabaseClient.js, wordlists.js
supabase/schema.sql  → skema database + Row Level Security
```
