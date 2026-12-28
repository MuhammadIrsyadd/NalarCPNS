import type { Category, Difficulty, Question } from '../types.ts'
import { EYD_SOURCE, UUD_SOURCE } from './catalog.ts'

export type ObjectiveRow = [topic: string, difficulty: Difficulty, prompt: string, answer: string, wrong: [string,string,string,string], explanation: string]
export function objective(category: Category, rows: ObjectiveRow[], prefix: string = category): Question[] {
  return rows.map(([topic,difficulty,prompt,answer,wrong,explanation], n) => {
    const id = prefix + '-' + String(n+1).padStart(3,'0')
    const options = [answer,...wrong].map((text,i)=>({id:id+'-o'+i,text,points:i===0?(category==='psiko'?1:5):0}))
    const shift = (n*3+2)%5
    return {id,category,topic,difficulty,prompt,options:[...options.slice(shift),...options.slice(0,shift)],explanation,version:1,
      source:category==='twk' && ['pilar','bela-negara','nasionalisme'].includes(topic)?UUD_SOURCE:category==='twk'&&topic==='bahasa'?EYD_SOURCE:undefined}
  })
}

const twk: ObjectiveRow[] = [
  ['nasionalisme','dasar','Kegiatan kampung melibatkan warga yang memiliki adat berbeda. Sikap yang paling mencerminkan nasionalisme adalah ...','Bekerja sama sambil menghargai cara hidup masing-masing',['Mewajibkan semua warga mengikuti adat mayoritas','Membatasi kegiatan untuk satu kelompok','Menghindari kegiatan karena perbedaan','Menyatukan warga dengan menghapus semua identitas lokal'],'Persatuan Indonesia dibangun melalui kerja sama lintas perbedaan. Kesatuan tidak mengharuskan keseragaman.'],
  ['nasionalisme','sedang','Di media sosial, seorang teman merendahkan produk daerah lain karena menganggap daerahnya paling unggul. Respons yang tepat adalah ...','Mengajak menghargai kontribusi semua daerah secara objektif',['Membalas dengan merendahkan daerah teman','Menyebarkan unggahan agar ramai','Meminta semua orang membeli produk daerah sendiri','Menghindari seluruh produk daerah tersebut'],'Kebanggaan pada daerah seharusnya memperkaya identitas nasional, bukan menjadi dasar merendahkan daerah lain.'],
  ['nasionalisme','sedang','Lembaga pemuda menyusun program lintas provinsi. Nilai persatuan paling kuat tercermin apabila ...','Tujuan bersama dirumuskan dengan partisipasi yang setara',['Seluruh program ditentukan provinsi terbesar','Setiap kelompok hanya mengurus anggotanya','Tradisi daerah dilarang dalam acara','Perbedaan pendapat dianggap tidak loyal'],'Partisipasi setara membuat kelompok berbeda memiliki tujuan bersama dan rasa kepemilikan.'],
  ['nasionalisme','sulit','Perbedaan pendapat dalam forum kebangsaan mulai tajam. Prinsip yang paling tepat untuk menjaga persatuan sekaligus demokrasi ialah ...','Menyediakan ruang dialog dan keputusan yang menghormati hak setiap peserta',['Menghentikan seluruh kritik terhadap kebijakan','Menyerahkan keputusan pada kelompok paling ramai','Menghapus topik yang berkaitan dengan keragaman','Mewajibkan pendapat seragam sebelum forum dimulai'],'Demokrasi dan persatuan tidak bertentangan. Dialog berbasis hak dan prosedur memungkinkan perbedaan dikelola tanpa perpecahan.'],
  ['nasionalisme','dasar','Makna utama semboyan Bhinneka Tunggal Ika adalah ...','Berbeda-beda tetapi tetap satu',['Satu kebudayaan untuk setiap warga','Setiap daerah berdiri sendiri','Kelompok mayoritas selalu didahulukan','Perbedaan harus dihilangkan'],'Semboyan ini menggambarkan kesatuan bangsa yang tetap mengakui keragaman masyarakat.'],
  ['nasionalisme','sedang','Contoh cinta tanah air yang paling konstruktif dalam lingkungan pendidikan adalah ...','Mengembangkan kemampuan dan berkontribusi bagi masyarakat',['Menganggap ilmu negara lain tidak berguna','Membatasi pergaulan pada satu suku','Memaksakan pilihan politik kepada teman','Menolak kritik atas kekurangan bangsa'],'Cinta tanah air dapat diaktualisasikan melalui kompetensi dan kontribusi nyata serta keterbukaan terhadap perbaikan.'],
  ['integritas','dasar','Petugas menemukan kesalahan pencatatan yang menguntungkan dirinya. Sikap berintegritas adalah ...','Melaporkan dan memperbaiki catatan sesuai prosedur',['Membiarkan karena tidak ada yang tahu','Mengubah dokumen tanpa jejak','Menunggu orang lain menemukan kesalahan','Menganggap keuntungan sebagai bonus pribadi'],'Integritas menuntut kejujuran dan pertanggungjawaban meski kesalahan menguntungkan diri sendiri.'],
  ['integritas','sedang','Anggota panitia mengetahui bahwa salah satu peserta tender adalah kerabat dekatnya. Tindakan yang tepat ialah ...','Mengungkap hubungan tersebut dan mengikuti mekanisme penanganan konflik kepentingan',['Menilai kerabat dengan nilai maksimal','Menghapus identitas peserta dari dokumen','Menyembunyikan hubungan agar tidak disalahpahami','Menggugurkan semua peserta tanpa pemeriksaan'],'Pengungkapan konflik kepentingan melindungi objektivitas dan memungkinkan penanganan sesuai kewenangan.'],
  ['integritas','sedang','Atasan meminta angka laporan diubah agar capaian terlihat lebih baik. Respons etis adalah ...','Menjelaskan data sebenarnya dan menolak perubahan yang tidak didukung bukti',['Mengubah angka karena perintah atasan','Menghapus semua data','Membocorkan dokumen ke publik tanpa prosedur','Menggantikan angka dengan perkiraan pribadi'],'Laporan yang benar harus berdasarkan bukti. Penolakan yang profesional disertai dokumentasi dan mekanisme penyelesaian yang sesuai.'],
  ['integritas','dasar','Apa tujuan utama dokumentasi keputusan dalam pelayanan publik?','Memungkinkan pertanggungjawaban dan penelusuran dasar keputusan',['Memperbanyak dokumen tanpa tujuan','Menyulitkan warga mendapat layanan','Melindungi pegawai dari semua kritik','Menyembunyikan alasan keputusan'],'Dokumentasi mempermudah penelusuran bukti, audit, transparansi dan evaluasi.'],
  ['integritas','sulit','Seorang kolega menawarkan hadiah setelah proses layanan selesai. Pilihan yang paling menjaga integritas adalah ...','Menolak atau menangani hadiah sesuai aturan organisasi dan mendokumentasikan bila diperlukan',['Menerima karena layanan sudah selesai','Menerima bila nilainya kecil tanpa memeriksa aturan','Menukar dengan bantuan lain','Menerima lalu meminta kolega merahasiakannya'],'Hadiah dapat menimbulkan konflik kepentingan atau persepsi pemihakan. Aturan penerimaan dan pelaporan harus menjadi dasar tindakan.'],
  ['integritas','sedang','Dalam rapat evaluasi, Anda menyadari kesalahan analisis telah memengaruhi keputusan tim. Anda sebaiknya ...','Mengakui kesalahan, menyajikan koreksi, dan membantu memperbaiki keputusan',['Menyalahkan data dari anggota lain','Menunggu rapat berikutnya tanpa memberi tahu','Menghapus berkas analisis','Menyimpan temuan agar reputasi tetap baik'],'Akuntabilitas berarti terbuka atas kesalahan dan bertanggung jawab memperbaiki akibatnya.'],
  ['bela-negara','dasar','Hak dan kewajiban warga untuk ikut serta dalam upaya pembelaan negara tercantum dalam ...','Pasal 27 ayat (3) UUD NRI 1945',['Pasal 1 ayat (1)','Pasal 29 ayat (1)','Pasal 36','Pasal 33 ayat (1)'],'Pasal 27 ayat (3) mengatur hak dan kewajiban warga negara dalam upaya pembelaan negara.'],
  ['bela-negara','sedang','Contoh kontribusi bela negara melalui profesi kesehatan adalah ...','Memberikan layanan kompeten dan membantu kesiapsiagaan masyarakat',['Mengabaikan pasien yang berbeda pandangan','Mengutamakan teman tanpa alasan medis','Menyebarkan data pasien untuk menarik perhatian','Menghindari pelatihan kesiapsiagaan'],'Bela negara dapat dilakukan secara sipil melalui tanggung jawab profesional dan perlindungan keselamatan masyarakat.'],
  ['bela-negara','sedang','Anda menemukan pesan berantai yang dapat memicu permusuhan antarkelompok. Tindakan sesuai semangat bela negara adalah ...','Memeriksa sumber, tidak meneruskan hoaks, dan menggunakan kanal pelaporan yang sesuai',['Menyebarkan untuk memperingatkan semua orang tanpa verifikasi','Menyerang pengirim secara pribadi','Memperkeras narasi agar viral','Menganggap semua informasi negatif pasti benar'],'Literasi informasi dan penanganan yang bertanggung jawab membantu menjaga keamanan serta persatuan masyarakat.'],
  ['bela-negara','dasar','Pasal 30 ayat (1) UUD NRI 1945 berkaitan dengan ...','Partisipasi warga dalam usaha pertahanan dan keamanan negara',['Pemilihan presiden','Bahasa negara','Hak atas pendidikan','Kegiatan perdagangan'],'Pasal 30 ayat (1) menetapkan hak dan kewajiban warga ikut serta dalam usaha pertahanan dan keamanan negara.'],
  ['bela-negara','sulit','Ketika terjadi bencana, warga yang bukan petugas profesional ingin membantu. Bentuk kontribusi yang tepat ialah ...','Mengikuti arahan petugas, memberikan bantuan sesuai kemampuan, dan menjaga keselamatan',['Memasuki area terlarang untuk menunjukkan keberanian','Menyebarkan kabar korban tanpa verifikasi','Mengabaikan koordinasi agar bantuan lebih cepat','Mengambil alih tugas teknis tanpa kompetensi'],'Kesiapsiagaan dan kontribusi yang terkoordinasi melindungi masyarakat. Keberanian tanpa koordinasi berisiko memperbesar masalah.'],
  ['bela-negara','sedang','Tindakan yang paling tepat dalam menjaga fasilitas umum adalah ...','Menggunakannya secara bertanggung jawab dan melaporkan kerusakan lewat kanal resmi',['Membiarkan kerusakan karena milik pemerintah','Menggunakan fasilitas tanpa mematuhi aturan','Memindahkan fasilitas untuk kepentingan pribadi','Menghakimi sendiri orang yang diduga merusak'],'Menjaga kepentingan publik adalah salah satu wujud tanggung jawab kewarganegaraan.'],
  ['pilar','dasar','Bentuk negara Indonesia menurut Pasal 1 ayat (1) UUD NRI 1945 adalah ...','Negara kesatuan berbentuk republik',['Negara federasi berbentuk monarki','Konfederasi berbentuk republik','Negara serikat berbentuk kekaisaran','Negara kesatuan berbentuk monarki'],'Pasal 1 ayat (1) menetapkan Indonesia sebagai negara kesatuan berbentuk republik.'],
  ['pilar','dasar','Musyawarah untuk mencapai keputusan bersama paling langsung mencerminkan sila ...','Keempat',['Pertama','Kedua','Ketiga','Kelima'],'Sila keempat menekankan kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam permusyawaratan/perwakilan.'],
  ['pilar','sedang','Sebuah kebijakan memperlakukan seluruh warga dengan standar hukum yang sama. Prinsip konstitusional yang relevan adalah ...','Persamaan kedudukan warga dalam hukum dan pemerintahan',['Pemisahan hak berdasarkan asal daerah','Keutamaan hubungan kekerabatan','Kekuasaan mutlak pejabat','Pengecualian hukum berdasarkan status sosial'],'Pasal 27 ayat (1) menetapkan kesamaan kedudukan warga dalam hukum dan pemerintahan.'],
  ['pilar','sedang','Contoh penerapan sila kelima adalah ...','Menyediakan akses layanan yang adil sesuai kebutuhan masyarakat',['Mendahulukan warga yang dikenal petugas','Meniadakan pertimbangan bagi kelompok rentan','Membatasi manfaat hanya satu daerah','Membagikan bantuan berdasarkan kedekatan pribadi'],'Keadilan sosial menekankan perlakuan adil dan akses terhadap manfaat bersama.'],
  ['pilar','sulit','Bagaimana kedudukan kedaulatan rakyat dalam Pasal 1 ayat (2) UUD NRI 1945?','Berada di tangan rakyat dan dilaksanakan menurut UUD',['Sepenuhnya berada pada satu pejabat','Dilaksanakan tanpa batasan konstitusi','Secara tetap berada pada satu golongan','Berada pada pemerintah daerah saja'],'Pasal 1 ayat (2) mengatur bahwa kedaulatan berada di tangan rakyat dan pelaksanaannya berdasarkan UUD.'],
  ['pilar','sedang','Dalam masyarakat beragam agama, tindakan yang selaras dengan Pasal 29 ayat (2) adalah ...','Menghormati kebebasan setiap penduduk untuk beribadat sesuai agama dan kepercayaannya',['Menyeragamkan keyakinan semua penduduk','Memaksa warga mengikuti ibadah tertentu','Melarang ibadah kelompok yang berbeda','Mengizinkan ibadah hanya bagi kelompok mayoritas'],'Konstitusi menjamin kebebasan penduduk dalam memeluk agama dan beribadat menurut agama serta kepercayaannya.'],
  ['bahasa','dasar','Manakah kalimat yang paling efektif?','Peserta mengikuti simulasi sejak pagi.',['Para peserta-peserta mengikuti simulasi sejak pagi.','Peserta mengikuti simulasi pada sejak pagi.','Para peserta semuanya mengikuti simulasi sejak pagi hari sekali.','Peserta simulasi mengikuti secara sejak pagi.'],'Kalimat efektif memiliki subjek dan predikat jelas serta tidak mengandung pemborosan kata.'],
  ['bahasa','sedang','Bacalah: “Warga membangun perpustakaan kecil secara gotong royong. Buku dikumpulkan melalui donasi dan ruang baca dikelola bergiliran.” Gagasan pokok paragraf adalah ...','Pembangunan perpustakaan melalui gotong royong warga',['Pengelolaan buku hanya oleh relawan','Jumlah buku yang didonasikan','Jadwal giliran pembaca','Kebutuhan membeli ruang baru'],'Kalimat pertama menyatakan gagasan umum; kalimat berikutnya menjelaskan cara pelaksanaan.'],
  ['bahasa','dasar','Kata penghubung yang menunjukkan pertentangan adalah ...','Namun',['Karena','Sehingga','Selain itu','Oleh sebab itu'],'Namun menghubungkan gagasan yang berlawanan; karena menunjukkan sebab dan sehingga menunjukkan akibat.'],
  ['bahasa','sedang','Pilih penulisan kalimat yang benar.','Ibu membeli buku di toko dekat rumah.',['Ibu membeli buku ditoko dekat rumah.','Ibu membeli buku diToko dekat rumah.','Ibu membeli buku di toko Dekat rumah.','Ibu membeli buku ditempat dekat rumah.'],'Kata depan di yang menunjukkan tempat ditulis terpisah dari kata yang mengikutinya.'],
  ['bahasa','sulit','Teks: “Survei terhadap 80 peserta menunjukkan bahwa 50 peserta lebih nyaman belajar dengan pembahasan langkah demi langkah. Survei hanya dilakukan pada satu kelompok belajar.” Simpulan yang paling tepat ialah ...','Dalam kelompok yang disurvei, mayoritas memilih pembahasan langkah demi langkah.',['Semua peserta CPNS menyukai metode tersebut.','Pembahasan langkah demi langkah pasti meningkatkan kelulusan.','Tiga puluh peserta tidak menyukai pembelajaran apa pun.','Hasil survei membuktikan semua metode lain tidak efektif.'],'50 dari 80 merupakan mayoritas. Temuan tidak boleh digeneralisasi ke seluruh peserta atau digunakan untuk menyimpulkan sebab-akibat.'],
  ['bahasa','sedang','Manakah kalimat yang menggunakan hubungan sebab-akibat secara tepat?','Jalan tergenang karena hujan deras berlangsung semalam.',['Jalan tergenang namun hujan deras menjadi sebabnya.','Jalan tergenang selain itu karena sebab.','Karena jalan tergenang menyebabkan hujan turun.','Jalan tergenang meskipun sehingga hujan turun.'],'Karena menghubungkan akibat (jalan tergenang) dengan sebab (hujan deras).'],
]

const tiu: ObjectiveRow[] = [
  ['verbal','dasar','Dokter : stetoskop = fotografer : ...','Kamera',['Lukisan','Bingkai','Buku','Kertas'],'Relasinya profesi dan alat utama yang digunakan.'],
  ['verbal','dasar','Biji : pohon = telur : ...','Burung',['Sarang','Bulu','Sayap','Pakan'],'Biji dapat tumbuh menjadi pohon; telur burung dapat berkembang menjadi burung.'],
  ['verbal','sedang','Semua arsip digital memiliki kode. Semua dokumen A adalah arsip digital. Kesimpulan yang pasti adalah ...','Semua dokumen A memiliki kode.',['Semua dokumen berkode adalah dokumen A.','Tidak ada dokumen A yang berkode.','Sebagian arsip digital bukan dokumen.','Semua kode adalah arsip digital.'],'A merupakan bagian dari arsip digital, dan arsip digital berada dalam himpunan objek berkode.'],
  ['verbal','sedang','Jika listrik padam, lampu indikator mati. Lampu indikator tidak mati. Berdasarkan premis tersebut ...','Listrik tidak padam.',['Listrik pasti padam.','Lampu rusak.','Indikator bukan lampu listrik.','Listrik padam sebagian.'],'Kontraposisi dari P → Q adalah bukan Q → bukan P.'],
  ['verbal','sedang','Peta : wilayah = daftar isi : ...','Buku',['Pensil','Rak','Sampul','Kertas'],'Peta memberikan gambaran wilayah; daftar isi memberikan gambaran struktur buku.'],
  ['verbal','sulit','Semua P adalah Q. Sebagian Q adalah R. Tidak ada R yang S. Kesimpulan yang pasti adalah ...','Sebagian Q bukan S.',['Semua P adalah R.','Tidak ada P yang S.','Semua Q adalah R.','Sebagian S adalah R.'],'Sebagian Q terletak di R, dan seluruh R berada di luar S. Maka sebagian Q bukan S.'],
  ['verbal','sedang','Dina datang lebih awal daripada Raka. Raka lebih awal daripada Tia. Bayu setelah Tia. Siapa paling awal?','Dina',['Raka','Tia','Bayu','Tidak dapat ditentukan'],'Urutan waktu: Dina, Raka, Tia, Bayu.'],
  ['verbal','dasar','Sinonim paling tepat untuk kata “konsisten” adalah ...','Tetap',['Berubah','Bertentangan','Lambat','Terlambat'],'Dalam konteks sikap atau prinsip, konsisten berarti ajek atau tetap.'],
  ['verbal','sulit','Jika laporan lengkap, rapat dapat dimulai. Rapat dapat dimulai. Simpulan pasti tentang laporan ialah ...','Kelengkapannya tidak dapat dipastikan.',['Laporan pasti lengkap.','Laporan pasti tidak lengkap.','Laporan tidak pernah dibuat.','Rapat tidak dapat dimulai.'],'Dari P → Q dan Q, P belum tentu benar; mungkin ada sebab lain yang memungkinkan rapat.'],
  ['verbal','sedang','Kompas : arah = termometer : ...','Suhu',['Waktu','Berat','Kecepatan','Volume'],'Relasi alat ukur dan besaran yang ditunjukkan.'],
  ['numerik','dasar','15% dari 240 adalah ...','36',['24','30','40','48'],'Ubah persentase menjadi pecahan per seratus: 15/100 × 240 = 36.'],
  ['numerik','sedang','Harga awal Rp250.000 mendapat diskon 20%, kemudian diskon tambahan 10%. Harga akhir adalah ...','Rp180.000',['Rp175.000','Rp185.000','Rp190.000','Rp200.000'],'250.000 × 0,8 × 0,9 = 180.000. Diskon kedua dihitung dari harga setelah diskon pertama.'],
  ['numerik','dasar','Perbandingan jumlah A dan B adalah 3 : 5. Jika total 64, jumlah A adalah ...','24',['16','20','32','40'],'Bagian A = 3/(3+5) × 64 = 24.'],
  ['numerik','sedang','3, 7, 13, 21, 31, ...','43',['39','41','42','45'],'Selisihnya 4, 6, 8, 10, lalu 12. Maka 31 + 12 = 43.'],
  ['numerik','sedang','2, 6, 18, 54, ...','162',['108','144','156','216'],'Setiap suku dikalikan 3. 54 × 3 = 162.'],
  ['numerik','sedang','Rata-rata lima angka adalah 18. Jika ditambah angka 30, rata-rata baru adalah ...','20',['18','19','21','24'],'Jumlah awal 5 × 18 = 90. Jumlah baru 120 dibagi 6 = 20.'],
  ['numerik','sedang','Sebuah kendaraan menempuh 150 km dalam 2,5 jam. Kecepatan rata-rata adalah ...','60 km/jam',['50 km/jam','55 km/jam','65 km/jam','75 km/jam'],'Kecepatan = jarak / waktu = 150/2,5 = 60 km/jam.'],
  ['numerik','sulit','A menyelesaikan tugas dalam 6 jam, B dalam 3 jam. Jika bekerja bersama dengan laju tetap, waktu yang dibutuhkan adalah ...','2 jam',['1,5 jam','2,5 jam','3 jam','4,5 jam'],'Laju gabungan = 1/6 + 1/3 = 1/2 pekerjaan per jam. Jadi 2 jam.'],
  ['numerik','dasar','Hasil dari 3/4 + 2/3 adalah ...','17/12',['5/7','5/12','13/12','7/12'],'Samakan penyebut: 9/12 + 8/12 = 17/12.'],
  ['numerik','sedang','Jika 3x + 7 = 34, nilai x adalah ...','9',['7','8','10','11'],'3x = 34 − 7 = 27 sehingga x = 9.'],
  ['numerik','sulit','Sebuah nilai naik 25% lalu turun 20%. Dibanding nilai awal, nilai akhir ...','Tetap sama',['Naik 5%','Turun 5%','Naik 20%','Turun 20%'],'Faktor perubahan 1,25 × 0,8 = 1. Nilai kembali ke nilai awal.'],
  ['numerik','sedang','P adalah 0,48 dan Q adalah 5/11. Hubungan yang benar adalah ...','P > Q',['P < Q','P = Q','P = 2Q','Tidak dapat ditentukan'],'5/11 ≈ 0,4545; 0,48 lebih besar. Alternatif: 48×11=528 > 500.'],
  ['numerik','dasar','Hasil dari 12 + 6 × 4 − 8 adalah ...','28',['36','64','16','32'],'Kerjakan perkalian dahulu: 12 + 24 − 8 = 28.'],
  ['numerik','sedang','Dua barang masing-masing Rp72.000 dan Rp48.000. Berapa persentase barang pertama dari total?','60%',['40%','50%','55%','66%'],'Total 120.000. 72.000/120.000 ×100%=60%.'],
  ['numerik','sulit','2, 9, 4, 16, 6, 25, 8, ...','36',['27','30','32','49'],'Posisi ganjil: 2,4,6,8. Posisi genap: 3²,4²,5²,6² = 36.'],
  ['numerik','sedang','Sebuah kotak berisi 24 bola merah dan biru dengan rasio 2:1. Jika 4 bola merah diambil, rasio baru merah : biru adalah ...','3 : 2',['2 : 1','1 : 1','4 : 3','5 : 2'],'Merah mula-mula 16, biru 8. Merah tersisa 12. Rasio 12:8 = 3:2.'],
  ['numerik','sulit','Rata-rata nilai 8 peserta adalah 72. Satu peserta dengan nilai 58 diganti peserta bernilai 82. Rata-rata baru adalah ...','75',['73','74','76','77'],'Perubahan jumlah 82−58=24. Rata-rata naik 24/8=3, menjadi 75.'],
  ['figural','dasar','Lengkapi pola arah: ↑  →  ↓  ←  ?','↑',['→','↓','←','↗'],'Arah berputar 90° searah jarum jam setiap langkah; setelah kiri kembali ke atas.'],
  ['figural','sedang','Pola bentuk dan isi: ○  ■  ○  ■  ○  ?','■',['□','●','○','▲'],'Siklus dua elemen: lingkaran kosong lalu persegi isi.'],
  ['figural','sedang','Analogi bentuk: △ → ▲ ; □ → ?','■',['○','△','◇','□'],'Aturan yang diterapkan adalah mengisi bentuk kosong tanpa mengubah bentuk dasarnya.'],
  ['figural','sulit','Lengkapi seri: ↑○  →●  ↓○  ←●  ↑○  ?','→●',['→○','↓●','←○','↑●'],'Arah berputar 90° searah jarum jam, sedangkan lingkaran berganti kosong–isi.'],
  ['figural','sedang','Cermin kiri-kanan terhadap urutan “▲ ○ ■” menghasilkan ...','■ ○ ▲',['▲ ■ ○','○ ▲ ■','○ ■ ▲','▲ ○ ■'],'Refleksi horizontal menukar posisi kiri dan kanan; simbol simetris tersebut tetap bentuknya.'],
  ['figural','dasar','Manakah simbol yang berbeda berdasarkan jumlah sisi lurus?','○',['△','□','◇','▱'],'Lingkaran tidak memiliki sisi lurus, sedangkan semua opsi lain merupakan bentuk bersisi lurus.'],
  ['figural','sedang','Pola jumlah: ●  ●●  ●●●  ●●●●  ?','●●●●●',['●●','●●●','●●●●●●','●'],'Setiap langkah menambah satu lingkaran.'],
  ['figural','sulit','Analogi arah: ↗ menjadi ↙ setelah rotasi tertentu. Jika rotasi sama diterapkan ke ↖, hasilnya ...','↘',['↗','↙','↖','↓'],'↗ ke ↙ adalah putaran 180°. ↖ diputar 180° menjadi ↘.'],
]

// Each scenario lists actions from least to most appropriate. The displayed
// option order is intentionally rotated; scores remain attached to option IDs.
type Situation = [topic:string,difficulty:Difficulty,prompt:string,actions:[string,string,string,string,string],best:string]
const tkp: Situation[] = [
  ['pelayanan','sedang','Seorang warga lanjut usia kesulitan mengisi formulir digital saat antrean cukup panjang. Apa yang Anda lakukan?',[
    'Memintanya pulang dan datang bersama keluarga.','Mengabaikannya agar antrean cepat selesai.','Menunjukkan petunjuk tertulis dan melanjutkan tugas.','Mengarahkan ke meja bantuan sambil menjelaskan alurnya.','Memastikan bantuan yang sesuai tersedia, menjelaskan langkah dengan sabar, dan mengatur antrean secara adil.'
  ],'Bantuan yang aktif dan sesuai prosedur membuat layanan tetap adil sekaligus aksesibel.'],
  ['pelayanan','dasar','Warga mengeluh karena persyaratan yang diterima berbeda dari informasi sebelumnya.',[
    'Menolak mendengarkan keluhannya.','Menyalahkan warga karena tidak membaca pengumuman.','Mengulang persyaratan tanpa menelusuri perbedaan.','Memeriksa informasi dan memberi penjelasan yang sopan.','Memverifikasi perubahan, menjelaskan syarat yang berlaku, menawarkan langkah berikutnya, dan melaporkan perbedaan informasi.'
  ],'Respons terbaik menyelesaikan kebutuhan warga dan mencegah masalah serupa melalui koreksi informasi.'],
  ['pelayanan','sulit','Sistem antrean terganggu saat banyak warga menunggu layanan.',[
    'Meminta semua warga pergi tanpa informasi.','Tetap memanggil warga secara acak.','Menunggu sistem pulih tanpa memberikan pembaruan.','Mengumumkan gangguan dan mencatat antrean sesuai arahan.','Mengaktifkan prosedur cadangan yang sah, menjaga urutan, memberi pembaruan berkala, dan berkoordinasi dengan tim teknis.'
  ],'Prosedur cadangan yang sah menjaga kontinuitas layanan, ketertiban, dan transparansi.'],
  ['pelayanan','sedang','Kenalan Anda meminta didahulukan meski tidak memiliki kebutuhan khusus.',[
    'Mendahulukannya karena hubungan pribadi.','Memintanya menunggu tetapi diam-diam menyisipkan berkas.','Mengabaikannya tanpa menjelaskan aturan.','Menolak dengan sopan dan meminta mengikuti antrean.','Menjelaskan prinsip antrean yang adil, menawarkan informasi layanan yang sama, dan menjaga penerapan aturan.'
  ],'Sikap ini menjaga keadilan tanpa merusak hubungan atau menutup akses informasi.'],
  ['pelayanan','sedang','Warga marah karena permohonan belum selesai pada estimasi awal.',[
    'Membalas kemarahannya.','Menjanjikan selesai hari ini tanpa memeriksa.','Meminta warga menunggu kembali tanpa penjelasan.','Memeriksa status dan menyampaikan penyebab keterlambatan.','Mendengarkan keluhan, memeriksa status, memberi estimasi realistis, dan menyiapkan tindak lanjut yang dapat dipantau.'
  ],'Empati, informasi yang akurat, serta tindak lanjut mengelola harapan secara bertanggung jawab.'],
  ['pelayanan','sulit','Warga dengan hambatan pendengaran datang sendiri dan kesulitan memahami instruksi lisan.',[
    'Menolak layanan sampai ada pendamping.','Berbicara lebih keras tanpa menanyakan kebutuhannya.','Memberikan formulir tanpa penjelasan.','Menggunakan bantuan tertulis yang tersedia.','Menanyakan metode komunikasi yang nyaman, menggunakan bantuan aksesibel, dan memastikan warga memahami proses.'
  ],'Aksesibilitas berdasarkan kebutuhan nyata memastikan kesetaraan dan pemahaman.'],
  ['pelayanan','dasar','Anda menerima pertanyaan mengenai layanan yang bukan kewenangan unit Anda.',[
    'Menyuruh warga mencari sendiri.','Memberikan jawaban berdasarkan dugaan.','Menyebut nama unit lain tanpa informasi lanjut.','Menjelaskan batas kewenangan dan memberi kontak yang benar.','Memastikan tujuan warga, mengarahkan ke unit berwenang dengan informasi yang terverifikasi, dan membantu alih layanan bila memungkinkan.'
  ],'Rujukan terverifikasi dan bantuan pengalihan menghindari kebingungan serta menjaga kewenangan.'],
  ['pelayanan','sedang','Warga mengusulkan penyederhanaan formulir karena ada isian berulang.',[
    'Menolak usulan itu karena formulir sudah lama dipakai.','Mengubah formulir sendiri tanpa persetujuan.','Mencatat usulan tetapi tidak menindaklanjuti.','Menyampaikan usulan kepada penanggung jawab.','Mengkaji kendala bersama warga dan tim, mendokumentasikan masukan, serta mengusulkan perbaikan melalui mekanisme resmi.'
  ],'Masukan diubah menjadi perbaikan terukur tanpa mengabaikan tata kelola.'],
  ['jejaring','sedang','Dua unit menggunakan format berbeda sehingga laporan gabungan sulit dibuat.',[
    'Menyalahkan unit lain di grup besar.','Menghapus bagian laporan unit lain.','Menyelesaikan bagian sendiri dan membiarkan sisanya.','Menghubungi unit lain untuk menyepakati format.','Mengajak kedua unit menyepakati format, pembagian tugas dan tenggat, lalu menyiapkan contoh bersama.'
  ],'Kesepakatan konkret dan koordinasi mencegah pekerjaan berulang.'],
  ['jejaring','dasar','Rekan baru belum memahami alur kerja tim.',[
    'Membiarkannya melakukan kesalahan.','Memintanya membaca semua dokumen sendiri.','Menjawab pertanyaan seperlunya ketika ditanya.','Menjelaskan alur dan menunjukkan panduan.','Membantu orientasi singkat, memberi panduan, memperkenalkan kontak relevan, dan memastikan pemahamannya.'
  ],'Orientasi yang terstruktur mempercepat adaptasi tanpa menghilangkan tanggung jawab rekan baru.'],
  ['jejaring','sulit','Rekan dari unit lain terlambat mengirimkan data penting menjelang tenggat.',[
    'Mengumumkan kesalahannya kepada semua pegawai.','Mengisi data dengan asumsi.','Menunggu hingga tenggat terlewat.','Menghubunginya untuk mengetahui kendala dan estimasi.','Menghubungi secara konstruktif, menyepakati solusi atau data sementara yang valid, dan mengomunikasikan risiko ke penanggung jawab.'
  ],'Pendekatan ini mempertahankan hubungan, validitas data, dan pengelolaan risiko waktu.'],
  ['jejaring','sedang','Dalam diskusi, dua anggota berdebat tentang metode yang berbeda.',[
    'Memihak teman dekat tanpa menilai usulan.','Mengakhiri diskusi dengan keputusan sepihak.','Diam sambil berharap konflik selesai sendiri.','Meminta masing-masing menjelaskan alasannya.','Memfasilitasi diskusi berbasis tujuan dan bukti, merumuskan pilihan, serta menyepakati keputusan dan tindak lanjut.'
  ],'Keputusan berbasis bukti menghormati kontribusi dan mengarahkan konflik pada solusi.'],
  ['jejaring','sedang','Tim lain memiliki praktik kerja yang terbukti lebih efisien.',[
    'Menyebarkan kritik terhadap cara kerja mereka.','Menyalin seluruh metode tanpa memahami konteks.','Mengamati saja tanpa berbagi informasi.','Meminta penjelasan dan contoh dari tim tersebut.','Berdiskusi dengan tim, mempelajari prinsipnya, menguji adaptasi sesuai kebutuhan, dan berbagi hasil.'
  ],'Kolaborasi lintas tim memberi pembelajaran nyata tanpa menyalin secara buta.'],
  ['jejaring','sedang','Anda mengetahui anggota tim terlalu banyak tugas sementara Anda memiliki waktu luang.',[
    'Membiarkan karena bukan tugas Anda.','Mengambil tugasnya tanpa koordinasi.','Menawarkan bantuan secara umum tanpa membahas kebutuhan.','Menanyakan bagian yang bisa dibantu.','Menyelaraskan prioritas dengan rekan dan penanggung jawab, membantu bagian yang disepakati, serta memastikan pembagian tanggung jawab.'
  ],'Bantuan yang terkoordinasi mengurangi beban sambil menjaga peran dan prioritas masing-masing.'],
  ['jejaring','sulit','Mitra eksternal meminta informasi yang sebagian bersifat terbatas.',[
    'Mengirim semua berkas agar hubungan baik.','Menolak semua komunikasi tanpa alasan.','Mengirim informasi yang menurut Anda aman tanpa pemeriksaan.','Menjelaskan batas akses dan meminta persetujuan berwenang.','Memeriksa klasifikasi informasi, menyediakan bagian yang sah, dan mengoordinasikan permintaan tambahan lewat kanal resmi.'
  ],'Jejaring profesional perlu terbuka dalam batas kewenangan dan perlindungan informasi.'],
  ['jejaring','dasar','Setelah proyek selesai, rekan memberikan kontribusi penting yang tidak tercatat.',[
    'Mengklaim hasilnya sebagai kerja sendiri.','Mengabaikan kontribusi karena proyek selesai.','Berterima kasih hanya secara pribadi.','Mengakui kontribusinya pada evaluasi tim.','Mengakui kontribusi secara proporsional di evaluasi, mencatat pembelajaran bersama, dan memberikan apresiasi kepada seluruh tim.'
  ],'Pengakuan adil memperkuat kepercayaan dan pembelajaran kolektif.'],
  ['sosial','dasar','Rekan memiliki kebiasaan budaya yang berbeda dari Anda.',[
    'Memintanya mengikuti kebiasaan Anda.','Mengejek kebiasaannya.','Menghindari pergaulan dengannya.','Menghormati kebiasaan tersebut.','Menghormati perbedaan, mencari tahu secara sopan bila relevan, dan bekerja sama berdasarkan tujuan bersama.'
  ],'Sikap inklusif tidak sekadar menerima perbedaan, tetapi membangun kerja sama tanpa stereotip.'],
  ['sosial','sedang','Jadwal rapat bertabrakan dengan kebutuhan ibadah beberapa rekan.',[
    'Mengabaikan keberatan mereka.','Menghapus mereka dari daftar peserta.','Mempertahankan jadwal tanpa menilai alternatif.','Menanyakan kemungkinan penyesuaian jadwal.','Mencari alternatif bersama yang mengakomodasi kebutuhan secara adil dan tetap memenuhi tenggat.'
  ],'Penyesuaian yang adil mempertimbangkan hak individu dan kebutuhan organisasi.'],
  ['sosial','sedang','Dalam tim terdapat lelucon yang merendahkan kelompok tertentu.',[
    'Ikut tertawa dan menyebarkannya.','Membalas dengan penghinaan terhadap kelompok lain.','Tidak ikut tertawa tetapi membiarkan terulang.','Mengatakan dengan sopan bahwa lelucon itu tidak pantas.','Menghentikan secara konstruktif, mendukung rekan yang terdampak, dan menggunakan mekanisme organisasi bila berulang.'
  ],'Menangani diskriminasi secara konstruktif menciptakan lingkungan kerja yang aman.'],
  ['sosial','sedang','Warga menggunakan bahasa daerah yang tidak sepenuhnya Anda pahami.',[
    'Menolak karena bukan bahasa Anda.','Meniru aksennya sebagai lelucon.','Mengangguk meski tidak memahami kebutuhan.','Meminta warga menggunakan bahasa yang dipahami bersama.','Meminta penjelasan dengan sopan, mencari bantuan penerjemahan bila tersedia, dan memastikan kebutuhan dipahami.'
  ],'Komunikasi adaptif menghindari salah pemahaman dan menjaga martabat warga.'],
  ['sosial','sulit','Seorang rekan dinilai kurang cocok untuk proyek hanya karena usianya.',[
    'Menyetujui stereotip tersebut.','Mengganti rekan itu tanpa penilaian.','Tidak menyampaikan keberatan meski tidak ada bukti.','Mengusulkan penilaian kompetensi yang objektif.','Mengajak tim menggunakan kriteria kompetensi yang transparan, memberi kesempatan setara, dan menindaklanjuti jika terjadi diskriminasi.'
  ],'Keputusan berbasis kompetensi, bukan identitas, mendukung keadilan.'],
  ['sosial','dasar','Tim menyelenggarakan acara bersama dengan kebutuhan makanan beragam.',[
    'Memilih sesuai selera sendiri saja.','Mengharuskan semua peserta makan menu yang sama.','Meminta peserta yang berbeda tidak ikut.','Menanyakan kebutuhan makanan sebelum memesan.','Mendata kebutuhan secara wajar, menyediakan pilihan yang layak, dan memastikan informasi menu jelas.'
  ],'Perencanaan inklusif memungkinkan partisipasi setara tanpa mempermalukan peserta.'],
  ['sosial','sedang','Pendapat rekan dari daerah lain sering diabaikan dalam diskusi.',[
    'Mendukung pengabaian karena ia bukan warga lokal.','Memintanya tidak banyak bicara.','Menghargai secara pribadi tetapi tidak memberi ruang.','Meminta tim mendengarkan pendapatnya.','Memastikan giliran bicara yang setara dan menilai seluruh usulan berdasarkan substansi serta tujuan.'
  ],'Partisipasi setara dan evaluasi substansi meningkatkan kualitas keputusan.'],
  ['sosial','sulit','Kegiatan layanan dirancang tanpa mempertimbangkan pengguna dengan hambatan mobilitas.',[
    'Menganggap kebutuhan itu bukan tanggung jawab tim.','Mengurangi kuota pengguna tersebut.','Menyiapkan bantuan hanya jika diminta pada hari acara.','Mengusulkan akses alternatif kepada panitia.','Mengajak pengguna atau pihak relevan mengidentifikasi hambatan, merencanakan akses setara, dan mengevaluasi pelaksanaannya.'
  ],'Merancang layanan bersama kebutuhan pengguna sejak awal mengurangi hambatan akses.'],
  ['teknologi','dasar','Anda menerima email berisi tautan mencurigakan yang mengaku dari admin kantor.',[
    'Membuka tautannya dan memasukkan kata sandi.','Meneruskan tautan ke seluruh rekan.','Menghapusnya tanpa mempertimbangkan risiko yang lebih luas.','Memeriksa melalui kanal resmi dan tidak membuka tautan.','Tidak membuka tautan, memverifikasi pengirim secara terpisah, dan melaporkan pesan melalui prosedur keamanan.'
  ],'Verifikasi independen dan pelaporan membantu mencegah risiko bagi diri dan organisasi.'],
  ['teknologi','sedang','Aplikasi baru diwajibkan untuk mencatat pekerjaan, tetapi Anda belum terbiasa.',[
    'Tetap menggunakan cara lama dan menolak aplikasi.','Meminta rekan mengerjakan semua input Anda.','Belajar hanya jika mengalami kesalahan.','Membaca panduan dan mencoba fitur dasar.','Mengikuti pelatihan, berlatih dengan data yang aman, mencatat kendala, dan membantu tim berbagi solusi.'
  ],'Adaptasi terencana dan pembelajaran kolaboratif meningkatkan kompetensi tanpa membahayakan data.'],
  ['teknologi','sulit','Anda ingin menggunakan alat digital publik untuk merangkum dokumen internal yang memuat data pribadi.',[
    'Mengunggah seluruh dokumen tanpa izin.','Mengirim dokumen kepada teman agar dirangkum.','Menggunakan alat tersebut tanpa membaca kebijakan data.','Memeriksa kebijakan dan meminta arahan yang berwenang.','Menghindari unggahan data sensitif, menggunakan alat yang disetujui atau data yang telah diolah secara aman, serta memverifikasi hasil.'
  ],'Manfaat teknologi harus seimbang dengan privasi, aturan organisasi dan validitas hasil.'],
  ['teknologi','sedang','Rekan ingin meminjam akun Anda agar pekerjaan lebih cepat.',[
    'Memberikan kata sandi melalui grup.','Membiarkan rekan memakai akun tanpa pengawasan.','Meminjamkan akun untuk satu kali saja.','Menolak dan menjelaskan bahwa akun bersifat individual.','Menolak dengan sopan, menjelaskan risiko, dan membantu memperoleh akses resmi sesuai peran.'
  ],'Akses sah menjaga akuntabilitas dan membantu rekan menyelesaikan tugas secara aman.'],
  ['teknologi','sedang','Informasi viral mengenai perubahan layanan belum ada di kanal resmi.',[
    'Membagikannya sebagai fakta.','Membuat pengumuman berdasarkan komentar warganet.','Mengabaikan pertanyaan warga.','Memeriksa kanal resmi sebelum memberi jawaban.','Memverifikasi ke sumber berwenang, menyampaikan status informasi secara jelas, dan memperbarui pengumuman saat terkonfirmasi.'
  ],'Verifikasi dan komunikasi ketidakpastian mencegah penyebaran informasi keliru.'],
  ['teknologi','sulit','Terjadi kesalahan penginputan data dalam aplikasi yang berdampak pada laporan.',[
    'Menghapus catatan agar kesalahan tidak terlihat.','Menyalahkan sistem tanpa pemeriksaan.','Mengubah angka tanpa dokumentasi.','Melaporkan kesalahan dan mengikuti proses koreksi.','Menelusuri sumber kesalahan, mencatat koreksi sesuai prosedur, memverifikasi dampak, dan mengusulkan pencegahan.'
  ],'Jejak koreksi, verifikasi dampak dan pencegahan menjaga mutu data.'],
  ['teknologi','dasar','Anda menemukan fitur otomatisasi yang dapat mempercepat tugas berulang.',[
    'Menjalankannya langsung pada data produksi tanpa uji.','Menggunakannya untuk melewati persetujuan.','Menyimpannya tanpa berbagi informasi.','Menguji fitur pada data latihan.','Menilai manfaat dan risiko, menguji pada data aman, meminta persetujuan bila dibutuhkan, dan mendokumentasikan cara pakai.'
  ],'Uji dan dokumentasi memastikan otomatisasi efisien, terkendali, dan dapat dipertanggungjawabkan.'],
  ['profesional','dasar','Anda menemukan kesalahan kecil pada laporan yang akan dikirim.',[
    'Membiarkannya karena kecil.','Mengubah bagian lain agar kesalahan tersamarkan.','Menunggu pihak lain menemukan.','Memperbaiki kesalahan sebelum dikirim.','Memperbaiki dan memeriksa ulang bagian terkait, lalu mengirim laporan yang terverifikasi.'
  ],'Kualitas menuntut perbaikan dan verifikasi, bukan sekadar menyelesaikan tenggat.'],
  ['profesional','sulit','Dua tugas penting memiliki tenggat bersamaan dan kapasitas Anda terbatas.',[
    'Mengabaikan keduanya.','Menjanjikan semua selesai tanpa rencana.','Mengerjakan yang paling mudah lebih dahulu tanpa menilai dampak.','Menyusun prioritas dan memberi tahu atasan tentang kendala.','Menilai urgensi dan dampak, menyepakati prioritas serta dukungan dengan penanggung jawab, dan memantau perkembangan.'
  ],'Prioritas berbasis risiko dengan komunikasi dini menghasilkan rencana yang realistis.'],
  ['profesional','sedang','Atasan meminta Anda menandatangani dokumen yang belum diperiksa.',[
    'Langsung menandatangani karena perintah.','Menandatangani dan meminta orang lain bertanggung jawab.','Menolak tanpa memberikan alasan.','Meminta waktu memeriksa dokumen sebelum menandatangani.','Menjelaskan kewajiban pemeriksaan, mengusulkan jadwal realistis, memverifikasi dokumen, dan mengikuti prosedur jika ada tekanan.'
  ],'Tanda tangan adalah bentuk akuntabilitas; pemeriksaan dan komunikasi profesional harus dijaga.'],
  ['profesional','sedang','Anda mendapat umpan balik bahwa presentasi terlalu sulit dipahami.',[
    'Menyalahkan pendengar.','Mengabaikan masukan karena merasa benar.','Mengubah tampilan tanpa menilai isi.','Meminta contoh bagian yang membingungkan.','Menggali masukan, menyederhanakan struktur dengan tetap menjaga akurasi, dan menguji pemahaman sebelum presentasi berikutnya.'
  ],'Umpan balik menjadi perbaikan konkret dengan pengujian hasil.'],
  ['profesional','sulit','Anda ditugaskan menangani pekerjaan di luar kemampuan teknis saat ini.',[
    'Mengaku ahli dan mengambil keputusan tanpa dasar.','Menolak tugas tanpa membahas solusi.','Mencoba sendiri tanpa bantuan meski berisiko.','Menyampaikan keterbatasan dan mencari arahan.','Mengidentifikasi kompetensi yang dibutuhkan, meminta dukungan atau supervisi, belajar terarah, dan menyepakati target aman.'
  ],'Profesionalisme mencakup kesadaran batas kompetensi dan usaha mengembangkan kemampuan.'],
  ['profesional','sedang','Proyek terlambat karena faktor eksternal yang tidak bisa Anda kendalikan.',[
    'Menyembunyikan keterlambatan sampai tenggat.','Menyalahkan pihak luar tanpa mencari solusi.','Melaporkan setelah semua pekerjaan benar-benar terhenti.','Melaporkan risiko dan memperbarui rencana.','Mengomunikasikan dampak sejak dini, mencari alternatif yang sah, menyepakati jadwal baru, dan mendokumentasikan perubahan.'
  ],'Manajemen risiko yang transparan mengurangi dampak keterlambatan.'],
  ['profesional','dasar','Anda memiliki waktu luang setelah tugas utama selesai.',[
    'Menggunakan seluruh waktu untuk urusan pribadi tanpa izin.','Mengganggu rekan yang sedang bekerja.','Menunggu tanpa memeriksa kebutuhan tim.','Memeriksa ulang hasil kerja dan daftar tugas.','Memastikan kualitas tugas, berkoordinasi tentang kebutuhan tim, dan memanfaatkan waktu untuk pengembangan kompetensi.'
  ],'Inisiatif yang selaras dengan prioritas meningkatkan kualitas dan produktivitas.'],
  ['profesional','sedang','Prosedur rutin dinilai tidak efisien, tetapi masih berlaku.',[
    'Mengabaikan prosedur tanpa persetujuan.','Mengajak semua orang melanggar prosedur.','Mengeluh tanpa menyampaikan bukti.','Mengumpulkan masukan dan mengusulkan perbaikan.','Mencatat hambatan dan data pendukung, mengajukan usulan melalui mekanisme resmi, dan tetap menjalankan aturan yang berlaku.'
  ],'Perbaikan proses membutuhkan bukti dan prosedur perubahan yang sah.'],
  ['anti-radikalisme','sedang','Di grup kerja muncul pesan yang mengajak permusuhan terhadap kelompok tertentu.',[
    'Menyebarkannya agar banyak yang membaca.','Membalas dengan ancaman kepada pengirim.','Membaca tanpa mempertimbangkan dampaknya.','Tidak menyebarkan dan mengingatkan bahwa pesan tidak pantas.','Tidak meneruskan, menolak ajakan permusuhan, dan melaporkan melalui mekanisme yang aman jika ada indikasi ancaman.'
  ],'Sikap tegas terhadap permusuhan tidak memerlukan penyebaran ulang atau pembalasan.'],
  ['anti-radikalisme','dasar','Rekan memiliki pendapat politik berbeda namun menyampaikannya secara damai.',[
    'Melaporkan rekan hanya karena pendapatnya berbeda.','Mengucilkannya dari pekerjaan.','Membatasi percakapan tanpa alasan kerja.','Menghormati perbedaan dan tetap profesional.','Menghormati pendapat yang sah, menjaga profesionalisme, dan berdiskusi secara beradab bila diperlukan.'
  ],'Perbedaan pendapat damai tidak sama dengan ekstremisme atau kekerasan.'],
  ['anti-radikalisme','sulit','Anda mendapati intimidasi terhadap anggota tim karena keyakinannya.',[
    'Mendukung intimidasi.','Membalas dengan intimidasi kepada pelaku.','Menganggap masalah pribadi dan tidak membantu.','Mendukung anggota yang terdampak dan meminta tindakan dihentikan.','Mengutamakan keselamatan, mendukung korban, mendokumentasikan fakta secara aman, dan menggunakan mekanisme organisasi berwenang.'
  ],'Tindakan berbasis keselamatan dan bukti melindungi hak serta mencegah eskalasi.'],
  ['anti-radikalisme','sedang','Dalam diskusi publik, seorang peserta menyatakan bahwa kekerasan adalah cara terbaik menyelesaikan perbedaan.',[
    'Menyetujui penggunaan kekerasan.','Membalas dengan ajakan kekerasan.','Mengabaikan pernyataan tanpa mempertimbangkan risiko.','Menolak kekerasan dan menegaskan pentingnya dialog.','Menolak secara tegas tanpa provokasi, mengarahkan ke penyelesaian damai, dan menggunakan kanal berwenang bila muncul ancaman nyata.'
  ],'Penolakan kekerasan dan respons proporsional mempertahankan ruang dialog yang aman.'],
  ['anti-radikalisme','sedang','Anda melihat unggahan yang menuduh seluruh anggota suatu agama berbahaya tanpa bukti.',[
    'Mengulangi tuduhan itu.','Membagikannya sebagai peringatan.','Menghindari orang dari agama tersebut.','Menolak generalisasi dan tidak meneruskan unggahan.','Menolak stereotip, memeriksa fakta, mengedukasi secara konstruktif, dan melaporkan konten diskriminatif sesuai kanal.'
  ],'Penilaian harus didasarkan pada perilaku nyata dan bukti, bukan identitas kolektif.'],
  ['anti-radikalisme','sedang','Tim akan mengadakan kegiatan edukasi toleransi di lingkungan kerja.',[
    'Hanya mengundang satu kelompok dan menolak lainnya.','Mengubah kegiatan menjadi tekanan agar semua memiliki pandangan sama.','Menghadiri tanpa berkontribusi ketika diminta.','Mendukung kegiatan dan mengusulkan contoh dialog damai.','Mendukung kegiatan inklusif, menggunakan contoh serta sumber akurat, dan mengevaluasi cara menjaga suasana saling menghormati.'
  ],'Pendidikan inklusif dan evaluasi membantu menumbuhkan toleransi tanpa pemaksaan.'],
]

function weighted(rows:Situation[]): Question[] {
  const reasons = [
    'Tindakan ini merugikan tujuan, hak, keamanan, atau aturan yang perlu dijaga.',
    'Tindakan ini kurang tepat dan dapat menimbulkan persoalan tambahan.',
    'Ada upaya terbatas, tetapi belum menangani kebutuhan dan risiko secara memadai.',
    'Tindakan ini cukup tepat dan konstruktif, tetapi tindak lanjutnya masih dapat ditingkatkan.',
  ]
  return rows.map(([topic,difficulty,prompt,actions,explanation],n)=>{
    const id = 'tkp-'+String(n+1).padStart(3,'0')
    const options = actions.map((text,i)=>({id:id+'-o'+i,text,points:i+1,reason:i===4?explanation:reasons[i]}))
    const shift = (n*2+1)%5
    return {id,category:'tkp',topic,difficulty,prompt,options:[...options.slice(shift),...options.slice(0,shift)],explanation,version:1}
  })
}

const psiko: ObjectiveRow[] = [
  ['pola','dasar','Lengkapi deret 4, 8, 12, 16, ...','20',['18','21','22','24'],'Pola bertambah 4 setiap langkah.'],
  ['pola','sedang','A, C, F, J, O, ...','U',['S','T','V','W'],'Posisi huruf bertambah 2, 3, 4, 5, lalu 6. O + 6 = U.'],
  ['pola','sedang','Pola: ◇ ● □ ◇ ● □ ◇ ?','●',['□','◇','○','▲'],'Siklus tiga simbol berulang: wajik, lingkaran isi, persegi kosong.'],
  ['pola','sulit','Deret: 81, 27, 9, 3, ...','1',['0','2','4','6'],'Setiap suku dibagi 3.'],
  ['logika','dasar','Sapu : membersihkan = gunting : ...','Memotong',['Mengukur','Menulis','Membaca','Menjahit'],'Relasinya alat dan fungsi utama.'],
  ['logika','sedang','Semua kartu biru memiliki nomor. Kartu X tidak memiliki nomor. Berdasarkan premis, kartu X ...','Bukan kartu biru.',['Pasti kartu biru.','Pasti berwarna merah.','Pasti rusak.','Pasti berwarna kuning.'],'Jika biru maka bernomor. Tidak bernomor berarti bukan biru.'],
  ['logika','sedang','Nina duduk tepat di kiri Sari dan Sari tepat di kiri Tono. Urutan dari kiri ke kanan adalah ...','Nina – Sari – Tono',['Sari – Nina – Tono','Tono – Nina – Sari','Nina – Tono – Sari','Tono – Sari – Nina'],'Dua hubungan posisi membentuk susunan Nina, Sari, dan Tono.'],
  ['logika','sulit','Tidak ada benda logam di kotak A. Semua isi kotak B adalah logam. Kesimpulan yang pasti mengenai isi kedua kotak adalah ...','Tidak ada benda di A yang merupakan benda logam dari B.',['Semua benda di A ada di B.','Kedua kotak pasti kosong.','Semua benda di A terbuat dari kayu.','B berisi benda bukan logam.'],'A tidak berisi logam sedangkan seluruh isi B adalah logam, sehingga tidak ada objek logam dalam A.'],
  ['ketelitian','dasar','Pilih kode yang sama persis dengan: K7B0Q19M','K7B0Q19M',['K7B0O19M','K7BOQ19M','K7B0Q91M','K7B0Q19N'],'Periksa setiap karakter; 0 berbeda dari O dan urutan 19 tidak sama dengan 91.'],
  ['ketelitian','sedang','Berapa kali huruf B muncul dalam “AB8BBOB8AB”?','5',['3','4','6','7'],'B terdapat pada posisi 2, 4, 5, 7, dan 10; angka 8 bukan B.'],
  ['ketelitian','sedang','Pasangan manakah yang TIDAK identik?','X41L6 — X4IL6',['PQ8O2 — PQ8O2','9H20B — 9H20B','LMN03 — LMN03','7QZ51 — 7QZ51'],'Karakter ketiga pada pasangan pertama berbeda: angka 1 dan huruf I.'],
  ['ketelitian','sulit','Hitung jumlah pasangan simbol “▲●” dalam urutan terpisah: ▲●  ●▲  ▲●  ▲○  ▲●  ●●  ▲●.','4',['2','3','5','6'],'Pasangan ▲● muncul pada posisi 1, 3, 5, dan 7.'],
  ['hitung','dasar','38 + 47 = ...','85',['75','81','84','95'],'Pecah 47 menjadi 40 dan 7 agar mudah; 38 + 40 + 7 = 85.'],
  ['hitung','dasar','17 × 6 = ...','102',['92','96','108','112'],'(10 × 6) + (7 × 6) = 60 + 42 = 102.'],
  ['hitung','sedang','144 ÷ 12 + 9 = ...','21',['18','19','20','24'],'144 ÷ 12 = 12, kemudian tambah 9 = 21.'],
  ['hitung','sedang','250 − 78 + 19 = ...','191',['181','189','201','211'],'250 − 78 = 172; 172 + 19 = 191.'],
  ['spasial','dasar','Jika panah ↑ diputar 90° berlawanan arah jarum jam, arahnya menjadi ...','←',['→','↓','↑','↗'],'Putaran berlawanan arah jarum jam dari atas adalah kiri.'],
  ['spasial','sedang','Anda menghadap timur, lalu berputar 180°, lalu 90° searah jarum jam. Sekarang menghadap ...','Utara',['Selatan','Timur','Barat','Tenggara'],'Timur diputar 180° menjadi barat. Dari barat, 90° searah jarum jam menjadi utara.'],
  ['spasial','sedang','Sebuah titik berada di sudut kiri atas kisi 3×3. Jika dicerminkan terhadap sumbu vertikal tengah, posisinya ...','Sudut kanan atas',['Sudut kiri bawah','Sudut kanan bawah','Pusat kisi','Tetap di kiri atas'],'Cermin terhadap sumbu vertikal menukar kiri dan kanan, mempertahankan baris.'],
  ['spasial','sulit','Dari titik awal, bergerak 3 kotak ke utara, 4 ke timur, lalu 3 ke selatan. Posisi akhir relatif ke titik awal adalah ...','4 kotak ke timur',['3 kotak ke timur','4 kotak ke barat','3 kotak ke selatan','7 kotak ke timur'],'Perpindahan utara dan selatan saling menghapus; tersisa 4 kotak ke timur.'],
]

export const questions: Question[] = [
  ...objective('twk',twk), ...objective('tiu',tiu), ...weighted(tkp), ...objective('psiko',psiko),
]
