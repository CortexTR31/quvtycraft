(function () {
  const root = document.documentElement.getAttribute("data-root") || ".";
  const page = document.body.getAttribute("data-page") || "";
  const asset = (p) => root.replace(/\/$/, "") + "/" + p.replace(/^\//, "");
  const href = (p) => asset(p.replace(/^\//, ""));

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
            <small>Paper eklentileri</small>
          </span>
        </a>
        <nav class="nav-links" data-links>
          <a data-nav="plugins" href="${href("eklentiler.html")}">Eklentiler</a>
          <a data-nav="custom" href="${href("ozel.html")}">Özel</a>
          <a data-nav="pricing" href="${href("fiyat.html")}">Fiyat</a>
          <a data-nav="docs" href="${href("belgeler.html")}">Belgeler</a>
          <a data-nav="support" href="${href("destek.html")}">Destek</a>
        </nav>
        <div class="nav-actions">
          <a class="btn primary" data-buy href="${href("fiyat.html")}">Satın al</a>
          <button class="menu-btn" type="button" data-menu aria-label="Menü">☰</button>
        </div>
      </div>`;
    header.querySelectorAll("[data-nav]").forEach((a) => {
      if (a.getAttribute("data-nav") === page) a.classList.add("active");
    });
    header.querySelector("[data-menu]").addEventListener("click", () => {
      header.querySelector("[data-links]").classList.toggle("open");
    });
    header.querySelector("[data-buy]").href = buyUrl();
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
            <p style="margin-top:12px">Paper 1.21 eklenti stüdyosu. Hazır katalog ve isteğe özel yazım.</p>
          </div>
          <div>
            <h3>Eklentiler</h3>
            <a href="${href("eklenti/pinata.html")}">QuvtyPinata</a>
            <a href="${href("eklenti/stats.html")}">QuvtyStats</a>
            <a href="${href("eklenti/teslimat.html")}">Teslimat</a>
            <a href="${href("eklenti/npc-efekt.html")}">NPC Efekt</a>
            <a href="${href("ozel.html")}">Özel eklenti</a>
          </div>
          <div>
            <h3>Destek</h3>
            <a href="${href("belgeler.html")}">Belgeler</a>
            <a href="${href("destek.html")}">Destek</a>
            <a href="${href("hakkimizda.html")}">Hakkında</a>
            <a href="mailto:${mail}">${mail}</a>
          </div>
          <div>
            <h3>Yasal</h3>
            <a href="${href("yasal/kullanim.html")}">Kullanım</a>
            <a href="${href("yasal/iade.html")}">İade</a>
            <a href="${href("yasal/gizlilik.html")}">Gizlilik</a>
          </div>
        </div>
        <div class="copy">© ${year} QuvtyCraft · Tüm hakları saklıdır. Minecraft, Mojang Studios’a aittir.</div>
      </div>`;
  }

  document.documentElement.lang = "tr";
  mountHeader();
  mountFooter();
  fillPrices();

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
        "Discord / iletişim: " + (data.contact || "-"),
        "Paper: " + (data.paper || "-"),
        "Bütçe: " + (data.budget || "-"),
        "Süre: " + (data.when || "-"),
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
