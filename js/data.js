/**
 * =========================================================================
 * PUSAT DATA PORTOFOLIO — EDIT NAMA & BIODATA KAMU DI SINI!
 * =========================================================================
 * PENTING:
 * Ubah teks di dalam tanda kutip "..." di bawah ini, lalu tekan Ctrl + S.
 * Jangan hapus tanda kutip (") atau koma (,) di akhir baris.
 */

const PORTFOLIO_DATA = {
  profile: {
    // 1. GANTI NAMA LENGKAP KAMU DI BARIS INI:
    fullName: "SATRIA PUTRA ANUGRAH",

    // 2. GANTI PERAN, LOKASI, DAN KONTAK KAMU:
    heroWord: "PORTOFOLIO",
    role: "Full-Stack Web Developer",
    location: "Jawa Barat, Indonesia",
    shortHandle: "portfolio.dev",
    email: "putraanugrahsatria735@gmail.com",
    whatsappNumber: "621224496252", // Format internasional tanpa +
    githubUrl: "https://github.com/SATZZ-09",

    // 3. DUA FOTO RESMI YANG SUDAH TERPASANG DI FOLDER assets/
    photos: {
      heroPrimary: "assets/foto-biru.jpg",   // Foto seragam biru (editorial)
      heroSecondary: "assets/foto-putih.jpg" // Foto seragam putih (ramah & tersenyum)
    },

    // 4. RINGKASAN DIRI (TAMPIL DI HALAMAN TENTANG SAYA)
    headline: "Membangun aplikasi web yang cepat, bersih, dan langsung memecahkan masalah nyata.",
    bio: "Saya berfokus merancang dan mengembangkan aplikasi web fungsional dengan antarmuka terang yang bersih, navigasi intuitif, serta backend yang rapi dan aman. Terbiasa mengerjakan proyek secara iteratif mulai dari prototipe cepat, pengujian bersama pengguna langsung, hingga deployment siap pakai.",

    principles: [
      {
        title: "Antarmuka Bersih & Intuitif",
        desc: "Mengutamakan desain terang yang mudah dibaca, penempatan tombol yang nyaman, dan responsif di layar ponsel."
      },
      {
        title: "Solusi Nyata & Terukur",
        desc: "Fokus pada fitur yang benar-benar dipakai pengguna sehari-hari, seperti otomatisasi laporan dan pencatatan data."
      },
      {
        title: "Keamanan & Stabilitas Data",
        desc: "Memperhatikan konsistensi database, pengelolaan akses peran (admin/user), serta proteksi sistem web."
      }
    ],

    stats: [
      { value: "3+", label: "Aplikasi Live" },
      { value: "Full-Stack", label: "Python & UI" },
      { value: "PWA", label: "Mobile Ready" },
      { value: "100%", label: "User Focused" }
    ]
  },

  skillGroups: [
    {
      group: "Frontend & UI",
      items: [
        {
          name: "HTML5 & CSS3",
          level: "Mahir",
          usage: "Membangun struktur halaman semantik, animasi modern, dan tata letak responsif yang rapi di semua ukuran layar."
        },
        {
          name: "Tailwind CSS",
          level: "Mahir",
          usage: "Merancang antarmuka modern bertema terang yang konsisten, cepat dikustomisasi, dan ringan."
        },
        {
          name: "JavaScript",
          level: "Menengah-Mahir",
          usage: "Mengelola interaktivitas halaman, grafik data, filter dinamis, hingga fitur Progressive Web App (Service Worker)."
        },
        {
          name: "PWA",
          level: "Menengah",
          usage: "Menjadikan aplikasi web bisa diinstal layaknya aplikasi mobile melalui manifest.json dan caching offline."
        }
      ]
    },
    {
      group: "Backend & Database",
      items: [
        {
          name: "Python",
          level: "Mahir",
          usage: "Bahasa utama untuk logika server, pengolahan data spreadsheet otomatis, dan pengembangan web."
        },
        {
          name: "Flask",
          level: "Mahir",
          usage: "Framework utama untuk membangun aplikasi web multi-pengguna, autentikasi, dan panel administrasi."
        },
        {
          name: "SQLite & SQLAlchemy",
          level: "Menengah-Mahir",
          usage: "Pengelolaan basis data relasional, pencatatan transaksi bersamaan (concurrent logging), dan integritas saldo."
        },
        {
          name: "OpenPyXL",
          level: "Menengah",
          usage: "Otomatisasi impor dan ekspor laporan keuangan/data siswa langsung ke format Microsoft Excel (.xlsx)."
        }
      ]
    },
    {
      group: "Deployment & Workflow",
      items: [
        {
          name: "GitHub Pages",
          level: "Mahir",
          usage: "Hosting cepat untuk website portofolio, halaman statis, serta kolaborasi tim berbasis Git."
        },
        {
          name: "PythonAnywhere",
          level: "Mahir",
          usage: "Deployment aplikasi full-stack Python Flask ke produksi agar dapat diakses langsung oleh pengguna."
        }
      ]
    }
  ],

  projects: [
    {
      id: "nero-webapp",
      title: "Nero WebApp — Sistem Tabungan Siswa",
      category: "Full-Stack",
      year: "2026",
      role: "Full-Stack Developer",
      accentGradient: "linear-gradient(135deg, #141E38 0%, #3B6CB7 100%)",
      shortDesc: "Aplikasi Progressive Web App (PWA) berbasis Flask & SQLite untuk administrasi tabungan siswa lengkap dengan grafik kelas dan ekspor Excel.",
      challenge: "Pencatatan tabungan siswa secara manual rentan terjadi selisih hitung, sulit dipantau secara real-time oleh wali kelas, dan memakan waktu lama saat rekapitulasi akhir semester.",
      solution: "Membangun aplikasi web progresif (PWA) yang dapat diakses cepat dari ponsel maupun laptop, dengan pemisahan hak akses wali kelas dan admin, pencatatan transaksi simultan yang aman, serta ekspor-impor otomatis ke Excel.",
      highlights: [
        "Visualisasi grafik saldo per kelas secara otomatis dan mudah dipantau.",
        "Fitur impor & ekspor data langsung ke file Excel (.xlsx) menggunakan OpenPyXL.",
        "Mendukung instalasi di perangkat seluler layaknya aplikasi native (PWA).",
        "Pengelolaan database bersamaan agar pencatatan oleh beberapa petugas tetap akurat."
      ],
      techStack: ["Python", "Flask", "SQLite & SQLAlchemy", "Tailwind CSS", "OpenPyXL", "PWA", "PythonAnywhere"],
      screenshot: "assets/nero-webapp.png",
      demoUrl: "", // sengaja dikosongkan: hanya tampil tangkapan layar
      repoUrl: "#"
    },
    {
      id: "sakuku-v4",
      title: "Sakuku v4 — Multi-User Balance Tracker",
      category: "Web App",
      year: "2026",
      role: "Creator & Developer",
      accentGradient: "linear-gradient(135deg, #2563EB 0%, #5B8FD9 100%)",
      shortDesc: "Aplikasi pencatatan saldo multi-pengguna dengan panel khusus admin dan user, tema terang kustom, serta perlindungan keamanan bot.",
      challenge: "Pengguna membutuhkan aplikasi pengelola saldo pribadi yang ringan tanpa tampilan yang membingungkan, sementara administrator memerlukan kontrol akun dan perlindungan dari akses otomatis.",
      solution: "Merancang sistem berbasis Flask dengan panel terpisah antara pengguna dan admin, antarmuka bersih yang berfokus pada kemudahan klik, serta lapisan keamanan tambahan untuk mencegah aktivitas bot.",
      highlights: [
        "Pemisahan dashboard User dan Admin dengan kontrol manajemen yang jelas.",
        "Antarmuka tema terang kustom yang nyaman digunakan dalam waktu lama.",
        "Proteksi keamanan sistem terhadap akses bot dan validasi formulir ketat.",
        "Di-deploy langsung secara online untuk pengujian pengguna nyata."
      ],
      techStack: ["Python", "Flask", "HTML5 & CSS3", "JavaScript", "SQLite & SQLAlchemy", "PythonAnywhere"],
      screenshot: "assets/sakuku.png",
      demoUrl: "", // sengaja dikosongkan: hanya tampil tangkapan layar
      repoUrl: "#"
    },
    {
      id: "ecopoint-bank-sampah",
      title: "EcoPoint & Bank Sampah Dashboard",
      category: "Kolaborasi Tim",
      year: "2026",
      role: "Frontend & Web Developer (Tim)",
      accentGradient: "linear-gradient(135deg, #1E3A5F 0%, #60A5FA 100%)",
      shortDesc: "Platform web kolaboratif dengan dashboard analitik, modul bank sampah, dan pemantauan partisipasi program 3R (Reduce, Reuse, Recycle).",
      challenge: "Kurangnya media digital yang interaktif untuk memantau kontribusi pengumpulan sampah terpilah dan mengapresiasi partisipasi warga/siswa dalam program 3R.",
      solution: "Bekerja sama dalam tim pengembangan web untuk membangun antarmuka dashboard analitik EcoPoint yang menampilkan metrik partisipasi 3R secara visual dan dipublikasikan melalui GitHub Pages.",
      highlights: [
        "Dashboard metrik partisipasi 3R yang informatif dan mudah dipahami.",
        "Modul pencatatan Bank Sampah terintegrasi dengan sistem poin (EcoPoint).",
        "Pengembangan kolaboratif menggunakan alur kerja Git dan deployment GitHub Pages."
      ],
      techStack: ["HTML5 & CSS3", "Tailwind CSS", "JavaScript", "GitHub Pages"],
      screenshot: "assets/nusa-eco.png",
      demoUrl: "https://rdhnfrzi.github.io/NusaEco/",
      repoUrl: "#"
    }
  ],

  experiences: [
    {
      period: "2025 — 2026",
      role: "Full-Stack Web App Developer (Proyek Mandiri)",
      organization: "Pengembangan Sistem Web Sekolah & Personal",
      summary: "Merancang, membangun, dan men-deploy aplikasi web nyata menggunakan ekosistem Python Flask dan Tailwind CSS.",
      details: [
        "Mengembangkan aplikasi tabungan siswa berbasis PWA (Nero WebApp) dan sistem pencatatan saldo multi-user (Sakuku v4).",
        "Melakukan iterasi desain antarmuka berdasarkan masukan langsung dari pengguna dan guru pembimbing.",
        "Mengelola deployment produksi di PythonAnywhere serta menjaga kestabilan database SQLite."
      ],
      tags: ["Python", "Flask", "PWA", "UI/UX"]
    },
    {
      period: "2026",
      role: "Web Developer — Proyek Kolaborasi Tim",
      organization: "Pengembangan Web Bank Sampah & EcoPoint",
      summary: "Berkolaborasi dalam tim untuk merancang dashboard analitik lingkungan dan memublikasikannya secara daring.",
      details: [
        "Membangun halaman analitik dashboard serta modul pencatatan Bank Sampah dan EcoPoint.",
        "Menerapkan prinsip tata letak responsif agar nyaman dibuka dari perangkat mobile.",
        "Mengonfigurasi hosting proyek statis melalui GitHub Pages dengan bimbingan teknis mentor."
      ],
      tags: ["Kolaborasi Tim", "Dashboard", "GitHub Pages"]
    },
    {
      period: "2025 — 2026",
      role: "Pengelolaan Data Digital & Otomatisasi Dokumen",
      organization: "Kegiatan Akademik & Administrasi Digital",
      summary: "Mengolah data nilai terstruktur, pemeringkatan otomatis, serta alur evaluasi digital yang rapi dan akurat.",
      details: [
        "Menyusun format rekapitulasi data dan tabel laporan PDF yang presisi serta bebas kesalahan hitung.",
        "Merancang alur kerja formulir ujian daring dengan pengaturan waktu yang terkontrol.",
        "Membiasakan validasi akurasi data berlapis sebelum laporan dipublikasikan."
      ],
      tags: ["Manajemen Data", "Excel/PDF", "Detail-Oriented"]
    }
  ],

  // SERTIFIKAT — simpan foto (.jpg/.png) di folder assets/sertifikat/,
  // lalu salin satu blok { ... } di bawah ini untuk menambah sertifikat baru.
  certificates: [
    {
      id: "web-design-techno-versary",
      title: "Web Design Competition",
      issuer: "HIMA-TI FKOM Universitas Kuningan — Techno Versary Vol. II",
      category: "Lomba",
      date: "Desember 2026",
      achievement: "Participant",
      description: "Partisipasi lomba Web Design bertema \"EcoDigital for Environment\" yang diselenggarakan oleh Himpunan Mahasiswa Teknik Informatika, Fakultas Ilmu Komputer, Universitas Kuningan.",
      credentialId: "031/PAN-TV/HIMATI-FKOM/XII/2026",
      image: "assets/sertifikat/web-design-techno-versary.jpg",
      file: "assets/sertifikat/web-design-techno-versary.pdf" // opsional, boleh dikosongkan ""
    }
  ],

  quickTopics: [
    {
      label: "Diskusi Proyek Web",
      template: "Halo! Saya tertarik untuk berdiskusi mengenai pembuatan aplikasi web atau kolaborasi proyek digital bersama kamu."
    },
    {
      label: "Kolaborasi Tim",
      template: "Halo! Kami sedang mengerjakan proyek web dan ingin mengajak kamu berkolaborasi di bagian Frontend / Full-Stack."
    },
    {
      label: "Tanya Seputar Portofolio",
      template: "Halo! Saya baru saja melihat portofolio digitalmu dan ingin bertanya lebih lanjut mengenai salah satu proyek yang kamu buat."
    }
  ]
};
