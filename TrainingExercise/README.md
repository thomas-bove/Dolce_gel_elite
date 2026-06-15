# Frontend — Dolcegel

React 19 + TypeScript + Vite + Tailwind CSS 4 + Redux Toolkit Query + React Router.

UI aligned with the Lovable export (Dolcegel Elite): design system, layout, navigation, and static catalog content in `src/lib/content.ts`, plus live catalog data from the Nest API where applicable.

## Script

```bash
npm install
npm run dev
```

Variabile `VITE_API_BASE_URL` in `.env` (es. `http://localhost:8000`).

## Tipografia e brand

- **Titoli editoriali:** `Ravione Serif` (OTF in `src/assets/fonts/ravione/`).
- **Wordmark “Dolcegel” (display):** `Ravione Display` — stessi file della cartella `ravione-display-font` sul Desktop, copiati in `src/assets/fonts/ravione-display/` (vedi `iFonts-License.txt` lì).
- **Riga “ELITE”:** `Quiet Sans` nello stack sans (`index.html` + `styles.css`). Lockup React: `src/components/BrandWordmark.tsx` (header, hero, footer).
- **Testo UI:** `'Quiet Sans', 'DM Sans', …` — **DM Sans** da Google in `index.html` come fallback se Quiet Sans non è caricata.
- **Asset opzionale:** `src/assets/branding/wordmark-scritta.png` (non usato nel lockup attuale). Favicon: `public/favicon.png`.
- **Pattern “gocce” hub Dolce/Salato:** `pattern-gocce-mega-soft.png` + `GocceBeigeTitlePattern.tsx` — niente blur, opacità molto bassa, filtro beige leggero su `#fdfbeb`.
- **Pattern “gocce”:** tile `pattern-drops-tile.png`, utility `dg-surface-cocoa-pattern` (eventuali altre sezioni; Catering e footer senza pattern).

Per usare Quiet Sans: aggiungi il kit Adobe nel `index.html` oppure copia i `.woff2` in `public/fonts/` e definisci `@font-face` in `styles.css` con `font-family: 'Quiet Sans'`.

## Struttura

- `src/pages/site/` — pagine pubbliche (home, dolce/salato/torte, chi siamo, contatti, ecc.)
- `src/components/SiteLayout.tsx`, `Reveal.tsx`, `BrandPattern.tsx`, `GocceBeigeTitlePattern.tsx` — shell e pattern
- `src/components/ui/` — componenti shadcn/ui (da Lovable)
- `src/lib/content.ts` — albero contenuti editoriali (Lovable)
- `src/admin/` — login, layout staff, lista/modifica prodotti, categorie
- `src/api/apiSlice.ts` — chiamate REST verso il backend

## Route principali

| Path                                                           | Contenuto                        |
| -------------------------------------------------------------- | -------------------------------- |
| `/`                                                            | Home (Lovable)                   |
| `/dolce`, `/dolce/:slug`                                       | Hub dolce e categorie editoriali |
| `/dolce/torte`, `/dolce/torte/:category`, `/dolce/torte/gusti` | Torte e gusti                    |
| `/dolce/prodotto/:id`                                          | Scheda prodotto da API           |
| `/salato`, `/salato/:slug`                                     | Salato                           |
| `/catering`                                                    | Catering & eventi                |
| `/chi-siamo`, `/contatti`, `/dove-siamo`, `/lavora-con-noi`    | Pagine istituzionali             |
| `/admin/login`, `/admin/...`                                   | Area amministrazione (invariata) |
