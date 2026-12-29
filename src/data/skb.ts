import type { ExamConfig, Topic } from '../types.ts'

export type SkbTopic = Topic & { tryoutCount: number }

export const skbTopics: SkbTopic[] = [
  {
    id: 'it-enterprise', title: 'IT Enterprise', tryoutCount: 15,
    summary: 'Selaraskan arsitektur, portofolio, dan investasi TI dengan kebutuhan organisasi.',
    sections: [
      {title: 'Arsitektur enterprise', body: 'Arsitektur enterprise menjelaskan hubungan antara proses bisnis, data, aplikasi, dan teknologi. Petakan keadaan saat ini, tentukan keadaan yang dituju, lalu analisis kesenjangan. Susun peta jalan berdasarkan dependensi dan manfaat bagi pengguna.'},
      {title: 'Strategi dan tata kelola TI', body: 'Strategi menjabarkan sasaran serta prioritas investasi. Tata kelola menetapkan siapa yang memutuskan, siapa yang bertanggung jawab, dan bagaimana manfaat, biaya, serta risiko diawasi. Tim operasional menerjemahkan keputusan itu menjadi pekerjaan dan layanan.'},
      {title: 'ERP dan integrasi proses', body: 'Enterprise Resource Planning mengintegrasikan proses seperti pengadaan, persediaan, dan keuangan. Data induk yang konsisten membantu transaksi lintas unit. Sebelum migrasi, petakan proses, bersihkan data, uji transaksi antarmodul, dan siapkan pelatihan pengguna.'},
      {title: 'Transformasi digital', body: 'Mulai dari hambatan pengguna dan hasil yang ingin diperbaiki. Formulir digital dapat menjadi langkah awal. Perubahan yang lebih luas menata ulang alur kerja, peran, serta pertukaran data. Ukur manfaat dengan indikator seperti waktu penyelesaian, adopsi, dan kepuasan.'},
    ],
    tips: ['Bedakan keputusan strategis dari pekerjaan operasional.', 'Nilai usulan dari manfaat layanan, biaya sepanjang siklus hidup, dan risiko.'],
  },
  {
    id: 'layanan-ti', title: 'Manajemen Layanan TI', tryoutCount: 17,
    summary: 'Kelola layanan, target kinerja, insiden, perubahan, dan aset TI.',
    sections: [
      {title: 'ITIL, katalog layanan, dan SLA', body: 'ITIL menyediakan praktik untuk mengelola layanan TI. Katalog layanan menjelaskan layanan yang tersedia dan cara mendapatkannya. Service Level Agreement (SLA) memuat target yang disepakati seperti ketersediaan, jam layanan, waktu respons, dan cara pengukuran.'},
      {title: 'Insiden, masalah, dan permintaan layanan', body: 'Insiden adalah gangguan layanan atau penurunan kualitas. Penanganan insiden berupaya memulihkan layanan. Manajemen masalah mencari penyebab aktual atau potensial serta memelihara solusi sementara. Permintaan layanan mengikuti prosedur yang sudah didefinisikan.'},
      {title: 'Perubahan dan konfigurasi', body: 'Sebelum menerapkan perubahan, nilai dampak dan risikonya, rencanakan pengujian dan pemulihan, serta dapatkan otorisasi yang sesuai. Perubahan standar berisiko rendah, berulang, terdokumentasi, dan telah diotorisasi sebelumnya. Data konfigurasi mencatat hubungan komponen dengan layanan.'},
      {title: 'Aset dan pengukuran', body: 'Kelola aset mulai dari pengadaan sampai penghapusan. Catat penanggung jawab, status, garansi, dan lisensi. Pisahkan waktu hingga respons pertama dari waktu hingga layanan pulih, lalu ukur keduanya dengan definisi yang konsisten.'},
    ],
    tips: ['Cari kata kunci tujuan tindakan, seperti memulihkan layanan, mencari penyebab, atau meminta akses.', 'Baca cakupan dan pengecualian SLA sebelum menghitung kepatuhan.'],
  },
  {
    id: 'pengelolaan-data', title: 'Pengelolaan Data', tryoutCount: 18,
    summary: 'Pahami basis data, analisis, gudang data, dan kualitas informasi.',
    sections: [
      {title: 'Model relasional dan integritas', body: 'Primary key mengidentifikasi baris secara unik. Foreign key menjaga rujukan antar tabel. Normalisasi mengurangi duplikasi dan anomali pembaruan. Transaksi mengelompokkan perubahan agar sistem dapat menyelesaikan atau membatalkan operasi secara konsisten.'},
      {title: 'SQL untuk analisis', body: 'Gunakan JOIN untuk mengaitkan tabel. WHERE menyaring baris sebelum pengelompokan dan HAVING menyaring hasil agregasi. Periksa nilai NULL, duplikasi, dan hubungan satu-ke-banyak sebelum menafsirkan hasil. Indeks dapat membantu pencarian dengan biaya penyimpanan dan pemeliharaan.'},
      {title: 'Data warehouse dan alur integrasi', body: 'Sistem transaksi mendukung operasi harian. Gudang data mengintegrasikan data historis untuk analisis. Tentukan grain tabel fakta sebelum mendefinisikan metrik. Dimensi memberi konteks seperti waktu, wilayah, atau jenis layanan. ETL mentransformasi data sebelum dimuat, sedangkan ELT mentransformasi setelah pemuatan.'},
      {title: 'Tata kelola kualitas data', body: 'Tetapkan pemilik data, definisi, serta aturan validasi. Periksa kelengkapan, keunikan, konsistensi, ketepatan waktu, dan akurasi. Data lineage membantu menelusuri asal data dan transformasinya. Kesalahan yang berulang perlu ditangani dari proses yang menghasilkan data.'},
    ],
    tips: ['Tentukan satuan setiap baris sebelum menjumlahkan data lintas tabel.', 'Pisahkan ketepatan format dari kesesuaian dengan fakta.'],
  },
  {
    id: 'risiko-ti', title: 'Manajemen Risiko TI', tryoutCount: 15,
    summary: 'Kenali risiko, pilih pengendalian, dan rencanakan pemulihan layanan.',
    sections: [
      {title: 'Identifikasi dan penilaian risiko', body: 'Identifikasi aset, ancaman, kelemahan, serta dampaknya terhadap layanan. Nilai kemungkinan dan dampak dengan kriteria yang sama. Catat pemilik, rencana penanganan, dan jadwal peninjauan agar setiap risiko memiliki tindak lanjut.'},
      {title: 'Mitigasi defensif', body: 'Gunakan pembatasan akses berdasarkan kebutuhan kerja, segmentasi jaringan, firewall, enkripsi, dan pengelolaan pembaruan sesuai tujuan kontrol. Firewall membatasi arus jaringan dan enkripsi melindungi kerahasiaan data. Kendali yang berbeda dapat diterapkan bersama untuk mengurangi paparan.'},
      {title: 'Risiko residual dan pemantauan', body: 'Risiko residual adalah risiko yang tersisa sesudah kontrol diterapkan. Bandingkan sisa risiko dengan toleransi organisasi. Pemantauan, audit bukti kontrol, dan evaluasi berkala membantu memastikan tindakan penanganan tetap efektif.'},
      {title: 'Keberlangsungan dan pemulihan', body: 'Analisis dampak bisnis membantu menetapkan prioritas layanan. RTO adalah sasaran waktu pemulihan. RPO adalah sasaran titik pemulihan yang mencerminkan toleransi kehilangan data. Uji pemulihan cadangan dan komunikasi darurat secara berkala.'},
    ],
    tips: ['Baca apakah soal menanyakan risiko, kontrol, atau hasil setelah kontrol diterapkan.', 'Hubungkan RTO dengan waktu henti dan RPO dengan kehilangan data.'],
  },
  {
    id: 'infrastruktur-ti', title: 'Infrastruktur TI', tryoutCount: 17,
    summary: 'Pelajari jaringan, server, penyimpanan, dan desain layanan yang andal.',
    sections: [
      {title: 'Jaringan dan protokol', body: 'Switch menghubungkan perangkat dalam jaringan lokal dan router meneruskan paket antarjaringan IP. DNS menerjemahkan nama menjadi alamat atau rekaman terkait. DHCP memberi konfigurasi IP otomatis. Subnet dan VLAN membantu membagi jaringan menjadi segmen yang lebih mudah dikelola.'},
      {title: 'Server, perangkat keras, dan virtualisasi', body: 'CPU memproses instruksi, RAM menyimpan data kerja sementara, dan media penyimpanan menyimpan data persisten. Hypervisor menjalankan mesin virtual. Saat mendiagnosis kinerja, cocokkan keluhan dengan metrik seperti penggunaan CPU, tekanan memori, latensi disk, dan arus jaringan.'},
      {title: 'Ketersediaan dan kapasitas', body: 'Redundansi dan failover membantu layanan tetap tersedia ketika komponen gagal. Load balancer dapat mengarahkan trafik ke server sehat. Pisahkan domain kegagalan agar gangguan pada satu sumber listrik atau lokasi tidak menjatuhkan semua komponen.'},
      {title: 'Penyimpanan dan operasional', body: 'RAID memberi karakteristik kinerja atau toleransi kegagalan disk sesuai konfigurasinya. Cadangan terpisah membantu memulihkan data dari penghapusan atau kerusakan logis. Pantau kapasitas dan dokumentasikan konfigurasi sebelum mengubah infrastruktur.'},
    ],
    tips: ['Mulai diagnosis dari bukti yang membedakan kemungkinan penyebab.', 'Bedakan kapasitas penyimpanan, throughput, dan latensi.'],
  },
  {
    id: 'sistem-multimedia', title: 'Sistem Informasi dan Multimedia', tryoutCount: 18,
    summary: 'Rancang, uji, dan integrasikan sistem serta siapkan konten digital yang aksesibel.',
    sections: [
      {title: 'Siklus pengembangan sistem', body: 'Identifikasi kebutuhan dan pengguna, rancang solusi, implementasikan, uji, terapkan, lalu pelihara. Kebutuhan fungsional menyatakan kemampuan yang disediakan. Kebutuhan nonfungsional menetapkan kualitas seperti kinerja atau ketersediaan. Kriteria penerimaan membuat kebutuhan dapat diuji.'},
      {title: 'Pengujian dan peluncuran', body: 'Unit test memeriksa bagian kecil kode. Pengujian integrasi memeriksa kerja antarkomponen. Uji penerimaan memastikan alur memenuhi kebutuhan pengguna. Pengujian regresi memeriksa perilaku yang sudah ada ketika sistem mengalami perubahan.'},
      {title: 'Integrasi aplikasi', body: 'Sepakati kontrak API, bentuk data, versi, batas waktu, dan respons kesalahan. Pilih komunikasi sinkron jika hasil dibutuhkan segera atau antrean bila pekerjaan dapat selesai belakangan. Rencanakan penanganan percobaan ulang agar operasi bisnis seperti pencatatan transaksi tidak terduplikasi.'},
      {title: 'Multimedia dan publikasi digital', body: 'Pilih format berdasarkan jenis konten, ukuran, dan dukungan perangkat. SVG cocok untuk ilustrasi vektor. Video publik perlu pertimbangan ukuran, kualitas, dan teks takarir. Teks alternatif menjelaskan fungsi gambar informatif, dan struktur konten yang jelas membantu navigasi.'},
    ],
    tips: ['Pilih jenis pengujian dari batas sistem yang diperiksa.', 'Seimbangkan kualitas media, aksesibilitas, dan waktu muat.'],
  },
]

export const skbExam: ExamConfig = {
  id: 'skb-pranata-komputer', name: 'SKB Pranata Komputer Ahli Pertama',
  description: 'Simulasi pilihan ganda dari enam materi pokok Pranata Komputer Ahli Pertama.',
  minutes: 90, quotas: {twk: 0, tiu: 0, tkp: 0, psiko: 0, skb: skbTopics.reduce((total, topic) => total + topic.tryoutCount, 0)},
}
