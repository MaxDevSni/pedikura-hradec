# pedikura-hradec.cz

Statický web pro Pedikúru Martiny Hořčicové v Hradci Králové. Žádný build: čisté HTML, CSS a trocha JavaScriptu.

## Struktura

- `index.html` – hlavní stránka (služby, SPA pedikúra, mobilní pedikúra, ceník, galerie, kontakt)
- `ochrana-osobnich-udaju.html`, `cookies.html`, `reklamacni-rad.html` – právní stránky
- `assets/styles.css` – vzhled, barvy a písma jsou nahoře v `:root`
- `assets/cookies.js` – cookie lišta; mapa Google se načte až po souhlasu
- `assets/fonts/` – písma Fraunces a Manrope (SIL Open Font License), hostovaná lokálně kvůli GDPR
- `assets/img/` – fotky
- `pedikura-v-hradci-kralove/`, `mobilni_pedikura/`, `kontakt/`, `galerie/` – přesměrování ze starých adres WordPressu

## Úpravy

Ceny a texty se mění přímo v `index.html`. Po pushnutí do `main` se web sám nasadí přes GitHub Actions (`.github/workflows/pages.yml`).

Lokální náhled:

```sh
python3 -m http.server 8000
```

## Vlastní doména

1. V nastavení repozitáře → Pages → Custom domain zadat `pedikura-hradec.cz` (vytvoří soubor `CNAME`).
2. U registrátora domény nastavit DNS:
   - `A` záznamy pro `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `CNAME` pro `www`: `maxdevsni.github.io`
3. Po ověření zapnout „Enforce HTTPS“.
