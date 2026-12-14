/* ===========================================================
   TAYO – Tanya-Tanya Yogyakarta
   Logika antarmuka dan mesin jawaban berbasis kata kunci.
   =========================================================== */
(function () {
  "use strict";

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var messages = $("#messages");
  var scroller = $("#chatScroll");
  var welcome = $("#welcome");
  var input = $("#input");
  var sendBtn = $("#send");
  var composer = $("#composer");
  var busy = false;

  /* ---------- Util ---------- */
  function norm(s) {
    return (s || "").toLowerCase().replace(/[^a-z0-9\s\-]/g, " ").replace(/\s+/g, " ").trim();
  }

  function placeById(id) {
    for (var i = 0; i < PLACES.length; i++) if (PLACES[i].id === id) return PLACES[i];
    return null;
  }

  function mapsUrl(p) {
    return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(p.name + " Yogyakarta");
  }

  /* Gambar placeholder (dipakai bila foto belum ditaruh di assets/places/) */
  function placeholder(name) {
    var svg =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400">' +
      '<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7dd3fc"/><stop offset="1" stop-color="#e0f2fe"/></linearGradient></defs>' +
      '<rect width="640" height="400" fill="url(#g)"/>' +
      '<circle cx="520" cy="90" r="38" fill="#fde68a"/>' +
      '<path d="M0 330 Q160 250 320 310 T640 290 V400 H0Z" fill="#38bdf8" opacity=".55"/>' +
      '<path d="M0 360 Q200 300 400 350 T640 340 V400 H0Z" fill="#0284c7" opacity=".7"/>' +
      '<g fill="#fff" stroke="#0369a1" stroke-width="3"><rect x="292" y="150" width="56" height="150" rx="3"/><polygon points="320,70 306,150 334,150" fill="#f5b82e" stroke="#b07a05"/></g>' +
      '<text x="320" y="360" text-anchor="middle" font-family="sans-serif" font-size="26" font-weight="700" fill="#fff">' +
      name.replace(/&/g, "&amp;").replace(/</g, "&lt;") + '</text></svg>';
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }

  function imgFor(p, cls) {
    var im = document.createElement("img");
    im.src = "assets/places/" + p.id + ".jpg";
    im.alt = p.name;
    im.loading = "lazy";
    if (cls) im.className = cls;
    im.onerror = function () {
      /* coba .jpeg / .png, lalu placeholder */
      var tries = (im.dataset.t || "0") | 0;
      var exts = ["jpeg", "png", "webp"];
      if (tries < exts.length) {
        im.dataset.t = tries + 1;
        im.src = "assets/places/" + p.id + "." + exts[tries];
      } else {
        im.onerror = null;
        im.src = placeholder(p.name);
      }
    };
    return im;
  }

  /* ---------- Rendering pesan ---------- */
  function hideWelcome() {
    if (welcome && !welcome.hidden) welcome.hidden = true;
  }

  function scrollDown() {
    scroller.scrollTo({ top: scroller.scrollHeight, behavior: "smooth" });
  }

  function addUser(text) {
    hideWelcome();
    var m = document.createElement("div");
    m.className = "msg user";
    var b = document.createElement("div");
    b.className = "bubble";
    b.textContent = text;
    m.appendChild(b);
    messages.appendChild(m);
    scrollDown();
  }

  function botShell() {
    var m = document.createElement("div");
    m.className = "msg bot";
    var av = document.createElement("div");
    av.className = "avatar";
    av.innerHTML = '<img src="assets/logo.jpeg" alt="TAYO">';
    var b = document.createElement("div");
    b.className = "bubble";
    m.appendChild(av);
    m.appendChild(b);
    messages.appendChild(m);
    return { root: m, bubble: b };
  }

  function placeCard(p) {
    var c = document.createElement("article");
    c.className = "pcard";
    c.appendChild(imgFor(p));
    var body = document.createElement("div");
    body.className = "pcard-body";
    body.innerHTML =
      '<span class="pcard-tag"></span><h5></h5><address></address>' +
      '<div class="pcard-actions"><a target="_blank" rel="noopener">Buka peta</a><button type="button">Tanya TAYO</button></div>';
    $(".pcard-tag", body).textContent = p.tag;
    $("h5", body).textContent = p.name;
    $("address", body).textContent = p.address;
    $("a", body).href = mapsUrl(p);
    $("button", body).addEventListener("click", function () { ask("Ceritakan tentang " + p.name); });
    c.appendChild(body);
    return c;
  }

  function cardsBlock(list) {
    var wrap = document.createElement("div");
    wrap.className = "cards" + (list.length === 1 ? " single" : "");
    list.forEach(function (p) { wrap.appendChild(placeCard(p)); });
    return wrap;
  }

  function chipsBlock(labels) {
    if (!labels || !labels.length) return null;
    var w = document.createElement("div");
    w.className = "chips small";
    labels.forEach(function (l) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "chip";
      b.textContent = l;
      b.addEventListener("click", function () { ask(l); });
      w.appendChild(b);
    });
    return w;
  }

  function renderBot(res) {
    var shell = botShell();
    if (res.cards && res.cards.length) shell.bubble.appendChild(cardsBlock(res.cards));
    var content = document.createElement("div");
    content.innerHTML = res.html;
    shell.bubble.appendChild(content);
    var ch = chipsBlock(res.chips);
    if (ch) shell.bubble.appendChild(ch);
    scrollDown();
  }

  /* ---------- Mesin jawaban ---------- */
  function listPlaces() {
    return {
      cards: PLACES,
      html: "<p>Berikut <strong>10 tempat terkenal</strong> di Yogyakarta. Pilih salah satu untuk membaca penjelasannya, atau tekan <em>Buka peta</em> untuk melihat lokasinya.</p>",
      chips: ["Buatkan itinerary 1 hari", "Kuliner khas Yogyakarta", "Tips berkunjung ke Yogyakarta"]
    };
  }

  function placeAnswer(p) {
    var hl = p.highlights.map(function (h) { return "<li>" + h + "</li>"; }).join("");
    var nearby = (p.nearby || []).map(function (id) { var n = placeById(id); return n ? n.name : null; }).filter(Boolean);
    return {
      cards: [p],
      html:
        "<p>" + p.desc + "</p>" +
        "<h4>Yang bisa dinikmati</h4><ul>" + hl + "</ul>" +
        "<h4>Tips</h4><p>" + p.tips + "</p>" +
        "<p><strong>Alamat:</strong> " + p.address + "</p>",
      chips: nearby.concat(["Tempat wisata terkenal di Yogyakarta"]).slice(0, 4)
    };
  }

  function contactAnswer() {
    return {
      html:
        "<p>Anda dapat menghubungi pembuat TAYO melalui:</p><ul>" +
        '<li>WhatsApp: <a href="https://wa.me/' + TAYO_CONTACT.wa + '" target="_blank" rel="noopener">' + TAYO_CONTACT.waLabel + "</a></li>" +
        '<li>Instagram: <a href="' + TAYO_CONTACT.ig + '" target="_blank" rel="noopener">' + TAYO_CONTACT.igLabel + "</a></li></ul>",
      chips: ["Tempat wisata terkenal di Yogyakarta"]
    };
  }

  function bestPlace(q) {
    var best = null, score = 0;
    PLACES.forEach(function (p) {
      var s = 0;
      p.aliases.forEach(function (a) {
        if (q.indexOf(a) !== -1) s += a.length;
      });
      if (s > score) { score = s; best = p; }
    });
    return best;
  }

  function bestTopic(q) {
    var best = null, score = 0;
    TOPICS.forEach(function (t) {
      var s = 0;
      t.keywords.forEach(function (k) {
        if (q.indexOf(k) !== -1) s += k.length;
      });
      if (s > score) { score = s; best = t; }
    });
    return best;
  }

  function answer(raw) {
    var q = norm(raw);

    if (/^(halo|hai|hi|hello|selamat (pagi|siang|sore|malam)|permisi|assalamualaikum)\b/.test(q) && q.split(" ").length <= 4) {
      return {
        html: "<p>Halo! Saya TAYO. Mau tahu tentang tempat wisata, sejarah, budaya, atau kuliner Yogyakarta? Pilih salah satu di bawah atau tulis pertanyaan Anda.</p>",
        chips: ["Tempat wisata terkenal di Yogyakarta", "Kuliner khas Yogyakarta", "Sejarah Tugu Yogyakarta"]
      };
    }
    if (/\b(terima kasih|makasih|thanks|thank you|nuhun|matur nuwun)\b/.test(q)) {
      return { html: "<p>Sama-sama! Selamat menikmati Yogyakarta. Kalau ada yang ingin ditanyakan lagi, silakan.</p>", chips: ["Buatkan itinerary 1 hari"] };
    }
    if (/\b(kontak|hubungi|contact|whatsapp|wa|instagram|ig|pembuat)\b/.test(q)) {
      return contactAnswer();
    }
    if (/(galeri|foto|gambar)/.test(q) && !bestPlace(q)) {
      openModal("galleryModal");
      return { html: "<p>Galeri foto sudah dibuka. Pilih salah satu tempat untuk bertanya lebih lanjut.</p>" };
    }

    var p = bestPlace(q);
    var t = bestTopic(q);

    /* tempat spesifik menang bila disebut jelas */
    if (p && (!t || p.aliases.some(function (a) { return a.length >= 6 && q.indexOf(a) !== -1; }))) {
      /* khusus: pertanyaan tentang Tugu tetap ke topik tugu */
      return placeAnswer(p);
    }
    if (t) return { html: t.html, chips: t.chips };
    if (p) return placeAnswer(p);

    if (/(wisata|tempat|destinasi|rekomendasi|jalan-jalan|jalan jalan|berkunjung|kunjungi|terkenal|populer)/.test(q)) {
      return listPlaces();
    }

    return {
      html:
        "<p>Maaf, saya belum menemukan jawaban untuk pertanyaan itu. TAYO fokus pada seputar Provinsi Yogyakarta. Coba salah satu topik berikut, atau sebut nama tempat seperti <em>Malioboro</em> atau <em>Parangtritis</em>.</p>",
      chips: ["Tempat wisata terkenal di Yogyakarta", "Sejarah Yogyakarta", "Kuliner khas Yogyakarta", "Transportasi di Yogyakarta"]
    };
  }

  /* ---------- Alur kirim ---------- */
  function ask(text) {
    text = (text || "").trim();
    if (!text || busy) return;
    closeSidebarOnMobile();
    busy = true;
    addUser(text);

    var shell = botShell();
    shell.bubble.innerHTML = '<span class="typing" aria-label="TAYO sedang mengetik"><i></i><i></i><i></i></span>';
    scrollDown();

    setTimeout(function () {
      messages.removeChild(shell.root);
      renderBot(answer(text));
      busy = false;
      input.focus({ preventScroll: true });
    }, 650);
  }

  composer.addEventListener("submit", function (e) {
    e.preventDefault();
    var v = input.value;
    input.value = "";
    sendBtn.disabled = true;
    ask(v);
  });
  input.addEventListener("input", function () { sendBtn.disabled = !input.value.trim(); });

  /* semua elemen dengan data-prompt */
  document.addEventListener("click", function (e) {
    var el = e.target.closest("[data-prompt]");
    if (el) ask(el.getAttribute("data-prompt"));
  });

  /* ---------- Sidebar ---------- */
  var isMobile = function () { return window.matchMedia("(max-width: 860px)").matches; };

  function toggleSidebar() {
    if (isMobile()) document.body.classList.toggle("sidebar-open");
    else document.body.classList.toggle("sidebar-closed");
  }
  function closeSidebarOnMobile() { document.body.classList.remove("sidebar-open"); }

  $("#toggleSidebar").addEventListener("click", toggleSidebar);
  $("#backdrop").addEventListener("click", closeSidebarOnMobile);

  /* ---------- Accordion ---------- */
  $$(".acc-head").forEach(function (h) {
    h.addEventListener("click", function () {
      var open = h.getAttribute("aria-expanded") === "true";
      h.setAttribute("aria-expanded", open ? "false" : "true");
    });
  });

  /* ---------- Modal ---------- */
  var lastFocus = null;
  function openModal(id) {
    var m = document.getElementById(id);
    lastFocus = document.activeElement;
    m.hidden = false;
    var c = $("[data-close]", m);
    if (c) c.focus();
    closeSidebarOnMobile();
  }
  function closeModals() {
    $$(".modal").forEach(function (m) { m.hidden = true; });
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  $$(".modal").forEach(function (m) {
    m.addEventListener("click", function (e) {
      if (e.target === m || e.target.hasAttribute("data-close")) closeModals();
    });
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeModals(); });

  $("#openHelp").addEventListener("click", function () { openModal("helpModal"); });
  $("#openGallerySide").addEventListener("click", function () { openModal("galleryModal"); });
  $("#openGalleryChip").addEventListener("click", function () { openModal("galleryModal"); });

  /* galeri */
  (function buildGallery() {
    var grid = $("#galleryGrid");
    PLACES.forEach(function (p) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "gitem";
      b.appendChild(imgFor(p));
      var s = document.createElement("span");
      s.textContent = p.name;
      b.appendChild(s);
      b.addEventListener("click", function () {
        closeModals();
        ask("Ceritakan tentang " + p.name);
      });
      grid.appendChild(b);
    });
  })();

  /* ---------- Reset ---------- */
  $("#resetChat").addEventListener("click", function () {
    messages.innerHTML = "";
    welcome.hidden = false;
    busy = false;
    scroller.scrollTo({ top: 0 });
    input.value = "";
    sendBtn.disabled = true;
  });

  /* ---------- Tombol saran/masukan (WhatsApp) ---------- */
  $("#feedbackBtn").href =
    "https://wa.me/" + TAYO_CONTACT.wa + "?text=" +
    encodeURIComponent("Halo, saya ingin memberikan saran/masukan untuk TAYO (Tanya-Tanya Yogyakarta): ");

  /* Mulai dengan sidebar tertutup di layar kecil */
  if (isMobile()) document.body.classList.remove("sidebar-open");
})();
