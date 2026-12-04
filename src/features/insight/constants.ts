export interface InsightArticle {
  slug?: string;
  image: string;
  alt: string;
  category: string;
  title: string;
  excerpt: string;
  subtitle?: string;
  quote?: string;
  introduction?: string[];
  sections?: {
    heading: string;
    paragraphs: string[];
    bullets?: { title: string; text: string }[];
    subsections?: { heading: string; paragraphs: string[] }[];
  }[];
  callToAction?: { heading: string; text: string };
}

export const INSIGHT_ARTICLES: InsightArticle[] = [
  {
    slug: 'beyond-business-dampak-nyata-artha',
    image: '/assets/images/insight-artha-esg.webp',
    alt: 'Tangan memegang bibit tanaman sebagai simbol keberlanjutan',
    category: 'ARTHA COMPANY • ESG',
    title: 'Beyond Business: Ketika Sukses Itu Gak Cuma Soal Cuan, Tapi Juga Tentang Dampak Nyata Buat Sekitar!',
    excerpt: 'Komitmen ESG, Pemberdayaan Komunitas, dan Tata Kelola Berkelanjutan Artha Company',
    subtitle: 'Komitmen ESG, Pemberdayaan Komunitas, dan Tata Kelola Berkelanjutan Artha Company',
    quote: 'Keberlanjutan bukanlah program tahunan yang terpisah dari bisnis—melainkan cara kami menjalankan operasional setiap hari dengan penuh tanggung jawab.',
    introduction: [
      'Generasi profesional dan mitra bisnis masa kini memiliki cara pandang baru dalam menilai reputasi sebuah korporasi. Keberhasilan perusahaan tidak lagi hanya diukur dari seberapa besar angka pertumbuhan pendapatan di laporan keuangan, melainkan juga dari pertanyaan mendasar: “Dampak positif apa yang ditinggalkan perusahaan ini bagi lingkungan dan masyarakat di sekitarnya?”',
      'Di Artha Company, filosofi “Beyond Business” kami terjemahkan secara konkret ke dalam kerangka kerja Environmental, Social, and Governance (ESG) yang mengikat seluruh anak perusahaan.',
    ],
    sections: [
      {
        heading: 'Environmental: Menjaga Alam di Setiap Titik Operasional',
        paragraphs: [
          'Sebagai perusahaan yang aktif di sektor logistik maritim, perdagangan komoditas, dan energi, kami menyadari tanggung jawab besar kami terhadap kelestarian lingkungan. Di area pelabuhan dan pergudangan, kami menerapkan prosedur pengendalian debu dan pencegahan tumpahan kargo secara ketat. Di jalur transportasi darat, optimalisasi rute berbasis digital membantu menekan konsumsi bahan bakar dan emisi karbon, melengkapi inisiatif co-firing biomassa yang dijalankan oleh lini energi kami.',
        ],
      },
      {
        heading: 'Social: Tumbuh Bersama Masyarakat dan Mitra Lokal',
        paragraphs: [
          'Keberadaan fasilitas operasional Artha di berbagai wilayah Indonesia harus membawa manfaat langsung bagi warga sekitar. Melalui program pemberdayaan komunitas, kami aktif menyelenggarakan pelatihan keterampilan kerja maritim dan logistik, dukungan pendidikan bagi anak-anak di wilayah pesisir dan sentra pertanian, serta kemitraan langsung yang meningkatkan kesejahteraan petani lokal.',
        ],
      },
      {
        heading: 'Governance: Integritas sebagai Fondasi Kepercayaan',
        paragraphs: [
          'Seluruh komitmen lingkungan dan sosial tersebut berdiri di atas tata kelola perusahaan yang bersih dan berintegritas. Penerapan kode etik bisnis, kebijakan zero tolerance terhadap praktik gratifikasi, serta pengawasan audit internal yang independen memastikan Artha Company terus tumbuh sebagai institusi bisnis yang terpercaya bagi generasi kini dan mendatang.',
        ],
      },
    ],
  },
  {
    slug: 'sinergi-lintas-sektor-artha',
    image: '/assets/images/insight-artha-collaboration.webp',
    alt: 'Gudang logistik dengan rak dan paket siap distribusi',
    category: 'ARTHA COMPANY • SINERGI BISNIS',
    title: 'The Ultimate Collab: Kenapa Bisnis Zaman Now Gak Bisa Jalan Sendiri-Sendiri? (POV: Artha Era)',
    excerpt: 'Sinergi Lintas Sektor Artha Company dalam Membangun Ekosistem Bisnis Berkelanjutan',
    subtitle: 'Sinergi Lintas Sektor Artha Company dalam Membangun Ekosistem Bisnis Berkelanjutan',
    quote: 'Kolaborasi bukan sekadar tren sesaat—di Artha, menyatukan logistik, komoditas, energi, dan teknologi adalah fondasi untuk menciptakan nilai tambah jangka panjang bagi setiap mitra.',
    introduction: [
      'Kita semua tahu bahwa kolaborasi adalah kunci utama untuk bertahan di era perubahan cepat. Namun dalam dunia korporat dan industri skala besar, konsep “The Ultimate Collab” memiliki makna yang jauh lebih dalam daripada sekadar proyek bersama. Ketika rantai pasok global menghadapi fluktuasi harga energi, perubahan regulasi ekspor-impor, serta tuntutan kecepatan distribusi, model bisnis yang berjalan dalam sekat-sekat terpisah (silo) akan mudah kehilangan daya saing.',
      'Di Artha Company, kami merancang arsitektur bisnis yang menghubungkan sektor-sektor vital perekonomian Indonesia ke dalam satu ekosistem yang saling menguatkan. Alih-alih membiarkan tiap unit usaha berjalan sendiri dan menghadapi tantangan pasar secara terpisah, kami mengintegrasikan kapabilitas lintas sektor menjadi satu kesatuan solusi yang utuh bagi klien maupun mitra strategis.',
    ],
    sections: [
      {
        heading: 'Mengapa Pendekatan Ekosistem Menjadi Kebutuhan Utama Industri?',
        paragraphs: [
          'Perusahaan modern tidak lagi sekadar mencari vendor penyedia jasa yang bekerja secara parsial. Mitra bisnis membutuhkan kepastian bahwa seluruh tahapan operasional—dari hulu ke hilir—terhubung dengan mulus. Tanpa sinergi antar-sektor, perusahaan berisiko menghadapi tiga hambatan utama:',
        ],
        bullets: [
          { title: 'Inefisiensi Biaya dan Waktu', text: 'Koordinasi dengan terlalu banyak pihak ketiga sering kali memicu keterlambatan komunikasi dan pembengkakan biaya operasional.' },
          { title: 'Minimnya Visibilitas Rantai Pasok', text: 'Data yang tersebar di berbagai penyedia layanan menyulitkan manajemen dalam memantau progres distribusi dan mengambil keputusan cepat.' },
          { title: 'Kerentanan terhadap Disrupsi', text: 'Ketergantungan pada sistem yang terpisah membuat rantai pasok rentan terhenti ketika terjadi kendala di satu titik operasional.' },
        ],
      },
      {
        heading: 'Empat Pilar Sinergi di Artha Company',
        paragraphs: ['Kekuatan utama ekosistem Artha terletak pada keterhubungan alami antar-lini bisnis yang saling menopang:'],
        subsections: [
          {
            heading: '1. Komoditas sebagai Sumber Nilai',
            paragraphs: ['Pengelolaan dan perdagangan komoditas unggulan membutuhkan kepastian pasokan serta standar kualitas yang konsisten. Dengan dukungan jaringan yang solid dari hulu ke hilir, kami memastikan ketersediaan sumber daya yang andal bagi kebutuhan industri.'],
          },
          {
            heading: '2. Energi sebagai Penggerak Operasional',
            paragraphs: ['Ketersediaan dan pengelolaan energi merupakan tulang punggung setiap aktivitas industri. Sektor energi di dalam perusahaan memastikan roda operasional dan distribusi berjalan stabil, efisien, serta adaptif terhadap arah transisi energi masa depan.'],
          },
          {
            heading: '3. Logistik sebagai Urat Nadi Distribusi',
            paragraphs: ['Melalui layanan logistik dan freight forwarding terintegrasi, pergerakan komoditas maupun kargo proyek dapat menjangkau pasar domestik hingga internasional dengan tepat waktu, aman, dan biaya yang terukur.'],
          },
          {
            heading: '4. Teknologi sebagai Katalisator Efisiensi',
            paragraphs: ['Transformasi digital menyatukan seluruh lini operasional dalam satu alur informasi yang transparan. Teknologi mempercepat pelacakan, menyederhanakan proses administrasi, serta meminimalkan hambatan birokrasi maupun human error.'],
          },
        ],
      },
      {
        heading: 'Nilai Tambah Nyata bagi Mitra Bisnis',
        paragraphs: [
          'Sinergi end-to-end yang dibangun di bawah naungan Artha Company menghadirkan kemudahan strategis bagi para mitra. Klien tidak lagi perlu mengelola banyak titik kontak yang terpisah untuk menjalankan operasional bisnisnya—mulai dari pengadaan komoditas, dukungan energi, pengiriman lintas wilayah, hingga pemantauan berbasis teknologi, semuanya terorkestrasi dalam satu ekosistem yang terpercaya.',
          'Di tengah dinamika ekonomi yang menuntut ketangguhan dan kelincahan (agility), kolaborasi lintas sektor bukan lagi sekadar pilihan strategi, melainkan keharusan. Melalui semangat Artha Era, kami terus membuka ruang kolaborasi untuk mempercepat pertumbuhan bisnis hari ini sekaligus membangun fondasi keberlanjutan di masa depan.',
        ],
      },
    ],
    callToAction: {
      heading: 'Tertarik menjajaki peluang sinergi dan kolaborasi bisnis bersama ekosistem Artha Company?',
      text: 'Hubungi tim kami untuk berdiskusi mengenai solusi terintegrasi yang sesuai dengan kebutuhan operasional perusahaan Anda.',
    },
  },
  {
    slug: 'rempah-nusantara-pasar-internasional',
    image: '/assets/images/insight-veddira-spices.webp',
    alt: 'Aneka rempah Nusantara di atas meja kayu putih',
    category: 'VEDDIRA • REMPAH & KIMIA INDUSTRI',
    title: 'Lokal Tapi Go Global! Spill Rahasia Rempah Nusantara Bisa Seliweran di Pasar Internasional.',
    excerpt: 'Standardisasi Mutu Rempah Ekspor dan Rantai Pasok Bahan Kimia Industri PT. Veddira Excellent Indonesia',
    subtitle: 'Standardisasi Mutu Rempah Ekspor dan Rantai Pasok Bahan Kimia Industri PT. Veddira Excellent Indonesia',
    quote: 'Kekayaan alam Nusantara hanya akan bernilai maksimal di pasar global ketika dipadukan dengan standar pengujian, pengemasan, dan ketertelusuran kelas dunia.',
    introduction: [
      'Sejak berabad-abad lalu, kepulauan Nusantara dikenal sebagai pusat rempah terbaik dunia—mulai dari lada, pala, cengkeh, kayu manis, hingga vanila. Namun di era perdagangan modern saat ini, memiliki komoditas alam yang unggul saja belum cukup untuk menembus rantai pasok perusahaan makanan, farmasi, dan manufaktur multinasional. Pembeli global menerapkan parameter audit yang sangat ketat terkait kadar air, kebersihan mikrobiologi, bebas residu berbahaya, hingga ketertelusuran asal-usul panen (traceability).',
      'PT. Veddira Excellent Indonesia hadir sebagai jembatan strategis yang membawa hasil bumi terbaik petani lokal naik kelas menuju standar pasar internasional, sekaligus memperkuat pasokan bahan kimia industri esensial bagi pabrik-pabrik di dalam negeri.',
    ],
    sections: [
      {
        heading: 'Kemitraan Hulu yang Tertelusur dan Berkelanjutan',
        paragraphs: [
          'Rahasia utama konsistensi kualitas rempah ekspor terletak pada proses penanganan sejak hari pertama panen. Tim agronomi dan pengadaan PT. Veddira Excellent Indonesia bekerja langsung bersama kelompok tani dan pengepul daerah untuk menerapkan standar pengeringan, sortasi ukuran, serta penyimpanan higienis. Dengan mengurangi rantai perantara yang terlalu panjang, kualitas bahan baku tetap terjaga sekaligus memberikan nilai ekonomi yang lebih adil bagi petani lokal.',
          'Setiap batch produk yang masuk ke fasilitas pengolahan kami menjalani pemeriksaan kadar air dan kemurnian sebelum dikemas menggunakan material pelindung khusus ekspor agar aroma dan kualitasnya tidak berubah selama pelayaran lintas benua.',
        ],
      },
      {
        heading: 'Distribusi Bahan Kimia Industri dengan Standar Kepatuhan Penuh',
        paragraphs: [
          'Selain komoditas agribisnis, PT. Veddira Excellent Indonesia juga memegang peran vital dalam penyediaan bahan kimia industri bersertifikat untuk mendukung sektor pengolahan air, tekstil, pangan, dan manufaktur umum. Seluruh produk kimia yang kami distribusikan dilengkapi dengan Certificate of Analysis (COA) serta Material Safety Data Sheet (MSDS) yang terverifikasi, didukung sistem penyimpanan dan pengiriman yang mematuhi regulasi keselamatan bahan berbahaya secara ketat.',
        ],
      },
    ],
  },
  {
    slug: 'transformasi-digital-erp-artenu',
    image: '/assets/images/insight-artenu-erp.webp',
    alt: 'Dasbor operasional digital pada layar laptop',
    category: 'ARTENU • TRANSFORMASI DIGITAL',
    title: 'Good Bye Sistem Manual yang Ribet! Saatnya Beralih ke Digital Biar Kerja Makin Smart, Gak Pake Drama!',
    excerpt: 'Transformasi Digital dan Implementasi Sistem ERP Terintegrasi Bersama Artenu',
    subtitle: 'Transformasi Digital dan Implementasi Sistem ERP Terintegrasi Bersama Artenu',
    quote: 'Teknologi terbaik bukanlah yang paling rumit, melainkan sistem yang mampu menyederhanakan kompleksitas lapangan menjadi satu layar keputusan yang jernih.',
    introduction: [
      'Masihkah operasional bisnis harus bergantung pada puluhan file spreadsheet terpisah, tumpukan dokumen fisik yang rawan terselip, dan laporan mingguan yang baru selesai ketika momentum pasar sudah lewat? Di era bisnis modern, hambatan terbesar perusahaan sering kali bukan berasal dari kompetitor di luar, melainkan dari sistem internal yang lambat dan tidak saling terhubung.',
      'Menjawab kebutuhan tersebut, PT. Artha Teknologi Nusantara (Artenu) hadir sebagai motor penggerak transformasi digital di dalam ekosistem Artha Company maupun bagi mitra korporat eksternal. Misi kami sederhana: menggantikan proses manual yang rumit dengan arsitektur digital yang cerdas, intuitif, dan bebas drama.',
    ],
    sections: [
      {
        heading: 'Menyatukan Data Lapangan dan Keputusan Eksekutif',
        paragraphs: [
          'Tantangan utama perusahaan multi-sektor adalah perbedaan alur kerja antara tim lapangan—seperti petugas pelabuhan, pengawas gudang, dan kru armada—dengan tim keuangan serta manajemen di kantor pusat. Artenu merancang sistem Enterprise Resource Planning (ERP) terintegrasi yang menjembatani kedua dunia tersebut secara otomatis.',
          'Ketika status bongkar muat kargo atau penerimaan barang di gudang diperbarui melalui perangkat seluler di lapangan, data tersebut langsung tersinkronisasi dengan modul penagihan, manajemen inventori, hingga dasbor kinerja eksekutif secara real-time. Pimpinan perusahaan dapat memantau arus kas, tingkat utilisasi armada, dan margin setiap proyek dalam hitungan detik.',
        ],
      },
      {
        heading: 'Keamanan Data dan Skalabilitas Masa Depan',
        paragraphs: [
          'Selain kecepatan, Artenu menempatkan keamanan siber dan keandalan sistem sebagai prioritas utama. Dengan dukungan pencadangan data berlapis (cloud redundancy) serta antarmuka pengguna (UI/UX) yang dirancang ramah bagi pengguna lintas generasi, adopsi teknologi di seluruh lini perusahaan berjalan mulus dan produktif.',
        ],
      },
    ],
  },
];
