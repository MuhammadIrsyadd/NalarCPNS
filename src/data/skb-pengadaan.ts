import type { ExamConfig } from '../types.ts'
import type { SkbTopic } from './skb.ts'

export const pengadaanTitle = 'Pengelola Pengadaan Barang/Jasa Ahli Pertama'

export const pengadaanTopics: SkbTopic[] = [
  {
    id: 'pbj-perencanaan', title: 'Perencanaan Pengadaan', tryoutCount: 27,
    summary: 'Ubah kebutuhan unit kerja menjadi paket, spesifikasi, dan anggaran yang dapat diperiksa.',
    sections: [
      {title: 'Identifikasi kebutuhan dan hasil', body: 'Mulai dari masalah layanan dan keluaran yang dibutuhkan. Periksa barang yang masih berfungsi, stok, pola pemakaian, lokasi pengguna, jadwal, dan anggaran. Kebutuhan laboratorium, misalnya, dapat dirumuskan sebagai kapasitas pengujian yang harus dipenuhi pada periode tertentu.'},
      {title: 'Spesifikasi teknis dan kerangka acuan kerja', body: 'Jelaskan fungsi, mutu, ukuran, kompatibilitas, persyaratan keselamatan, dan cara menguji hasil yang relevan dengan kebutuhan. Kerangka acuan kerja (KAK) membantu menjabarkan ruang lingkup, keluaran, jadwal, dan pelaporan jasa. Rujukan merek hanya digunakan dalam keadaan yang diizinkan oleh ketentuan pengadaan. Pertimbangkan produk dalam negeri, standar yang relevan, dan aspek keberlanjutan sesuai ketentuan.'},
      {title: 'Perkiraan biaya dan HPS', body: 'Susun perkiraan biaya perencanaan untuk menilai kebutuhan anggaran. Pada persiapan pengadaan, PPK menetapkan Harga Perkiraan Sendiri (HPS) jika dipersyaratkan. HPS membantu menilai kewajaran harga dan menjadi batas atas penawaran yang sah untuk jenis pengadaan yang diatur. Bandingkan data harga dengan memperhitungkan volume, mutu, waktu, lokasi, pajak, pengiriman, dan layanan seperti pemasangan. Simpan sumber, tanggal, dan asumsi perhitungan.'},
      {title: 'Strategi, pemaketan, dan jadwal', body: 'Tentukan apakah pekerjaan dijalankan melalui penyedia, swakelola, atau kombinasi keduanya sesuai kebutuhan. Rancang paket berdasarkan keterkaitan keluaran, kondisi pasar, efisiensi, akses usaha kecil, dan risiko pelaksanaan. Hindari pemecahan dengan tujuan menghindari metode pemilihan yang seharusnya. Umumkan Rencana Umum Pengadaan (RUP) melalui SiRUP sesuai ketentuan.'},
      {title: 'Pelaku dan data risiko', body: 'PA/KPA menjalankan kewenangan anggaran sesuai penetapan dan pelimpahan. PPK menyusun perencanaan pengadaan dan menyiapkan pekerjaan sesuai tugasnya. Unit pengguna membantu menyediakan data kebutuhan. Catat risiko seperti pasokan terbatas atau akses pulau musiman, beserta dampak, pengendalian, penanggung jawab, dan waktu peninjauan.'},
    ],
    tips: ['Bedakan perkiraan biaya perencanaan, pagu anggaran, dan HPS berdasarkan tahap dan fungsinya.', 'Saat mengoreksi usulan paket, periksa alasan pemaketan dan dampaknya pada penyedia serta pengguna.'],
  },
  {
    id: 'pbj-pemilihan', title: 'Pemilihan Penyedia', tryoutCount: 23,
    summary: 'Telaah dokumen, nilai penawaran, dan tangani proses pemilihan secara adil dan terdokumentasi.',
    sections: [
      {title: 'Reviu persiapan dan metode', body: 'Tinjau konsistensi spesifikasi atau KAK, rancangan kontrak, jadwal, HPS bila dipersyaratkan, dan persyaratan kualifikasi. Gunakan metode yang sesuai dengan jenis pengadaan, kondisi paket, dan ketentuan yang berlaku. E-purchasing memanfaatkan katalog elektronik sesuai ketentuan. Pokja Pemilihan dan Pejabat Pengadaan menjalankan tugas sesuai lingkup dan metode yang ditetapkan.'},
      {title: 'Dokumen, penjelasan, dan perubahan', body: 'Dokumen pemilihan memuat cara mengajukan penawaran, persyaratan, dan dasar evaluasi. Sampaikan penjelasan melalui kanal resmi agar peserta memperoleh informasi yang setara. Perubahan substansi ditetapkan melalui adendum dokumen dan disertai penyesuaian jadwal bila diperlukan.'},
      {title: 'Kualifikasi, evaluasi, dan sanggah', body: 'Kualifikasi memeriksa pemenuhan persyaratan kemampuan penyedia. Evaluasi penawaran mengikuti urutan dan kriteria dalam dokumen, termasuk aspek administrasi, teknis, dan harga yang berlaku. Klarifikasi mengikuti batas yang diatur dokumen dan metode. Pada mekanisme yang menyediakan sanggah, tanggapi keberatan sesuai prosedur dengan memeriksa bukti dan tahapan pemilihan.'},
      {title: 'Pasar, paket khusus, dan katalog', body: 'Tentukan kebutuhan khusus seperti layanan purnajual di pulau terluar atau kemampuan uji laboratorium secara proporsional. Manfaatkan informasi penyedia, katalog, dan riwayat kinerja sesuai fungsi tiap sumber. Pada katalog, periksa spesifikasi, cakupan pengiriman, ketersediaan, dan layanan yang termasuk dalam transaksi.'},
      {title: 'Etika, risiko, dan rekam jejak', body: 'Laporkan konflik kepentingan melalui mekanisme yang berlaku. Cegah akses istimewa atas jadwal, kriteria, dan dokumen. Simpan dokumen dan adendum, pertanyaan dan jawaban, hasil evaluasi, serta berita acara untuk menelusuri keputusan dan menangani keberatan.'},
    ],
    tips: ['Periksa tahap pemilihan sebelum menentukan tindakan yang tepat.', 'Cocokkan keputusan evaluasi dengan kriteria yang diumumkan dan bukti yang tercatat.'],
  },
  {
    id: 'pbj-kontrak', title: 'Pengelolaan Kontrak', tryoutCount: 31,
    summary: 'Kendalikan waktu, biaya, mutu, pembayaran, serah terima, dan kinerja penyedia.',
    sections: [
      {title: 'Persiapan pelaksanaan kontrak', body: 'Pelajari ruang lingkup, keluaran, ukuran keberhasilan, jadwal, hak dan kewajiban, cara pembayaran, serta jaminan bila dipersyaratkan. Pada persiapan pelaksanaan, sepakati alur komunikasi, akses lokasi, titik pemeriksaan, dan tugas tim pendukung. PPK mengendalikan kontrak sesuai kewenangannya.'},
      {title: 'Bentuk kontrak dan bukti pendukung', body: 'Bentuk kontrak mencakup bukti pembelian atau pembayaran, kuitansi, surat perintah kerja, surat perjanjian, dan surat atau bukti pesanan. Untuk Pengadaan Langsung Barang atau Jasa Lainnya, bukti pembelian atau pembayaran digunakan sampai Rp10 juta dan kuitansi dapat digunakan sampai Rp50 juta. Periksa metode, jenis pengadaan, nilai, dan kelengkapan bukti dalam kasus yang ditanyakan.'},
      {title: 'Pemantauan, perubahan, dan risiko', body: 'Bandingkan realisasi dengan jadwal, mutu, dan keluaran dalam kontrak. Catat penyimpangan, telaah penyebabnya, lalu tentukan tindakan korektif. Bahas perubahan berdasarkan bukti dan ketentuan kontrak, termasuk pengaruhnya pada volume, biaya, waktu, anggaran, dan persetujuan. Dokumentasikan perubahan yang disetujui melalui mekanisme kontrak.'},
      {title: 'Jenis kontrak dan pembayaran', body: 'Dalam kontrak lumsum, ruang lingkup dan jumlah harga tetap sesuai ketentuan kontrak. Pada harga satuan, pembayaran mengikuti volume aktual yang diukur dan diterima dengan harga satuan yang disepakati. Cocokkan tagihan dengan keluaran atau volume yang diterima, tahapan pembayaran, berita acara, dan dokumen pendukung.'},
      {title: 'Pemeriksaan, penerimaan, dan serah terima', body: 'Setelah pekerjaan selesai sesuai kontrak, penyedia mengajukan serah terima. PPK memeriksa kesesuaian hasil dengan kontrak dan penandatanganan berita acara serah terima mengikuti ketentuan. Pengujian dapat mencakup fungsi, jumlah, mutu, dan kelengkapan dokumen. Tindak lanjuti hasil yang belum memenuhi persyaratan, serta catat kewajiban garansi atau masa pemeliharaan.'},
      {title: 'Penilaian kinerja dan bukti kontrak', body: 'Nilai kinerja penyedia menggunakan bukti mutu dan kuantitas, biaya, waktu, dan layanan sesuai ketentuan penilaian. Jaga hubungan antara kontrak, perubahan, laporan kemajuan, bukti pengukuran, hasil uji, pembayaran, dan berita acara agar keputusan dapat ditelusuri.'},
    ],
    tips: ['Pada kasus keterlambatan, periksa penyebab, bukti, dan ketentuan kontrak sebelum menentukan respons.', 'Pisahkan bukti barang tiba dari bukti pekerjaan telah diperiksa dan diterima.'],
  },
  {
    id: 'pbj-swakelola', title: 'Pengadaan melalui Swakelola', tryoutCount: 19,
    summary: 'Pilih tipe swakelola, siapkan tim, dan pertanggungjawabkan hasil pekerjaan.',
    sections: [
      {title: 'Pilihan tipe swakelola', body: 'Tipe I direncanakan, dilaksanakan, dan diawasi oleh instansi penanggung jawab anggaran. Pada tipe II dan III, instansi penanggung jawab anggaran merencanakan dan mengawasi. Pelaksana tipe II adalah instansi lain, sedangkan pelaksana tipe III adalah organisasi kemasyarakatan. Pada tipe IV, kelompok masyarakat melaksanakan dan mengawasi. Kegiatan direncanakan oleh instansi penanggung jawab anggaran dan/atau berdasarkan usulan kelompok sesuai ketentuan.'},
      {title: 'Perencanaan dan persiapan', body: 'Tetapkan sasaran, lokasi, target keluaran, waktu, biaya, dan tipe. Susun pembagian peran, jadwal, rincian biaya, dan kriteria penerimaan. Dokumen persiapan dan kesepakatan disesuaikan dengan tipe swakelola. Kebutuhan barang atau jasa dari penyedia tetap mengikuti ketentuan pengadaan yang berlaku.'},
      {title: 'Tim persiapan, pelaksana, dan pengawas', body: 'Tim persiapan menyusun sasaran, rencana kegiatan, jadwal, dan biaya. Tim pelaksana mengerjakan, mencatat, mengevaluasi, dan melaporkan kemajuan serta penyerapan anggaran. Tim pengawas mengawasi persiapan serta pelaksanaan fisik dan administrasi. Penetapan tim mengikuti tipe swakelola.'},
      {title: 'Pengendalian, penyerahan, dan bukti', body: 'Bandingkan laporan kemajuan dengan target dan bukti fisik. Tinjau penggunaan tenaga, bahan, waktu, serta biaya. Catat perubahan dan tindakan korektif. Periksa hasil terhadap kriteria yang ditetapkan, dokumentasikan penyerahan, dan rangkum hasil serta realisasi biaya dalam laporan.'},
      {title: 'Risiko pelaksanaan', body: 'Kenali risiko seperti tim kurang siap, distribusi bahan terlambat, peserta tidak terjangkau, atau pencatatan lemah. Kaitkan setiap risiko dengan tindakan praktis seperti pemeriksaan kesiapan, jadwal cadangan, pengujian keluaran, atau rekonsiliasi bukti kegiatan dan belanja.'},
    ],
    tips: ['Untuk menentukan tipe, perhatikan siapa yang melaksanakan dan siapa yang mengawasi.', 'Pilih bukti yang menunjukkan keluaran tercapai, seperti hasil pengukuran atau rekap yang dapat diverifikasi.'],
  },
]

export const pengadaanExam: ExamConfig = {
  id: 'skb-pengadaan',
  name: 'SKB Pengelola Pengadaan Barang/Jasa Ahli Pertama',
  description: 'Simulasi CAT teknis yang mencakup perencanaan pengadaan, pemilihan penyedia, pengelolaan kontrak, dan swakelola.',
  minutes: 90,
  quotas: {twk: 0, tiu: 0, tkp: 0, psiko: 0, skb: pengadaanTopics.reduce((total, topic) => total + topic.tryoutCount, 0)},
}
