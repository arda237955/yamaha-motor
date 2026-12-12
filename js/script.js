/* =========================================================
   Yamaha Motor Vitrin — Harici JavaScript (js/script.js)
   18 Yamaha modeli, filtre/arama/siralama, detay modali,
   Garajim & Favoriler (localStorage), Koyu/Aydinlik Tema,
   Ehliyet & Surus Tarzi Model Onerici ve Form Dogrulama.
   ========================================================= */

"use strict";

/* 1. YAMAHA MOTOSIKLET VERI SETI (MotorVerileri.cs'den aktarilan 18 model) */
const MODELLER = [
  {
    id: 1,
    ad: "YZF-R1",
    kategori: "Supersport",
    motorHacmi: "998 cc",
    cc: 998,
    ehliyet: "A",
    fiyatTRY: 1185000,
    gorsel: "images/motors/yzf-r1.jpg",
    oneCikan: true,
    aciklama: "MotoGP DNA'lı amiral gemisi; crossplane motor ve elektronik sürüş paketi."
  },
  {
    id: 2,
    ad: "YZF-R7",
    kategori: "Supersport",
    motorHacmi: "689 cc",
    cc: 689,
    ehliyet: "A",
    fiyatTRY: 545000,
    gorsel: "images/motors/yzf-r7.jpg",
    oneCikan: false,
    aciklama: "Orta sınıf çift silindir supersport; şehir ve pist için dengeli performans."
  },
  {
    id: 3,
    ad: "YZF-R3",
    kategori: "Supersport",
    motorHacmi: "321 cc",
    cc: 321,
    ehliyet: "A2",
    fiyatTRY: 365000,
    gorsel: "images/motors/yzf-r3.jpg",
    oneCikan: false,
    aciklama: "A2 ehliyetine uygun hafif supersport; yeni sürücüler için ideal giriş modeli."
  },
  {
    id: 4,
    ad: "YZF-R125",
    kategori: "Supersport",
    motorHacmi: "125 cc",
    cc: 125,
    ehliyet: "A1",
    fiyatTRY: 285000,
    gorsel: "images/motors/yzf-r125.jpg",
    oneCikan: false,
    aciklama: "A1 segmenti sport görünüm; şehir içi çeviklik ve düşük yakıt tüketimi."
  },
  {
    id: 5,
    ad: "YZF-R15 V4",
    kategori: "Supersport",
    motorHacmi: "155 cc",
    cc: 155,
    ehliyet: "A2",
    fiyatTRY: 295000,
    gorsel: "images/motors/yzf-r15-v4.jpg",
    oneCikan: false,
    aciklama: "V4 tasarım dili ve VVA teknolojisi ile genç sürücülere sport DNA sunan kompakt model."
  },
  {
    id: 6,
    ad: "MT-10 SP",
    kategori: "Hyper Naked",
    motorHacmi: "998 cc",
    cc: 998,
    ehliyet: "A",
    fiyatTRY: 985000,
    gorsel: "images/motors/mt-10-sp.jpg",
    oneCikan: false,
    aciklama: "CP4 motorlu agresif naked; özel süspansiyon ve premium donanım paketi."
  },
  {
    id: 7,
    ad: "MT-09 SP",
    kategori: "Hyper Naked",
    motorHacmi: "890 cc",
    cc: 890,
    ehliyet: "A",
    fiyatTRY: 695000,
    gorsel: "images/motors/mt-09-sp.jpg",
    oneCikan: true,
    aciklama: "Üç silindirli tork canavarı; şehir içi çeviklik ve günlük kullanım konforu."
  },
  {
    id: 8,
    ad: "MT-07",
    kategori: "Hyper Naked",
    motorHacmi: "689 cc",
    cc: 689,
    ehliyet: "A2",
    fiyatTRY: 465000,
    gorsel: "images/motors/mt-07.jpg",
    oneCikan: true,
    aciklama: "En popüler orta sınıf naked; hafif şasi ve öngörülebilir tork dağılımı."
  },
  {
    id: 9,
    ad: "MT-03",
    kategori: "Hyper Naked",
    motorHacmi: "321 cc",
    cc: 321,
    ehliyet: "A2",
    fiyatTRY: 340000,
    gorsel: "images/motors/mt-03.jpg",
    oneCikan: false,
    aciklama: "Kompakt naked; stil ve manevra kabiliyeti ön planda."
  },
  {
    id: 10,
    ad: "MT-125",
    kategori: "Hyper Naked",
    motorHacmi: "125 cc",
    cc: 125,
    ehliyet: "A1",
    fiyatTRY: 270000,
    gorsel: "images/motors/mt-125.jpg",
    oneCikan: false,
    aciklama: "MT ailesinin giriş kapısı; naked estetik ve düşük yakıt maliyeti."
  },
  {
    id: 11,
    ad: "XSR900 GP",
    kategori: "Heritage",
    motorHacmi: "890 cc",
    cc: 890,
    ehliyet: "A",
    fiyatTRY: 730000,
    gorsel: "images/motors/xsr900-gp.jpg",
    oneCikan: false,
    aciklama: "Modern retro; GP renk teması ve üç silindirli karakter."
  },
  {
    id: 12,
    ad: "XSR700",
    kategori: "Heritage",
    motorHacmi: "689 cc",
    cc: 689,
    ehliyet: "A2",
    fiyatTRY: 495000,
    gorsel: "images/motors/xsr700.jpg",
    oneCikan: false,
    aciklama: "Klasik café-racer çizgileri; günlük kullanımda rahat ergonomi."
  },
  {
    id: 13,
    ad: "Tracer 9 GT",
    kategori: "Sport Touring",
    motorHacmi: "890 cc",
    cc: 890,
    ehliyet: "A",
    fiyatTRY: 760000,
    gorsel: "images/motors/tracer-9-gt.jpg",
    oneCikan: true,
    aciklama: "Uzun yol sport tourer; rüzgar siperi ve geniş bagaj hacmi."
  },
  {
    id: 14,
    ad: "Tracer 7",
    kategori: "Sport Touring",
    motorHacmi: "689 cc",
    cc: 689,
    ehliyet: "A2",
    fiyatTRY: 535000,
    gorsel: "images/motors/tracer-7.jpg",
    oneCikan: false,
    aciklama: "Orta hacimli tourer; iki kişilik konfor ve sport sürüş dengesi."
  },
  {
    id: 15,
    ad: "Tracer 9 GT+",
    kategori: "Sport Touring",
    motorHacmi: "890 cc",
    cc: 890,
    ehliyet: "A",
    fiyatTRY: 845000,
    gorsel: "images/motors/tracer-9-gt-plus.jpg",
    oneCikan: false,
    aciklama: "Radar destekli sürüş asistanları ile üst segment touring."
  },
  {
    id: 16,
    ad: "Tenere 700 World Raid",
    kategori: "Adventure",
    motorHacmi: "689 cc",
    cc: 689,
    ehliyet: "A",
    fiyatTRY: 675000,
    gorsel: "images/motors/tenere-700-world-raid.jpg",
    oneCikan: true,
    aciklama: "Off-road odaklı adventure; uzun süspansiyon ve raid hazır şasi."
  },
  {
    id: 17,
    ad: "NIKEN GT",
    kategori: "Sport Touring",
    motorHacmi: "847 cc",
    cc: 847,
    ehliyet: "A",
    fiyatTRY: 890000,
    gorsel: "images/motors/niken-gt.jpg",
    oneCikan: false,
    aciklama: "LMW üç tekerlekli platform; virajda ekstra tutuş ve stabilite."
  },
  {
    id: 18,
    ad: "FZ-S FI",
    kategori: "Street",
    motorHacmi: "149 cc",
    cc: 149,
    ehliyet: "A2",
    fiyatTRY: 195000,
    gorsel: "images/motors/fz-s-fi.jpg",
    oneCikan: true,
    aciklama: "Yakıt enjeksiyonlu street; ekonomik günlük ulaşım motosikleti."
  }
];

/* 2. UYGULAMA DURUMU & LOCALSTORAGE ANAHTARLARI */
const STORAGE_KEYS = {
  GARAJ: "yamaha_garaj",
  FAVORILER: "yamaha_favoriler",
  TEMA: "yamaha_tema",
  TALEPLER: "yamaha_talepler"
};

let garaj = guvenliJsonOku(STORAGE_KEYS.GARAJ, []);
let favoriler = guvenliJsonOku(STORAGE_KEYS.FAVORILER, []);

/* Katalog filtre degiskenleri */
let aktifKategori = "hepsi";
let aktifEhliyet = "hepsi";
let aramaMetni = "";
let siralamaTipi = "varsayilan";
let sadeceFavoriler = false;

function guvenliJsonOku(anahtar, varsayilan) {
  try {
    const kayit = localStorage.getItem(anahtar);
    return kayit ? JSON.parse(kayit) : varsayilan;
  } catch (err) {
    return varsayilan;
  }
}

function fiyatFormatla(fiyatTRY) {
  return Math.round(fiyatTRY).toLocaleString("tr-TR") + " ₺";
}

let toastTimer = null;
function bildirimGoster(mesaj) {
  const toastEl = document.getElementById("toast");
  if (!toastEl) return;
  toastEl.textContent = mesaj;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
}

/* =========================================================
   3. TEMA (KOYU / AYDINLIK) & MOBIL MENU
   ========================================================= */
function temayiBaslat() {
  const kayitliTema = localStorage.getItem(STORAGE_KEYS.TEMA) || "dark";
  document.documentElement.setAttribute("data-theme", kayitliTema);
  temaButonGuncelle(kayitliTema);

  const btn = document.getElementById("theme-toggle");
  if (btn) {
    btn.addEventListener("click", () => {
      const mevcut = document.documentElement.getAttribute("data-theme");
      const yeni = mevcut === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", yeni);
      localStorage.setItem(STORAGE_KEYS.TEMA, yeni);
      temaButonGuncelle(yeni);
      bildirimGoster(yeni === "dark" ? "Karanlık tema etkinleştirildi." : "Aydınlık tema etkinleştirildi.");
    });
  }
}

function temaButonGuncelle(tema) {
  const btn = document.getElementById("theme-toggle");
  if (!btn) return;
  btn.textContent = tema === "dark" ? "☀️ Aydınlık" : "🌙 Karanlık";
}

function mobilMenuyuBaslat() {
  const menuBtn = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  if (!menuBtn || !navLinks) return;

  menuBtn.addEventListener("click", () => {
    const acik = navLinks.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(acik));
  });
}

function fiyatlariYenile() {
  oneCikanModelleriCiz();
  kataloguCiz();
  garajiCiz();
}

/* =========================================================
   4. MODEL KARTI, LISTELEME VE FILTRELEME
   ========================================================= */
function motorKartiHTML(motor) {
  const favoriMi = favoriler.includes(motor.id);
  const garajdaMi = garaj.includes(motor.id);

  return `
    <article class="motor-card">
      <div class="motor-media">
        <span class="cc-badge">${motor.motorHacmi}</span>
        <img src="${motor.gorsel}" alt="Yamaha ${motor.ad} (${motor.kategori}) motosiklet fotoğrafı" loading="lazy">
        <button type="button" class="fav-btn ${favoriMi ? "active" : ""}" data-fav-id="${motor.id}" aria-label="${motor.ad} favorilere ekle veya çıkar">
          ${favoriMi ? "♥" : "♡"}
        </button>
      </div>
      <div class="motor-body">
        <div class="motor-meta">
          <span class="motor-cat">${motor.kategori}</span>
          <span class="motor-license">${motor.ehliyet} Ehliyet</span>
        </div>
        <h3 class="motor-title">${motor.ad}</h3>
        <p class="motor-desc">${motor.aciklama}</p>
        <div class="motor-footer">
          <strong class="motor-price">${fiyatFormatla(motor.fiyatTRY)}</strong>
          <div class="motor-actions">
            <button type="button" class="btn btn-outline btn-sm" data-detail-id="${motor.id}">Keşfet</button>
            <button type="button" class="btn ${garajdaMi ? "btn-dark" : "btn-primary"} btn-sm" data-garage-id="${motor.id}">
              ${garajdaMi ? "Garajda ✓" : "Garaja Ekle"}
            </button>
          </div>
        </div>
      </div>
    </article>
  `;
}

function oneCikanModelleriCiz() {
  const alan = document.getElementById("featured-motors");
  if (!alan) return;
  const liste = MODELLER.filter((m) => m.oneCikan);
  alan.innerHTML = liste.map(motorKartiHTML).join("");
  kartOlaylariniBagla(alan);
}

function kataloguCiz() {
  const alan = document.getElementById("catalog-motors");
  if (!alan) return;

  const filtrelenmis = MODELLER.filter((m) => {
    const katUygun = aktifKategori === "hepsi" || m.kategori === aktifKategori;
    const ehliyetUygun = aktifEhliyet === "hepsi" || m.ehliyet === aktifEhliyet;
    const favUygun = !sadeceFavoriler || favoriler.includes(m.id);
    const q = aramaMetni.trim().toLowerCase();
    const aramaUygun =
      q === "" ||
      m.ad.toLowerCase().includes(q) ||
      m.kategori.toLowerCase().includes(q) ||
      m.motorHacmi.toLowerCase().includes(q) ||
      m.aciklama.toLowerCase().includes(q);
    return katUygun && ehliyetUygun && favUygun && aramaUygun;
  });

  if (siralamaTipi === "cc-azalan") {
    filtrelenmis.sort((a, b) => b.cc - a.cc);
  } else if (siralamaTipi === "cc-artan") {
    filtrelenmis.sort((a, b) => a.cc - b.cc);
  } else if (siralamaTipi === "fiyat-artan") {
    filtrelenmis.sort((a, b) => a.fiyatTRY - b.fiyatTRY);
  } else if (siralamaTipi === "fiyat-azalan") {
    filtrelenmis.sort((a, b) => b.fiyatTRY - a.fiyatTRY);
  } else if (siralamaTipi === "ad-az") {
    filtrelenmis.sort((a, b) => a.ad.localeCompare(b.ad, "tr"));
  }

  const bilgiEl = document.getElementById("results-info");
  if (bilgiEl) {
    bilgiEl.textContent = `${filtrelenmis.length} / ${MODELLER.length} Yamaha modeli listeleniyor.`;
  }

  if (filtrelenmis.length === 0) {
    alan.innerHTML = `
      <div class="info-card" style="grid-column: 1 / -1; text-align:center;">
        <h3>Eşleşen model bulunamadı</h3>
        <p>Filtre veya arama teriminizi değiştirerek tüm 18 Yamaha modelini görüntüleyebilirsiniz.</p>
      </div>
    `;
    return;
  }

  alan.innerHTML = filtrelenmis.map(motorKartiHTML).join("");
  kartOlaylariniBagla(alan);
}

function katalogFiltreleriniBaslat() {
  if (!document.getElementById("catalog-motors")) return;

  const params = new URLSearchParams(window.location.search);
  const urlKat = params.get("kategori");
  if (urlKat) {
    aktifKategori = urlKat;
    document.querySelectorAll(".pill-btn[data-category]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.category === aktifKategori);
    });
  }

  document.querySelectorAll(".pill-btn[data-category]").forEach((btn) => {
    btn.addEventListener("click", () => {
      aktifKategori = btn.dataset.category;
      sadeceFavoriler = false;
      const favBtn = document.getElementById("fav-filter-btn");
      if (favBtn) favBtn.classList.remove("active");
      document.querySelectorAll(".pill-btn[data-category]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      kataloguCiz();
    });
  });

  const favBtn = document.getElementById("fav-filter-btn");
  if (favBtn) {
    favBtn.addEventListener("click", () => {
      sadeceFavoriler = !sadeceFavoriler;
      favBtn.classList.toggle("active", sadeceFavoriler);
      kataloguCiz();
    });
  }

  const searchInput = document.getElementById("search-input");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      aramaMetni = e.target.value;
      kataloguCiz();
    });
  }

  const ehliyetSelect = document.getElementById("license-select");
  if (ehliyetSelect) {
    ehliyetSelect.addEventListener("change", (e) => {
      aktifEhliyet = e.target.value;
      kataloguCiz();
    });
  }

  const sortSelect = document.getElementById("sort-select");
  if (sortSelect) {
    sortSelect.addEventListener("change", (e) => {
      siralamaTipi = e.target.value;
      kataloguCiz();
    });
  }
}

function kartOlaylariniBagla(kapsayici) {
  kapsayici.querySelectorAll("[data-fav-id]").forEach((btn) => {
    btn.addEventListener("click", () => favoriDegistir(Number(btn.dataset.favId)));
  });

  kapsayici.querySelectorAll("[data-garage-id]").forEach((btn) => {
    btn.addEventListener("click", () => garajDegistir(Number(btn.dataset.garageId)));
  });

  kapsayici.querySelectorAll("[data-detail-id]").forEach((btn) => {
    btn.addEventListener("click", () => detayModalAc(Number(btn.dataset.detailId)));
  });
}

/* =========================================================
   5. GARAJIM (SEPET/LISTE) VE FAVORILER (LOCALSTORAGE)
   ========================================================= */
function favoriDegistir(motorId) {
  const idx = favoriler.indexOf(motorId);
  if (idx === -1) {
    favoriler.push(motorId);
    bildirimGoster("Model favorilere eklendi.");
  } else {
    favoriler.splice(idx, 1);
    bildirimGoster("Model favorilerden çıkarıldı.");
  }
  localStorage.setItem(STORAGE_KEYS.FAVORILER, JSON.stringify(favoriler));
  oneCikanModelleriCiz();
  kataloguCiz();
}

function garajDegistir(motorId) {
  const motor = MODELLER.find((m) => m.id === motorId);
  const idx = garaj.indexOf(motorId);
  if (idx === -1) {
    garaj.push(motorId);
    bildirimGoster((motor ? motor.ad : "Model") + " garaj listenize eklendi.");
  } else {
    garaj.splice(idx, 1);
    bildirimGoster((motor ? motor.ad : "Model") + " garajınızdan çıkarıldı.");
  }
  localStorage.setItem(STORAGE_KEYS.GARAJ, JSON.stringify(garaj));
  fiyatlariYenile();
}

function garajiCiz() {
  const badgeEl = document.getElementById("garage-count");
  if (badgeEl) badgeEl.textContent = String(garaj.length);

  const bodyEl = document.getElementById("garage-items");
  const totalEl = document.getElementById("garage-total");
  if (!bodyEl || !totalEl) return;

  if (garaj.length === 0) {
    bodyEl.innerHTML = `<p style="color:var(--text-muted); text-align:center; margin-top:24px;">Garaj listeniz boş. Karşılaştırmak veya test sürüşü planlamak istediğiniz modelleri ekleyebilirsiniz.</p>`;
    totalEl.textContent = fiyatFormatla(0);
    return;
  }

  let toplamTRY = 0;
  bodyEl.innerHTML = garaj
    .map((id) => {
      const m = MODELLER.find((item) => item.id === id);
      if (!m) return "";
      toplamTRY += m.fiyatTRY;
      return `
        <div class="garage-item">
          <img src="${m.gorsel}" alt="${m.ad}">
          <div class="garage-item-info">
            <strong>${m.ad}</strong>
            <div style="color:var(--text-muted); font-size:0.8rem;">${m.kategori} · ${m.motorHacmi} · ${m.ehliyet}</div>
            <div style="font-weight:700; margin-top:3px;">${fiyatFormatla(m.fiyatTRY)}</div>
          </div>
          <button type="button" class="close-btn" data-remove-garage="${m.id}" aria-label="${m.ad} garajdan çıkar">×</button>
        </div>
      `;
    })
    .join("");

  totalEl.textContent = fiyatFormatla(toplamTRY);

  bodyEl.querySelectorAll("[data-remove-garage]").forEach((btn) => {
    btn.addEventListener("click", () => garajDegistir(Number(btn.dataset.removeGarage)));
  });
}

function pencereKontrolleriniBaslat() {
  const openBtn = document.getElementById("garage-open-btn");
  const closeBtn = document.getElementById("garage-close-btn");
  const clearBtn = document.getElementById("garage-clear-btn");
  const testRideBtn = document.getElementById("garage-test-btn");
  const modalCloseBtn = document.getElementById("modal-close-btn");
  const overlay = document.getElementById("overlay");

  if (openBtn) {
    openBtn.addEventListener("click", () => {
      document.getElementById("garage-drawer")?.classList.add("open");
      overlay?.classList.add("open");
    });
  }

  if (closeBtn) closeBtn.addEventListener("click", pencereleriKapat);
  if (modalCloseBtn) modalCloseBtn.addEventListener("click", pencereleriKapat);
  if (overlay) overlay.addEventListener("click", pencereleriKapat);

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      garaj = [];
      localStorage.setItem(STORAGE_KEYS.GARAJ, JSON.stringify(garaj));
      fiyatlariYenile();
      bildirimGoster("Garaj listesi temizlendi.");
    });
  }

  if (testRideBtn) {
    testRideBtn.addEventListener("click", () => {
      if (garaj.length === 0) {
        bildirimGoster("Test sürüşü planlamak için önce en az bir model ekleyin.");
        return;
      }
      window.location.href = "iletisim.html?test=1";
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") pencereleriKapat();
  });
}

function detayModalAc(motorId) {
  const m = MODELLER.find((item) => item.id === motorId);
  const modal = document.getElementById("motor-modal");
  const body = document.getElementById("modal-body");
  const overlay = document.getElementById("overlay");
  if (!m || !modal || !body) return;

  const garajdaMi = garaj.includes(m.id);

  body.innerHTML = `
    <div style="background:#fff; border-radius:12px; padding:16px; margin-bottom:16px; display:flex; justify-content:center;">
      <img src="${m.gorsel}" alt="Yamaha ${m.ad}" style="max-height:230px; object-fit:contain;">
    </div>
    <div class="motor-meta" style="margin-bottom:8px;">
      <span class="motor-cat">${m.kategori}</span>
      <span class="motor-license">${m.motorHacmi} · ${m.ehliyet} Ehliyet</span>
    </div>
    <h3 style="font-size:1.5rem; margin-bottom:10px;">Yamaha ${m.ad}</h3>
    <p style="color:var(--text-muted); margin-bottom:18px;">${m.aciklama}</p>
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; border-top:1px solid var(--border-color); padding-top:16px;">
      <div>
        <span style="display:block; font-size:0.78rem; color:var(--text-muted);">Tahmini Vitrin Fiyatı</span>
        <strong style="font-size:1.35rem;">${fiyatFormatla(m.fiyatTRY)}</strong>
      </div>
      <div style="display:flex; gap:8px;">
        <a href="iletisim.html?model=${encodeURIComponent(m.ad)}" class="btn btn-outline btn-sm">Bilgi / Test Sürüşü</a>
        <button type="button" class="btn btn-primary btn-sm" id="modal-garage-btn">
          ${garajdaMi ? "Garajdan Çıkar" : "Garaja Ekle"}
        </button>
      </div>
    </div>
  `;

  modal.classList.add("open");
  overlay?.classList.add("open");

  document.getElementById("modal-garage-btn")?.addEventListener("click", () => {
    garajDegistir(m.id);
    pencereleriKapat();
  });
}

function pencereleriKapat() {
  document.getElementById("garage-drawer")?.classList.remove("open");
  document.getElementById("motor-modal")?.classList.remove("open");
  document.getElementById("overlay")?.classList.remove("open");
}

/* =========================================================
   6. ETKILESIMLI YAMAHA MODEL ONERICI (ANA SAYFA)
   ========================================================= */
function modelOnericiyiBaslat() {
  const btn = document.getElementById("finder-btn");
  const ehliyetEl = document.getElementById("finder-license");
  const tarzEl = document.getElementById("finder-style");
  const sonucEl = document.getElementById("finder-result");
  if (!btn || !ehliyetEl || !tarzEl || !sonucEl) return;

  function oner() {
    const ehliyet = ehliyetEl.value;
    const tarz = tarzEl.value;

    /* Ehliyet hiyerarsisi: A tumunu, A2 ise A1+A2, A1 sadece A1 kullanabilir */
    const izinliEhliyetler =
      ehliyet === "A" ? ["A1", "A2", "A"] : ehliyet === "A2" ? ["A1", "A2"] : ["A1"];

    let eslesenler = MODELLER.filter((m) => {
      const ehliyetUygun = izinliEhliyetler.includes(m.ehliyet);
      const tarzUygun = tarz === "hepsi" || m.kategori === tarz;
      return ehliyetUygun && tarzUygun;
    });

    if (eslesenler.length === 0) {
      sonucEl.innerHTML = `
        <strong style="color:var(--warning);">Bu kombinasyonda doğrudan model bulunamadı</strong>
        <p style="color:var(--text-muted); font-size:0.92rem;">
          Seçtiğiniz <strong>${ehliyet}</strong> ehliyet sınıfı için <strong>${tarz}</strong> kategorisinde model yer almıyor. Sürüş tarzını "Tüm Kategoriler" yaparak ehliyetinize uygun Yamaha modellerini görebilirsiniz.
        </p>
      `;
      return;
    }

    const ilkUc = eslesenler.slice(0, 3);
    sonucEl.innerHTML = `
      <span style="font-size:0.84rem; color:var(--text-muted);">Size uygun <strong>${eslesenler.length}</strong> model bulundu (ilk ${ilkUc.length}):</span>
      <div class="finder-match-list">
        ${ilkUc
          .map(
            (m) => `
          <div class="finder-match-item">
            <div>
              <strong>${m.ad}</strong>
              <span style="color:var(--text-muted); font-size:0.82rem; margin-left:6px;">${m.kategori} · ${m.motorHacmi}</span>
            </div>
            <button type="button" class="btn btn-primary btn-sm" data-finder-detail="${m.id}">İncele</button>
          </div>
        `
          )
          .join("")}
      </div>
    `;

    sonucEl.querySelectorAll("[data-finder-detail]").forEach((b) => {
      b.addEventListener("click", () => detayModalAc(Number(b.dataset.finderDetail)));
    });
  }

  btn.addEventListener("click", oner);
}

/* =========================================================
   7. AKORDEON (HAKKIMIZDA SAYFASI)
   ========================================================= */
function akordeonuBaslat() {
  document.querySelectorAll(".accordion-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".accordion-item");
      const acik = item.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(acik));
      const icon = btn.querySelector(".acc-icon");
      if (icon) icon.textContent = acik ? "−" : "+";
    });
  });
}

/* =========================================================
   8. ILETISIM & TEST SURUSU FORMU + JAVASCRIPT DOGRULAMA
   ========================================================= */
function iletisimFormunuBaslat() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  const adInput = document.getElementById("fullname");
  const emailInput = document.getElementById("email");
  const telInput = document.getElementById("phone");
  const modelSelect = document.getElementById("model-select");
  const mesajInput = document.getElementById("message");
  const kvkkInput = document.getElementById("kvkk");
  const feedbackEl = document.getElementById("form-feedback");

  /* Model secim listesini MODELLER dizisinden dinamik doldur */
  if (modelSelect) {
    MODELLER.forEach((m) => {
      const opt = document.createElement("option");
      opt.value = m.ad;
      opt.textContent = `${m.ad} (${m.kategori} — ${m.motorHacmi})`;
      modelSelect.appendChild(opt);
    });

    const params = new URLSearchParams(window.location.search);
    const gelenModel = params.get("model");
    if (gelenModel) {
      modelSelect.value = gelenModel;
    } else if (params.get("test") === "1" && garaj.length > 0) {
      const garajAdlari = garaj
        .map((id) => MODELLER.find((m) => m.id === id)?.ad)
        .filter(Boolean)
        .join(", ");
      if (garajAdlari) {
        mesajInput.value = `Garaj listemdeki şu modeller için test sürüşü ve bilgi almak istiyorum: ${garajAdlari}.`;
      }
    }
  }

  kayitliTalepleriCiz();

  function hataAyarla(el, hataId, mesaj) {
    const hataEl = document.getElementById(hataId);
    if (hataEl) hataEl.textContent = mesaj;
    if (el && el.type !== "checkbox") {
      el.classList.toggle("is-invalid", mesaj !== "");
      el.classList.toggle("is-valid", mesaj === "");
    }
  }

  function formuDogrula() {
    let gecerli = true;

    if (adInput.value.trim().length < 3) {
      hataAyarla(adInput, "err-fullname", "Lütfen en az 3 karakterden oluşan ad soyad girin.");
      gecerli = false;
    } else {
      hataAyarla(adInput, "err-fullname", "");
    }

    const emailDesen = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailDesen.test(emailInput.value.trim())) {
      hataAyarla(emailInput, "err-email", "Geçerli bir e-posta adresi girin (örnek: ad@mail.com).");
      gecerli = false;
    } else {
      hataAyarla(emailInput, "err-email", "");
    }

    const telTemiz = telInput.value.replace(/\s+/g, "");
    if (!/^(0?5\d{9})$/.test(telTemiz)) {
      hataAyarla(telInput, "err-phone", "Geçerli bir cep telefonu girin (örnek: 05551234567).");
      gecerli = false;
    } else {
      hataAyarla(telInput, "err-phone", "");
    }

    if (!modelSelect.value) {
      hataAyarla(modelSelect, "err-model", "Lütfen ilgilendiğiniz modeli veya konuyu seçin.");
      gecerli = false;
    } else {
      hataAyarla(modelSelect, "err-model", "");
    }

    if (mesajInput.value.trim().length < 15) {
      hataAyarla(mesajInput, "err-message", "Mesajınız en az 15 karakter uzunluğunda olmalıdır.");
      gecerli = false;
    } else {
      hataAyarla(mesajInput, "err-message", "");
    }

    if (!kvkkInput.checked) {
      hataAyarla(kvkkInput, "err-kvkk", "Devam etmek için demo onay kutusunu işaretlemelisiniz.");
      gecerli = false;
    } else {
      hataAyarla(kvkkInput, "err-kvkk", "");
    }

    return gecerli;
  }

  [adInput, emailInput, telInput, modelSelect, mesajInput].forEach((el) => {
    el.addEventListener("input", () => {
      if (el.classList.contains("is-invalid")) formuDogrula();
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    if (!formuDogrula()) {
      feedbackEl.className = "form-feedback error";
      feedbackEl.textContent = "Lütfen kırmızı ile işaretlenen eksik veya hatalı alanları düzeltin.";
      return;
    }

    const talep = {
      ad: adInput.value.trim(),
      model: modelSelect.value,
      tarih: new Date().toLocaleString("tr-TR"),
      mesaj: mesajInput.value.trim()
    };

    const liste = guvenliJsonOku(STORAGE_KEYS.TALEPLER, []);
    liste.unshift(talep);
    localStorage.setItem(STORAGE_KEYS.TALEPLER, JSON.stringify(liste.slice(0, 5)));

    feedbackEl.className = "form-feedback success";
    feedbackEl.textContent = `Teşekkürler ${talep.ad}! "${talep.model}" konulu mesajınız alındı (demo simülasyon).`;

    form.reset();
    [adInput, emailInput, telInput, modelSelect, mesajInput].forEach((el) => {
      el.classList.remove("is-valid", "is-invalid");
    });
    kayitliTalepleriCiz();
    bildirimGoster("Mesajınız başarıyla kaydedildi.");
  });
}

function kayitliTalepleriCiz() {
  const listeEl = document.getElementById("saved-requests-list");
  if (!listeEl) return;

  const talepler = guvenliJsonOku(STORAGE_KEYS.TALEPLER, []);
  if (talepler.length === 0) {
    listeEl.innerHTML = `<p style="color:var(--text-muted); font-size:0.9rem;">Henüz gönderilmiş bir talebiniz bulunmuyor.</p>`;
    return;
  }

  listeEl.innerHTML = talepler
    .map(
      (t) => `
      <div class="request-item">
        <strong>${t.model}</strong> — <span>${t.ad}</span>
        <div style="color:var(--text-muted); font-size:0.8rem; margin:4px 0;">${t.tarih}</div>
        <p style="color:var(--text-muted);">${t.mesaj}</p>
      </div>
    `
    )
    .join("");
}

/* =========================================================
   9. BASLATICI
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  temayiBaslat();
  mobilMenuyuBaslat();
  pencereKontrolleriniBaslat();
  garajiCiz();
  oneCikanModelleriCiz();
  katalogFiltreleriniBaslat();
  kataloguCiz();
  modelOnericiyiBaslat();
  akordeonuBaslat();
  iletisimFormunuBaslat();
});
