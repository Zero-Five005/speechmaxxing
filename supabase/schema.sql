-- ============================================================
-- Impromptu Speech Trainer — Supabase schema
-- Jalankan seluruh file ini di Supabase Dashboard > SQL Editor
-- ============================================================

-- Tabel utama: satu baris = satu sesi latihan
create table if not exists public.sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  category text not null,
  word text not null,
  research_minutes integer not null default 12,
  notes text default '',
  transcript text default '',
  ai_feedback text default '',
  self_rating integer, -- opsional: penilaian mandiri 1-5
  personal_note text default '', -- catatan pribadi santai, ex: "lagi ngantuk"
  created_at timestamptz not null default now(),
  completed_at timestamptz
);

-- Index untuk query history per user, diurutkan berdasarkan tanggal
create index if not exists sessions_user_created_idx
  on public.sessions (user_id, created_at desc);

-- Aktifkan Row Level Security supaya tiap user cuma bisa akses datanya sendiri
alter table public.sessions enable row level security;

create policy "Users can view their own sessions"
  on public.sessions for select
  using (auth.uid() = user_id);

create policy "Users can insert their own sessions"
  on public.sessions for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own sessions"
  on public.sessions for update
  using (auth.uid() = user_id);

create policy "Users can delete their own sessions"
  on public.sessions for delete
  using (auth.uid() = user_id);

-- ============================================================
-- MIGRASI (kalau tabel "sessions" sudah pernah dibuat sebelumnya,
-- misal kamu upgrade dari versi web sebelum fitur "catatan pribadi"):
-- cukup jalankan baris ini aja di SQL Editor, nggak perlu run ulang
-- semua di atas.
-- ============================================================
-- alter table public.sessions add column if not exists personal_note text default '';

-- ============================================================
-- Cara pakai (setup dari nol):
-- 1. Buat project baru di https://supabase.com
-- 2. Buka SQL Editor > New query > paste seluruh isi file ini > Run
-- 3. Buka Authentication > Providers > pastikan "Email" aktif
-- 4. Buka Authentication > Users > Add user (buat 1 akun kamu sendiri,
--    matikan "auto confirm" jika mau verifikasi email, atau confirm manual)
-- 5. Ambil Project URL & anon public key dari Settings > API,
--    masukkan ke file .env.local (lihat .env.example)
-- ============================================================
