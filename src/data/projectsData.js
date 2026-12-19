// PROYEK — urutan di sini = urutan tab.
// Setiap proyek: tag, title, meta, summary, stats, process, screenshots, tech, role, note (opsional).
// Screenshot: taruh gambar di public/assets/img/project/, lalu isi "src". src kosong = disembunyikan.
// width & height = ukuran asli gambar (piksel), supaya halaman tidak "melompat" saat gambar dimuat.

export const projectsData = {
  label: { en: "Projects", id: "Proyek" },
  title: { en: "Things I've Worked On", id: "Proyek yang Saya Kerjakan" },

  labels: {
    process: { en: "How It Was Built", id: "Proses Pengerjaan" },
    screenshots: { en: "Inside the App", id: "Tampilan Aplikasi" },
    tech: { en: "Built With", id: "Teknologi" },
    role: { en: "My Role", id: "Peran Saya" },
    expand: { en: "Enlarge", id: "Perbesar" },
    close: { en: "Close", id: "Tutup" },
    scroll: { en: "scroll inside ↕", id: "scroll di dalam ↕" },
    pan: { en: "Swipe ↔ ↕ to read", id: "Geser ↔ ↕ untuk membaca" },
    pick: { en: "Pick a project above to see the details 👆", id: "Pilih salah satu proyek di atas untuk melihat detailnya 👆" }
  },

  list: [
    // ---------- 1: SPK (skripsi) ----------
    {
      id: "spk",
      tabLabel: { en: "SPK Poliklinik", id: "SPK Poliklinik" },
      tag: { en: "Thesis · Healthcare", id: "Skripsi · Kesehatan" },
      title: {
        en: "Decision Support System for Outpatient Clinic Recommendation",
        id: "Sistem Pendukung Keputusan Rekomendasi Poliklinik"
      },
      meta: {
        en: "Thesis Project · Universitas Indraprasta PGRI · 2026",
        id: "Proyek Skripsi · Universitas Indraprasta PGRI · 2026"
      },
      summary: {
        en: "A web-based system that recommends the right outpatient clinic based on an adult patient's symptoms, using the Simple Additive Weighting (SAW) method. Built for RS Bhayangkara Tk. I Pusdokkes Polri.",
        id: "Sistem berbasis web yang merekomendasikan poliklinik tujuan berdasarkan gejala pasien dewasa, menggunakan metode Simple Additive Weighting (SAW). Dibangun untuk RS Bhayangkara Tk. I Pusdokkes Polri."
      },
      stats: [
        { value: 144, en: "symptoms mapped", id: "gejala dipetakan" },
        { value: 15, en: "outpatient clinics", id: "poliklinik" },
        { value: 8, en: "SAW criteria", id: "kriteria SAW" },
        { value: 13, en: "database tables", id: "tabel database" }
      ],
      process: [
        {
          en: "Problem",
          id: "Masalah",
          descEn: "Patients often don't know which clinic fits their symptoms, so registration staff have to guide them case by case.",
          descId: "Pasien sering tidak tahu poli mana yang sesuai gejalanya, sehingga petugas pendaftaran harus mengarahkan satu per satu."
        },
        {
          en: "Domain Input",
          id: "Masukan Ahli",
          descEn: "Built a 144 × 15 symptom-to-clinic weighting matrix, with every weight validated by hospital nursing staff.",
          descId: "Menyusun matriks bobot gejala–poli 144 × 15, dengan setiap bobot divalidasi oleh perawat rumah sakit."
        },
        {
          en: "Design",
          id: "Perancangan",
          descEn: "Modelled the system with UML (use case, activity, sequence, class), an ERD and wireframes.",
          descId: "Memodelkan sistem dengan UML (use case, activity, sequence, class), ERD, dan wireframe."
        },
        {
          en: "Build & Verify",
          id: "Bangun & Uji",
          descEn: "Implemented SAW with 8 criteria, normalised the database, and wrote a script to verify the calculations stay consistent.",
          descId: "Mengimplementasikan SAW dengan 8 kriteria, menormalisasi database, dan membuat skrip untuk memverifikasi konsistensi perhitungan."
        },
        {
          en: "Ethics Review",
          id: "Uji Etik",
          descEn: "Passed a formal research ethics review with the hospital's research and development department.",
          descId: "Lulus uji etik penelitian bersama bagian Diklit rumah sakit."
        }
      ],
      screenshots: [
        {
          src: "/assets/img/project/spk-form.png", width: 860, height: 897,
          en: "Symptom Input",
          id: "Input Gejala",
          captionEn: "Staff enter the complaint location, main and accompanying symptoms, plus five symptom parameters.",
          captionId: "Petugas mengisi lokasi keluhan, gejala utama dan penyerta, serta lima parameter gejala."
        },
        {
          src: "/assets/img/project/spk-ranking.png", width: 860, height: 1122,
          en: "SAW Ranking",
          id: "Ranking SAW",
          captionEn: "All 15 clinics are ranked by preference value (Vi); the top result is highlighted.",
          captionId: "Ke-15 poliklinik diurutkan berdasarkan nilai preferensi (Vi); hasil teratas disorot."
        }
      ],
      tech: ["Python", "FastAPI", "JavaScript", "HTML", "CSS", "MySQL"],
      role: {
        en: "Built it end to end: requirements with hospital staff, SAW method and weighting matrix, system design (UML, ERD, wireframes), development, testing and documentation.",
        id: "Dikerjakan dari awal sampai akhir: kebutuhan bersama staf rumah sakit, metode SAW dan matriks bobot, desain sistem (UML, ERD, wireframe), development, pengujian, dan dokumentasi."
      },
      note: {
        en: "Decision support only: the system never accesses identifiable patient records, and the final clinical decision always stays with hospital staff.",
        id: "Hanya sebagai pendukung keputusan: sistem tidak mengakses rekam medis pasien yang dapat diidentifikasi, dan keputusan klinis akhir tetap di tangan petugas rumah sakit."
      }
    },

    // ---------- 2: myfinaa ----------
    {
      id: "myfinaa",
      tabLabel: { en: "myfinaa", id: "myfinaa" },
      tag: { en: "Personal Product · Finance App", id: "Produk Pribadi · Aplikasi Keuangan" },
      title: {
        en: "myfinaa — a shared finance app for couples",
        id: "myfinaa — aplikasi keuangan bersama untuk pasangan"
      },
      meta: {
        en: "Personal project with my partner · 2026 · in daily use",
        id: "Proyek pribadi bersama partner · 2026 · dipakai setiap hari"
      },
      summary: {
        en: "Our household finances used to live in Excel. Together with my partner we turned them into a web app for two users: shared pay-cycle periods, budgets, savings goals, split bills and installments — installable on our phones.",
        id: "Keuangan rumah tangga kami awalnya dicatat di Excel. Bersama partner, kami mengubahnya menjadi aplikasi web untuk dua user: periode gajian bersama, budget, tujuan tabungan, split bill, dan cicilan — bisa di-install di HP."
      },
      stats: [
        { value: 13, en: "feature modules", id: "modul fitur" },
        { value: 106, en: "API endpoints", id: "endpoint API" },
        { value: 2, en: "daily users", id: "user harian" },
        { value: 2, en: "split-bill modes", id: "mode split bill" }
      ],
      process: [
        {
          en: "Pain Point", id: "Masalah",
          descEn: "Tracking shared spending, savings and installments in Excel took time every month and was easy to get wrong.",
          descId: "Mencatat pengeluaran bersama, tabungan, dan cicilan di Excel memakan waktu setiap bulan dan mudah salah."
        },
        {
          en: "Requirements", id: "Kebutuhan",
          descEn: "Defined the rules together: a 24th–23rd shared period, a 3-period correction window, two split-bill modes and savings goals per wallet.",
          descId: "Menyusun aturan bersama: periode bersama tanggal 24–23, batas koreksi 3 periode, dua mode split bill, dan tujuan tabungan per dompet."
        },
        {
          en: "Design Feedback", id: "Masukan Desain",
          descEn: "Reviewed screens and flows from a daily user's point of view — what should be quick to input and what should be visible at a glance.",
          descId: "Meninjau tampilan dan alur dari sudut pandang pengguna harian — apa yang harus cepat diinput dan apa yang harus langsung terlihat."
        },
        {
          en: "Testing", id: "Pengujian",
          descEn: "Tested features with dummy data, reported bugs, then moved our real transactions from Excel into the app.",
          descId: "Menguji fitur dengan data dummy, melaporkan bug, lalu memindahkan transaksi asli dari Excel ke aplikasi."
        },
        {
          en: "Daily Use", id: "Dipakai Harian",
          descEn: "Using it every day as the main user and feeding improvements back into the next release.",
          descId: "Memakainya setiap hari sebagai user utama dan memberi masukan perbaikan untuk rilis berikutnya."
        }
      ],
      // Screenshot memakai data DUMMY (bertanda [DEMO]) dari environment development
      screenshots: [
        {
          src: "/assets/img/project/myfinaa-overview.jpg", width: 1100, height: 1706,
          en: "Overview", id: "Ringkasan",
          captionEn: "Safe-to-spend today, items that need attention, our money together and trend charts.",
          captionId: "Batas aman belanja hari ini, hal yang perlu perhatian, uang kita berdua, dan grafik tren."
        },
        {
          src: "/assets/img/project/myfinaa-transactions.jpg", width: 1100, height: 1078,
          en: "Income & Expense", id: "Pemasukan & Pengeluaran",
          captionEn: "Recurring items to confirm, split bills between us, and transactions in list or table view.",
          captionId: "Transaksi berulang untuk dikonfirmasi, split bill berdua, dan transaksi dalam tampilan list atau tabel."
        },
        {
          src: "/assets/img/project/myfinaa-budget.jpg", width: 1100, height: 2237,
          en: "Budget & Expense Cap", id: "Budget & Batas Belanja",
          captionEn: "Plan vs actual per period, how the expense cap is calculated, and budget vs actual by category.",
          captionId: "Rencana vs realisasi per periode, cara batas belanja dihitung, dan budget vs actual per kategori."
        },
        {
          src: "/assets/img/project/myfinaa-installments.jpg", width: 1100, height: 749,
          en: "Installments", id: "Cicilan",
          captionEn: "PayLater and loan contracts with their payment schedule and remaining debt.",
          captionId: "Kontrak PayLater dan pinjaman lengkap dengan jadwal bayar dan sisa utang."
        },
        {
          src: "/assets/img/project/myfinaa-goals.jpg", width: 1100, height: 889,
          en: "Savings Goals", id: "Tujuan Tabungan",
          captionEn: "Personal and joint goals with progress, monthly amount needed and the wallet where the money is kept.",
          captionId: "Tujuan tabungan pribadi dan bersama, lengkap dengan progres, setoran bulanan, dan dompet penyimpanannya."
        },
        {
          src: "/assets/img/project/myfinaa-paylater.jpg", width: 1100, height: 2066,
          en: "PayLater Advisor", id: "PayLater Advisor",
          captionEn: "What-if check before taking a new installment: safe limit, interest and month-by-month impact.",
          captionId: "Simulasi sebelum mengambil cicilan baru: batas aman, bunga, dan dampaknya per bulan."
        }
      ],
      tech: ["React", "Tailwind", "FastAPI", "MongoDB", "PWA"],
      role: {
        en: "Co-owner and main user: requirements and business rules, UI/UX feedback, testing and bug reports, and continuous feedback from daily use. Development was done mostly by my partner.",
        id: "Co-owner dan user utama: kebutuhan dan aturan bisnis, masukan UI/UX, pengujian dan laporan bug, serta masukan berkelanjutan dari pemakaian harian. Development sebagian besar dikerjakan oleh partner saya."
      }
    }
  ]
};
