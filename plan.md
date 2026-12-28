# PLAN — NalarCPNS: Website Belajar & Tryout CPNS

**Status:** Draft v0.2 — rancangan website publik tanpa database, untuk disepakati sebelum coding  
**Tanggal:** 28 Desember 2026  
**Proyek:** TES CPNS / NalarCPNS

**Nama website:** NalarCPNS  
**Tagline:** Belajar. Latihan. Siap.  
**Identitas logo:** buku terbuka, centang naik, dan aksen cahaya — melambangkan pemahaman, kemajuan, serta kesiapan ujian.

![Logo NalarCPNS](public/branding/logo-nalarcpns.png)

---

## 1. Tujuan proyek

Membangun website pembelajaran CPNS berbahasa Indonesia yang terbuka untuk umum dan gratis diakses tanpa registrasi, membantu peserta memahami materi, berlatih secara bertahap, mengerjakan tryout dengan batas waktu, dan mengetahui kelemahan mereka melalui hasil serta pembahasan yang jelas.

Keputusan ruang lingkup awal:
- Website publik: siapa pun dapat langsung belajar dan mengerjakan tryout melalui tautan website.
- Fokus pada latihan mandiri, bukan sistem ujian resmi, kursus berbayar, atau platform kompetisi.
- Tidak menggunakan database, backend/API, akun, login, pembayaran, atau leaderboard.
- Seluruh materi/soal berasal dari berkas statis proyek. Perhitungan hasil berlangsung di browser pengguna.
- Riwayat, progres, dan sesi aktif hanya disimpan secara lokal di browser menggunakan localStorage; tidak meminta data pribadi.

Fokus awal:
- TWK — Tes Wawasan Kebangsaan.
- TIU — Tes Intelegensia Umum.
- TKP — Tes Karakteristik Pribadi.
- Psikotes — latihan kemampuan umum tambahan, bukan bagian dari SKD resmi.

Website ini merupakan sarana belajar independen, bukan portal rekrutmen resmi BKN, dan tidak menjanjikan kelulusan.

## 2. Struktur halaman

| Halaman | Fungsi |
| --- | --- |
| Beranda / Dashboard | Ringkasan belajar, progres per materi, rekomendasi topik, tombol lanjut belajar dan mulai tryout |
| Materi TWK | Modul teori, konsep penting, contoh soal, latihan dan pembahasan |
| Materi TIU | Modul rumus, cara cepat yang benar, contoh soal dan latihan |
| Materi TKP | Prinsip penilaian situasional, studi kasus, analisis setiap pilihan |
| Psikotes | Latihan pola, logika, ketelitian dan kecepatan, berikut strategi pengerjaan |
| Tryout | Pilihan paket, aturan, jumlah soal, durasi dan riwayat |
| Ruang Ujian | Soal, pilihan jawaban, waktu tersisa, navigasi nomor dan penandaan ragu-ragu |
| Hasil & Pembahasan | Nilai, rincian kategori, kunci, penjelasan, daftar soal salah/bernilai rendah |
| Riwayat & Progres | Rekap semua sesi, perkembangan nilai dan topik yang perlu diulang |

Navigasi utama: **Beranda · Materi · Tryout · Riwayat**. Menu Materi memiliki empat kategori. Beranda sekaligus berfungsi sebagai dashboard latihan; tidak ada halaman login atau registrasi.

## 3. Kurikulum pembelajaran

### 3.1 TWK

| Topik | Isi pembelajaran |
| --- | --- |
| Nasionalisme | Identitas bangsa, persatuan, keberagaman dan penerapan nilai kebangsaan |
| Integritas | Kejujuran, antikorupsi, akuntabilitas, tanggung jawab |
| Bela negara | Hak dan kewajiban warga negara, cinta tanah air |
| Pilar negara | Pancasila, UUD NRI 1945, NKRI, Bhinneka Tunggal Ika |
| Bahasa Indonesia | Pemahaman bacaan, kalimat efektif, penggunaan bahasa yang tepat |

Gunakan studi kasus, bukan hanya hafalan. Materi sejarah, ketatanegaraan dan aturan harus mencantumkan sumber terpercaya serta diperiksa saat ada perubahan.

### 3.2 TIU

| Topik | Subtopik |
| --- | --- |
| Verbal | Analogi, silogisme, logika/analisis informasi |
| Numerik | Operasi hitung, pecahan, persentase, rasio, deret angka, perbandingan kuantitatif, soal cerita |
| Figural | Analogi gambar, ketidaksamaan, serial/pola gambar, rotasi dan transformasi |

Setiap contoh hitungan memperlihatkan langkah penyelesaian, alternatif cara cepat jika tersedia, serta alasan pilihan lain keliru. Soal figural menggunakan ilustrasi asli yang jelas.

### 3.3 TKP

| Topik | Isi pembelajaran |
| --- | --- |
| Pelayanan publik | Respons terhadap kebutuhan masyarakat |
| Jejaring kerja | Kolaborasi, komunikasi, penyelesaian konflik |
| Sosial budaya | Menghormati keberagaman dan beradaptasi |
| Teknologi informasi dan komunikasi | Pemanfaatan teknologi secara bertanggung jawab |
| Profesionalisme | Prioritas, etika, tanggung jawab, kualitas kerja |
| Anti-radikalisme | Sikap inklusif, penolakan kekerasan dan penyelesaian konflik secara damai |

Latihan berupa situasi realistis dengan opsi A–E. Jelaskan bobot masing-masing opsi (1–5), alasan pilihan dengan nilai tertinggi, dan kekurangan pilihan lainnya. Hindari menyederhanakan TKP menjadi sekadar benar/salah.

### 3.4 Psikotes

Topik latihan yang diusulkan:
- Pola angka, huruf dan gambar.
- Analogi serta penalaran verbal dan logis.
- Ketelitian: pencocokan simbol, angka atau kode.
- Kecepatan berhitung dasar.
- Latihan visual-spasial.

Gunakan soal latihan asli. Latihan kepribadian, apabila ditambahkan nanti, hanya untuk refleksi dan tidak memiliki kunci jawaban yang mengklaim kepribadian benar atau salah. Jangan menyatakan hasil latihan sebagai diagnosis atau hasil tes psikologi terstandar. Psikotes yang diwajibkan dalam seleksi bidang tertentu bergantung pada pengumuman instansi.

## 4. Format setiap modul belajar

Satu modul topik terdiri dari:
1. Tujuan pembelajaran dan pengantar.
2. Penjelasan materi dari dasar hingga penerapan.
3. Rumus, konsep, atau ringkasan penting.
4. Contoh soal dengan opsi A–E, kunci/bobot dan pembahasan.
5. Latihan mandiri: pengguna memilih jawaban terlebih dahulu, kemudian menerima umpan balik.
6. Kuis akhir topik dan hasil.
7. Rekomendasi mengulang materi jika diperlukan.

Tingkat kesulitan: **dasar, sedang, sulit/HOTS**. Materi dan soal saling terhubung melalui kategori dan topik.

## 5. Mode latihan dan tryout

### 5.1 Mode Belajar
- Bebas memilih topik, tingkat kesulitan, dan jumlah soal.
- Tidak ada kewajiban menggunakan timer.
- Pembahasan tampil setelah pengguna menjawab.
- Soal yang salah atau mendapat bobot TKP rendah dapat dimasukkan ke latihan ulang.

### 5.2 Paket tryout

| Paket | TWK | TIU | TKP | Psikotes | Total | Durasi |
| --- | ---: | ---: | ---: | ---: | ---: | --- |
| Latihan per kategori | Sesuai pilihan pengguna | Sesuai pilihan pengguna | Sesuai pilihan pengguna | Sesuai pilihan pengguna | 10/20 atau sesuai bank soal | Opsional |
| Mini SKD | 20 | 20 | 20 | 0 | 60 | 60 menit* |
| Mini gabungan | 20 | 20 | 20 | 20 | 80 | 80 menit* |
| Psikotes khusus | 0 | 0 | 0 | 20 | 20 | 20 menit* |
| Simulasi SKD penuh | 30 | 35 | 45 | 0 | 110 | 100 menit |
| Tryout kustom (pengembangan berikutnya) | Dapat diatur | Dapat diatur | Dapat diatur | Opsional | Sesuai pengaturan | Dapat diatur |

*Durasi dan jumlah soal psikotes untuk paket latihan adalah usulan, bukan aturan resmi. Paket mini gabungan tetap memiliki hasil SKD dan psikotes yang terpisah. Durasi resmi khusus penyandang disabilitas sensorik netra yang memenuhi ketentuan kebutuhan khusus adalah 130 menit, sesuai aturan rujukan.

### 5.3 Alur tryout
1. Pilih paket dan baca petunjuk: komposisi, durasi, skor, serta aturan.
2. Mulai ujian; kumpulan soal ditetapkan satu kali untuk sesi tersebut.
3. Kerjakan soal, pindah nomor, lewati soal, tandai ragu-ragu, dan ubah jawaban selama waktu masih tersedia.
4. Tampilkan status nomor: belum dijawab, dijawab, atau ditandai.
5. Jawaban dan waktu akhir sesi disimpan otomatis agar sesi dapat dilanjutkan di browser yang sama ketika halaman dimuat ulang.
6. Selesaikan ujian melalui konfirmasi, atau akhiri otomatis saat waktu habis.
7. Setelah pengumpulan, tampilkan hasil dan pembahasan lengkap.

Tidak menampilkan kunci jawaban selama ujian. Acak soal sesuai kuota kategori dan topik, tanpa pengulangan dalam satu sesi. Jika opsi diacak, kunci dan bobot harus tetap terkait dengan ID opsi, bukan posisi hurufnya.

## 6. Sistem penilaian

### 6.1 Simulasi SKD resmi

Acuan awal: Keputusan Menteri PANRB Nomor 674 Tahun 2026 (TA 2026).

| Kategori | Jumlah soal | Skor jawaban | Skor maksimum | Ambang batas kebutuhan umum |
| --- | ---: | --- | ---: | ---: |
| TWK | 30 | Benar 5; salah/kosong 0 | 150 | 65 |
| TIU | 35 | Benar 5; salah/kosong 0 | 175 | 80 |
| TKP | 45 | Bobot pilihan 1–5; kosong 0 | 225 | 166 |
| **Total** | **110** | | **550** | |

- Status simulasi penuh: memenuhi atau belum memenuhi ambang batas setiap kategori berdasarkan profil pengadaan yang dipilih. MVP mendukung kebutuhan umum; kebutuhan khusus ditambahkan bila aturan dan profilnya telah diverifikasi.
- Memenuhi ambang batas bukan jaminan lulus seleksi sebenarnya; peringkat, ketersediaan formasi dan ketentuan tahapan lanjutan turut berlaku.
- Aturan resmi disimpan sebagai konfigurasi yang memiliki tahun dan sumber, bukan angka tersebar di banyak bagian program.

### 6.2 Paket mini dan psikotes

- Mini SKD: skor maksimum 100 per kategori, total 300 untuk 60 soal.
- Paket mini menampilkan skor mentah, persentase capaian masing-masing kategori, dan analisis topik. Jangan menerapkan angka ambang batas resmi secara langsung pada paket yang jumlah soalnya berbeda.
- Psikotes berbasis jawaban objektif: jumlah benar, persentase, dan waktu pengerjaan. Kosong/salah bernilai 0; jangan menggabungkannya dengan skor SKD.
- Latihan kecepatan (jika dikembangkan): laporkan akurasi dan kecepatan; bukan indikator kesehatan mental atau tingkat intelegensi resmi.

## 7. Bank soal dan pengelolaan konten

### 7.1 Target jumlah soal

| Kategori | Minimum untuk MVP | Target bank berikutnya |
| --- | ---: | ---: |
| TWK | 30 | 60 |
| TIU | 35 | 70 |
| TKP | 45 | 90 |
| Psikotes | 20 | 40 |
| **Jumlah** | **130** | **260** |

MVP dapat menjalankan satu simulasi penuh dan satu paket psikotes. Dengan bank awal, paket-paket akan menggunakan soal yang berulang antar sesi. Penambahan soal diperlukan agar dapat menyediakan paket yang bervariasi dan melatih pemahaman, bukan hafalan kunci.

### 7.2 Struktur data soal

Setiap soal menyimpan:
- ID unik, kategori, topik, tingkat kesulitan dan versi.
- Pertanyaan serta opsi jawaban ber-ID stabil.
- Gambar/diagram dan teks alternatif jika dibutuhkan.
- Kunci jawaban objektif atau bobot setiap opsi untuk TKP.
- Pembahasan lengkap, alasan tiap opsi bila relevan, dan tips.
- Sumber referensi jika berhubungan dengan fakta atau aturan.
- Status draft/review/published.

Pemisahan tipe data: soal pilihan tunggal objektif dan soal berbobot. Soal psikotes menggunakan tipe objektif pada MVP.

### 7.3 Standar kualitas konten
- Buat soal latihan orisinal, bervariasi, sesuai kompetensi yang diuji.
- Hindari bank soal bocoran, soal rahasia, atau penyalinan materi berhak cipta tanpa izin.
- Cek kebenaran fakta, perhitungan, kunci, bobot, dan penjelasan sebelum publikasi.
- Pastikan setiap soal objektif memiliki tepat satu jawaban yang benar; TKP memiliki bobot opsi valid.
- Gunakan tag topik agar distribusi soal merata.
- Sediakan cara melaporkan kesalahan pada fase berikutnya.

## 8. Desain antarmuka

### 8.1 Identitas merek

- **Nama:** NalarCPNS (Nalar + CPNS), mudah dipahami sebagai tempat belajar dan berlatih untuk seleksi CPNS.
- **Tagline:** Belajar. Latihan. Siap.
- **Logo:** ikon buku terbuka, tanda centang naik, dan aksen sinar berwarna amber. Buku melambangkan belajar, centang melambangkan pencapaian, dan cahaya melambangkan pemahaman.
- **Aset logo:** `public/branding/logo-nalarcpns.png` (PNG transparan, 1254 × 1254 piksel). Gunakan ikon ini di samping wordmark teks yang tetap dapat dibaca/diakses, serta sebagai basis favicon.
- **Wordmark:** “Nalar” berwarna navy dan “CPNS” berwarna teal; tampilkan sebagai teks, bukan bagian dari gambar.
- **Gaya:** modern, bersih, edukatif, ramah, kredibel; tidak menyerupai identitas lembaga pemerintah.
- **Tipografi:** sans-serif yang mudah dibaca, gunakan font sistem atau font lokal agar tidak bergantung pada layanan eksternal.

| Warna | Kode | Penggunaan |
| --- | --- | --- |
| Teal | #0F766E | Warna utama, tombol aksi dan identitas |
| Midnight navy | #14243A | Wordmark, judul, teks utama |
| Amber | #F59E0B | Aksen logo dan indikator perhatian; gunakan teks gelap yang kontras |
| Off-white | #F8FAFC | Latar belakang |
| Putih | #FFFFFF | Kartu dan area soal |
| Slate | #64748B | Teks sekunder |
| Merah | #B91C1C | Jawaban salah atau peringatan |

Nama dan logo merupakan usulan identitas independen; ketersediaan domain dan merek dagang belum diperiksa.

### 8.2 Pengalaman belajar

Konsep visual: website belajar modern, bersih, mudah dibaca, nyaman untuk sesi latihan yang panjang.

- Identitas visual orisinal; tidak meniru tampilan atau mengklaim afiliasi dengan CAT BKN.
- Beranda menampilkan pilihan materi dan tryout secara langsung, serta progres/sesi terakhir bila tersedia secara lokal.
- Halaman materi memiliki daftar bab, isi materi dan tombol latihan.
- Ruang ujian memprioritaskan area soal, timer, serta panel nomor. Pada ponsel, navigasi nomor dapat dibuka melalui panel tersendiri.
- Warna status dapat dibedakan melalui label/ikon, tidak hanya warna.
- Responsif untuk desktop dan ponsel; mendukung keyboard, fokus terlihat dan teks alternatif gambar.
- Hasil memperlihatkan angka yang mudah dipahami, topik lemah dan saran belajar selanjutnya.

## 9. Arsitektur teknis (tanpa database)

Pendekatan MVP: website statis yang dapat dipublikasikan dan diakses masyarakat umum melalui browser, tanpa registrasi, database, backend, atau API. Seluruh logika belajar dan tryout berjalan di sisi pengguna (client-side).

| Komponen | Usulan |
| --- | --- |
| Frontend | React + TypeScript + Vite |
| Desain | CSS responsif, komponen UI reusable |
| Data materi/soal | Berkas JSON/TypeScript statis, terpisah dari UI dan dapat dikelompokkan per kategori/topik |
| Penyimpanan browser | localStorage untuk progres, riwayat, pengaturan dan sesi ujian aktif (bukan database server) |
| Penilaian | Fungsi TypeScript murni, dijalankan di browser |
| Routing | React Router; pilih hash routing atau konfigurasi SPA fallback yang didukung hosting statis |
| Pengujian | Vitest untuk logika skor, pemilihan soal dan timer; uji manual/E2E alur utama |
| Publikasi | Hosting statis setelah MVP stabil, dengan HTTPS dan URL publik; platform/domain dipilih kemudian |

Alur aplikasi:
1. Browser membuka halaman dari hosting statis dan memuat materi/bank soal dari berkas proyek.
2. Mesin tryout memilih soal, menyimpan sesi, menghitung timer, dan memproses jawaban secara lokal.
3. Hasil, pembahasan, serta progres ditampilkan dan dapat disimpan ke localStorage pada perangkat tersebut.
4. Perubahan materi/soal dilakukan dengan menyunting berkas sumber lalu membangun dan memublikasikan ulang website.

Keterbatasan dan privasi:
- Website tidak memerlukan atau meminta nama, email, NIK, nomor HP, akun, atau identitas pribadi.
- Data belajar hanya tersimpan pada browser/perangkat yang dipakai, dapat terhapus ketika data situs dibersihkan, dan tidak tersinkron antar perangkat.
- Sediakan opsi hapus riwayat/progres lokal dengan konfirmasi, serta pesan yang membantu jika browser memblokir penyimpanan atau kapasitasnya penuh.
- Simpan versi data dan konfigurasi ujian bersama hasil agar perubahan bank soal tidak merusak riwayat.
- Kunci soal merupakan bagian dari frontend dan dapat dilihat melalui inspeksi berkas; ini dapat diterima karena website murni untuk latihan, bukan ujian kompetitif.
- Tidak ada panel admin, penyimpanan data pengguna di server, pelacakan pengguna, analitik pihak ketiga, atau integrasi database pada cakupan awal.

Struktur proyek yang diusulkan:

    TES CPNS/
    ├── plan.md
    ├── README.md
    ├── package.json
    ├── public/
    │   ├── branding/
    │   │   └── logo-nalarcpns.png
    │   └── images/
    └── src/
        ├── components/
        ├── pages/
        │   ├── Dashboard/
        │   ├── Materials/
        │   ├── Tryouts/
        │   ├── Exam/
        │   ├── Results/
        │   └── History/
        ├── data/
        │   ├── materials/
        │   ├── questions/
        │   └── exam-configs/
        ├── lib/
        │   ├── scoring.ts
        │   ├── exam-generator.ts
        │   ├── timer.ts
        │   └── storage.ts
        ├── types/
        └── styles/

## 10. Roadmap pengerjaan

| Fase | Pekerjaan | Kriteria selesai |
| --- | --- | --- |
| 0 — Rencana | Tetapkan nama, logo, ruang lingkup publik tanpa database, kurikulum, format paket dan teknologi | Plan dan identitas disetujui |
| 1 — Fondasi | Inisialisasi frontend statis, navigasi, identitas NalarCPNS, desain beranda dan struktur data | Semua halaman utama dapat dinavigasi dan layout responsif |
| 2 — Materi & latihan | Isi modul utama TWK, TIU, TKP, psikotes; latihan dan pembahasan | Pengguna dapat belajar dan mendapat umpan balik |
| 3 — Mesin tryout | Pemilihan paket, generator soal berkuota, timer, simpan sesi, navigasi ujian | Mini SKD, mini gabungan, psikotes khusus dan SKD penuh dapat selesai |
| 4 — Penilaian & progres | Hitung skor, tampil hasil, pembahasan, riwayat dan analisis topik | Skor akurat dan hasil tetap tersimpan setelah reload |
| 5 — Konten & pengujian | Lengkapi 130 soal awal, review jawaban, uji desktop/ponsel dan kasus ekstrem | Seluruh paket dapat digunakan tanpa error kritis |
| 6 — Publikasi | Build produksi, verifikasi aksesibilitas dan deploy ke hosting statis | Website dapat diakses publik tanpa registrasi |
| 7 — Pengembangan | Perbesar bank soal, tambah materi, tryout kustom dan analisis latihan lokal | Berdasarkan kebutuhan setelah MVP, tetap tanpa database dalam ruang lingkup saat ini |

Tidak memulai coding sebelum rancangan disetujui.

## 11. Checklist penerimaan MVP

- [ ] Empat kategori belajar memiliki materi, contoh soal, latihan dan pembahasan.
- [ ] Bank soal awal mencapai minimal 130 soal yang telah diperiksa.
- [ ] Paket mini berisi tepat 20 TWK, 20 TIU, 20 TKP; varian gabungan menambahkan 20 psikotes.
- [ ] Simulasi SKD penuh memiliki 30 TWK, 35 TIU, 45 TKP dan timer 100 menit.
- [ ] Tidak ada soal duplikat dalam sesi; kuota kekurangan bank ditangani secara jelas.
- [ ] Timer tidak direset ketika halaman dimuat ulang; saat habis sesi diselesaikan.
- [ ] Soal kosong mendapat 0; skor TWK/TIU dan bobot TKP dihitung tepat.
- [ ] Skor psikotes terpisah dari SKD, dan ambang resmi hanya digunakan pada simulasi yang sesuai.
- [ ] Pembahasan dan kunci baru ditampilkan setelah menyelesaikan tryout.
- [ ] Riwayat serta progres lokal dapat dibaca kembali setelah menutup/membuka halaman.
- [ ] Pengguna dapat langsung mengakses semua materi dan tryout tanpa login atau registrasi.
- [ ] Seluruh fitur utama berjalan tanpa database, backend, API, atau koneksi layanan data eksternal.
- [ ] Logo dan wordmark NalarCPNS tampil konsisten; opsi hapus data lokal tersedia.
- [ ] Navigasi, materi dan ujian berfungsi pada laptop/desktop dan ponsel.
- [ ] Acuan aturan resmi, status independen dan batasan penyimpanan dijelaskan.

## 12. Keputusan yang perlu dikonfirmasi

Keputusan yang sudah ditetapkan pengguna:
- Website untuk umum dan murni untuk latihan.
- Tidak menggunakan database pada versi awal.

Usulan yang perlu ditinjau sebelum tahap coding:
1. Website berbahasa Indonesia, gratis tanpa login, tanpa backend, dan menyimpan progres hanya secara lokal.
2. Paket mini gabungan: 20 psikotes + 20 TWK + 20 TIU + 20 TKP, durasi 80 menit.
3. Tetap sediakan simulasi resmi SKD penuh 110 soal tanpa psikotes.
4. Pembahasan latihan tampil langsung; pembahasan tryout tampil setelah selesai.
5. Target MVP 130 soal, lalu diperluas menjadi sedikitnya 260 soal.
6. Gunakan nama NalarCPNS, tagline “Belajar. Latihan. Siap.”, logo dan palet warna pada Bagian 8.
7. Hosting statis dan domain dipilih saat website telah siap dipublikasikan.

## 13. Referensi aturan resmi

Acuan diverifikasi 28 Desember 2026:
- Keputusan Menteri PANRB Nomor 674 Tahun 2026 tentang Mekanisme Seleksi Pengadaan PNS dan Nilai Ambang Batas SKD Tahun Anggaran 2026, khususnya lampiran mengenai materi, durasi, komposisi soal dan penilaian.
  https://data-jdih.menpan.go.id/dokumen/2026kepmenpanrb674.pdf
- Badan Kepegawaian Negara (BKN), informasi dan pengumuman seleksi resmi: https://www.bkn.go.id/
- Portal SSCASN: https://sscasn.bkn.go.id/

Konfigurasi perlu diperiksa dan diperbarui apabila peraturan seleksi berubah. Psikotes dan paket mini merupakan fitur pembelajaran tambahan yang tidak diklaim sebagai komposisi resmi SKD.

