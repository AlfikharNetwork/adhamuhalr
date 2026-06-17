/* ============================================================
   FUNTRIP LAMPUNG — PATCH FILE (CLEAN VERSION)
   Patch 1: Search Bar Fungsional
   Patch 2: Gallery Loop Fix
   Patch 3: Info Bar + Jam Buka 24 Jam
   Patch 4: Price Calculator
   Patch 5: Testimonial Pop-Up
   Patch 6: Citra Bubble Chat
   Patch 7: Villa Carousel (FIXED)
   ============================================================ */

/* ── PATCH 2: GALLERY LOOP FIX ────────────────────────────── */
(function fixGalleryLoop() {
  const track = document.querySelector(".gallery-track");
  if (!track) return;
  function recalc() {
    const imgs = track.querySelectorAll("img");
    let totalW = 0;
    imgs.forEach((img) => {
      const style = window.getComputedStyle(img);
      totalW +=
        img.offsetWidth +
        parseFloat(style.marginLeft) +
        parseFloat(style.marginRight);
    });
    const duration = Math.max(30, totalW / 2 / 60);
    track.style.animationDuration = duration + "s";
  }
  if (document.readyState === "complete") recalc();
  else window.addEventListener("load", recalc);
  window.addEventListener("resize", recalc);
})();

/* ── PATCH 3: INFO BAR + JAM BUKA ─────────────────────────── */
(function addJamBuka() {
  const infoBar = document.querySelector(".hero-info-bar");
  if (!infoBar || infoBar.querySelector("[data-jam-buka]")) return;
  const item = document.createElement("div");
  item.className = "info-item";
  item.setAttribute("data-jam-buka", "1");
  item.innerHTML = `<i class="fas fa-clock"></i><span>Buka 24 Jam</span>`;
  infoBar.appendChild(item);
})();

/* ── PATCH 1: SEARCH BAR FUNGSIONAL ───────────────────────── */
(function initSmartSearch() {
  const DATA = [
    {
      type: "Destinasi",
      name: "Pulau Wayang",
      anchor: "#shop",
      icon: "fa-map-marked-alt",
      desc: "Formasi karst eksotis & spot foto terbaik",
    },
    {
      type: "Destinasi",
      name: "Pulau Pahawang",
      anchor: "#shop",
      icon: "fa-map-marked-alt",
      desc: "Snorkeling, island hopping, pasir putih",
    },
    {
      type: "Destinasi",
      name: "Pulau Sebesi",
      anchor: "#shop",
      icon: "fa-map-marked-alt",
      desc: "Jelajah laut & view Gunung Krakatau",
    },
    {
      type: "Destinasi",
      name: "Krakatau",
      anchor: "#shop",
      icon: "fa-map-marked-alt",
      desc: "Gunung vulkanik legendaris Lampung",
    },
    {
      type: "Destinasi",
      name: "Way Kambas",
      anchor: "#shop",
      icon: "fa-map-marked-alt",
      desc: "Taman nasional, wisata alam & edukasi",
    },
    {
      type: "Destinasi",
      name: "Pulau Kelagian",
      anchor: "#shop",
      icon: "fa-map-marked-alt",
      desc: "Pulau cantik dengan sunset memukau",
    },
    {
      type: "Paket Trip",
      name: "Open Trip Pahawang",
      anchor: "#shop",
      icon: "fa-ship",
      desc: "Mulai Rp 150.000 / orang",
    },
    {
      type: "Paket Trip",
      name: "Open Trip Pulau Wayang",
      anchor: "#shop",
      icon: "fa-ship",
      desc: "Mulai Rp 600.000 — Speed Boat",
    },
    {
      type: "Paket Trip",
      name: "Private Trip Wayang",
      anchor: "#shop",
      icon: "fa-users",
      desc: "Mulai Rp 3.000.000 — Rombongan eksklusif",
    },
    {
      type: "Paket Trip",
      name: "Private Trip Pahawang",
      anchor: "#shop",
      icon: "fa-users",
      desc: "Mulai Rp 2.000.000 — Premium & santai",
    },
    {
      type: "Paket Trip",
      name: "Trip Sebesi Krakatau",
      anchor: "#shop",
      icon: "fa-mountain",
      desc: "Mulai Rp 700.000 — 2H1M camping",
    },
    {
      type: "Paket Trip",
      name: "Trip Way Kambas",
      anchor: "#shop",
      icon: "fa-tree",
      desc: "Mulai Rp 1.700.000 — Family trip",
    },
    {
      type: "Watersport",
      name: "Kano Transparan",
      anchor: "#watersport",
      icon: "fa-water",
      desc: "Rp 150.000 — 10 menit, foto estetik",
    },
    {
      type: "Watersport",
      name: "Sea Walker",
      anchor: "#watersport",
      icon: "fa-water",
      desc: "Rp 150.000 — Jalan di bawah laut",
    },
    {
      type: "Watersport",
      name: "Jetski",
      anchor: "#watersport",
      icon: "fa-bolt",
      desc: "Rp 1.000.000 — Adrenalin tinggi",
    },
    {
      type: "Watersport",
      name: "Banana Boat",
      anchor: "#watersport",
      icon: "fa-users",
      desc: "Rp 35.000 — Seru untuk rombongan",
    },
    {
      type: "Watersport",
      name: "Donat Boat",
      anchor: "#watersport",
      icon: "fa-smile",
      desc: "Rp 35.000 — Fun ride bareng teman",
    },
    {
      type: "Watersport",
      name: "Paddle Board",
      anchor: "#watersport",
      icon: "fa-water",
      desc: "Rp 75.000 — Santai & healing",
    },
    {
      type: "Fasilitas",
      name: "Snorkeling",
      anchor: "#shop",
      icon: "fa-fish",
      desc: "Tersedia di hampir semua paket",
    },
    {
      type: "Fasilitas",
      name: "Free Dokumentasi",
      anchor: "#shop",
      icon: "fa-camera",
      desc: "Foto & video profesional gratis",
    },
    {
      type: "Fasilitas",
      name: "Dokumentasi Drone",
      anchor: "#watersport",
      icon: "fa-camera",
      desc: "Aerial shot eksklusif",
    },
    {
      type: "Fasilitas",
      name: "Tour Guide",
      anchor: "#about",
      icon: "fa-user-tie",
      desc: "Guide profesional & ramah",
    },
    {
      type: "Fasilitas",
      name: "Island Hopping",
      anchor: "#shop",
      icon: "fa-ship",
      desc: "Jelajah beberapa pulau sekaligus",
    },
    {
      type: "Fasilitas",
      name: "Camping",
      anchor: "#shop",
      icon: "fa-campground",
      desc: "Tersedia di paket Sebesi Krakatau",
    },
    {
      type: "Info",
      name: "Booking / Reservasi",
      anchor: "https://wa.me/6282281354343",
      icon: "fa-whatsapp",
      desc: "Hubungi via WhatsApp",
    },
    {
      type: "Info",
      name: "Jam Buka",
      anchor: "#home",
      icon: "fa-clock",
      desc: "Setiap hari, 24 jam non-stop",
    },
    {
      type: "Info",
      name: "Lokasi / Meeting Point",
      anchor: "#home",
      icon: "fa-map-pin",
      desc: "Dermaga Ketapang, Lampung",
    },
    {
      type: "Info",
      name: "Rating",
      anchor: "#ai-command",
      icon: "fa-star",
      desc: "4.9 dari 1.284+ review",
    },
    {
      type: "Info",
      name: "Tentang Funtrip",
      anchor: "#about",
      icon: "fa-info-circle",
      desc: "Open trip & private trip Lampung",
    },
  ];
  const BADGE_COLOR = {
    Destinasi: { bg: "#0ea5e9", text: "#fff" },
    "Paket Trip": { bg: "#16a34a", text: "#fff" },
    Watersport: { bg: "#0891b2", text: "#fff" },
    Fasilitas: { bg: "#7c3aed", text: "#fff" },
    Info: { bg: "#d97706", text: "#fff" },
  };
  const style = document.createElement("style");
  style.textContent = `
    .ft-search-wrap{position:relative;width:100%;max-width:520px;margin:2.5rem auto 0;}
    .ft-search-dropdown{position:absolute;top:calc(100% + 8px);left:0;right:0;background:rgba(10,20,30,0.97);backdrop-filter:blur(20px);border:1px solid rgba(56,189,248,0.5);border-radius:1.5rem;max-height:380px;overflow-y:auto;z-index:9999;box-shadow:0 20px 60px rgba(0,0,0,0.6),0 0 30px rgba(56,189,248,0.15);display:none;}
    .ft-search-dropdown.visible{display:block;}
    .ft-search-item{display:flex;align-items:center;gap:1.2rem;padding:1.2rem 1.6rem;cursor:pointer;border-bottom:1px solid rgba(255,255,255,0.06);transition:background 0.2s;}
    .ft-search-item:last-child{border-bottom:none;}
    .ft-search-item:hover{background:rgba(56,189,248,0.12);}
    .ft-search-item .ft-icon{width:38px;height:38px;border-radius:50%;flex-shrink:0;display:flex;align-items:center;justify-content:center;background:rgba(56,189,248,0.15);color:#7dd3fc;font-size:1.5rem;}
    .ft-search-item .ft-info{flex:1;text-align:left;}
    .ft-search-item .ft-info strong{display:block;color:#fff;font-size:1.5rem;}
    .ft-search-item .ft-info span{color:rgba(255,255,255,0.6);font-size:1.2rem;}
    .ft-search-item .ft-badge{font-size:1rem;font-weight:700;padding:0.3rem 0.9rem;border-radius:50px;flex-shrink:0;}
    .ft-search-empty{padding:2.5rem;text-align:center;color:rgba(255,255,255,0.55);font-size:1.4rem;}
    .ft-search-empty i{font-size:3rem;display:block;margin-bottom:1rem;color:rgba(56,189,248,0.4);}
    .ft-search-dropdown::-webkit-scrollbar{width:5px;}
    .ft-search-dropdown::-webkit-scrollbar-thumb{background:rgba(56,189,248,0.4);border-radius:50px;}
  `;
  document.head.appendChild(style);
  const heroSearch = document.querySelector(".hero-search");
  if (!heroSearch) return;
  const wrap = document.createElement("div");
  wrap.className = "ft-search-wrap";
  heroSearch.parentNode.insertBefore(wrap, heroSearch);
  wrap.appendChild(heroSearch);
  heroSearch.style.margin = "0";
  const dropdown = document.createElement("div");
  dropdown.className = "ft-search-dropdown";
  wrap.appendChild(dropdown);
  const input = document.getElementById("tripSearch");
  if (!input) return;
  function renderResults(query) {
    const q = query.trim().toLowerCase();
    dropdown.innerHTML = "";
    if (!q) {
      dropdown.classList.remove("visible");
      return;
    }
    const results = DATA.filter(
      (d) =>
        d.name.toLowerCase().includes(q) ||
        d.desc.toLowerCase().includes(q) ||
        d.type.toLowerCase().includes(q),
    ).slice(0, 8);
    if (results.length === 0) {
      dropdown.innerHTML = `<div class="ft-search-empty"><i class="fas fa-search"></i>Tidak ditemukan untuk "<b>${query}</b>".<br>Coba: destinasi, watersport, atau paket trip.</div>`;
      dropdown.classList.add("visible");
      return;
    }
    results.forEach((item) => {
      const bc = BADGE_COLOR[item.type] || { bg: "#555", text: "#fff" };
      const el = document.createElement("div");
      el.className = "ft-search-item";
      el.innerHTML = `<div class="ft-icon"><i class="fas ${item.icon}"></i></div><div class="ft-info"><strong>${item.name}</strong><span>${item.desc}</span></div><span class="ft-badge" style="background:${bc.bg};color:${bc.text}">${item.type}</span>`;
      el.addEventListener("click", () => {
        dropdown.classList.remove("visible");
        input.value = "";
        if (item.anchor.startsWith("http")) window.open(item.anchor, "_blank");
        else {
          const t = document.querySelector(item.anchor);
          if (t) t.scrollIntoView({ behavior: "smooth" });
        }
      });
      dropdown.appendChild(el);
    });
    dropdown.classList.add("visible");
  }
  input.addEventListener("input", function () {
    renderResults(this.value);
  });
  input.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
      e.preventDefault();
      const first = dropdown.querySelector(".ft-search-item");
      if (first) first.click();
    }
    if (e.key === "Escape") dropdown.classList.remove("visible");
  });
  document.addEventListener("click", function (e) {
    if (!wrap.contains(e.target)) dropdown.classList.remove("visible");
  });
  window.searchTrip = function () {
    const q = input.value.trim();
    if (!q) {
      alert("Masukkan kata kunci pencarian dulu.");
      return;
    }
    renderResults(q);
  };
})();

/* ── PATCH 4: PRICE CALCULATOR (FULL VERSION) ────────────────────────────── */
(function initPriceCalculator() {
  function run() {
    const captionPanel = document.querySelector(".caption-panel");
    if (!captionPanel) return;

    captionPanel.innerHTML = `
      <div class="panel-top"><span>🧮 PRICE CALCULATOR</span><small>LIVE</small></div>
      <h3 style="font-family:'Playfair Display',serif;font-size:2.2rem;color:#fff;margin-bottom:0.5rem;">Kalkulator Harga Trip</h3>
      <p style="font-size:1.25rem;color:rgba(255,255,255,0.65);margin-bottom:1.4rem;">Pilih paket, watersport & penginapan — harga + pajak tampil otomatis!</p>
 
      <!-- TABS -->
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:1.4rem;">
        <button type="button" class="ft-tab active" data-tab="trip">🚤 Paket Trip</button>
        <button type="button" class="ft-tab" data-tab="water">🌊 Watersport</button>
        <button type="button" class="ft-tab" data-tab="villa">🏠 Penginapan</button>
        <button type="button" class="ft-tab" data-tab="summary">🧾 Ringkasan</button>
      </div>
 
      <!-- TAB: TRIP -->
      <div class="ft-section" id="ft-tab-trip">
        <div class="ft-field">
          <label class="ft-label">🗺️ Pilih Paket Trip</label>
          <select id="ft-t-pkg" class="ft-input">
            <option value="">-- Pilih paket --</option>
            <option value="pahawang-open|150000|open">Open Trip Pahawang – Rp 150.000/orang</option>
            <option value="wayang-open|600000|open">Open Trip Pulau Wayang – Rp 600.000/orang</option>
            <option value="wayang-private|3000000|private">Private Trip Wayang – Rp 3.000.000/rombongan</option>
            <option value="pahawang-private|2000000|private">Private Trip Pahawang – Rp 2.000.000/rombongan</option>
            <option value="sebesi|700000|open">Trip Sebesi Krakatau – Rp 700.000/orang</option>
            <option value="waykambas|1700000|open">Trip Way Kambas – Rp 1.700.000/orang</option>
          </select>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:1rem;margin-top:1rem;">
          <div class="ft-field">
            <label class="ft-label">📅 Tanggal Keberangkatan</label>
            <input type="date" id="ft-t-date" class="ft-input" min="">
          </div>
          <div class="ft-field">
            <label class="ft-label">👥 Jumlah Orang</label>
            <div style="display:flex;align-items:center;gap:0.8rem;margin-top:0.4rem;">
              <button type="button" class="ft-pax-btn" id="ft-t-minus">−</button>
              <span id="ft-t-pax" style="font-size:2.2rem;font-weight:900;color:#2dd4bf;min-width:3rem;text-align:center;">1</span>
              <button type="button" class="ft-pax-btn" id="ft-t-plus">+</button>
            </div>
          </div>
        </div>
        <div id="ft-t-weekend" style="display:none;margin-top:0.8rem;padding:0.7rem 1rem;background:rgba(250,204,21,0.1);border:1px solid rgba(250,204,21,0.3);border-radius:0.8rem;">
          <span style="font-size:1.2rem;color:#facc15;">⚡ Hari weekend — surcharge +10% akan diterapkan</span>
        </div>
        <button type="button" class="ft-add-btn" id="ft-t-add">+ Tambah ke Keranjang</button>
      </div>
 
      <!-- TAB: WATERSPORT -->
      <div class="ft-section" id="ft-tab-water" style="display:none;">
        <div class="ft-field">
          <label class="ft-label">🌊 Pilih Aktivitas Watersport</label>
          <select id="ft-w-pkg" class="ft-input">
            <option value="">-- Pilih aktivitas --</option>
            <option value="kano|150000">Kano Transparan – Rp 150.000/orang</option>
            <option value="seawalker|150000">Sea Walker – Rp 150.000/orang</option>
            <option value="jetski|1000000">Jetski – Rp 1.000.000/unit</option>
            <option value="banana|35000">Banana Boat – Rp 35.000/orang</option>
            <option value="donat|35000">Donat Boat – Rp 35.000/orang</option>
            <option value="paddle|75000">Paddle Board – Rp 75.000/orang</option>
          </select>
        </div>
        <div class="ft-field" style="margin-top:1rem;">
          <label class="ft-label">👥 Jumlah Orang / Unit</label>
          <div style="display:flex;align-items:center;gap:0.8rem;margin-top:0.4rem;">
            <button type="button" class="ft-pax-btn" id="ft-w-minus">−</button>
            <span id="ft-w-pax" style="font-size:2.2rem;font-weight:900;color:#2dd4bf;min-width:3rem;text-align:center;">1</span>
            <button type="button" class="ft-pax-btn" id="ft-w-plus">+</button>
          </div>
        </div>
        <button type="button" class="ft-add-btn" id="ft-w-add">+ Tambah ke Keranjang</button>
      </div>
 
      <!-- TAB: VILLA -->
      <div class="ft-section" id="ft-tab-villa" style="display:none;">
        <div class="ft-field">
          <label class="ft-label">🏠 Pilih Penginapan</label>
          <select id="ft-v-pkg" class="ft-input">
            <option value="">-- Pilih penginapan --</option>
            <option value="andreas|1200000">Andreas Resort – Rp 1.200.000/malam</option>
            <option value="teras|850000">Teras Pahawang – Rp 850.000/malam</option>
            <option value="mangrove|1500000">Villa Mangrove – Rp 1.500.000/malam</option>
            <option value="sebesi-home|350000">Homestay Sebesi – Rp 350.000/malam</option>
            <option value="grand-elty|1800000">Grand Elty Krakatoa – Rp 1.800.000/malam</option>
            <option value="pahawang-indo|400000">Pahawang Indonesia – Rp 400.000/malam</option>
          </select>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:1rem;margin-top:1rem;">
          <div class="ft-field">
            <label class="ft-label">📅 Check-in</label>
            <input type="date" id="ft-v-checkin" class="ft-input">
          </div>
          <div class="ft-field">
            <label class="ft-label">📅 Check-out</label>
            <input type="date" id="ft-v-checkout" class="ft-input">
          </div>
        </div>
        <div class="ft-field" style="margin-top:1rem;">
          <label class="ft-label">🛏️ Jumlah Kamar</label>
          <div style="display:flex;align-items:center;gap:0.8rem;margin-top:0.4rem;">
            <button type="button" class="ft-pax-btn" id="ft-v-minus">−</button>
            <span id="ft-v-rooms" style="font-size:2.2rem;font-weight:900;color:#2dd4bf;min-width:3rem;text-align:center;">1</span>
            <button type="button" class="ft-pax-btn" id="ft-v-plus">+</button>
          </div>
        </div>
        <div id="ft-v-nights-note" style="display:none;margin-top:0.8rem;padding:0.7rem 1rem;background:rgba(45,212,191,0.08);border:1px solid rgba(45,212,191,0.25);border-radius:0.8rem;font-size:1.2rem;color:rgba(255,255,255,0.7);"></div>
        <button type="button" class="ft-add-btn" id="ft-v-add">+ Tambah ke Keranjang</button>
      </div>
 
      <!-- TAB: SUMMARY -->
      <div class="ft-section" id="ft-tab-summary" style="display:none;">
        <div id="ft-cart-list">
          <div style="text-align:center;padding:2rem;color:rgba(255,255,255,0.4);font-size:1.3rem;">
            🛒 Keranjang masih kosong.<br>Tambah paket dari tab di atas.
          </div>
        </div>
        <div style="height:1px;background:rgba(255,255,255,0.1);margin:1rem 0;"></div>
        <div class="ft-sum-row"><span>Subtotal</span><span id="ft-s-subtotal">Rp 0</span></div>
        <div class="ft-sum-row" id="ft-s-surcharge-row" style="display:none;">
          <span>Surcharge Weekend <span style="background:rgba(250,204,21,0.2);color:#facc15;padding:2px 8px;border-radius:6px;font-size:1.1rem;">+10%</span></span>
          <span id="ft-s-surcharge">Rp 0</span>
        </div>
        <div class="ft-sum-row" id="ft-s-tax-row" style="display:none;">
          <span>PPN <span style="background:rgba(56,189,248,0.15);color:#7dd3fc;padding:2px 8px;border-radius:6px;font-size:1.1rem;">11%</span></span>
          <span id="ft-s-tax">Rp 0</span>
        </div>
        <div style="height:1px;background:rgba(255,255,255,0.1);margin:0.8rem 0;"></div>
        <div class="ft-sum-row" style="font-size:1.8rem;font-weight:900;color:#2dd4bf;">
          <span>Total Estimasi</span>
          <span id="ft-s-total">Rp 0</span>
        </div>
        <p style="font-size:1.1rem;color:rgba(255,255,255,0.45);margin-top:0.6rem;">Harga sudah termasuk PPN 11%. Surcharge 10% berlaku Sabtu/Minggu untuk paket trip.</p>
        <button type="button" id="ft-wa-btn" style="display:flex;align-items:center;justify-content:center;gap:0.8rem;width:100%;padding:1.4rem;background:linear-gradient(135deg,#22c55e,#0ea5e9);color:#fff;font-size:1.5rem;font-weight:900;cursor:pointer;border:none;font-family:inherit;border-radius:1.2rem;margin-top:1rem;">
          <i class="fab fa-whatsapp"></i> Pesan Sekarang via WhatsApp
        </button>
      </div>
    `;

    /* ── CSS ── */
    const style = document.createElement("style");
    style.textContent = `
      .ft-tab {
        padding: 0.7rem 1.3rem;
        border-radius: 1rem;
        border: 1.5px solid rgba(125,211,252,0.25);
        background: rgba(255,255,255,0.05);
        color: rgba(255,255,255,0.6);
        font-size: 1.25rem;
        font-family: inherit;
        cursor: pointer;
        transition: all .2s;
      }
      .ft-tab.active {
        background: rgba(45,212,191,0.15);
        border-color: rgba(45,212,191,0.5);
        color: #2dd4bf;
        font-weight: 700;
      }
      .ft-section { display: block; }
      .ft-label {
        display: block;
        font-size: 1.2rem;
        font-weight: 800;
        color: rgba(255,255,255,0.75);
        margin-bottom: 0.6rem;
      }
      .ft-field { display: flex; flex-direction: column; }
      .ft-input {
        width: 100%;
        padding: 1.1rem 1.4rem;
        border-radius: 1.2rem;
        background: rgba(255,255,255,0.08);
        border: 1.5px solid rgba(125,211,252,0.3);
        color: #fff;
        font-size: 1.35rem;
        font-family: inherit;
        outline: none;
        cursor: pointer;
      }
      .ft-input option { background: #0a1420; color: #fff; }
      .ft-pax-btn {
        width: 38px; height: 38px;
        border-radius: 50%;
        background: rgba(56,189,248,0.15);
        border: 1.5px solid rgba(56,189,248,0.35);
        color: #7dd3fc;
        font-size: 2rem;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        font-family: inherit;
        flex-shrink: 0;
      }
      .ft-add-btn {
        margin-top: 1.2rem;
        width: 100%;
        padding: 1.1rem;
        border-radius: 1.2rem;
        background: rgba(45,212,191,0.12);
        border: 1.5px dashed rgba(45,212,191,0.4);
        color: #2dd4bf;
        font-size: 1.35rem;
        font-weight: 700;
        cursor: pointer;
        font-family: inherit;
        transition: background .2s;
      }
      .ft-add-btn:hover { background: rgba(45,212,191,0.22); }
      .ft-cart-item {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.8rem;
        padding: 1rem 1.2rem;
        background: rgba(255,255,255,0.05);
        border: 1px solid rgba(255,255,255,0.08);
        border-radius: 1.2rem;
        margin-bottom: 0.7rem;
      }
      .ft-cart-icon {
        width: 36px; height: 36px;
        border-radius: 0.8rem;
        display: flex; align-items: center; justify-content: center;
        font-size: 1.5rem; flex-shrink: 0;
      }
      .ft-cart-name { font-size: 1.3rem; font-weight: 700; color: #fff; }
      .ft-cart-sub  { font-size: 1.1rem; color: rgba(255,255,255,0.5); }
      .ft-cart-price { font-size: 1.35rem; font-weight: 700; color: #2dd4bf; flex-shrink: 0; }
      .ft-cart-del {
        background: none; border: none;
        color: rgba(255,255,255,0.3);
        font-size: 1.6rem; cursor: pointer;
        padding: 0 0.2rem; flex-shrink: 0;
      }
      .ft-cart-del:hover { color: #f87171; }
      .ft-sum-row {
        display: flex;
        justify-content: space-between;
        font-size: 1.4rem;
        color: rgba(255,255,255,0.7);
        margin-bottom: 0.6rem;
      }
    `;
    document.head.appendChild(style);

    /* ── STATE ── */
    const cart = [];
    const pax = { t: 1, w: 1, v: 1 };

    const pkgNames = {
      "pahawang-open": "Open Trip Pahawang",
      "wayang-open": "Open Trip Pulau Wayang",
      "wayang-private": "Private Trip Wayang",
      "pahawang-private": "Private Trip Pahawang",
      sebesi: "Trip Sebesi Krakatau",
      waykambas: "Trip Way Kambas",
      kano: "Kano Transparan",
      seawalker: "Sea Walker",
      jetski: "Jetski",
      banana: "Banana Boat",
      donat: "Donat Boat",
      paddle: "Paddle Board",
      andreas: "Andreas Resort",
      teras: "Teras Pahawang",
      mangrove: "Villa Mangrove",
      "sebesi-home": "Homestay Sebesi",
      "grand-elty": "Grand Elty Krakatoa",
      "pahawang-indo": "Pahawang Indonesia",
    };

    const TAX_RATE = 0.11;
    const SURCHARGE = 0.1;

    function rupiah(n) {
      return "Rp " + Math.round(n).toLocaleString("id-ID");
    }

    function isWeekend(dateStr) {
      if (!dateStr) return false;
      const day = new Date(dateStr + "T00:00:00").getDay();
      return day === 0 || day === 6;
    }

    function fmtDate(d) {
      if (!d) return "";
      return new Date(d + "T00:00:00").toLocaleDateString("id-ID", {
        day: "numeric",
        month: "short",
        year: "numeric",
      });
    }

    function getNights() {
      const ci = document.getElementById("ft-v-checkin").value;
      const co = document.getElementById("ft-v-checkout").value;
      if (ci && co && co > ci) {
        return Math.round((new Date(co) - new Date(ci)) / 86400000);
      }
      return 0;
    }

    /* ── TABS ── */
    document.querySelectorAll(".ft-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        const tab = btn.dataset.tab;
        document
          .querySelectorAll(".ft-tab")
          .forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        document
          .querySelectorAll(".ft-section")
          .forEach((s) => (s.style.display = "none"));
        document.getElementById("ft-tab-" + tab).style.display = "block";
        if (tab === "summary") renderCart();
      });
    });

    /* ── PAX CONTROLS ── */
    function bindPax(key, minusId, plusId, displayId, min, max) {
      document.getElementById(minusId).addEventListener("click", () => {
        if (pax[key] > min) {
          pax[key]--;
          document.getElementById(displayId).textContent = pax[key];
        }
        if (key === "t") checkWeekend();
        if (key === "v") updateNightsNote();
      });
      document.getElementById(plusId).addEventListener("click", () => {
        if (pax[key] < max) {
          pax[key]++;
          document.getElementById(displayId).textContent = pax[key];
        }
        if (key === "t") checkWeekend();
        if (key === "v") updateNightsNote();
      });
    }
    bindPax("t", "ft-t-minus", "ft-t-plus", "ft-t-pax", 1, 50);
    bindPax("w", "ft-w-minus", "ft-w-plus", "ft-w-pax", 1, 50);
    bindPax("v", "ft-v-minus", "ft-v-plus", "ft-v-rooms", 1, 20);

    /* ── WEEKEND CHECK ── */
    function checkWeekend() {
      const d = document.getElementById("ft-t-date").value;
      document.getElementById("ft-t-weekend").style.display = isWeekend(d)
        ? "block"
        : "none";
    }
    document
      .getElementById("ft-t-date")
      .addEventListener("change", checkWeekend);
    document.getElementById("ft-t-date").min = new Date()
      .toISOString()
      .split("T")[0];

    /* ── NIGHTS NOTE ── */
    function updateNightsNote() {
      const nights = getNights();
      const note = document.getElementById("ft-v-nights-note");
      if (nights > 0) {
        note.style.display = "block";
        note.textContent =
          "✅ Durasi: " + nights + " malam × " + pax.v + " kamar";
      } else {
        note.style.display = "none";
      }
    }
    document
      .getElementById("ft-v-checkin")
      .addEventListener("change", updateNightsNote);
    document
      .getElementById("ft-v-checkout")
      .addEventListener("change", updateNightsNote);

    /* ── ADD TO CART ── */
    document.getElementById("ft-t-add").addEventListener("click", () => {
      const sel = document.getElementById("ft-t-pkg").value;
      if (!sel) {
        alert("Pilih paket trip dulu.");
        return;
      }
      const [id, price, mode] = sel.split("|");
      const isPrivate = mode === "private";
      const base = parseInt(price);
      const qty = pax.t;
      const subtotal = isPrivate ? base : base * qty;
      const date = document.getElementById("ft-t-date").value;
      const weekend = isWeekend(date);
      const surcharge = weekend ? subtotal * SURCHARGE : 0;
      cart.push({
        id: "trip-" + Date.now(),
        type: "trip",
        name: pkgNames[id] || id,
        price: subtotal,
        surcharge,
        desc:
          (isPrivate ? "Rombongan " + qty + " orang" : qty + " orang") +
          (date ? " · " + fmtDate(date) : ""),
      });
      switchToSummary();
    });

    document.getElementById("ft-w-add").addEventListener("click", () => {
      const sel = document.getElementById("ft-w-pkg").value;
      if (!sel) {
        alert("Pilih aktivitas watersport dulu.");
        return;
      }
      const [id, price] = sel.split("|");
      cart.push({
        id: "water-" + Date.now(),
        type: "water",
        name: pkgNames[id] || id,
        price: parseInt(price) * pax.w,
        surcharge: 0,
        desc: pax.w + " orang/unit",
      });
      switchToSummary();
    });

    document.getElementById("ft-v-add").addEventListener("click", () => {
      const sel = document.getElementById("ft-v-pkg").value;
      if (!sel) {
        alert("Pilih penginapan dulu.");
        return;
      }
      const [id, price] = sel.split("|");
      const nights = getNights() || 1;
      const ci = document.getElementById("ft-v-checkin").value;
      cart.push({
        id: "villa-" + Date.now(),
        type: "villa",
        name: pkgNames[id] || id,
        price: parseInt(price) * nights * pax.v,
        surcharge: 0,
        desc:
          nights +
          " malam × " +
          pax.v +
          " kamar" +
          (ci ? " · " + fmtDate(ci) : ""),
      });
      switchToSummary();
    });

    function switchToSummary() {
      document.querySelectorAll(".ft-tab").forEach((b) => {
        b.classList.toggle("active", b.dataset.tab === "summary");
      });
      document
        .querySelectorAll(".ft-section")
        .forEach((s) => (s.style.display = "none"));
      document.getElementById("ft-tab-summary").style.display = "block";
      renderCart();
    }

    /* ── RENDER CART ── */
    function removeItem(id) {
      const idx = cart.findIndex((c) => c.id === id);
      if (idx > -1) cart.splice(idx, 1);
      renderCart();
    }
    window._ftRemove = removeItem;

    const typeIcon = {
      trip: { bg: "rgba(45,212,191,0.12)", icon: "🚤" },
      water: { bg: "rgba(56,189,248,0.12)", icon: "🌊" },
      villa: { bg: "rgba(250,204,21,0.12)", icon: "🏠" },
    };

    function renderCart() {
      const list = document.getElementById("ft-cart-list");
      if (!list) return;

      if (!cart.length) {
        list.innerHTML = `<div style="text-align:center;padding:2rem;color:rgba(255,255,255,0.4);font-size:1.3rem;">🛒 Keranjang masih kosong.<br>Tambah paket dari tab di atas.</div>`;
        ["ft-s-subtotal", "ft-s-total"].forEach((id) => {
          const el = document.getElementById(id);
          if (el) el.textContent = "Rp 0";
        });
        ["ft-s-tax-row", "ft-s-surcharge-row"].forEach((id) => {
          const el = document.getElementById(id);
          if (el) el.style.display = "none";
        });
        return;
      }

      list.innerHTML = cart
        .map((c) => {
          const ti = typeIcon[c.type] || typeIcon.trip;
          return `<div class="ft-cart-item">
          <div class="ft-cart-icon" style="background:${ti.bg};">${ti.icon}</div>
          <div style="flex:1;min-width:0;">
            <div class="ft-cart-name">${c.name}</div>
            <div class="ft-cart-sub">${c.desc}</div>
          </div>
          <span class="ft-cart-price">${rupiah(c.price + c.surcharge)}</span>
          <button class="ft-cart-del" onclick="window._ftRemove('${c.id}')">×</button>
        </div>`;
        })
        .join("");

      const subtotal = cart.reduce((a, c) => a + c.price, 0);
      const surcharge = cart.reduce((a, c) => a + c.surcharge, 0);
      const taxBase = subtotal + surcharge;
      const tax = Math.round(taxBase * TAX_RATE);
      const total = taxBase + tax;

      document.getElementById("ft-s-subtotal").textContent = rupiah(
        subtotal + surcharge,
      );
      document.getElementById("ft-s-tax").textContent = rupiah(tax);
      document.getElementById("ft-s-total").textContent = rupiah(total);

      const taxRow = document.getElementById("ft-s-tax-row");
      const surRow = document.getElementById("ft-s-surcharge-row");
      if (taxRow) taxRow.style.display = "flex";
      if (surRow) {
        surRow.style.display = surcharge > 0 ? "flex" : "none";
        const surEl = document.getElementById("ft-s-surcharge");
        if (surEl) surEl.textContent = rupiah(surcharge);
      }

      /* WhatsApp */
      const waBtn = document.getElementById("ft-wa-btn");
      if (waBtn) {
        waBtn.onclick = () => {
          const lines = cart
            .map(
              (c) =>
                "- " +
                c.name +
                " (" +
                c.desc +
                "): " +
                rupiah(c.price + c.surcharge),
            )
            .join("\n");
          const msg = encodeURIComponent(
            "Halo Admin Funtrip, saya ingin memesan:\n" +
              lines +
              "\n\nSubtotal: " +
              rupiah(subtotal + surcharge) +
              "\nPPN 11%: " +
              rupiah(tax) +
              "\nTotal: " +
              rupiah(total) +
              "\n\nMohon konfirmasi ketersediaan. Terima kasih!",
          );
          window.open("https://wa.me/6282281354343?text=" + msg, "_blank");
        };
      }
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", run);
  } else {
    run();
  }
})();

/* ── PATCH 5: TESTIMONIAL POP-UP ──────────────────────────── */
(function initTestimonialPopup() {
  const TESTIMONIALS = [
    {
      name: "Budi Santoso",
      city: "Jakarta",
      platform: "Google Maps",
      date: "12 Mei 2026",
      pkg: "Open Trip Pahawang",
      stars: 5,
      text: "Ikut open trip ke Pahawang sendirian awalnya ragu, tapi ternyata seru bgt! Temen baru dapet, guide-nya ramah, underwater-nya juara pas snorkeling di Nemo Garden. Worth it parah!",
    },
    {
      name: "Siti Rahmawati",
      city: "Bandung",
      platform: "Instagram DM",
      date: "03 Mei 2026",
      pkg: "Open Trip Pahawang",
      stars: 5,
      text: "Pahawang gak pernah gagal! Pasirnya putih bersih, airnya bening banget kayak kaca. Paket open trip-nya murah tapi fasilitas gak murahan. Makan siangnya enak pol!",
    },
    {
      name: "Rian Hidayat",
      city: "Palembang",
      platform: "TikTok",
      date: "28 Apr 2026",
      pkg: "Open Trip Pahawang",
      stars: 5,
      text: "Gokil sih ini, dapet dokumentasi gopro gratis dan hasilnya bagus-bagus buat feeds IG. Rekomendasi banget buat yang mau liburan hemat tapi dapet banyak spot foto.",
    },
    {
      name: "Hendra Wijaya",
      city: "Jakarta Pusat",
      platform: "Google Maps",
      date: "24 Mei 2026",
      pkg: "Private Trip Krakatau",
      stars: 5,
      text: "Sewa private trip sekeluarga ke Krakatau lewat Pulau Sebesi. Pengalaman magis banget bisa trekking di kaki Gunung Anak Krakatau. Sangat edukatif buat anak-anak.",
    },
    {
      name: "Lani Marlina",
      city: "Bandung Barat",
      platform: "Instagram Stories",
      date: "25 Apr 2026",
      pkg: "Private Trip Krakatau",
      stars: 5,
      text: "Cottage di Pulau Sebesi nyaman banget, suasananya tenang jauh dari bising kota. Guide private-nya informatif banget jelasin sejarah letusan Krakatau. Top bgt jasanya!",
    },
    {
      name: "Roni Perkasa",
      city: "Medan",
      platform: "Google Maps",
      date: "12 Apr 2026",
      pkg: "Trip Sebesi Krakatau",
      stars: 5,
      text: "Sensasi trekking subuh di Anak Krakatau ngejar sunrise itu gak ada duanya! Track-nya lumayan menantang tapi view dari atas bener-bener bayar tuntas semua lelah.",
    },
    {
      name: "Dimas & Tiara",
      city: "Tangerang",
      platform: "Honeymoon Package",
      date: "01 Jun 2026",
      pkg: "Paket Honeymoon",
      stars: 5,
      text: "Ambil paket honeymoon di cottage atas air Pahawang. Romantis parah, bangun tidur langsung liat laut jernih di bawah kaki. Makan malam romantis di pinggir pantai diatur rapi banget.",
    },
    {
      name: "HRD PT. Maju Bersama",
      city: "Jakarta",
      platform: "Corporate Outbound",
      date: "28 Mei 2026",
      pkg: "Gathering 50 Pax",
      stars: 5,
      text: "Sukses besar acara gathering kantor kami di Pulau Sebesi dan Pahawang. Total 50 pax ter-handle dengan sangat profesional. Games outbound-nya seru, krunya gercep dan sabar!",
    },
    {
      name: "Gilang Dirga",
      city: "Bandung",
      platform: "WhatsApp",
      date: "19 Mei 2026",
      pkg: "Combo Trip 3D2N",
      stars: 5,
      text: "Puas banget ambil paket combo Pahawang + Krakatau 3 hari 2 malam. Semua spot ikonik dapet semua. Capek trekking dan snorkeling tapi bener-bener puas, gak setengah-setengah liburannya.",
    },
    {
      name: "Citra Kirana",
      city: "Malang",
      platform: "Instagram Feed",
      date: "08 Jan 2026",
      pkg: "Private Sebesi Krakatau",
      stars: 5,
      text: "Pulau Sebesi asri banget, malam hari bisa liat bintang jelas banget dari depan penginapan (milky way). Besoknya lanjut eksplor Krakatau, bener-bener trip impian yang kesampaian!",
    },
    {
      name: "Mega Utami",
      city: "Bekasi",
      platform: "Google Maps",
      date: "15 Apr 2026",
      pkg: "Open Trip Pahawang",
      stars: 5,
      text: "Suka banget sama Pulau Pahawang Kecil, pas air surut pasir timbulnya cakep bgt buat foto-foto. Gak nyesel join open trip weekend kemarin, krunya kocak-kocak.",
    },
    {
      name: "Komunitas Fotografi",
      city: "Yogyakarta",
      platform: "Custom Trip",
      date: "03 Nov 2025",
      pkg: "Landscape Photography Trip",
      stars: 5,
      text: "Request paket trip khusus berburu sunrise di Krakatau dan lanskap di Sebesi diakomodir dengan sangat baik. Kru paham banget spot-spot estetis dan sudut pencahayaan yang pas.",
    },
  ];
  const PLATFORM_ICON = {
    "Google Maps": { icon: "fab fa-google", color: "#EA4335" },
    "Instagram DM": { icon: "fab fa-instagram", color: "#E1306C" },
    "Instagram Stories": { icon: "fab fa-instagram", color: "#E1306C" },
    "Instagram Feed": { icon: "fab fa-instagram", color: "#E1306C" },
    TikTok: { icon: "fab fa-tiktok", color: "#69C9D0" },
    WhatsApp: { icon: "fab fa-whatsapp", color: "#25D366" },
    "Honeymoon Package": { icon: "fas fa-heart", color: "#f43f5e" },
    "Corporate Outbound": { icon: "fas fa-briefcase", color: "#f59e0b" },
    "Custom Trip": { icon: "fas fa-camera", color: "#8b5cf6" },
  };
  const AVATAR_COLORS = [
    "#0ea5e9",
    "#22c55e",
    "#f59e0b",
    "#8b5cf6",
    "#ec4899",
    "#14b8a6",
    "#f97316",
  ];
  function avatarColor(n) {
    let h = 0;
    for (let c of n) h = (h * 31 + c.charCodeAt(0)) % AVATAR_COLORS.length;
    return AVATAR_COLORS[h];
  }
  function getInitials(n) {
    return n
      .split(" ")
      .slice(0, 2)
      .map((w) => w[0])
      .join("")
      .toUpperCase();
  }
  function getPM(p) {
    return PLATFORM_ICON[p] || { icon: "fas fa-star", color: "#facc15" };
  }

  const s = document.createElement("style");
  s.textContent = `
    #ft-testi-overlay{position:fixed;inset:0;z-index:1000000;background:rgba(1,10,18,0.88);backdrop-filter:blur(14px);display:flex;align-items:center;justify-content:center;opacity:0;pointer-events:none;transition:opacity 0.35s ease;padding:2rem;}
    #ft-testi-overlay.open{opacity:1;pointer-events:auto;}
    #ft-testi-modal{position:relative;width:100%;max-width:900px;max-height:88vh;background:linear-gradient(160deg,#071820,#0a2218 60%,#071418);border:1px solid rgba(45,212,191,0.35);border-radius:2.8rem;box-shadow:0 3rem 8rem rgba(0,0,0,0.7);overflow:hidden;display:flex;flex-direction:column;transform:translateY(30px) scale(0.96);transition:transform 0.4s cubic-bezier(0.16,1,0.3,1);}
    #ft-testi-overlay.open #ft-testi-modal{transform:translateY(0) scale(1);}
    .ft-testi-header{padding:2.4rem 3rem 1.8rem;border-bottom:1px solid rgba(255,255,255,0.08);display:flex;align-items:center;justify-content:space-between;flex-shrink:0;background:rgba(255,255,255,0.03);}
    .ft-testi-header-left h2{font-family:'Playfair Display',serif;font-size:2.8rem;color:#fff;margin-bottom:0.4rem;}
    .ft-testi-header-left p{font-size:1.3rem;color:rgba(255,255,255,0.55);}
    .ft-testi-header-left p span{color:#2dd4bf;font-weight:800;}
    .ft-testi-close{width:44px;height:44px;border-radius:50%;background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.15);color:rgba(255,255,255,0.7);font-size:2rem;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:0.25s;}
    .ft-testi-close:hover{background:rgba(239,68,68,0.2);color:#fff;transform:rotate(90deg);}
    .ft-testi-tabs{display:flex;gap:0.8rem;padding:1.6rem 3rem;overflow-x:auto;flex-shrink:0;scrollbar-width:none;border-bottom:1px solid rgba(255,255,255,0.06);}
    .ft-testi-tabs::-webkit-scrollbar{display:none;}
    .ft-tab-btn{padding:0.7rem 1.6rem;border-radius:50px;white-space:nowrap;font-size:1.25rem;font-weight:800;cursor:pointer;background:rgba(255,255,255,0.07);border:1px solid rgba(255,255,255,0.12);color:rgba(255,255,255,0.65);transition:0.25s;}
    .ft-tab-btn.active,.ft-tab-btn:hover{background:linear-gradient(135deg,rgba(22,163,74,0.25),rgba(14,165,233,0.2));border-color:rgba(45,212,191,0.45);color:#fff;}
    .ft-testi-grid{padding:2rem 2.4rem 2.4rem;overflow-y:auto;display:grid;grid-template-columns:repeat(2,1fr);gap:1.6rem;flex:1;}
    .ft-testi-grid::-webkit-scrollbar{width:4px;}
    .ft-testi-grid::-webkit-scrollbar-thumb{background:rgba(45,212,191,0.35);border-radius:99px;}
    .ft-testi-card{padding:2rem;border-radius:1.8rem;background:rgba(255,255,255,0.055);border:1px solid rgba(255,255,255,0.1);transition:0.3s ease;display:flex;flex-direction:column;gap:1.2rem;}
    .ft-testi-card:hover{background:rgba(45,212,191,0.07);border-color:rgba(45,212,191,0.28);transform:translateY(-4px);}
    .ft-card-top{display:flex;align-items:center;gap:1.2rem;}
    .ft-avatar{width:44px;height:44px;border-radius:50%;flex-shrink:0;display:flex;align-items:center;justify-content:center;font-size:1.6rem;font-weight:900;color:#fff;}
    .ft-card-meta{flex:1;min-width:0;}
    .ft-card-name{font-size:1.45rem;font-weight:800;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
    .ft-card-city{font-size:1.15rem;color:rgba(255,255,255,0.5);}
    .ft-platform-badge{display:flex;align-items:center;gap:0.5rem;padding:0.4rem 1rem;border-radius:50px;background:rgba(255,255,255,0.07);border:1px solid rgba(255,255,255,0.12);font-size:1.1rem;font-weight:800;color:rgba(255,255,255,0.7);white-space:nowrap;}
    .ft-stars{display:flex;gap:0.3rem;}
    .ft-stars i{color:#facc15;font-size:1.3rem;}
    .ft-card-pkg{display:inline-block;padding:0.45rem 1.1rem;border-radius:50px;background:rgba(45,212,191,0.12);border:1px solid rgba(45,212,191,0.25);font-size:1.1rem;font-weight:800;color:#5eead4;}
    .ft-card-text{font-size:1.35rem;line-height:1.7;color:rgba(255,255,255,0.82);font-style:italic;}
    .ft-card-date{font-size:1.1rem;color:rgba(255,255,255,0.38);margin-top:auto;}
    .ft-testi-footer{padding:1.5rem 3rem;border-top:1px solid rgba(255,255,255,0.06);display:flex;align-items:center;justify-content:space-between;gap:1.5rem;flex-shrink:0;flex-wrap:wrap;background:rgba(255,255,255,0.02);}
    .ft-footer-stats{display:flex;gap:2.5rem;}
    .ft-footer-stat{text-align:center;}
    .ft-footer-stat strong{display:block;font-size:2rem;color:#2dd4bf;font-weight:900;}
    .ft-footer-stat span{font-size:1.15rem;color:rgba(255,255,255,0.5);}
    .ft-footer-cta{display:inline-flex;align-items:center;gap:0.8rem;padding:1rem 2.2rem;border-radius:50px;background:linear-gradient(135deg,#16a34a,#0ea5e9);color:#fff;font-size:1.35rem;font-weight:900;cursor:pointer;border:none;font-family:inherit;transition:0.3s;text-decoration:none;}
    @media(max-width:640px){#ft-testi-modal{border-radius:2rem;}.ft-testi-header{padding:2rem 2rem 1.4rem;}.ft-testi-tabs{padding:1.2rem 2rem;}.ft-testi-grid{grid-template-columns:1fr;padding:1.5rem 1.6rem;}.ft-testi-footer{padding:1.2rem 1.6rem;}}
  `;
  document.head.appendChild(s);

  const CATS = [
    "Semua",
    "Pahawang",
    "Krakatau / Sebesi",
    "Private Trip",
    "Gathering / Combo",
  ];
  function filterCat(cat) {
    if (cat === "Semua") return TESTIMONIALS;
    if (cat === "Pahawang")
      return TESTIMONIALS.filter((t) =>
        t.pkg.toLowerCase().includes("pahawang"),
      );
    if (cat === "Krakatau / Sebesi")
      return TESTIMONIALS.filter(
        (t) =>
          t.pkg.toLowerCase().includes("krakatau") ||
          t.pkg.toLowerCase().includes("sebesi"),
      );
    if (cat === "Private Trip")
      return TESTIMONIALS.filter((t) =>
        t.pkg.toLowerCase().includes("private"),
      );
    if (cat === "Gathering / Combo")
      return TESTIMONIALS.filter((t) =>
        ["gathering", "combo", "honeymoon", "photography"].some((k) =>
          t.pkg.toLowerCase().includes(k),
        ),
      );
    return TESTIMONIALS;
  }
  function buildCards(list) {
    return list
      .map((t, i) => {
        const pm = getPM(t.platform);
        return `<div class="ft-testi-card" style="animation-delay:${i * 0.06}s">
        <div class="ft-card-top">
          <div class="ft-avatar" style="background:${avatarColor(t.name)}">${getInitials(t.name)}</div>
          <div class="ft-card-meta"><div class="ft-card-name">${t.name}</div><div class="ft-card-city">${t.city}</div></div>
          <div class="ft-platform-badge"><i class="${pm.icon}" style="color:${pm.color}"></i>${t.platform}</div>
        </div>
        <div class="ft-stars">${"<i class='fas fa-star'></i>".repeat(t.stars)}</div>
        <div class="ft-card-pkg">${t.pkg}</div>
        <div class="ft-card-text">${t.text}</div>
        <div class="ft-card-date">📅 ${t.date}</div>
      </div>`;
      })
      .join("");
  }

  const overlay = document.createElement("div");
  overlay.id = "ft-testi-overlay";
  overlay.innerHTML = `
    <div id="ft-testi-modal">
      <div class="ft-testi-header">
        <div class="ft-testi-header-left"><h2>✨ Kesan &amp; Pesan Traveler</h2><p>Cerita nyata dari <span>${TESTIMONIALS.length}+ pelanggan setia</span> Funtrip Lampung</p></div>
        <button class="ft-testi-close" id="ft-testi-close-btn">&times;</button>
      </div>
      <div class="ft-testi-tabs" id="ft-testi-tabs">${CATS.map((c, i) => `<button class="ft-tab-btn${i === 0 ? " active" : ""}" data-cat="${c}">${c}</button>`).join("")}</div>
      <div class="ft-testi-grid" id="ft-testi-grid">${buildCards(TESTIMONIALS)}</div>
      <div class="ft-testi-footer">
        <div class="ft-footer-stats">
          <div class="ft-footer-stat"><strong>4.9</strong><span>Rating</span></div>
          <div class="ft-footer-stat"><strong>3421+</strong><span>Traveler</span></div>
          <div class="ft-footer-stat"><strong>1284+</strong><span>Reviews</span></div>
        </div>
        <a href="https://wa.me/6282281354343?text=Halo%20Admin%20Funtrip%2C%20saya%20ingin%20konsultasi%20trip%20ke%20Lampung!" target="_blank" class="ft-footer-cta"><i class="fab fa-whatsapp"></i> Mulai Trip Kamu</a>
      </div>
    </div>`;
  document.body.appendChild(overlay);

  document
    .getElementById("ft-testi-tabs")
    .addEventListener("click", function (e) {
      const btn = e.target.closest(".ft-tab-btn");
      if (!btn) return;
      document
        .querySelectorAll(".ft-tab-btn")
        .forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById("ft-testi-grid").innerHTML = buildCards(
        filterCat(btn.dataset.cat),
      );
    });

  function openModal() {
    overlay.classList.add("open");
    document.body.style.overflow = "hidden";
  }
  function closeModal() {
    overlay.classList.remove("open");
    document.body.style.overflow = "";
  }
  document
    .getElementById("ft-testi-close-btn")
    .addEventListener("click", closeModal);
  overlay.addEventListener("click", function (e) {
    if (e.target === overlay) closeModal();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeModal();
  });

  function attachAboutBtn() {
    const btn = document.querySelector(".about-btn");
    if (!btn) return;
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      openModal();
    });
    btn.textContent = "Kesan & Pesan 💬";
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", attachAboutBtn);
  else attachAboutBtn();
})();

/* ── PATCH 6: CITRA BUBBLE CHAT ───────────────────────────── */
(function initCitraBubble() {
  function run() {
    const oldWelcome = document.getElementById("citraWelcome");
    const oldFloating = document.getElementById("citraFloating");
    setTimeout(() => {
      if (oldWelcome) oldWelcome.style.display = "none";
    }, 90000000);
    if (oldFloating) oldFloating.style.display = "none";

    const WA = "6282281354343";
    const WA_LINKS = {
      destinasi: `https://wa.me/${WA}?text=Halo%20Citra%2C%20saya%20butuh%20rekomendasi%20destinasi%20trip%20ke%20Lampung%20%F0%9F%8C%8A`,
      paket: `https://wa.me/${WA}?text=Halo%20Citra%2C%20saya%20mau%20tanya%20info%20paket%20trip%20dan%20harga%20yang%20tersedia%20%F0%9F%93%8B`,
      watersport: `https://wa.me/${WA}?text=Halo%20Citra%2C%20saya%20ingin%20tahu%20info%20aktivitas%20watersport%20di%20Lampung%20%F0%9F%8F%84`,
    };
    const style = document.createElement("style");
    style.textContent = `
      #citra-bubble-wrap{position:fixed;bottom:2rem;right:2rem;z-index:999999;display:flex;flex-direction:column;align-items:flex-end;gap:1rem;}
      #citra-popup-card{width:290px;background:#fff;border-radius:1.8rem 1.8rem 0.4rem 1.8rem;box-shadow:0 1.5rem 4rem rgba(0,0,0,0.22);overflow:hidden;display:none;flex-direction:column;}
      #citra-popup-card.open{display:flex;}
      .citra-card-header{background:linear-gradient(135deg,#16a34a,#0ea5e9);padding:1.4rem 1.6rem 1rem;display:flex;align-items:center;gap:1rem;position:relative;}
      .citra-card-header img{width:46px;height:46px;border-radius:50%;object-fit:cover;object-position:top;border:2px solid rgba(255,255,255,0.7);flex-shrink:0;}
      .citra-card-header-text h4{font-size:1.5rem;font-weight:800;color:#fff;margin:0 0 0.2rem;}
      .citra-card-header-text p{font-size:1.1rem;color:rgba(255,255,255,0.88);margin:0;}
      #citra-close-btn{position:absolute;top:0.8rem;right:1rem;background:none;border:none;color:rgba(255,255,255,0.85);font-size:2rem;cursor:pointer;line-height:1;}
      .citra-card-body{padding:1.4rem 1.4rem 1.6rem;background:#fff;}
      .citra-greeting{font-size:1.35rem;color:#334155;margin-bottom:1.2rem;line-height:1.55;}
      .citra-action-btns{display:flex;flex-direction:column;gap:0.8rem;}
      .citra-action-btns a{display:flex;align-items:center;gap:0.9rem;padding:1rem 1.4rem;border-radius:1rem;background:#f1f5f9;border:1.5px solid #e2e8f0;color:#0f172a;font-size:1.3rem;font-weight:700;text-decoration:none;transition:0.25s ease;}
      .ca-icon{width:32px;height:32px;border-radius:0.7rem;display:flex;align-items:center;justify-content:center;font-size:1.5rem;flex-shrink:0;}
      .ca-icon.green{background:rgba(22,163,74,0.15);}
      .ca-icon.blue{background:rgba(14,165,233,0.15);}
      .ca-icon.yellow{background:rgba(250,204,21,0.2);}
      #citra-fab{width:62px;height:62px;border-radius:50%;background:linear-gradient(135deg,#22c55e,#0ea5e9);border:none;cursor:pointer;display:flex;align-items:center;justify-content:center;box-shadow:0 1rem 3rem rgba(0,0,0,0.28);overflow:hidden;padding:0;}
      #citra-fab img{width:100%;height:100%;object-fit:cover;object-position:top;border-radius:50%;}
      .citra-tooltip{position:absolute;bottom:72px;right:0;background:#fff;border-radius:1.2rem 1.2rem 0.3rem 1.2rem;padding:0.9rem 1.3rem;font-size:1.25rem;font-weight:700;color:#063b3f;white-space:nowrap;box-shadow:0 1rem 3rem rgba(0,0,0,0.18);pointer-events:none;opacity:1;transition:opacity 0.5s ease;}
      .citra-tooltip.hidden{opacity:0;}
    `;
    document.head.appendChild(style);
    const wrap = document.createElement("div");
    wrap.id = "citra-bubble-wrap";
    wrap.innerHTML = `
      <div id="citra-popup-card">
        <div class="citra-card-header">
          <img src="images/citra.png" alt="Citra">
          <div class="citra-card-header-text"><h4>Citra</h4><p>Funtrip Lampung &bull; Online</p></div>
          <button id="citra-close-btn">&times;</button>
        </div>
        <div class="citra-card-body">
          <p class="citra-greeting">Halo! Saya <strong>Citra</strong> 👋<br>Butuh bantuan merencanakan trip ke Lampung?</p>
          <div class="citra-action-btns">
            <a href="${WA_LINKS.destinasi}" target="_blank"><span class="ca-icon green">🗺️</span> Rekomendasi Destinasi</a>
            <a href="${WA_LINKS.paket}"     target="_blank"><span class="ca-icon blue">📋</span> Info Paket &amp; Harga</a>
            <a href="${WA_LINKS.watersport}"target="_blank"><span class="ca-icon yellow">🏄</span> Info Watersport</a>
          </div>
        </div>
      </div>
      <div style="position:relative;">
        <div class="citra-tooltip" id="citraTooltip">Halo, klik untuk konsultasi 👋</div>
        <button id="citra-fab"><img src="images/citra.png" alt="Citra"></button>
      </div>`;
    document.body.appendChild(wrap);

    const card = document.getElementById("citra-popup-card");
    const fab = document.getElementById("citra-fab");
    const closeBtn = document.getElementById("citra-close-btn");
    const tooltip = document.getElementById("citraTooltip");
    let tooltipHidden = false;
    fab.addEventListener("click", function () {
      card.classList.toggle("open");
      if (!tooltipHidden) {
        tooltip.classList.add("hidden");
        tooltipHidden = true;
      }
    });
    closeBtn.addEventListener("click", function () {
      card.classList.remove("open");
    });
    setTimeout(function () {
      card.classList.add("open");
    }, 2500);
    setTimeout(function () {
      if (!tooltipHidden) {
        tooltip.classList.add("hidden");
        tooltipHidden = true;
      }
    }, 8000);
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", run);
  else run();
})();

/* ── PATCH 7: VILLA CAROUSEL (FIXED) ──────────────────────── */
(function initVillaCarousel() {
  function run() {
    var track = document.querySelector(".villa-carousel-track");
    var slides = document.querySelectorAll(".villa-slide");
    var dots = document.querySelectorAll(".villa-dot");
    var prevBtn = document.querySelector(".villa-nav-prev");
    var nextBtn = document.querySelector(".villa-nav-next");
    var section = document.querySelector(".villa-dark");

    if (!track || !slides.length || !prevBtn || !nextBtn) {
      console.warn("[Villa] Elemen carousel tidak ditemukan.");
      return;
    }

    section.classList.add("js-ready");

    var current = 0,
      isAnimating = false,
      total = slides.length,
      autoplayTimer = null;

    function activate(index) {
      slides.forEach(function (s) {
        s.classList.remove("active");
      });
      dots.forEach(function (d) {
        d.classList.remove("active");
      });
      track.style.transform = "translateX(-" + index * 100 + "%)";
      slides[index].classList.add("active");
      if (dots[index]) dots[index].classList.add("active");
    }

    function goTo(index) {
      if (isAnimating) return;
      isAnimating = true;
      current = ((index % total) + total) % total;
      activate(current);
      setTimeout(function () {
        isAnimating = false;
      }, 700);
    }

    function next() {
      goTo(current + 1);
    }
    function prev() {
      goTo(current - 1);
    }

    activate(0);

    nextBtn.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      next();
    });
    prevBtn.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      prev();
    });

    dots.forEach(function (dot, idx) {
      dot.addEventListener("click", function () {
        goTo(idx);
      });
    });

    document.addEventListener("keydown", function (e) {
      if (!section) return;
      var rect = section.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        if (e.key === "ArrowRight") next();
        if (e.key === "ArrowLeft") prev();
      }
    });

    var touchStartX = 0;
    track.addEventListener(
      "touchstart",
      function (e) {
        touchStartX = e.touches[0].clientX;
      },
      { passive: true },
    );
    track.addEventListener(
      "touchend",
      function (e) {
        var dx = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(dx) > 50) {
          dx < 0 ? next() : prev();
        }
      },
      { passive: true },
    );

    function startAutoplay() {
      autoplayTimer = setInterval(next, 5500);
    }
    function stopAutoplay() {
      clearInterval(autoplayTimer);
    }
    startAutoplay();
    section.addEventListener("mouseenter", stopAutoplay);
    section.addEventListener("mouseleave", startAutoplay);

    function onScroll() {
      var rect = section.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.85) {
        section.classList.add("reveal-ready");
        window.removeEventListener("scroll", onScroll);
      }
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", run);
  else run();
})();
