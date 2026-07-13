/* ============================================================
   HistoEducatia — novel-content.js
   Berisi teks tiap babak visual novel, dipisah dari script.js
   agar naskah panjang tidak bercampur dengan logika halaman.

   CARA MENAMBAH NOVEL BARU:
   1. Tambahkan key baru (slug) di bawah, mis. "surat-dari-batavia"
      — slug ini harus SAMA PERSIS dengan field "slug" pada entri
      terkait di array `novels` dalam script.js.
   2. Isi title, era, eraLabel, color (disamakan dengan kartu di beranda).
   3. Isi array "chapters": setiap babak punya "title" dan "body"
      (array paragraf, satu string = satu paragraf).
   4. Urutan array "chapters" = urutan baca. Tidak ada percabangan;
      pembaca hanya maju/mundur secara linear.
   ============================================================ */

const novelContent = {

  "jejak-rempah-banda": {
    title: "Jejak Rempah dari Banda",
    era: "prasejarah",
    eraLabel: "Nusantara Kuno",
    color: "#7A3E1D",
    chapters: [
      {
        title: "Babak 1 — Dermaga Sebelum Fajar",
        body: [
          "Kabut masih menggantung rendah di atas dermaga Banda ketika Ratna menghitung karung-karung pala untuk ketiga kalinya. Sebagai juru tulis pelabuhan termuda yang pernah diangkat, setiap angka yang salah bisa berarti kepercayaan ayahnya kepadanya runtuh di depan para saudagar.",
          "Dari kejauhan, layar-layar asing mulai tampak di garis cakrawala — bukan kapal Tiongkok yang biasa singgah tiap musim, melainkan bentuk yang belum pernah ia lihat sebelumnya.",
          "\"Catat semuanya,\" bisik ayahnya sambil berjalan cepat menuju tepian, \"tapi jangan biarkan mereka tahu berapa banyak yang kita punya.\""
        ]
      },
      {
        title: "Babak 2 — Tawaran di Balai Pertemuan",
        body: [
          "Balai pertemuan dipenuhi aroma cengkih dan keringat. Para syahbandar dari tiga kerajaan pesisir duduk berhadapan dengan rombongan asing yang membawa peti-peti berisi kain sutra dan cermin.",
          "Ratna berdiri di sudut ruangan, mencatat setiap tawaran yang diajukan. Salah satu tamu menawarkan harga tiga kali lipat dari biasanya — sebuah angka yang terlalu tinggi untuk tidak dicurigai.",
          "Ayahnya menatapnya sekilas, seolah bertanya: haruskah kita percaya, atau inikah awal dari sesuatu yang akan mengubah segalanya?"
        ]
      },
      {
        title: "Babak 3 — Yang Tak Tertulis dalam Catatan",
        body: [
          "Malam itu, Ratna menuliskan laporan resmi seperti biasa — jumlah karung, harga sepakat, nama-nama saudagar. Namun ada satu hal yang tak pernah ia catat dalam buku besar pelabuhan: raut wajah ayahnya saat menandatangani perjanjian itu.",
          "Ia tahu, jauh di lubuk hatinya, bahwa dermaga yang esok pagi akan tampak sama saja tidak akan pernah benar-benar sama lagi.",
          "(Bersambung ke babak berikutnya, akan segera hadir.)"
        ]
      }
    ]
  },

  "surat-dari-batavia": {
    title: "Surat dari Batavia",
    era: "kolonial",
    eraLabel: "Kolonial & Renaisans Dunia",
    color: "#A85C32",
    chapters: [
      {
        title: "Babak 1 — Tinta yang Belum Kering",
        body: [
          "Nara menutup pintu gudang rempah milik ayahnya sebelum membuka surat itu. Tulisan tangan mitra dagangnya dari Makassar terasa tergesa-gesa, seakan ditulis dalam ketakutan.",
          "\"Jangan kirim barang lewat jalur biasa bulan ini,\" begitu bunyi baris pertama. Nara membaca ulang kalimat itu tiga kali sebelum menyadari tangannya sendiri mulai gemetar."
        ]
      },
      {
        title: "Babak 2 — Pilihan di Pelataran VOC",
        body: [
          "Keesokan harinya, seorang pegawai VOC berdiri di depan tokonya, menawarkan izin dagang eksklusif — dengan syarat yang tidak pernah diucapkan secara langsung, namun jelas dimengerti semua orang di pelataran itu.",
          "Nara menatap surat di sakunya, lalu menatap wajah pegawai itu. Ia tahu, jawaban yang ia berikan hari ini akan menentukan arah dagang keluarganya untuk satu generasi ke depan."
        ]
      }
    ]
  }

};
