# raxnet

Aplikasi tugas berbasis koin, fullstack dan modern untuk Cloudflare Pages.

## Fitur
- Register/Login user
- Dashboard user (saldo koin, tugas)
- Dashboard developer (daftar user, leaderboard)
- Buat tugas: potong koin, link & like target, judul
- Selesaikan tugas: redirect ke link, dapat koin, proof upload (opsional)
- Transfer koin ke user lain
- Notifikasi real-time
- Gamifikasi: badge, leaderboard
- Responsive, dark mode, multi bahasa

## Deploy
1. Setup D1 dan KV di Cloudflare
2. Jalankan SQL migrasi di D1: `setup.sql`
3. Deploy dengan `wrangler pages deploy`
4. Jalankan frontend build (Vite, React, Tailwind)
5. Konfigurasi `wrangler.toml` dan environment sesuai Cloudflare

## Struktur
- Backend: functions/ (Cloudflare Pages Functions)
- Frontend: src/ (React, Tailwind, modern UI/UX)
- Database: D1 (users, tasks, submissions), KV (sessions, notifications)