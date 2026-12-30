# TERAI - Next.js

Gunakan Node.js 24 dan npm. Jalankan `npm ci`, lalu `npm run dev`. Buka http://localhost:3000. Untuk produksi jalankan `npm run build`, lalu `npm start`.

- app/page.jsx memuat konten dan interaksi React.
- app/layout.jsx mengatur bahasa, metadata, dan favicon.
- app/globals.css memuat gaya asli.
- public/assets menyimpan logo untuk Next.js.
- index.html dan assets/ adalah salinan acuan versi HTML.

Terai Pocket dihubungkan ke prototipe di https://terai-pocket.vercel.app/. Preview Chat/Laporan bersifat ilustratif dengan data contoh. Form kolaborasi mengunduh brief lokal, bukan mengirimnya. Terai Radar memeriksa RSS OpenAI dan Google DeepMind setiap menit saat tab aktif melalui /api/radar. Jika kedua sumber gagal, halaman mempertahankan hasil terakhir atau menampilkan arsip.
Untuk membandingkan tampilan dengan HTML asli, jalankan `npx playwright install chromium` dan `npm start -- -H 127.0.0.1 -p 3187` setelah build. Di terminal lain jalankan `node check.cjs`.
