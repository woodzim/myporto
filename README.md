# indra. — Indra Maulana Portfolio

Website portofolio statis (tanpa backend) dengan Next.js 16, React 19 dan Tailwind CSS v4.
Desain dan tata letaknya terinspirasi dari [mijobello.com](https://mijobello.com/) sebagai latihan/tugas.

## Menjalankan

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # cek sebelum deploy
```

## Mengganti konten

Semua teks dan link ada di **`src/data/site.ts`**:

- `site`: nama, peran, bio, email, telepon, sosial media, CV, foto per halaman
- `services`, `toolkit`, `experience`, `education`, `certifications`
- `works`: daftar project (otomatis punya halaman `/works/<slug>`)
- `selectedWorkSlugs` / `featuredWorkSlug`: project di slider homepage & bagian "featured."

Gambar:

- `public/images/me/`: foto diri
- `public/images/work/`: gambar project (diambil dari PDF portofolio)
- `public/images/stmik/`: **taruh postingan STMIK di sini.** Semua gambar di folder ini
  otomatis jadi galeri project "STMIK Samarinda", dan gambar pertama (urut nama file) jadi sampulnya.
  Hal yang sama berlaku untuk project lain yang diberi `galleryDir`.
- Project tanpa gambar tampil sebagai kartu tipografi berwarna tema.

File sumber besar (PDF portofolio & foto asli) ada di folder `sumber/`, di luar `public`,
jadi tidak ikut ter-deploy dan tidak masuk git.

## Fitur

- Animasi intro (penghitung 000 → 100, hanya sekali per sesi)
- Jam dunia berjalan di header, tombol tema Light/Dark (tersimpan di browser)
- Menu layar penuh
- Slider "selected works." dengan thumbnail
- Halaman Works dengan pencarian & filter kategori
- Halaman detail setiap project
- Form kontak tanpa backend (membuka aplikasi email lewat `mailto:`)

### Form kontak tanpa membuka aplikasi email (opsional)

Daftar gratis di [Formspree](https://formspree.io) atau [Web3Forms](https://web3forms.com),
lalu ubah `onSubmit` di `src/components/ContactForm.tsx` menjadi `fetch` ke endpoint mereka.
Tetap tidak perlu backend sendiri.

## Deploy ke Vercel (gratis)

1. Push project ini ke repo GitHub.
2. Buka [vercel.com/new](https://vercel.com/new), import repo tersebut.
3. Biarkan pengaturan default (Framework: Next.js), klik **Deploy**.

Atau lewat terminal: `npx vercel`.
