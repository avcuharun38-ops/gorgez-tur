(function () {
  const STORAGE_KEY_MODE = "gorgez_theme_mode"; // "light" | "dark"
  const STORAGE_KEY_COLOR = "gorgez_accent_color"; // hex renk

  const DEFAULT_MODE = "light";
  const DEFAULT_COLOR = "#ff6b35";

  const hazirRenkler = [
    { ad: "Turuncu", hex: "#ff6b35" },
    { ad: "Mavi", hex: "#0d6efd" },
    { ad: "Zümrüt", hex: "#198754" },
    { ad: "Mor", hex: "#6f42c1" },
    { ad: "Bordo", hex: "#dc3545" }
  ];

  function karartRenk(hex, yuzde = 12) {
    const temiz = hex.replace("#", "");
    const num = parseInt(temiz, 16);
    const r = Math.max(0, ((num >> 16) & 255) - Math.round(2.55 * yuzde));
    const g = Math.max(0, ((num >> 8) & 255) - Math.round(2.55 * yuzde));
    const b = Math.max(0, (num & 255) - Math.round(2.55 * yuzde));
    return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  }

  function modUygula(mode) {
    const aktifMod = mode === "dark" ? "dark" : "light";
    if (aktifMod === "dark") {
      document.body.classList.add("dark-theme");
    } else {
      document.body.classList.remove("dark-theme");
    }
    localStorage.setItem(STORAGE_KEY_MODE, aktifMod);
    arayuzuGuncelle();
  }

  function renkUygula(hex) {
    const gecerliRenk = /^#[0-9A-Fa-f]{6}$/.test(hex) ? hex : DEFAULT_COLOR;
    document.documentElement.style.setProperty("--accent-color", gecerliRenk);
    document.documentElement.style.setProperty("--accent-hover", karartRenk(gecerliRenk, 12));
    localStorage.setItem(STORAGE_KEY_COLOR, gecerliRenk);
    arayuzuGuncelle();
  }

  function arayuzuGuncelle() {
    const mode = localStorage.getItem(STORAGE_KEY_MODE) || DEFAULT_MODE;
    const color = (localStorage.getItem(STORAGE_KEY_COLOR) || DEFAULT_COLOR).toLowerCase();

    const lightBtn = document.getElementById("btnModAydinlik");
    const darkBtn = document.getElementById("btnModKaranlik");
    const picker = document.getElementById("ozelRenkSecici");

    if (lightBtn && darkBtn) {
      lightBtn.classList.toggle("active", mode === "light");
      darkBtn.classList.toggle("active", mode === "dark");
    }
    if (picker) {
      picker.value = color;
    }
    document.querySelectorAll(".color-swatch").forEach((sw) => {
      sw.classList.toggle("active", sw.dataset.color.toLowerCase() === color);
    });
  }

  function panelOlustur() {
    if (document.getElementById("themeWidget")) return;

    const swatchesHtml = hazirRenkler
      .map(
        (r) =>
          `<button type="button" class="color-swatch" title="${r.ad}" data-color="${r.hex}" style="background-color:${r.hex};"></button>`
      )
      .join("");

    const wrapper = document.createElement("div");
    wrapper.id = "themeWidget";
    wrapper.className = "theme-widget";
    wrapper.innerHTML = `
      <div id="themePanel" class="theme-panel">
        <div class="d-flex justify-content-between align-items-center mb-2">
          <span class="fw-bold small"><i class="bi bi-palette-fill me-1"></i>Tema Ayarları</span>
          <button type="button" class="btn-close btn-sm" id="kapatTemaPanel" aria-label="Kapat"></button>
        </div>

        <div class="mb-3">
          <div class="small text-muted mb-1">Görünüm Modu</div>
          <div class="btn-group w-100" role="group">
            <button type="button" id="btnModAydinlik" class="btn btn-outline-secondary btn-sm">
              <i class="bi bi-sun-fill me-1"></i>Aydınlık
            </button>
            <button type="button" id="btnModKaranlik" class="btn btn-outline-secondary btn-sm">
              <i class="bi bi-moon-stars-fill me-1"></i>Karanlık
            </button>
          </div>
        </div>

        <div class="mb-3">
          <div class="small text-muted mb-1">Hazır Vurgu Renkleri</div>
          <div class="d-flex align-items-center gap-2 flex-wrap">
            ${swatchesHtml}
          </div>
        </div>

        <div class="mb-3">
          <label for="ozelRenkSecici" class="form-label small text-muted mb-1">İstenilen Renk Seç</label>
          <input type="color" id="ozelRenkSecici" class="form-control form-control-color w-100" value="${DEFAULT_COLOR}">
        </div>

        <button type="button" id="temaSifirlaBtn" class="btn btn-light border btn-sm w-100">
          <i class="bi bi-arrow-counterclockwise me-1"></i>Varsayılana Dön
        </button>
      </div>

      <button type="button" id="acTemaPanel" class="theme-toggle-fab" title="Tema & Renk Ayarları">
        <i class="bi bi-palette"></i>
      </button>
    `;

    document.body.appendChild(wrapper);

    document.getElementById("acTemaPanel").addEventListener("click", () => {
      document.getElementById("themePanel").classList.toggle("open");
    });

    document.getElementById("kapatTemaPanel").addEventListener("click", () => {
      document.getElementById("themePanel").classList.remove("open");
    });

    document.getElementById("btnModAydinlik").addEventListener("click", () => modUygula("light"));
    document.getElementById("btnModKaranlik").addEventListener("click", () => modUygula("dark"));

    document.querySelectorAll(".color-swatch").forEach((sw) => {
      sw.addEventListener("click", () => renkUygula(sw.dataset.color));
    });

    document.getElementById("ozelRenkSecici").addEventListener("input", (e) => {
      renkUygula(e.target.value);
    });

    document.getElementById("temaSifirlaBtn").addEventListener("click", () => {
      modUygula(DEFAULT_MODE);
      renkUygula(DEFAULT_COLOR);
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    const kayitliMod = localStorage.getItem(STORAGE_KEY_MODE) || DEFAULT_MODE;
    const kayitliRenk = localStorage.getItem(STORAGE_KEY_COLOR) || DEFAULT_COLOR;
    panelOlustur();
    modUygula(kayitliMod);
    renkUygula(kayitliRenk);
  });
})();