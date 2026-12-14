// Souhlas s cookies. Web sám používá jen nezbytné úložiště (uložení volby).
// Externí obsah (mapa Google) se načte až po souhlasu s kategorií "Externí média".
(() => {
  const STORAGE_KEY = "pedikura-cookie-consent";
  const CONSENT_VERSION = 1;
  const MAP_SRC =
    "https://www.google.com/maps?q=Eli%C5%A1%C4%8Dino+n%C3%A1b%C5%99e%C5%BE%C3%AD+842%2F3%2C+500+03+Hradec+Kr%C3%A1lov%C3%A9&output=embed";

  const readConsent = () => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null");
      return saved?.version === CONSENT_VERSION ? saved : null;
    } catch {
      return null;
    }
  };

  const saveConsent = (media) => {
    const consent = { version: CONSENT_VERSION, necessary: true, media, date: new Date().toISOString() };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(consent));
    } catch {
      /* úložiště nedostupné, volba platí jen pro tuto návštěvu */
    }
    return consent;
  };

  const loadMap = () => {
    const map = document.querySelector("[data-map]");
    if (!map || map.querySelector("iframe")) return;
    const iframe = document.createElement("iframe");
    iframe.title = "Mapa – Městské lázně, Eliščino nábřeží 842/3, Hradec Králové";
    iframe.src = MAP_SRC;
    iframe.loading = "lazy";
    iframe.referrerPolicy = "no-referrer-when-downgrade";
    map.replaceChildren(iframe);
  };

  const applyConsent = (consent) => {
    if (consent?.media) {
      loadMap();
      return;
    }
    // Souhlas odvolán: mapu odstraníme načtením stránky znovu.
    if (document.querySelector("[data-map] iframe")) window.location.reload();
  };

  const legalBase = document.documentElement.dataset.legalBase ?? "";

  const buildBar = (current) => {
    const bar = document.createElement("section");
    bar.className = "cookie-bar";
    bar.setAttribute("role", "dialog");
    bar.setAttribute("aria-labelledby", "cookie-title");
    bar.innerHTML = `
      <h2 id="cookie-title">Cookies a soukromí</h2>
      <p>Tento web nepoužívá analytické ani reklamní cookies. Ukládá jen vaši volbu.
      Mapa od Google se načte, jen pokud povolíte externí média; Google přitom může ukládat vlastní cookies.
      Více v <a href="${legalBase}cookies.html">zásadách cookies</a> a
      <a href="${legalBase}ochrana-osobnich-udaju.html">ochraně osobních údajů</a>.</p>
      <div class="cookie-options" hidden data-cookie-options>
        <label class="cookie-option">
          <input type="checkbox" checked disabled>
          <span><strong>Nezbytné</strong>Uložení vaší volby. Bez nich web nefunguje správně.</span>
        </label>
        <label class="cookie-option">
          <input type="checkbox" data-cookie-media ${current?.media ? "checked" : ""}>
          <span><strong>Externí média</strong>Mapa Google Maps v sekci Kontakt.</span>
        </label>
      </div>
      <div class="cookie-actions">
        <button type="button" class="btn btn-ghost btn-sm" data-cookie-reject>Odmítnout</button>
        <button type="button" class="btn btn-ghost btn-sm" data-cookie-customize>Nastavení</button>
        <button type="button" class="btn btn-primary btn-sm" data-cookie-accept>Přijmout vše</button>
      </div>`;
    return bar;
  };

  const openBar = () => {
    if (document.querySelector(".cookie-bar")) return;
    const bar = buildBar(readConsent());
    const close = (media) => {
      const consent = saveConsent(media);
      bar.remove();
      document.body.classList.remove("has-cookie-bar");
      applyConsent(consent);
    };
    const options = bar.querySelector("[data-cookie-options]");
    const customize = bar.querySelector("[data-cookie-customize]");

    bar.querySelector("[data-cookie-accept]").addEventListener("click", () => close(true));
    bar.querySelector("[data-cookie-reject]").addEventListener("click", () => close(false));
    customize.addEventListener("click", () => {
      if (options.hidden) {
        options.hidden = false;
        customize.textContent = "Uložit výběr";
        return;
      }
      close(bar.querySelector("[data-cookie-media]").checked);
    });

    document.body.append(bar);
    document.body.classList.add("has-cookie-bar");
  };

  document.addEventListener("click", (event) => {
    if (event.target.closest("[data-cookie-settings]")) openBar();
    if (event.target.closest("[data-map-consent]")) {
      const consent = saveConsent(true);
      document.querySelector(".cookie-bar")?.remove();
      document.body.classList.remove("has-cookie-bar");
      applyConsent(consent);
    }
  });

  const consent = readConsent();
  if (consent) applyConsent(consent);
  else openBar();
})();
