export const skillsData = {
  label: { en: "Toolbox", id: "Perlengkapan" },
  title: { en: "Skills & Tools", id: "Keahlian & Tools" },

  groups: [
    {
      en: "Technical",
      id: "Teknis",
      color: "blue",
      items: ["HTML", "CSS", "JavaScript", "React.js", "Python", "FastAPI", "MySQL", "Java"]
    },
    {
      en: "Design & Analysis Tools",
      id: "Tools Desain & Analisis",
      color: "mustard",
      items: ["Figma", "Visio", "Draw.io", "Jira", "VS Code"]
    },
    {
      en: "Administration",
      id: "Administrasi",
      color: "cream",
      items: [
        { en: "Patient registration & data verification", id: "Pendaftaran pasien & verifikasi data" },
        { en: "Administrative reporting", id: "Pelaporan administrasi" },
        { en: "Document management", id: "Manajemen dokumen" },
        "Microsoft Office"
      ]
    },
    {
      en: "Working Style",
      id: "Gaya Kerja",
      color: "navy",
      items: [
        { en: "Analytical thinking", id: "Berpikir analitis" },
        { en: "Technical documentation", id: "Dokumentasi teknis" },
        { en: "Teamwork", id: "Kerja sama tim" },
        { en: "Time management", id: "Manajemen waktu" },
        { en: "Problem solving", id: "Pemecahan masalah" }
      ]
    }
  ]
};
