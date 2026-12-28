import { objective, questions, type ObjectiveRow } from './questions.ts'

const cognitive: ObjectiveRow[] = [
  ['logika','dasar','Arsip : dokumen = perpustakaan : ...','Buku',['Pintu','Meja','Lampu','Rak'],'Hubungannya adalah tempat penyimpanan dengan benda yang biasanya disimpan.'],
  ['logika','dasar','Akar : pohon = fondasi : ...','Bangunan',['Atap','Tangga','Jendela','Pagar'],'Akar menopang pohon sebagaimana fondasi menopang bangunan.'],
  ['logika','dasar','Termometer : suhu = timbangan : ...','Massa',['Waktu','Luas','Jarak','Kecepatan'],'Kedua pasangan menghubungkan alat ukur dengan besaran yang diukur.'],
  ['logika','dasar','Halaman : buku = adegan : ...','Film',['Kamera','Layar','Tiket','Studio'],'Halaman merupakan bagian dari buku, sedangkan adegan merupakan bagian dari film.'],
  ['logika','sedang','Kata yang paling dekat maknanya dengan “cermat” adalah ...','Teliti',['Lekas','Tegas','Luwes','Lugas'],'Cermat berarti memperhatikan detail secara teliti.'],
  ['logika','sedang','Kata yang berlawanan makna dengan “sementara” adalah ...','Tetap',['Singkat','Segera','Sesaat','Berkala'],'Sementara hanya berlaku untuk waktu terbatas. Tetap menunjukkan keberlanjutan.'],
  ['logika','sedang','Urutan yang tepat dari bagian terkecil hingga terbesar adalah ...','Kata, kalimat, paragraf, bab',['Kalimat, kata, bab, paragraf','Paragraf, kata, kalimat, bab','Kata, paragraf, kalimat, bab','Kata, kalimat, bab, paragraf'],'Kata menyusun kalimat, kalimat menyusun paragraf, dan paragraf menyusun bab.'],
  ['logika','sedang','Yang tidak termasuk dalam kelompok yang sama adalah ...','Kompas',['Busur derajat','Penggaris','Jangka sorong','Mikrometer'],'Kompas menunjukkan arah. Pilihan lainnya mengukur sudut atau dimensi panjang.'],
  ['logika','sedang','Semua paket ekspres memiliki label merah. Paket H berlabel hijau. Setiap paket hanya memiliki satu warna label. Kesimpulannya ...','Paket H bukan paket ekspres.',['Paket H pasti terlambat.','Paket H termasuk paket ekspres.','Semua paket hijau terlambat.','Semua paket berlabel merah merupakan paket ekspres.'],'Syarat paket ekspres adalah label merah. Paket H tidak memenuhi syarat itu.'],
  ['logika','sedang','Rapat X berlangsung sebelum Z. Rapat Y berlangsung setelah Z. Rapat mana yang berlangsung paling akhir?','Y',['X','Z','X dan Z bersamaan','Tidak bisa ditentukan'],'Urutan waktunya X, Z, lalu Y.'],
  ['logika','sedang','Jika kartu valid, pintu terbuka. Pintu tetap tertutup. Dengan asumsi aturan itu berlaku, kartu tersebut ...','Tidak valid.',['Pasti baru.','Pasti milik administrator.','Valid.','Statusnya tidak bisa diketahui.'],'Jika kartu valid, pintu terbuka. Karena pintu tertutup, syarat valid tidak terpenuhi.'],
  ['logika','sulit','Gita lebih tinggi dari Rani. Salsa lebih pendek dari Rani. Bima lebih tinggi dari Gita. Siapa yang paling pendek?','Salsa',['Rani','Gita','Bima','Tidak bisa ditentukan'],'Dari tertinggi ke terpendek: Bima, Gita, Rani, Salsa.'],
  ['logika','sulit','Tepat satu dari dua tombol A dan B aktif. Jika B aktif, layar menyala. Layar mati. Tombol mana yang aktif?','A',['B','A dan B','Tidak ada tombol','Tidak bisa ditentukan'],'Layar mati berarti B tidak aktif. Karena tepat satu tombol aktif, A aktif.'],
  ['logika','sulit','Sebagian peserta sesi pagi membawa laptop. Semua yang membawa laptop memperoleh kabel. Kesimpulan yang pasti ...','Sebagian peserta sesi pagi memperoleh kabel.',['Semua peserta sesi pagi membawa laptop.','Hanya peserta pagi yang mendapat kabel.','Tidak ada peserta sesi pagi yang mendapat kabel.','Setiap penerima kabel membawa laptop.'],'Peserta pagi yang membawa laptop termasuk penerima kabel.'],
  ['hitung','dasar','Berapa 15% dari 240?','36',['24','30','40','48'],'Sepuluh persen dari 240 adalah 24, lima persen adalah 12. Jumlahnya 36.'],
  ['hitung','dasar','Rasio buku dan map adalah 3 : 5. Jika ada 16 benda, berapa jumlah map?','10',['5','6','8','12'],'Delapan bagian bernilai 16 benda. Satu bagian bernilai 2, sehingga lima bagian bernilai 10.'],
  ['hitung','sedang','Harga barang Rp80.000 turun 25%, lalu harga baru naik 10%. Berapa harga akhirnya?','Rp66.000',['Rp60.000','Rp68.000','Rp70.000','Rp72.000'],'Setelah diskon harganya Rp60.000. Sepuluh persen dari harga baru adalah Rp6.000.'],
  ['hitung','sedang','Empat paket identik beratnya 3,6 kg. Berapa berat tujuh paket?','6,3 kg',['4,9 kg','5,4 kg','6 kg','7,2 kg'],'Satu paket 3,6 ÷ 4 = 0,9 kg. Tujuh paket berbobot 6,3 kg.'],
  ['hitung','sedang','Satu mesin mencetak 18 lembar dalam 3 menit. Dengan laju tetap, berapa lembar tercetak dalam 14 menit?','84',['72','78','86','96'],'Mesin mencetak 6 lembar per menit. Dalam 14 menit hasilnya 84 lembar.'],
  ['hitung','sedang','Rata-rata dari 12, 18, 24, dan x adalah 20. Berapa x?','26',['20','22','24','28'],'Empat bilangan berjumlah 80. Ketiga bilangan yang diketahui berjumlah 54. Selisihnya 26.'],
  ['hitung','sulit','Dua pertiga isi tangki adalah 18 liter. Setelah ditambah 5 liter, berapa liter lagi untuk memenuhi tangki?','4',['3','5','7','9'],'Kapasitas tangki 27 liter. Isinya menjadi 23 liter, sehingga tersisa 4 liter.'],
  ['hitung','sulit','Pukul 08.40 tersisa 78 berkas. Setiap 15 menit selesai 12 berkas. Berapa berkas tersisa pukul 09.55?','18',['6','12','24','30'],'Selisih waktu 75 menit mencakup lima interval. Berkas tersisa 78 − 60 = 18.'],
  ['pola','dasar','Lengkapi deret 3, 7, 11, 15, ...','19',['17','18','20','22'],'Setiap suku bertambah 4.'],
  ['pola','sedang','Lengkapi deret 2, 5, 10, 17, 26, ...','37',['33','35','36','39'],'Selisihnya 3, 5, 7, dan 9. Selisih berikutnya 11.'],
  ['pola','sedang','Lengkapi deret 4, 20, 8, 18, 12, 16, ...','16',['12','14','18','20'],'Posisi ganjil bertambah 4, sedangkan posisi genap berkurang 2. Posisi ketujuh adalah 16.'],
  ['pola','sedang','Lengkapi pola Z, W, T, Q, ...','N',['M','O','P','R'],'Setiap langkah mundur tiga posisi dalam alfabet.'],
  ['pola','sedang','Lengkapi pola □, ▲, □□, ▲▲, □□□, ...','▲▲▲',['▲','□□□','▲▲','□□□□'],'Simbol bergantian. Jumlah bentuk naik setelah setiap pasangan persegi dan segitiga.'],
  ['pola','sulit','Lengkapi deret 6, 11, 21, 41, 81, ...','161',['121','141','151','162'],'Kalikan suku sebelumnya dengan 2 lalu kurangi 1.'],
  ['spasial','dasar','Panah ← diputar 90° searah jarum jam. Ke mana panah menunjuk?','↑',['↓','→','←','↗'],'Pada putaran searah jarum jam, kiri bergerak ke atas.'],
  ['spasial','dasar','Titik berada di kanan bawah kisi 3×3. Jika dicerminkan terhadap garis horizontal tengah, letaknya menjadi ...','Kanan atas',['Kiri atas','Kiri bawah','Tengah bawah','Kanan bawah'],'Pencerminan horizontal menukar atas dan bawah sambil menjaga posisi kanan.'],
  ['spasial','sedang','Dari titik awal, bergerak 5 petak ke barat, 4 ke utara, dan 2 ke timur. Posisi akhir berada di ...','3 petak ke barat dan 4 ke utara',['7 petak ke barat dan 4 ke utara','3 petak ke timur dan 4 ke utara','4 petak ke barat dan 3 ke utara','3 petak ke barat dan 4 ke selatan'],'Gerakan barat dan timur berselisih 3 petak ke barat. Gerakan ke utara tetap 4 petak.'],
  ['spasial','sedang','Anda menghadap selatan. Putar 90° ke kiri, lalu putar 180°. Ke mana Anda menghadap?','Barat',['Utara','Timur','Selatan','Tenggara'],'Belok kiri dari selatan menuju timur. Putar balik dari timur untuk menghadap barat.'],
  ['spasial','sedang','Titik di kiri atas kisi 3×3 diputar 180° terhadap pusat. Di mana posisinya?','Kanan bawah',['Kanan atas','Kiri bawah','Tengah','Kiri atas'],'Putaran setengah lingkaran menukar sisi kiri dengan kanan sekaligus sisi atas dengan bawah.'],
  ['spasial','sulit','Panah ↗ dicerminkan terhadap sumbu vertikal, lalu diputar 90° berlawanan arah jarum jam. Hasilnya ...','↙',['↖','↗','↘','↓'],'Pencerminan mengubah timur laut menjadi barat laut. Putaran 90° berlawanan arah jarum jam mengubahnya menjadi barat daya.'],
]

const quickAccuracy: ObjectiveRow[] = [
  ['ketelitian','dasar','Pilih salinan yang persis sama dengan P0S-8Q51.','P0S-8Q51',['POS-8Q51','P0S-8O51','P0S-8Q15','P0S-BQ51'],'Posisi kedua berisi angka 0 dan blok akhir dimulai dengan angka 8.'],
  ['ketelitian','sedang','Pada posisi ke berapa kedua kode berbeda? 7K3M8F / 7K3N8F','4',['2','3','5','6'],'Karakter keempat adalah M pada kode pertama dan N pada kode kedua.'],
  ['ketelitian','sedang','Berapa pasang yang identik? CZ2/CZ2 · F81/F18 · N0V/N0V · Q9G/Q9C','2',['0','1','3','4'],'Pasangan pertama dan ketiga identik.'],
  ['ketelitian','sedang','Pilih baris yang memuat kode persis “4K7” sebanyak dua kali.','4K7 · 47K · 4K7',['4K7 · 47K · K47','K47 · 47K · K47','4K7 · 4K7 · 4K7','47K · 4K7 · 47K'],'Kemunculan 4K7 berada tepat pada posisi pertama dan ketiga.'],
  ['ketelitian','dasar','Pilih pasangan simbol yang urutannya sama dengan ○ □ △ ◇.','○ □ △ ◇',['○ △ □ ◇','◇ □ △ ○','○ □ ◇ △','□ ○ △ ◇'],'Perhatikan posisi setiap simbol, terutama persegi dan segitiga.'],
  ['ketelitian','sedang','Berapa kali angka 1 muncul dalam “1I7L11I71L”?','4',['2','3','5','6'],'Angka 1 ada pada posisi 1, 5, 6, dan 9.'],
  ['ketelitian','sedang','Pilih kode yang ditulis dua kali: VX-17 · XV-71 · VX-71 · XV-17 · VX-71','VX-71',['VX-17','XV-71','XV-17','VX-11'],'Kode ketiga sama persis dengan kode kelima.'],
  ['ketelitian','sulit','Berapa karakter yang berbeda posisi jika J8V2N9 dan J8W2M6 dibandingkan dari kiri?','3',['0','1','2','4'],'Karakter berbeda terdapat pada posisi 3, 5, dan 6.'],
  ['logika','dasar','Urutan giliran adalah E, F, G, lalu kembali ke E. Siapa yang mendapat giliran ke-8?','F',['E','G','E dan F','Tidak bisa ditentukan'],'Posisi 7 kembali ke E, sehingga posisi 8 adalah F.'],
  ['logika','sedang','Apabila kode genap, lampu hijau menyala. Lampu hijau mati. Apa yang pasti tentang kode?','Kodenya tidak genap.',['Kodenya genap.','Kodenya nol.','Kodenya pasti lebih dari 9.','Kodenya memiliki dua digit.'],'Jika kode genap, lampu hijau akan menyala.'],
  ['logika','dasar','Raka menyelesaikan tugas sebelum Dini. Dini selesai sebelum Tio. Siapa yang selesai tepat sebelum Tio di antara mereka?','Dini',['Raka','Tio','Raka dan Dini','Tidak bisa ditentukan'],'Urutan selesai Raka, Dini, lalu Tio.'],
  ['logika','sedang','Satu kantong hanya boleh memuat benda merah atau biru. Benda yang diambil bukan merah. Warnanya ...','Biru',['Hijau','Kuning','Merah','Tidak bisa ditentukan'],'Dengan dua pilihan warna, menyingkirkan merah menyisakan biru.'],
  ['logika','sedang','Kartu bernomor kelipatan 3 masuk laci C. Kartu mana yang masuk laci C?','27',['17','20','23','28'],'Angka 27 habis dibagi 3.'],
  ['logika','sedang','Semua baki di rak atas berisi alat tulis. Baki D kosong. Baki D berada di ...','Luar rak atas.',['Rak atas.','Pasti di rak tengah.','Pasti di rak bawah.','Pasti di luar gedung.'],'Baki kosong tidak memenuhi kondisi baki di rak atas.'],
  ['logika','sedang','Kotak M ada tepat di kanan kotak N. Kotak P ada tepat di kiri kotak N. Kotak yang berada di tengah adalah ...','N',['M','P','M dan P','Tidak bisa ditentukan'],'Urutan dari kiri ke kanan adalah P, N, M.'],
  ['logika','sulit','Jadwal terdiri dari empat slot. Rina di slot 1. Adit tepat sebelum Niko. Sari di slot 4. Siapa di slot 3?','Niko',['Rina','Adit','Sari','Tidak bisa ditentukan'],'Slot 2 dan 3 tersedia untuk Adit dan Niko, sesuai urutan tersebut.'],
]

const basePsychotest = questions.filter(question => question.category === 'psiko')
export const cognitiveQuestions = [
  ...basePsychotest.filter(question => question.topic !== 'ketelitian'),
  ...objective('psiko', cognitive, 'psiko-kognitif'),
]
export const accuracyQuestions = [
  ...basePsychotest.filter(question => question.topic === 'ketelitian'),
  ...objective('psiko', quickAccuracy, 'psiko-ketelitian-cepat'),
]
