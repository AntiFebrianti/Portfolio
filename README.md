# Portfolio — Anti Febrianti

React + Vite. Bahasa default English, bisa ganti ke Indonesia lewat tombol EN/ID.

## Menjalankan

```
npm install
npm run dev        # buka alamat yang tertulis di terminal
npm run build      # hasil siap upload ada di folder dist/
```

## Mengubah isi (cukup edit folder src/data/)

| File | Isi |
|---|---|
| `profileData.js` | Nama, foto, file CV, tanggal mulai kerja (untuk "8+ tahun") |
| `heroData.js` | Kata besar, role yang bergantian, tagline |
| `aboutData.js` | Paragraf tentang saya, fakta singkat, "What I Bring" |
| `projectData.js` | Proyek SPK: angka, proses, screenshot, teknologi |
| `experienceData.js` | Pengalaman kerja & pendidikan |
| `skillsData.js` | Keahlian & tools |
| `certificatesData.js` | Sertifikat (section otomatis tersembunyi kalau kosong) |
| `contactData.js` | Email, LinkedIn, WhatsApp (kosong = tidak tampil) |

Setiap teks dua bahasa ditulis `{ en: "...", id: "..." }`.

### Menampilkan WhatsApp
Di `contactData.js`, isi `value: "6285xxxxxxxxx"`. Kosongkan (`""`) untuk menyembunyikan.

### Menambah sertifikat
Taruh gambar di `public/assets/img/certificate/`, lalu tambah item di `certificatesData.js`
(contoh formatnya ada di file tersebut). Lebih dari 6 → muncul tombol "Show All".

### Naik jabatan / pindah kerja
Lihat komentar di `experienceData.js`. Hanya satu jabatan boleh `end_date: ""`.

## Mengubah warna
Edit variabel di bagian atas `src/styles/base.css` (`--blue`, `--mustard`, `--cream`, dst).
