// PROYEK UNGGULAN: SKRIPSI SPK POLIKLINIK
export const projectData = {
  label: { en: "Featured Project", id: "Proyek Unggulan" },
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

  // Angka-angka (animasi menghitung naik)
  stats: [
    { value: 144, en: "symptoms mapped", id: "gejala dipetakan" },
    { value: 15, en: "outpatient clinics", id: "poliklinik" },
    { value: 8, en: "SAW criteria", id: "kriteria SAW" },
    { value: 13, en: "database tables", id: "tabel database" }
  ],

  // Proses (versi "My Creative Process" dari referensi)
  processLabel: { en: "How I Built It", id: "Proses Pengerjaan" },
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

  // Screenshot (tab galeri). Kosongkan src untuk menyembunyikan.
  screenshotsLabel: { en: "Inside the App", id: "Tampilan Aplikasi" },
  screenshots: [
    {
      src: "/assets/img/project/spk-form.png",
      en: "Symptom Input",
      id: "Input Gejala",
      captionEn: "Staff enter the complaint location, main and accompanying symptoms, plus five symptom parameters.",
      captionId: "Petugas mengisi lokasi keluhan, gejala utama dan penyerta, serta lima parameter gejala."
    },
    {
      src: "/assets/img/project/spk-ranking.png",
      en: "SAW Ranking",
      id: "Ranking SAW",
      captionEn: "All 15 clinics are ranked by preference value (Vi); the top result is highlighted.",
      captionId: "Ke-15 poliklinik diurutkan berdasarkan nilai preferensi (Vi); hasil teratas disorot."
    }
  ],

  techLabel: { en: "Built With", id: "Teknologi" },
  tech: ["Python", "FastAPI", "JavaScript", "HTML", "CSS", "MySQL"],

  // Catatan batasan & etika
  note: {
    en: "Decision support only: the system never accesses identifiable patient records, and the final clinical decision always stays with hospital staff.",
    id: "Hanya sebagai pendukung keputusan: sistem tidak mengakses rekam medis pasien yang dapat diidentifikasi, dan keputusan klinis akhir tetap di tangan petugas rumah sakit."
  }
};
