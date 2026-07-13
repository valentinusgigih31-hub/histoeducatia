/* ============================================================
   HistoEducatia — script.js
   ============================================================ */

(function(){
  "use strict";

  /* ---------- Data konten ----------
     Panduan menambah konten baru ada di percakapan/README proyek.
     Ringkas:
     - novels: tambahkan objek baru + field "slug" yang HARUS sama
       persis dengan key di novel-content.js. Tanpa slug yang cocok,
       kartu akan menampilkan "Naskah belum diunggah".
     - articles: tambahkan field "file" berisi nama file HTML artikel
       (hasil duplikat artikel-template.html). Tanpa field "file",
       kartu akan menampilkan "Naskah belum diunggah".
     - books: tidak perlu file terpisah, cukup lengkapi objeknya.
  ------------------------------------------------------------------ */
  const novels = [
    {
      title: "Pertempuran Surabaya",
      era: "kemerdekaan",
      eraLabel: "Kemerdekaan & Perang Dingin",
      color: "#8A4A2B",
      status: "tersedia",
      itchSlug: "pertempuran-surabaya",
      slug: null,
      desc: "Rasakan ketegangan salah satu pertempuran paling heroik dalam sejarah kemerdekaan Indonesia lewat sudut pandang tokoh yang mengalaminya langsung."
    },
    {
      title: "Serangan Umum 1 Maret (Demo)",
      era: "kemerdekaan",
      eraLabel: "Kemerdekaan & Perang Dingin",
      color: "#6B4226",
      status: "tersedia",
      itchSlug: "serangan-umum-1-maret",
      slug: null,
      desc: "Susuri versi demo kisah di balik Serangan Umum 1 Maret 1949 di Yogyakarta, momen penting yang membuktikan eksistensi Republik Indonesia ke mata dunia."
    },
    {
      title: "Jejak Rempah dari Banda",
      era: "prasejarah",
      eraLabel: "Nusantara Kuno",
      color: "#7A3E1D",
      status: "tersedia",
      slug: "jejak-rempah-banda",
      desc: "Susuri jalur cengkih dan pala bersama seorang juru tulis pelabuhan yang harus memilih antara kesetiaan pada rajanya atau keluarganya."
    },
    {
      title: "Surat dari Batavia",
      era: "kolonial",
      eraLabel: "Kolonial & Renaisans Dunia",
      color: "#A85C32",
      status: "tersedia",
      slug: "surat-dari-batavia",
      desc: "Sebagai anak seorang saudagar pribumi di abad ke-18, setiap suratmu bisa membuka perdagangan baru — atau mengundang kecurigaan VOC."
    },
    {
      title: "Sumpah di Ruang Sempit",
      era: "pergerakan",
      eraLabel: "Pergerakan & Perang Dunia",
      color: "#5C4632",
      status: "tersedia",
      slug: null,
      desc: "Ikuti seorang pemuda peserta Kongres Pemuda 1928 yang harus menyatukan suara berbeda bahasa demi satu tanah air."
    },
    {
      title: "Surat dari Front Barat",
      era: "pergerakan",
      eraLabel: "Pergerakan & Perang Dunia",
      color: "#3F4A3D",
      status: "segera",
      slug: null,
      desc: "Seorang perawat palang merah menuliskan setiap keputusan yang menentukan siapa yang bisa diselamatkan malam itu."
    },
    {
      title: "Proklamasi: 24 Jam Terakhir",
      era: "kemerdekaan",
      eraLabel: "Kemerdekaan & Perang Dingin",
      color: "#8A4A2B",
      status: "tersedia",
      slug: null,
      desc: "Rasakan ketegangan 16-17 Agustus 1945 dari sudut pandang seorang pemuda yang ikut mendesak proklamasi dipercepat."
    },
    {
      title: "Sisi Lain Tembok",
      era: "kontemporer",
      eraLabel: "Dunia Kontemporer",
      color: "#4B3A2F",
      status: "segera",
      slug: null,
      desc: "Berlin, 1989. Sebuah keluarga terbelah tembok harus memutuskan apa yang mereka lakukan begitu retakan pertama muncul."
    }
  ];

  const articles = [
    {
      title: "Narasi Wacana Multikultural dalam Buku Teks Sejarah Kelas XI Kurikulum Merdeka",
      era: "kontemporer",
      eraLabel: "Dunia Kontemporer",
      desc: "Analisis wacana kritis Fairclough terhadap representasi agama, gender, dan budaya dalam tiga buku teks sejarah kelas XI — mengungkap hierarki dan hegemoni di baliknya.",
      meta: "22 menit baca · Agastya: Jurnal Sejarah dan Pembelajarannya, Vol. 16 No. 1 (2026)",
      file: "artikel-narasi-multikultural.html"
    },
    {
      title: "Jalur Rempah dan Jaringan Maritim Nusantara Abad ke-15",
      era: "prasejarah",
      eraLabel: "Nusantara Kuno",
      desc: "Bagaimana pelabuhan-pelabuhan kecil di timur Nusantara membentuk salah satu jaringan dagang terpenting dunia sebelum kolonialisme.",
      meta: "12 menit baca · Sejarah Ekonomi",
      file: "artikel-jalur-rempah.html"
    },
    {
      title: "Revolusi Prancis dan Penyebaran Gagasan Kebebasan",
      era: "kolonial",
      eraLabel: "Kolonial & Renaisans Dunia",
      desc: "Menelusuri bagaimana ide liberté, égalité, fraternité merambat jauh melampaui Eropa dan memengaruhi gerakan-gerakan di Asia.",
      meta: "9 menit baca · Sejarah Politik",
      file: null
    },
    {
      title: "Kongres Pemuda 1928: Merajut Identitas dari Keberagaman",
      era: "pergerakan",
      eraLabel: "Pergerakan & Perang Dunia",
      desc: "Kajian atas dinamika di balik lahirnya Sumpah Pemuda dan bagaimana perbedaan bahasa daerah justru memperkuat gagasan persatuan.",
      meta: "8 menit baca · Sejarah Nasional",
      file: null
    },
    {
      title: "Ekonomi Perang: Bagaimana Perang Dunia II Mengubah Industri Global",
      era: "pergerakan",
      eraLabel: "Pergerakan & Perang Dunia",
      desc: "Analisis singkat atas pergeseran rantai produksi dunia akibat mobilisasi industri selama Perang Dunia Kedua.",
      meta: "11 menit baca · Sejarah Ekonomi",
      file: null
    },
    {
      title: "Konferensi Asia-Afrika dan Lahirnya Gerakan Non-Blok",
      era: "kemerdekaan",
      eraLabel: "Kemerdekaan & Perang Dingin",
      desc: "Peran Bandung 1955 dalam membentuk arah politik luar negeri negara-negara baru merdeka di tengah tarikan dua blok kekuatan.",
      meta: "10 menit baca · Sejarah Diplomasi",
      file: null
    },
    {
      title: "Jatuhnya Tembok Berlin dan Babak Baru Geopolitik Dunia",
      era: "kontemporer",
      eraLabel: "Dunia Kontemporer",
      desc: "Bagaimana peristiwa 1989 di Berlin membuka rangkaian perubahan yang membentuk tatanan dunia hingga hari ini.",
      meta: "9 menit baca · Sejarah Politik",
      file: null
    }
  ];

  const books = [
    { title: "Nagarakretagama", author: "Mpu Prapanca", era: "prasejarah", tags: ["Sumber Primer", "Lokal"], color: "#7A3E1D" },
    { title: "Sejarah Indonesia Modern 1200–2008", author: "M.C. Ricklefs", era: "prasejarah", tags: ["Sekunder", "Lokal"], color: "#8A4A2B" },
    { title: "The Prince", author: "Niccolò Machiavelli", era: "kolonial", tags: ["Sumber Primer", "Dunia"], color: "#A85C32" },
    { title: "Max Havelaar", author: "Multatuli", era: "kolonial", tags: ["Sumber Primer", "Lokal"], color: "#B8923F" },
    { title: "Di Bawah Bendera Revolusi", author: "Soekarno", era: "pergerakan", tags: ["Sumber Primer", "Lokal"], color: "#5C4632" },
    { title: "The Guns of August", author: "Barbara Tuchman", era: "pergerakan", tags: ["Sekunder", "Dunia"], color: "#3F4A3D" },
    { title: "Bung Kecil: Kisah Sjahrir", author: "Rudolf Mrázek", era: "kemerdekaan", tags: ["Sekunder", "Lokal"], color: "#4B3A2F" },
    { title: "The Cold War: A World History", author: "Odd Arne Westad", era: "kemerdekaan", tags: ["Sekunder", "Dunia"], color: "#6B4226" },
    { title: "Sapiens: A Brief History of Humankind", author: "Yuval Noah Harari", era: "kontemporer", tags: ["Populer", "Dunia"], color: "#A85C32" },
    { title: "Api Sejarah", author: "Ahmad Mansur Suryanegara", era: "kontemporer", tags: ["Populer", "Lokal"], color: "#7A3E1D" }
  ];

  const eraOrder = ["prasejarah", "kolonial", "pergerakan", "kemerdekaan", "kontemporer"];
  let activeEra = null; // null = semua zaman

  /* ---------- Render: Visual Novel ---------- */
  const novelGrid = document.getElementById("novelGrid");
  function renderNovels(){
    novelGrid.innerHTML = "";
    novels.forEach(n => {
      const card = document.createElement("article");
      card.className = "novel-card visible";
      card.dataset.era = n.era;

      let playHtml;
      if(n.itchSlug){
        playHtml = `<a class="novel-play" href="game-embed.html?game=${n.itchSlug}">Mainkan babak ini →</a>`;
      } else if(n.slug){
        playHtml = `<a class="novel-play" href="novel-reader.html?novel=${n.slug}&babak=1">Mainkan babak ini →</a>`;
      } else if(n.status === "tersedia"){
        playHtml = `<span class="novel-play" style="color:var(--ink-faint);">Naskah belum diunggah</span>`;
      } else {
        playHtml = `<span class="novel-play" style="color:var(--ink-faint);">Segera hadir</span>`;
      }

      card.innerHTML = `
        <div class="novel-cover" style="background: linear-gradient(135deg, ${n.color}, ${n.color}CC);">
          <span class="novel-cover-era">${n.eraLabel}</span>
        </div>
        <div class="novel-body">
          <span class="novel-status ${n.status === 'tersedia' ? 'status-tersedia' : 'status-segera'}">
            ${n.status === 'tersedia' ? 'Tersedia' : 'Segera Hadir'}
          </span>
          <h3>${n.title}</h3>
          <p>${n.desc}</p>
          ${playHtml}
        </div>
      `;
      novelGrid.appendChild(card);
    });
  }

  /* ---------- Render: Artikel ---------- */
  const articleList = document.getElementById("articleList");
  function renderArticles(){
    articleList.innerHTML = "";
    articles.forEach(a => {
      const row = document.createElement("article");
      row.className = "article-row visible";
      row.dataset.era = a.era;
      const readHtml = a.file
        ? `<a class="article-read" href="${a.file}">Baca →</a>`
        : `<span class="article-read" style="color:var(--ink-faint);">Naskah belum diunggah</span>`;
      row.innerHTML = `
        <span class="article-era">${a.eraLabel}</span>
        <div class="article-main">
          <h3>${a.title}</h3>
          <p>${a.desc}</p>
          <span class="article-meta">${a.meta}</span>
        </div>
        ${readHtml}
      `;
      articleList.appendChild(row);
    });
  }

  /* ---------- Render: Rak Buku ---------- */
  const bookShelf = document.getElementById("bookShelf");
  function renderBooks(){
    bookShelf.innerHTML = "";
    books.forEach(b => {
      const card = document.createElement("article");
      card.className = "book-card visible";
      card.dataset.era = b.era;
      card.innerHTML = `
        <span class="book-spine" style="background:${b.color};"></span>
        <h3>${b.title}</h3>
        <p class="book-author">${b.author}</p>
        <div class="book-tags">${b.tags.map(t => `<span>${t}</span>`).join("")}</div>
      `;
      bookShelf.appendChild(card);
    });
  }

  /* ---------- Filter berdasar era ---------- */
  function applyEraFilter(era){
    activeEra = era;

    document.querySelectorAll(".timeline-era").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.era === era);
    });

    [novelGrid, articleList, bookShelf].forEach(container => {
      let visibleCount = 0;
      container.querySelectorAll("[data-era]").forEach(el => {
        const match = !era || el.dataset.era === era;
        el.classList.toggle("visible", match);
        if(match) visibleCount++;
      });
    });

    const hint = document.getElementById("timelineHint");
    if(era){
      const label = document.querySelector(`.timeline-era[data-era="${era}"] .era-title`).textContent;
      hint.textContent = `Menampilkan konten dari masa "${label}". Ketuk lagi untuk melihat semua zaman.`;
    } else {
      hint.textContent = "Ketuk sebuah masa untuk menyaring konten di bawah sesuai zamannya.";
    }
  }

  document.querySelectorAll(".timeline-era").forEach(btn => {
    btn.addEventListener("click", () => {
      const era = btn.dataset.era;
      applyEraFilter(activeEra === era ? null : era);
    });
  });

  /* ---------- Nav mobile ---------- */
  const navToggle = document.getElementById("navToggle");
  const mainNav = document.getElementById("mainNav");
  navToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
    if(isOpen){
      mainNav.style.cssText = "display:flex;position:absolute;top:100%;left:0;right:0;flex-direction:column;background:var(--bg);padding:20px 28px;border-bottom:1px solid var(--line);gap:16px;";
    } else {
      mainNav.style.cssText = "";
    }
  });
  mainNav.querySelectorAll("a").forEach(a => {
    a.addEventListener("click", () => {
      mainNav.classList.remove("open");
      mainNav.style.cssText = "";
      navToggle.setAttribute("aria-expanded", "false");
    });
  });

  /* ---------- Pencarian ---------- */
  const searchToggle = document.getElementById("searchToggle");
  const searchPanel = document.getElementById("searchPanel");
  const searchInput = document.getElementById("searchInput");
  const searchResults = document.getElementById("searchResults");

  searchToggle.addEventListener("click", () => {
    const isOpen = searchPanel.classList.toggle("open");
    searchToggle.setAttribute("aria-expanded", String(isOpen));
    if(isOpen) setTimeout(() => searchInput.focus(), 260);
  });

  function buildSearchIndex(){
    const items = [];
    novels.forEach(n => items.push({ title: n.title, tag: "Visual Novel", anchor: "#visual-novel" }));
    articles.forEach(a => items.push({ title: a.title, tag: "Artikel", anchor: "#artikel" }));
    books.forEach(b => items.push({ title: `${b.title} — ${b.author}`, tag: "Referensi", anchor: "#referensi" }));
    return items;
  }
  const searchIndex = buildSearchIndex();

  searchInput.addEventListener("input", () => {
    const q = searchInput.value.trim().toLowerCase();
    searchResults.innerHTML = "";
    if(!q){ return; }
    const matches = searchIndex.filter(item => item.title.toLowerCase().includes(q)).slice(0, 6);
    if(matches.length === 0){
      const li = document.createElement("li");
      li.innerHTML = `<p class="search-empty">Tidak ada hasil untuk "${searchInput.value}".</p>`;
      searchResults.appendChild(li);
      return;
    }
    matches.forEach(m => {
      const li = document.createElement("li");
      li.innerHTML = `<a href="${m.anchor}"><span>${m.title}</span><span class="tag">${m.tag}</span></a>`;
      searchResults.appendChild(li);
    });
  });

  /* ---------- Statistik hero (hitung naik) ---------- */
  function animateCount(el, target, duration){
    const start = performance.now();
    function tick(now){
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target);
      if(progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  function initStats(){
    animateCount(document.getElementById("statArtikel"), articles.length, 900);
    animateCount(document.getElementById("statNovel"), novels.length, 900);
    animateCount(document.getElementById("statBuku"), books.length, 900);
  }

  /* ---------- Tahun footer ---------- */
  document.getElementById("year").textContent = new Date().getFullYear();

  /* ---------- Init ---------- */
  renderNovels();
  renderArticles();
  renderBooks();
  initStats();

})();
