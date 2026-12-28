# NalarCPNS

**Belajar. Latihan. Siap.** Website latihan CPNS independen dan gratis berbahasa Indonesia. React, TypeScript dan Vite, seluruh fitur berjalan di browser tanpa database, backend, akun, pelacak, atau layanan data pihak ketiga.

## Menjalankan di komputer

Persyaratan: Node.js 24 atau lebih baru dan npm.

```powershell
npm install
npm run dev
```

Buka http://127.0.0.1:5173/. Jika dependensi sudah ada pada workspace, jalankan langsung `npm run dev`.

## Build produksi

```powershell
npm run build
npm run preview
```

Buka http://127.0.0.1:4173/. Folder `dist/` adalah build statis mandiri, siap diunggah ke hosting web statis yang mendukung HTTPS. Tidak memerlukan database maupun server aplikasi. Hash routing membuat tautan halaman bekerja tanpa aturan rewrite khusus. Buka build melalui server HTTP, bukan klik langsung berkas HTML.

Jika pemasangan npm tidak dapat menggunakan internet dan cache npm Windows memiliki paket yang diperlukan, gunakan `node scripts/install-cache.cjs` sebagai alternatif lokal. Skrip ini membaca cache yang sudah ada tanpa menghubungi jaringan, kemudian mengekstrak dependensi ke node_modules. Pemasangan npm biasa tetap disarankan pada komputer lain.

## Isi versi 0.1.0

| Kategori | Topik | Soal |
| --- | ---: | ---: |
| TWK | 5 | 30 |
| TIU | 3 | 35 |
| TKP | 6 | 45 |
| Psikotes | 5 | 20 |
| Total | 19 | 130 |

Fitur: materi dan contoh dengan kunci, latihan berdasarkan topik/tingkat/jumlah dengan pembahasan langsung, empat paket tryout (60, 80, 110, 20 soal), timer yang mempertahankan waktu akhir saat reload, tanda ragu-ragu, panel nomor, pengumpulan otomatis ketika waktu habis, skor per kategori, pembahasan, rekomendasi topik dan riwayat lokal, opsi hapus data.

## Pengujian

```powershell
npm test
npm run build
# Dengan preview server berjalan:
node tests/e2e.mjs
```

E2E menggunakan Playwright Core dan Chromium/Edge yang terpasang. Atur NALAR_URL bila preview berjalan pada alamat berbeda. Pengujian menggunakan profil browser sementara dan tidak mengubah data latihan pengguna.

## Struktur

- `src/data/catalog.ts` — konfigurasi ujian, kategori, dan 19 materi.
- `src/data/questions.ts` — 130 soal latihan orisinal dan pembahasan.
- `src/lib/engine.ts` — pemilihan soal, timer dan skor.
- `src/lib/storage.ts` — penyimpanan lokal.
- `src/pages.tsx`, `src/components.tsx`, `src/App.tsx` — antarmuka dan navigasi.
- `public/branding/logo-nalarcpns.png` — aset identitas.
- `tests/` — pengujian logika serta alur browser.

## Acuan dan batasan

Simulasi SKD penuh mengikuti Keputusan Menteri PANRB Nomor 674 Tahun 2026 (30 TWK, 35 TIU, 45 TKP; 100 menit; ambang kebutuhan umum 65/80/166). Rujukan: https://data-jdih.menpan.go.id/dokumen/2026kepmenpanrb674.pdf. Ambang kebutuhan khusus dan akomodasi durasi khusus belum diimplementasikan. Paket mini dan psikotes bukan format resmi SKD. Soal merupakan latihan orisinal, bukan bocoran soal resmi; bobot TKP bersifat ilustratif dan belum dinilai oleh pakar. Psikotes bukan instrumen psikologi terstandar. Bank awal 130 soal memungkinkan seluruh paket, tetapi akan berulang antar sesi. Perlu peninjauan substansi independen dan perluasan bank sebelum publikasi luas. Riwayat hanya tersimpan di perangkat/browser yang digunakan, dan bisa hilang bila penyimpanan browser dibersihkan atau penuh. Kunci jawaban berada di frontend, sesuai tujuan latihan mandiri. Website belum di-host secara publik.
