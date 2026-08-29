(function () {
  const root = document.documentElement.getAttribute("data-root") || ".";
  const page = document.body.getAttribute("data-page") || "";
  const asset = (p) => root.replace(/\/$/, "") + "/" + p.replace(/^\//, "");
  const href = (p) => {
    if (p === "/") return asset("index.html").replace("/index.html", "/index.html");
    return asset(p.replace(/^\//, ""));
  };

  const T = {
    tr: {
      plugins: "Eklentiler",
      custom: "Özel",
      pricing: "Fiyat",
      docs: "Belgeler",
      support: "Destek",
      buy: "Satın al",
      about: "Hakkında",
      legal: "Yasal",
      terms: "Kullanım",
      refund: "İade",
      privacy: "Gizlilik",
      paper: "Paper eklentileri",
      footAbout:
        "Paper 1.21 eklenti stüdyosu. Hazır katalog ve isteğe özel yazım.",
      copyright: "Tüm hakları saklıdır. Minecraft, Mojang Studios’a aittir.",
    },
    en: {
      plugins: "Plugins",
      custom: "Custom",
      pricing: "Pricing",
      docs: "Docs",
      support: "Support",
      buy: "Buy",
      about: "About",
      legal: "Legal",
      terms: "Terms",
      refund: "Refunds",
      privacy: "Privacy",
      paper: "Paper plugins",
      footAbout:
        "Paper 1.21 plugin studio. Catalog plugins and made-to-order work.",
      copyright: "All rights reserved. Minecraft is a trademark of Mojang Studios.",
    },
  };

  function lang() {
    return localStorage.getItem("quvty-lang") === "en" ? "en" : "tr";
  }

  function applyLang(l) {
    localStorage.setItem("quvty-lang", l);
    document.documentElement.lang = l;
    document.querySelectorAll("[data-lang]").forEach((el) => {
      el.hidden = el.getAttribute("data-lang") !== l;
    });
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (T[l][key]) el.textContent = T[l][key];
    });
    document.querySelectorAll(".lang button").forEach((b) => {
      b.classList.toggle("on", b.getAttribute("data-set-lang") === l);
    });
    fillPrices();
  }

  function money(n) {
    return "$" + Number(n).toFixed(2);
  }

  function fillPrices() {
    const p = (window.QUVTY && window.QUVTY.prices) || {};
    document.querySelectorAll("[data-price]").forEach((el) => {
      const key = el.getAttribute("data-price");
      if (p[key] != null) el.textContent = money(p[key]);
    });
  }

  function buyUrl(product) {
    const c = window.QUVTY || {};
    const store = c.polymart || c.builtbybit;
    if (store) return store;
    return href("fiyat.html") + (product ? "#" + product : "");
  }

  function discordUrl() {
    const d = (window.QUVTY && window.QUVTY.discord) || "";
    return d || href("destek.html");
  }

  function mountHeader() {
    const header = document.querySelector("[data-header]");
    if (!header) return;
    header.innerHTML = `
      <div class="wrap nav">
        <a class="brand" href="${href("index.html")}">
          <img src="${asset("assets/logo.png")}" alt="QuvtyCraft" width="36" height="36" />
          <span>
            <strong>QuvtyCraft</strong>
            <small data-i18n="paper">Paper eklentileri</small>
          </span>
        </a>
        <nav class="nav-links" data-links>
          <a data-nav="plugins" href="${href("eklentiler.html")}" data-i18n="plugins">Eklentiler</a>
          <a data-nav="custom" href="${href("ozel.html")}" data-i18n="custom">Özel</a>
          <a data-nav="pricing" href="${href("fiyat.html")}" data-i18n="pricing">Fiyat</a>
          <a data-nav="docs" href="${href("belgeler.html")}" data-i18n="docs">Belgeler</a>
          <a data-nav="support" href="${href("destek.html")}" data-i18n="support">Destek</a>
        </nav>
        <div class="nav-actions">
          <div class="lang" role="group" aria-label="Language">
            <button type="button" data-set-lang="tr">TR</button>
            <button type="button" data-set-lang="en">EN</button>
          </div>
          <a class="btn primary" data-buy href="${href("fiyat.html")}" data-i18n="buy">Satın al</a>
          <button class="menu-btn" type="button" data-menu aria-label="Menu">☰</button>
        </div>
      </div>`;
    header.querySelectorAll("[data-nav]").forEach((a) => {
      if (a.getAttribute("data-nav") === page) a.classList.add("active");
    });
    header.querySelector("[data-menu]").addEventListener("click", () => {
      header.querySelector("[data-links]").classList.toggle("open");
    });
    header.querySelectorAll("[data-set-lang]").forEach((b) => {
      b.addEventListener("click", () => applyLang(b.getAttribute("data-set-lang")));
    });
    const buy = header.querySelector("[data-buy]");
    buy.href = buyUrl();
  }

  function mountFooter() {
    const footer = document.querySelector("[data-footer]");
    if (!footer) return;
    const year = new Date().getFullYear();
    const mail = (window.QUVTY && window.QUVTY.email) || "destek@pluginpaketim.com.tr";
    footer.innerHTML = `
      <div class="wrap">
        <div class="foot-grid">
          <div>
            <a class="brand" href="${href("index.html")}">
              <img src="${asset("assets/logo.png")}" alt="" width="36" height="36" />
              <span><strong>QuvtyCraft</strong><small>QC</small></span>
            </a>
            <p data-i18n="footAbout" style="margin-top:12px"></p>
          </div>
          <div>
            <h3 data-i18n="plugins"></h3>
            <a href="${href("eklenti/pinata.html")}">QuvtyPinata</a>
            <a href="${href("eklenti/stats.html")}">QuvtyStats</a>
            <a href="${href("eklenti/teslimat.html")}">Teslimat</a>
            <a href="${href("eklenti/npc-efekt.html")}">NPC Efekt</a>
            <a href="${href("ozel.html")}" data-i18n="custom"></a>
          </div>
          <div>
            <h3 data-i18n="support"></h3>
            <a href="${href("belgeler.html")}" data-i18n="docs"></a>
            <a href="${href("destek.html")}" data-i18n="support"></a>
            <a href="${href("hakkimizda.html")}" data-i18n="about"></a>
            <a href="mailto:${mail}">${mail}</a>
          </div>
          <div>
            <h3 data-i18n="legal"></h3>
            <a href="${href("yasal/kullanim.html")}" data-i18n="terms"></a>
            <a href="${href("yasal/iade.html")}" data-i18n="refund"></a>
            <a href="${href("yasal/gizlilik.html")}" data-i18n="privacy"></a>
          </div>
        </div>
        <div class="copy">© ${year} QuvtyCraft · <span data-i18n="copyright"></span></div>
      </div>`;
  }

  window.quvtyBuy = buyUrl;
  window.quvtyDiscord = discordUrl;

  mountHeader();
  mountFooter();
  applyLang(lang());

  document.querySelectorAll("[data-store]").forEach((a) => {
    a.href = buyUrl(a.getAttribute("data-store"));
  });
  document.querySelectorAll("[data-discord]").forEach((a) => {
    a.href = discordUrl();
  });
  if (window.QUVTY && (window.QUVTY.polymart || window.QUVTY.builtbybit)) {
    const n = document.getElementById("magaza-uyari");
    if (n) n.hidden = true;
  }

  const form = document.getElementById("ozel-form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(form).entries());
      const mail = (window.QUVTY && window.QUVTY.email) || "destek@pluginpaketim.com.tr";
      const subject = "Özel eklenti: " + (data.title || "teklif");
      const body = [
        "Discord / iletisim: " + (data.contact || "-"),
        "Paper: " + (data.paper || "-"),
        "Butce: " + (data.budget || "-"),
        "Sure: " + (data.when || "-"),
        "",
        data.brief || "",
      ].join("\n");
      window.location.href =
        "mailto:" +
        encodeURIComponent(mail) +
        "?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(body);
      const done = document.getElementById("ozel-done");
      if (done) done.hidden = false;
    });
  }
})();
