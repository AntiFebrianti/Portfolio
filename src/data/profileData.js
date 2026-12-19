// DATA UTAMA (dipakai di Navbar, Hero, About, Footer)
export const profileData = {
  name: "Anti Febrianti",
  shortName: "Anti",
  initials: "AF",
  location: "East Jakarta, Indonesia",
  // CV: kosongkan ("") untuk menyembunyikan semua tombol CV.
  // Jika ingin ditampilkan lagi: taruh file di public/assets/file/ lalu isi path-nya,
  // contoh: cv: "/assets/file/CV_AntiFebrianti.pdf"
  cv: "",

  photos: {
    hero: "/assets/img/profile/anti-formal.jpg",
    about: "/assets/img/profile/anti-casual.jpg",
    contact: "/assets/img/profile/anti-trip.jpg"
  },

  // Tanggal mulai kerja di RS, dipakai untuk menghitung "X+ tahun" otomatis
  careerStart: "2018-06"
};
