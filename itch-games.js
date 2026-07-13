/* ============================================================
   HistoEducatia — itch-games.js
   Data untuk visual novel Ren'Py yang di-hosting di itch.io
   dan ditanam (embed) langsung di halaman ini.

   CARA MENGISI:
   1. Di itch.io: Dashboard → game Anda → Edit game → "Embed options"
      → salin URL di dalam atribut src="..." pada kode iframe yang
      diberikan itch.io. JANGAN salin seluruh tag iframe, cukup URL-nya.
   2. Tempel URL itu ke "embedSrc" di bawah.
   3. Isi "width" dan "height" SESUAI angka yang ditampilkan itch.io
      di bagian embed options (biasanya sama dengan resolusi Ren'Py Anda).
   4. Isi "itchPageUrl" dengan alamat halaman game Anda di itch.io
      (dipakai sebagai tombol cadangan "Buka di itch.io").
   5. Di script.js, tambahkan/perbarui entri pada array "novels" dengan
      field "itchSlug" yang sama persis dengan key di bawah ini.
   ============================================================ */

const itchGames = {

  "pertempuran-surabaya": {
    title: "Pertempuran Surabaya",
    era: "kemerdekaan",
    eraLabel: "Kemerdekaan & Perang Dingin",
    desc: "Visual novel yang membawa pemain menyusuri ketegangan Pertempuran Surabaya, salah satu pertempuran paling heroik dalam sejarah kemerdekaan Indonesia.",
    embedSrc: "https://html-classic.itch.zone/html/18296357/index.html?v=1783810567",
    width: 640,
    height: 360,
    itchPageUrl: "https://valentinus-gigih.itch.io/pertempuran-surabaya"
  },

  "serangan-umum-1-maret": {
    title: "Serangan Umum 1 Maret (Demo)",
    era: "kemerdekaan",
    eraLabel: "Kemerdekaan & Perang Dingin",
    desc: "Versi demo visual novel yang mengangkat peristiwa Serangan Umum 1 Maret 1949 di Yogyakarta.",
    embedSrc: "https://html-classic.itch.zone/html/18296374/index.html?v=1783825376",
    width: 640,
    height: 360,
    itchPageUrl: "https://valentinus-gigih.itch.io/serangan-umum-1-maret-v1"
  }

};
