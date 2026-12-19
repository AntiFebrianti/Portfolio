import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
// =========================
// DEV SERVER: port khusus portofolio Anti
// Daftar port lokal: myfinaa 5173 (+8000), undangan 5180 (+8020), portofolio Anti 5181, portofolio Asep 5182
// strictPort: bila 5181 terpakai, gagal dengan jelas (tidak pindah diam-diam ke port lain)
// =========================
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5181,
    strictPort: true
  },
  preview: {
    port: 4181
  }
})
