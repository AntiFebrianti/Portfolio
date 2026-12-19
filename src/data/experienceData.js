export const experienceData = {
  label: { en: "Career Path", id: "Perjalanan Karier" },
  title: { en: "Work Experience", id: "Pengalaman Kerja" },

  // Promosi di perusahaan yang sama: tambah entri baru dengan nama company
  // PERSIS sama, lalu isi end_date jabatan lama. Hanya 1 entri boleh end_date "".
  jobs: [
    {
      id: 1,
      role: { en: "Administration Staff", id: "Staf Administrasi" },
      company: "RS Bhayangkara Tk. I Pusdokkes Polri",
      location: "Jakarta · On-site",
      start_date: "2018-06",
      end_date: "",
      points: [
        {
          en: "Register outpatients, verify their data and enter it into the hospital system.",
          id: "Mendaftarkan pasien rawat jalan, memverifikasi data, dan menginputnya ke sistem rumah sakit."
        },
        {
          en: "Manage medical records, referral letters and incoming/outgoing documents according to regulations.",
          id: "Mengelola rekam medis, surat rujukan, serta dokumen masuk/keluar sesuai regulasi."
        },
        {
          en: "Compile daily, monthly and annual reports on patient numbers, finances and operations.",
          id: "Menyusun laporan harian, bulanan, dan tahunan terkait jumlah pasien, keuangan, dan operasional."
        },
        {
          en: "Resolve administrative issues such as data discrepancies, billing disputes and insurance claims.",
          id: "Menyelesaikan masalah administrasi seperti selisih data, sengketa tagihan, dan klaim asuransi."
        },
        {
          en: "Prepare duty and leave schedules, and materials for monthly evaluation meetings.",
          id: "Menyiapkan jadwal dinas dan cuti, serta materi rapat evaluasi bulanan."
        }
      ]
    },
    {
      id: 2,
      role: { en: "Sales Marketing", id: "Sales Marketing" },
      company: "PT Pesona Amaranthine",
      location: "Jakarta · On-site",
      start_date: "2017-12",
      end_date: "2018-01",
      points: [
        {
          en: "Advised customers on skincare and makeup products and met monthly sales targets.",
          id: "Memberi saran produk skincare dan makeup kepada pelanggan serta mencapai target penjualan bulanan."
        }
      ]
    },
    {
      id: 3,
      role: { en: "Sales Marketing", id: "Sales Marketing" },
      company: "PT Artha Sentra Oto",
      location: "Jakarta · On-site",
      start_date: "2017-08",
      end_date: "2017-09",
      points: [
        {
          en: "Presented product specifications and financing options and met monthly sales targets.",
          id: "Mempresentasikan spesifikasi produk dan opsi pembiayaan serta mencapai target penjualan bulanan."
        }
      ]
    }
  ],

  educationTitle: { en: "Education", id: "Pendidikan" },
  education: [
    {
      degree: { en: "Bachelor of Informatics Engineering (S.Kom)", id: "S1 Teknik Informatika (S.Kom)" },
      school: "Universitas Indraprasta PGRI",
      period: "2022 – 2026",
      extra: { en: "GPA 3.71 / 4.00", id: "IPK 3,71 / 4,00" }
    },
    {
      degree: { en: "Office Administration", id: "Administrasi Perkantoran" },
      school: "SMK Negeri 22 Jakarta",
      period: "2014 – 2017",
      extra: null
    },
    {
      degree: { en: "English Language Course", id: "Kursus Bahasa Inggris" },
      school: "Golden English, Jakarta",
      period: "2024",
      extra: null
    }
  ]
};
