import type { Category, CategoryInfo, ExamConfig, Topic } from '../types.ts'
import { skbFormations } from './skb-formations.ts'
export const RULE_SOURCE = 'https://data-jdih.menpan.go.id/dokumen/2026kepmenpanrb674.pdf'
export const UUD_SOURCE = 'https://jdih.dpr.go.id/index/uu1945'
export const EYD_SOURCE = 'https://ejaan.kemendikdasmen.go.id/'
export const RULE_YEAR = 2026
export const THRESHOLDS = { twk: 65, tiu: 80, tkp: 166 }
export const BANK_VERSION = '2026.12-v1'
export const info: Record<Category, CategoryInfo> = {
  twk: { name: 'TWK', fullName: 'Tes Wawasan Kebangsaan', description: 'Pahami Pancasila, konstitusi, integritas dan kehidupan berbangsa.', icon: 'flag', tone: 'blue' },
  tiu: { name: 'TIU', fullName: 'Tes Intelegensia Umum', description: 'Asah penalaran verbal, numerik, logika dan pola figural.', icon: 'brain', tone: 'violet' },
  tkp: { name: 'TKP', fullName: 'Tes Karakteristik Pribadi', description: 'Latih pengambilan keputusan dan sikap profesional dalam situasi nyata.', icon: 'users', tone: 'teal' },
  psiko: { name: 'Psikotes', fullName: 'Latihan kemampuan umum', description: 'Latih kemampuan kognitif, pilihan sikap kerja, dan ketelitian.', icon: 'puzzle', tone: 'amber' },
  skb: { name: 'SKB', fullName: 'Seleksi Kompetensi Bidang', description: 'Pelajari kompetensi teknis sesuai formasi.', icon: 'monitor', tone: 'violet' },
}
export const hotsExam: ExamConfig = {
  id: 'hots-02', name: 'SKD HOTS 02', description: 'Kerjakan soal TWK, TIU, dan TKP dengan pembahasan dan rincian bobot jawaban.',
  minutes: 100, quotas: { twk: 35, tiu: 30, tkp: 35, psiko: 0 },
}
export const moduleAExam: ExamConfig = {
  id: 'hots-a', name: 'Modul HOTS A', description: 'Latihan kemampuan verbal, kuantitatif, figural, dan logika.',
  minutes: 60, quotas: { twk: 0, tiu: 55, tkp: 0, psiko: 0 },
}
export const moduleBExam: ExamConfig = {
  id: 'hots-b', name: 'Modul HOTS B', description: 'Latihan TKP dengan pembahasan sikap kerja dan satu soal refleksi tanpa skor.',
  minutes: 54, quotas: { twk: 0, tiu: 0, tkp: 54, psiko: 0 },
}
export const sourceExams = [hotsExam, moduleAExam, moduleBExam]
export const exams: ExamConfig[] = [
  { id: 'mini', name: 'Mini SKD', description: 'Latihan seimbang untuk mengukur ketiga kompetensi dasar.', minutes: 60, quotas: { twk: 20, tiu: 20, tkp: 20, psiko: 0 } },
  { id: 'combined', name: 'Mini gabungan', description: 'Satu paket latihan SKD dan kemampuan psikotes tambahan.', minutes: 80, quotas: { twk: 20, tiu: 20, tkp: 20, psiko: 20 } },
  { id: 'full', name: 'Simulasi SKD penuh', description: 'Komposisi dan penilaian mengikuti acuan SKD TA 2026 kebutuhan umum.', minutes: 100, quotas: { twk: 30, tiu: 35, tkp: 45, psiko: 0 }, official: true },
  { id: 'psycho', name: 'Psikotes khusus', description: 'Fokus pada ketelitian, pola dan penalaran umum.', minutes: 20, quotas: { twk: 0, tiu: 0, tkp: 0, psiko: 20 } },
  ...sourceExams,
  ...skbFormations.map(formation => formation.exam),
]
const t = (id: string, title: string, summary: string, concepts: [string, string][], tips: string[], source?: string): Topic => ({
  id, title, summary, sections: concepts.map(([title, body]) => ({title,body})), tips, source
})
export const topics: Record<Category, Topic[]> = {
  skb: skbFormations.flatMap(formation => formation.topics),
  twk: [
    t('nasionalisme','Nasionalisme','Memahami persatuan dalam keberagaman dan kepentingan bersama.',[
      ['Makna nasionalisme','Nasionalisme adalah kesadaran menjadi bagian bangsa Indonesia dan komitmen memelihara persatuan. Cinta tanah air tidak berarti menganggap rendah bangsa atau kelompok lain. Kepentingan bersama dapat diwujudkan melalui partisipasi yang demokratis.'],
      ['Persatuan dalam keberagaman','Bhinneka Tunggal Ika menegaskan bahwa perbedaan identitas tidak menghalangi kesatuan. Bangun kerja sama, hormati hak semua warga, dan selesaikan konflik dengan dialog.'],
      ['Penerapan','Dalam kasus perbedaan budaya di tempat kerja, pilih tindakan yang adil, inklusif, dan menguatkan kerja bersama; bukan pemaksaan keseragaman.']
    ],['Bedakan nasionalisme dari fanatisme sempit.','Utamakan persatuan yang menghormati hak dan perbedaan.'],UUD_SOURCE),
    t('integritas','Integritas','Konsistensi nilai, kejujuran, akuntabilitas dan tanggung jawab.',[
      ['Integritas dalam tindakan','Integritas berarti menyelaraskan perkataan, keputusan dan perbuatan dengan prinsip etis, sekalipun tidak diawasi. Akui kesalahan dan perbaiki dampaknya.'],
      ['Konflik kepentingan','Jika kepentingan pribadi dapat mengganggu objektivitas, nyatakan konflik tersebut dan ikuti prosedur pengalihan atau pemeriksaan yang berwenang. Jangan memanfaatkan jabatan untuk keuntungan pribadi.'],
      ['Akuntabilitas','Keputusan harus dapat dijelaskan berdasarkan aturan, bukti, dan kepentingan layanan. Dokumentasi merupakan sarana pertanggungjawaban, bukan sekadar formalitas.']
    ],['Cari pilihan yang transparan dan sesuai prosedur.','Jangan menutupi kesalahan demi menjaga citra.']),
    t('bela-negara','Bela negara','Memahami hak dan kewajiban warga serta kontribusi sipil.',[
      ['Hak dan kewajiban','UUD NRI 1945 Pasal 27 ayat (3) menempatkan pembelaan negara sebagai hak sekaligus kewajiban warga. Pasal 30 ayat (1) membahas partisipasi dalam pertahanan dan keamanan negara.'],
      ['Kontribusi sehari-hari','Bela negara dapat tercermin pada taat hukum, kompetensi profesional, kesiapsiagaan bencana, menjaga fasilitas umum, serta literasi informasi. Tidak terbatas pada kegiatan militer.'],
      ['Kesadaran dan tindakan','Warga yang menerima informasi provokatif perlu memeriksa kebenaran dan menghindari penyebaran hoaks. Selesaikan masalah dengan jalur yang sah dan damai.']
    ],['Jangan memilih kekerasan sebagai bentuk bela negara.','Bedakan hak, kewajiban dan tanggung jawab sosial.'],UUD_SOURCE),
    t('pilar','Pilar negara','Pancasila, UUD NRI 1945, NKRI, dan Bhinneka Tunggal Ika.',[
      ['Pancasila','Lima sila merupakan dasar negara dan landasan nilai kehidupan bersama: ketuhanan, kemanusiaan, persatuan, kerakyatan, serta keadilan sosial. Penerapannya saling terkait.'],
      ['Konstitusi dan negara hukum','UUD NRI 1945 merupakan konstitusi. Pasal 1 menjelaskan negara kesatuan berbentuk republik, kedaulatan rakyat yang dilaksanakan menurut UUD, serta prinsip negara hukum.'],
      ['NKRI dan kebinekaan','Negara kesatuan menjaga keutuhan Indonesia. Semboyan Bhinneka Tunggal Ika menekankan persatuan di tengah keragaman. Prinsip hukum dan hak warga tetap berlaku bagi setiap orang.']
    ],['Pahami makna sila melalui contoh, bukan hanya urutan.','Cek rujukan pasal sebelum menghafal.'],UUD_SOURCE),
    t('bahasa','Bahasa Indonesia','Kalimat efektif, ketepatan makna dan pemahaman bacaan.',[
      ['Kalimat efektif','Kalimat efektif memiliki gagasan jelas, struktur logis, hemat kata, serta unsur subjek dan predikat yang sesuai. Hindari pleonasme seperti “para peserta-peserta”.'],
      ['Gagasan pokok','Baca seluruh paragraf, identifikasi topik dan pernyataan utama. Kalimat penjelas memberikan bukti atau contoh, bukan selalu gagasan pokok.'],
      ['Simpulan dan hubungan gagasan','Simpulan harus didukung isi teks; jangan menambah asumsi. Kata seperti namun, karena, sehingga dan selain itu menandai hubungan pertentangan, sebab, akibat, dan penambahan.']
    ],['Periksa kata yang berulang tanpa fungsi.','Pilih simpulan yang tidak melebihi informasi bacaan.'],EYD_SOURCE),
  ],
  tiu: [
    t('verbal','Kemampuan verbal','Analogi, silogisme, dan penarikan simpulan logis.',[
      ['Analogi','Temukan relasi antara dua kata pertama: fungsi, bagian-keseluruhan, sebab-akibat atau profesi-alat. Terapkan relasi yang sama, bukan sekadar memilih kata yang berkaitan.'],
      ['Silogisme','Jika semua A adalah B, dan semua B adalah C, maka semua A adalah C. Jangan membalik pernyataan menjadi semua B adalah A. “Sebagian” tidak berarti “semua”.'],
      ['Logika kondisi','Jika P maka Q: P benar menjamin Q. Jika Q salah, P salah (kontraposisi). Q benar saja tidak memastikan P benar. Gunakan diagram himpunan atau tabel jika perlu.']
    ],['Jangan mengandalkan pengetahuan luar premis.','Tulis jenis relasi dalam beberapa kata sebelum melihat opsi.']),
    t('numerik','Kemampuan numerik','Hitungan, rasio, deret, persentase, dan soal cerita.',[
      ['Persentase dan pecahan','Persen berarti per seratus. Nilai p% dari x = p/100 × x. Perubahan persen = (nilai baru − nilai awal) / nilai awal × 100%. Persentase berturut-turut dihitung dengan perkalian faktor.'],
      ['Rasio dan laju','Rasio a:b dengan total T menghasilkan bagian pertama a/(a+b) × T. Jarak = kecepatan × waktu. Untuk pekerjaan bersama, jumlahkan laju kerja (bagian pekerjaan per satuan waktu), bukan waktunya.'],
      ['Deret dan rata-rata','Periksa selisih, rasio, selisih bertingkat, atau pola selang-seling. Rata-rata = jumlah data dibagi banyak data. Gunakan perkalian balik untuk soal penambahan/pengurangan data.'],
      ['Strategi perbandingan','Samakan satuan dan penyebut bila membandingkan kuantitas. Estimasi bisa mengeliminasi opsi, tetapi perhitungan akhir perlu tepat.']
    ],['Tuliskan apa yang ditanya dan satuannya.','Uji pola pada semua suku, bukan hanya pasangan terakhir.','Hindari menjumlahkan persentase perubahan berturut-turut.']),
    t('figural','Kemampuan figural','Menemukan relasi dan pola bentuk visual.',[
      ['Rotasi dan refleksi','Rotasi mengubah arah dengan sudut tertentu tanpa mengubah ukuran. Refleksi mencerminkan bentuk terhadap sumbu. Tandai bagian yang tidak simetris untuk membedakan keduanya.'],
      ['Deret bentuk','Amati jumlah elemen, arah, posisi, warna/isi, dan pergantian bentuk. Sering kali ada dua aturan yang berlangsung bersamaan.'],
      ['Analogi figural','Identifikasi transformasi A ke B, lalu terapkan transformasi yang sama pada C. Untuk pola kisi, baca baris dan kolom secara sistematis.']
    ],['Catat perubahan satu atribut pada satu waktu.','Gunakan urutan sederhana: bentuk, jumlah, orientasi, isi, posisi.']),
  ],
  tkp: [
    t('pelayanan','Pelayanan publik','Memenuhi kebutuhan warga secara adil, responsif dan bertanggung jawab.',[
      ['Orientasi pelayanan','Dengarkan masalah, identifikasi kebutuhan, jelaskan persyaratan dan bantu melalui prosedur yang sah. Empati tidak berarti memberikan keistimewaan di luar aturan.'],
      ['Keluhan dan aksesibilitas','Tanggapi keluhan dengan tenang, verifikasi fakta, tawarkan solusi yang memungkinkan dan pantau tindak lanjut. Sediakan akses yang setara untuk kebutuhan berbeda.']
    ],['Pilihan terbaik biasanya proaktif, sopan, dan sesuai aturan.','Jangan mengabaikan warga atau memprioritaskan kedekatan pribadi.']),
    t('jejaring','Jejaring kerja','Membangun koordinasi, kolaborasi, dan kepercayaan.',[
      ['Kerja sama','Sepakati tujuan dan peran, bagikan informasi relevan, hormati kontribusi dan bantu hambatan tanpa mengambil alih seluruh tanggung jawab.'],
      ['Menghadapi konflik','Dengarkan sudut pandang pihak terkait, fokus pada fakta dan tujuan bersama, lalu sepakati tindak lanjut. Eskalasi jika masalah tidak dapat diselesaikan dalam kewenangan.']
    ],['Cari solusi bersama, bukan menyalahkan orang.','Jaga komunikasi dan tanggung jawab masing-masing.']),
    t('sosial','Sosial budaya','Menghargai keragaman serta menciptakan lingkungan inklusif.',[
      ['Keberagaman','Perbedaan bahasa, budaya, usia, agama, dan kebiasaan adalah kenyataan sosial. Jangan menilai kemampuan berdasar stereotip atau memaksakan budaya pribadi.'],
      ['Inklusi','Sesuaikan komunikasi dan cara kerja dengan kebutuhan yang nyata. Tanggapi diskriminasi secara konstruktif dan gunakan mekanisme organisasi ketika diperlukan.']
    ],['Pilih respons yang menghormati hak tanpa mengorbankan tujuan kerja.','Bedakan toleransi dengan membiarkan diskriminasi.']),
    t('teknologi','Teknologi informasi dan komunikasi','Bekerja efektif sekaligus menjaga informasi dan etika digital.',[
      ['Adaptasi teknologi','Pelajari alat baru melalui panduan atau pelatihan. Nilai manfaat dan risiko, uji sebelum digunakan untuk pekerjaan penting, lalu bantu kolega belajar.'],
      ['Keamanan dan verifikasi','Jangan menyebarkan data pribadi atau kredensial. Gunakan kanal yang berwenang, periksa sumber informasi, laporkan insiden melalui prosedur, dan gunakan teknologi secara bertanggung jawab.']
    ],['Utamakan keamanan, privasi dan verifikasi.','Jangan membagikan akses hanya karena lebih cepat.']),
    t('profesional','Profesionalisme','Integritas, kualitas, pembagian prioritas, dan akuntabilitas.',[
      ['Prioritas dan mutu','Bedakan urgensi dari dampak penting. Susun prioritas berdasarkan tenggat, risiko, dan manfaat; komunikasikan hambatan sebelum menjadi masalah.'],
      ['Akuntabilitas','Akui kesalahan, perbaiki dalam kewenangan, dokumentasikan dan minta bantuan jika perlu. Tolak tindakan yang melanggar aturan secara sopan dan tegas.']
    ],['Pilih penyelesaian realistis, bukan janji berlebihan.','Evaluasi mutu dan risiko, bukan hanya kecepatan.']),
    t('anti-radikalisme','Anti-radikalisme','Menolak kekerasan, menghormati perbedaan, dan menjaga lingkungan damai.',[
      ['Prinsip dasar','Hormati kebebasan berpendapat dan keyakinan, tetapi tolak pemaksaan, diskriminasi, dan kekerasan. Jangan menilai orang berdasarkan identitas mereka.'],
      ['Tindakan yang tepat','Tangani intimidasi atau ajakan kekerasan melalui mekanisme yang aman dan berwenang. Tidak perlu menyebarkan ulang konten berbahaya. Dialog yang aman dan edukasi kritis membantu mencegah konflik.']
    ],['Bedakan pendapat yang berbeda dari ajakan kekerasan.','Tindak berdasarkan perilaku dan bukti, bukan prasangka.']),
  ],
  psiko: [
    t('pola','Pola angka, huruf, dan gambar','Mengenali aturan berulang dan perubahan bertahap.',[
      ['Pola berulang','Cari siklus yang muncul kembali, misalnya A-B-C-A-B. Hitung posisi dengan membagi panjang siklus.'],
      ['Perubahan','Uji selisih, perkalian, pergantian arah, atau dua pola berselang. Jangan memaksakan kesimpulan pada satu data.']
    ],['Gunakan seluruh contoh.','Lewati sementara jika pola tidak ditemukan.']),
    t('logika','Penalaran logis','Menentukan hubungan dan simpulan dari informasi terbatas.',[
      ['Hubungan objek','Analogi membutuhkan hubungan yang konsisten. Untuk urutan posisi, gambarkan garis atau susunan sederhana.'],
      ['Eliminasi','Hilangkan opsi yang bertentangan langsung dengan premis. Jangan mengasumsikan informasi yang tidak disampaikan.']
    ],['Ubah pernyataan menjadi simbol atau urutan singkat.','Periksa kata semua, sebagian, dan tidak ada.']),
    t('ketelitian','Ketelitian','Pencocokan kode, simbol, dan identifikasi perbedaan.',[
      ['Pencocokan','Bandingkan karakter dalam blok kecil dari kiri ke kanan; perhatikan karakter mirip seperti O/0, I/1, dan B/8.'],
      ['Akurasi dulu','Kerjakan dengan irama tetap. Bila ragu bandingkan ulang bagian yang berbeda, jangan menebak berdasarkan tampilan keseluruhan.']
    ],['Periksa posisi karakter, panjang, dan urutannya.','Jaga konsentrasi, bukan sekadar mengejar waktu.']),
    t('hitung','Kecepatan berhitung','Operasi dasar dan teknik mental yang dapat diverifikasi.',[
      ['Operasi berurutan','Tanda kurung, lalu perkalian/pembagian, kemudian penjumlahan/pengurangan. Operasi setara dikerjakan dari kiri ke kanan.'],
      ['Hitung mental','Pecah angka menjadi puluhan atau ratusan, gunakan pasangan yang mudah, dan cek dengan estimasi.']
    ],['Hafalkan perkalian dasar secara bertahap.','Gunakan estimasi untuk mendeteksi salah hitung.']),
    t('spasial','Visual-spasial','Memahami orientasi, perpindahan, dan hubungan ruang.',[
      ['Arah','Gunakan utara atas, timur kanan, selatan bawah dan barat kiri. Putaran 90° searah jarum jam menggeser arah satu langkah.'],
      ['Transformasi','Pencerminan terhadap sumbu vertikal menukar kiri dan kanan; pencerminan terhadap sumbu horizontal menukar atas dan bawah. Posisi dapat dilacak dengan koordinat.']
    ],['Tandai sumbu atau orientasi awal.','Visualisasikan satu perubahan sebelum perubahan berikutnya.']),
  ],
}
