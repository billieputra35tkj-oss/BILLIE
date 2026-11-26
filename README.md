# Website Portofolio Pribadi Pelajar SMK (Bidang IT)

Website portofolio pribadi modern, responsif, dan profesional yang dirancang khusus untuk pelajar SMK di bidang Teknologi Informasi (IT). Dibangun menggunakan **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Lucide React**, dan **Framer Motion**, serta siap di-deploy ke **Vercel**.

## Fitur Utama

- **3 Halaman Utama**:
  - **Home (`/`)**: Identitas utama, perkenalan singkat, foto profil placeholder, tombol navigasi ke Profil dan Kontak, ilustrasi IT, serta animasi saat halaman dibuka dan saat di-scroll.
  - **Profil (`/profil`)**: Foto profil, nama lengkap, status pelajar SMK, jurusan/kompetensi keahlian, deskripsi semi formal, minat & hobi, daftar kemampuan (*HTML, CSS, JavaScript, Networking, Computer Hardware, Basic Programming*) lengkap dengan progress bar animasi, serta ilustrasi pendukung.
  - **Kontak (`/kontak`)**: Formulir kontak (*Nama, Subjek, Pesan*) dengan validasi input, notifikasi demo yang jelas bahwa pesan belum dikirim ke backend, serta perlindungan privasi (tanpa nomor HP, alamat rumah, atau email pribadi).
- **Desain Light Theme Modern**: Menggunakan palet warna `#FFFFFF`, `#F8FAFC`, `#2563EB`, `#0F172A`, `#64748B`, dan `#38BDF8` dengan font *Plus Jakarta Sans* & *Inter*.
- **Navigasi Responsif**: Navbar desktop dengan indikator halaman aktif dan menu hamburger untuk perangkat mobile, serta footer sederhana.

## Struktur Folder

```text
portofolio-pribadi-smk/
├── public/
│   └── images/
│       ├── profile-placeholder.svg
│       ├── it-tech-illustration.svg
│       ├── computer-laptop-illustration.svg
│       ├── networking-illustration.svg
│       └── programming-illustration.svg
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── page.tsx          # Halaman Home
│   │   ├── profil/
│   │   │   └── page.tsx      # Halaman Profil
│   │   └── kontak/
│   │       └── page.tsx      # Halaman Kontak
│   ├── components/
│   │   ├── ContactForm.tsx
│   │   ├── Footer.tsx
│   │   ├── MotionWrapper.tsx
│   │   ├── Navbar.tsx
│   │   └── SkillCard.tsx
│   └── data/
│       └── profile.ts        # Pusat data profil, skill, dan hobi
├── next.config.ts
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

## Cara Menyesuaikan Data & Foto Profil

1. Buka file `src/data/profile.ts` untuk mengubah nama lengkap, jurusan, deskripsi diri, daftar kemampuan (*skills*), dan minat/hobi.
2. Untuk mengganti foto profil placeholder dengan foto asli:
   - Simpan foto Anda (misalnya `foto-profil.jpg` atau `.png`) ke dalam folder `public/images/`.
   - Ubah nilai `avatarSrc` di `src/data/profile.ts` menjadi `"/images/foto-profil.jpg"`.

## Menjalankan Secara Lokal

Pastikan Anda telah menginstal **Node.js** (disarankan versi 18 ke atas).

```bash
# 1. Masuk ke folder proyek
cd portofolio-pribadi-smk

# 2. Instal seluruh dependency
npm install

# 3. Jalankan server pengembangan (development)
npm run dev
```

Buka browser dan akses `http://localhost:3000`.

Untuk menguji hasil build produksi secara lokal:

```bash
npm run build
npm run start
```

## Panduan Deployment ke Vercel

1. **Upload ke GitHub / GitLab / Bitbucket**:
   - Buat repository baru di GitHub, lalu push seluruh kode proyek ini ke repository tersebut.
2. **Deploy melalui Dashboard Vercel**:
   - Buka [vercel.com](https://vercel.com) dan masuk dengan akun GitHub Anda.
   - Klik **Add New... -> Project**.
   - Pilih repository `portofolio-pribadi-smk`.
   - Framework Preset akan otomatis terdeteksi sebagai **Next.js**. Biarkan pengaturan build default (`npm run build`).
   - Klik **Deploy** dan tunggu hingga proses selesai. Website Anda akan langsung aktif dengan URL `.vercel.app`.
