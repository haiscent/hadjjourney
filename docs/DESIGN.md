# System Architecture & Design Document: hadjjourney.com

**Project:** `hadjjourney` (`https://hadjjourney.com`)  
**Version:** 1.0.0  
**Tech Stack:** React 19 + TypeScript 5.7 + Vite 6 + Three.js + Leaflet 1.9 + jsPDF 4.2 + html2canvas 1.4 + Lucide React  

---

## 1. High-Level Architecture

**hadjjourney.com** is built as a single-page React + TypeScript web application bundled by Vite into static HTML/CSS/JS assets (`dist/`) and configured for Replit Static Deployment. All curriculum data, schematic SVG simulators, geographic map markers, and PDF generation run client-side inside the browser, with a Contact Form posting inquiries to `admin@hadjjourney.com`.

```text
┌─────────────────────────────────────────────────────────────────────────┐
│                          App.tsx (Root Shell)                           │
│  State: mainTab, entryCity, hajjType, genderView, showMadhabNotes,      │
│         stepIndex, completedSteps, pdfModalOpen                         │
├─────────────────┬───────────────────────────────────────────────────────┤
│  Home Tab       │  Interactive Tool Pages (with Config Bar)             │
│  LandingPage    │  ├── Simulator (9 Stages + Contextual Visualizers)    │
│  - Kaaba Hero   │  ├── RealHajjMap (Leaflet GPS Map + 15 Places)        │
│    (masked edge)│  ├── MadinahVsJeddahCompare (Map + 7-row Table)       │
│  - What Is Hajj │  ├── CalendarAndNusukView (Hijri + 3 Nusuk Matrices)  │
│  - Why Important│  ├── DuaTreasuryView (18 Searchable DuaCards)         │
│                 │  └── ContactFormView (Inquiries → admin@hadjjourney)  │
├─────────────────┴───────────────────────────────────────────────────────┤
│                     PdfExportModal + hajjPdfGenerator                   │
│  Off-screen A4 HTML → html2canvas (2x) → jsPDF (10 pages) → Blob/Share  │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 2. Directory & File Structure

| Path | Responsibility |
| :--- | :--- |
| `index.html` | Loads Google Tag Manager (`GTM-PWBBZKLB`), Google Fonts, full multi-variant SEO meta tags & JSON-LD (`WebSite`, `HowTo`, `FAQPage`), and mounts `#root`. |
| `public/robots.txt` & `public/sitemap.xml` | Search engine crawl directives and canonical URL map for `https://hadjjourney.com/`. |
| `.replit` | Replit runtime & deployment configuration (`nodejs-20`, Static Deployment serving `dist/`). |
| `vite.config.ts` | Vite config binding `0.0.0.0` with `allowedHosts: true` for Replit dev/preview & `hadjjourney.com`. |
| `public/favicon.svg` | Vector Rub el-Hizb & isometric Kaaba emblem matching the site logo. |
| `public/images/places/*.jpg` | 15 real-life Wikimedia Commons photographs of Makkah, Madinah, Kaaba, Maqam Ibrahim, Safa/Marwah, Mina, Arafah, Muzdalifah, and Jamarat. |
| `public/audio/duas/*.mp3` | 18 pre-generated studio-grade neural Arabic recitation tracks (`ar-SA-HamedNeural`). |
| `public/audio/pov/*.mp3` | 25 pre-generated warm English first-person POV narration tracks (`en-US-AndrewMultilingualNeural`). |
| `public/images/kaaba-hero.jpg` | High-resolution Kaaba photograph rendered with radial transparency masking on the Landing Page. |
| `src/main.tsx` | React 19 `createRoot` entry point importing `src/index.css` and `App`. |
| `src/index.css` | Design system CSS variables, `.sacred-pattern`, `.kaaba-transparent-edge`, `.card`, `.pill-btn`, pulse animation, and `@media print`. |
| `src/data/hajjData.ts` | Authoritative structured curriculum: `DUAS` (18 items), `MIQAT_POINTS` (5), `HAJJ_STEPS` (9), `CALENDAR_MATRIX` (7 rows), and domain types. |
| `src/App.tsx` | Sticky website header navigation, global pilgrim configuration bar, stage timeline strip, contextual visualizer router, and modal orchestration. |
| `src/components/KaabaLogo.tsx` | Bespoke isometric 3D vector Kaaba emblem with Rub el-Hizb star, Mizab, Hatim, Hizam, Bab al-Ka‘bah, and Hajar al-Aswad. |
| `src/components/LandingPage.tsx` | Editorial Home page with transparent-edge Kaaba hero, "What Is Hajj?", "Why Is Hajj So Important?", stage cards, and toolkit CTA. |
| `src/data/hajj3dScript.ts` | Stage-by-stage 3D POV sub-step choreography (`getPovCuesForStep`), vantage descriptions, actions, and synced du‘a mappings. |
| `src/three/hajjScenes.ts` | Photorealistic Three.js curved 3D panoramic backdrop engine using real-life photography, smooth dolly/pan motion, atmospheric particles, sunset tinting, and Jamarat pebble arcs. |
| `src/components/Hajj3DViewer.tsx` | WebGL 3D POV canvas with drag-to-look-around, playback scrubber, fullscreen cinema mode, synced Arabic/transliteration HUD, and natural neural MP3 narration. |
| `src/components/MiqatMapVisualizer.tsx` | Interactive Hijaz SVG map comparing Madinah (`MED`) vs. Jeddah (`JED`) arrival and selectable flight corridors. |
| `src/components/IhramPostureGuide.tsx` | SVG diagrams for Men’s Ihram (normal vs. *Idtiba‘*) and Women’s Ihram + *Mahzurat* vs. permitted checklist. |
| `src/components/TawafSaiSimulator.tsx` | Interactive 7-circuit Kaaba Tawaf animator and 7-lap Safa/Marwah Sa‘i track simulator. |
| `src/components/MashairMapSimulator.tsx` | Dynamic SVG route schematic across Makkah, Jamarat, Mina, Wadi Muhassir, Muzdalifah, Wadi Uranah, and Arafah. |
| `src/components/JamaratSimulator.tsx` | Interactive pebble-throwing counter for 10th Dhul Hijjah (Aqabah only) and 11th–13th (*Sughra → Wusta → Kubra*) with 49/70 pebble toggle. |
| `src/components/RealHajjMap.tsx` | Leaflet interactive GPS map with 15 locations, 3 tile layers, 4 zoom presets, Miqat polygon, and Mashair/entry route polylines. |
| `src/components/DuaCard.tsx` | Reusable Arabic/transliteration/translation du‘a card with clipboard copy and Web Speech API (`ar-SA`) playback. |
| `src/components/MadinahVsJeddahCompare.tsx` | Combined Miqat visualizer and 7-aspect comparison table for Madinah vs. Jeddah entry routes. |
| `src/components/CalendarAndNusukView.tsx` | Hijri day-by-day blueprint table + *Tamattu‘ / Qiran / Ifrad* comparison matrix. |
| `src/components/DuaTreasuryView.tsx` | Category-filterable and keyword-searchable directory of all 18 du‘as. |
| `src/utils/hajjPdfGenerator.ts` | Client-side 10-page A4 PDF builder (`generateHajjPdf`). |
| `src/components/PdfExportModal.tsx` | Printable PDF export modal (Download PDF, native Share, Print). |
| `src/components/ContactFormView.tsx` | Contact form routing inquiries to `admin@hadjjourney.com` via FormSubmit (or `VITE_CONTACT_ENDPOINT`). |

---

## 3. Data Model & State Architecture

### 3.1 Core Domain Types (`src/data/hajjData.ts`)
- `EntryCity`: `'madinah' | 'jeddah'`
- `HajjType`: `'tamattu' | 'qiran' | 'ifrad'`
- `GenderView`: `'both' | 'men' | 'women'`
- `VisualMode`: `'departure' | 'miqat-map' | 'tawaf-sai' | 'mashair-mina' | 'arafah-wuquf' | 'muzdalifah' | 'day10-nahr' | 'jamarat-tashriq' | 'farewell'`
- `HajjStep`: Encapsulates `hijriDate`, `arabicDayName`, `location`, `visualMode`, `ihramState`, `prayerRule`, `entryOverrides` (optional `madinah` / `jeddah` blocks), `nusukOverrides` (optional `tamattu` / `qiran` / `ifrad` blocks), `actions`, `movements`, `menSpecific`, `womenSpecific`, `duaIds`, `madhabNotes`, and `commonMistakes`.
- `DuaItem`: Encapsulates `title`, `occasion`, `arabic` (with *tashkeel*), `transliteration`, `translation`, `howToRecite`, and `category`.

### 3.2 Dynamic State Flow (`src/App.tsx`)
All configuration state (`entryCity`, `hajjType`, `genderView`, `showMadhabNotes`) lives in `App.tsx` and flows down as props:
- Changing `entryCity` updates `LandingPage` flight shortcuts, Stage 1 carry-on rules, Stage 2 & Stage 9 `entryOverrides`, `MiqatMapVisualizer`, `RealHajjMap` entry polylines, `MadinahVsJeddahCompare`, `ContactFormView` context, and the generated PDF content.
- Changing `hajjType` updates Stage 2–4 & Stage 7 `nusukOverrides`, filters Stage 2 Niyyah du‘as to show the active *Nusuk* intention, highlights the active column in `CalendarAndNusukView`, and updates `ContactFormView` context and PDF outputs.

---

## 4. Visual & Sacred Design System (`src/index.css`)

### 4.1 Palette Tokens
| Token | Hex | Usage |
| :--- | :--- | :--- |
| `--bg-parchment` | `#eef6fc` | Luminous sky-mist gradient page canvas |
| `--bg-card` / `--bg-sand` | `rgba(255,255,255,0.72)` / `rgba(230,243,252,0.74)` | Frosted glass panels (`blur(16px)`), timeline track, and table stripes |
| `--bg-emerald-deep` | `#256b94` | Cerulean hero backdrop, frosted navbar, active pills, primary headings |
| `--bg-emerald` | `#3986b2` | Secondary cerulean-sky accents and links |
| `--gold` / `--gold-bright` | `#b68936` / `#e2b862` | Sacred border highlights, badges, and primary action buttons |
| `--obsidian` | `#181a18` | Kaaba representation and high-contrast Arabic text |
| `--danger` | `#9e2a2b` | Jeddah Miqat warning, Wadi Uranah boundary, common mistakes |

### 4.2 Transparent-Edge Kaaba Hero Masking
To integrate `/images/kaaba-hero.jpg` organically onto the `.sacred-pattern` deep emerald hero without a hard rectangular frame, `.kaaba-transparent-edge` applies a `circle closest-side` CSS alpha mask:
```css
mask-image: radial-gradient(
  circle closest-side at 50% 50%,
  rgba(0, 0, 0, 1) 46%,
  rgba(0, 0, 0, 0.72) 68%,
  rgba(0, 0, 0, 0.22) 86%,
  rgba(0, 0, 0, 0) 99%
);
```
Because `closest-side` guarantees the gradient reaches `0` opacity strictly inside the square image boundaries, all four borders dissolve cleanly over a subtle blurred golden halo.

---

## 5. Interactive Simulators & Geographic Map

### 5.1 Schematic SVG Simulators
- **Tawaf Simulator (`TawafSaiSimulator.tsx`):** Computes pilgrim `(px, py)` coordinates via polar parametric steps (`angleDeg` decrementing counter-clockwise from `45°` at Hajar al-Aswad). Evaluates angular quadrants to surface real-time cues (Green Line Takbir, Hatim warning, Rukn al-Yamani du‘a, *Raml* pace in rounds 1–3 vs. normal pace in rounds 4–7).
- **Sa‘i Simulator (`TawafSaiSimulator.tsx`):** Reverses traversal direction between odd laps (`Safa → Marwah`) and even laps (`Marwah → Safa`), highlighting the `26%–52%` Green Lights jogging zone.
- **Jamarat Simulator (`JamaratSimulator.tsx`):** Locks `sughra` and `wusta` in `dayMode="day10"` so only `kubra` (Aqabah) is active; unlocks strict sequential order in `dayMode="tashriq"` with Qiblah du‘a guidance after Small and Middle pillars only.

### 5.2 Actual Geographic Map (`RealHajjMap.tsx`)
- Uses **Leaflet** (`L.map`, `L.circleMarker`, `L.polyline`, `L.polygon`) mounted on a `useRef` container with cleanup on unmount.
- Coordinates cover 15 real sites (`HAJJ_GEO_PLACES`) across Makkah (`21.4225, 39.8262`), Mina (`21.4133, 39.8933`), Jamarat (`21.4209, 39.8732`), Muzdalifah (`21.3917, 39.9275`), Arafah (`21.3549, 39.9841`), Jeddah Airport (`21.6796, 39.1565`), Madinah Airport (`24.5534, 39.7051`), Masjid an-Nabawi (`24.4672, 39.6112`), and the 5 Miqats.
- Supports dynamic switching between **OpenStreetMap**, **Esri World Imagery (Satellite)**, and **CARTO Light** tile servers, plus `map.flyTo` region presets.

---

## 6. On-Demand PDF & Contact Delivery

### 6.1 Client-Side 10-Page PDF Architecture (`src/utils/hajjPdfGenerator.ts`)
Standard `jsPDF` built-in fonts cannot shape Arabic RTL ligatures or vowel diacritics (*tashkeel*). To achieve exact Arabic typography and predictable pagination:
1. `generateHajjPdf` constructs 10 discrete A4-proportioned (`794px` wide) HTML page templates off-screen (Page 1: Cover + route warning + Hijri blueprint table; Pages 2–10: one dedicated page per `HAJJ_STEPS` stage).
2. Each page node is rasterized sequentially at `scale: 2` using `html2canvas` with loaded web fonts (`Amiri`, `Cormorant Garamond`, `Plus Jakarta Sans`).
3. Each resulting JPEG image is placed onto a `210mm × 297mm` A4 `jsPDF` page, reporting progress (`onProgress`) back to `PdfExportModal`, and returning `{ blob, filename }`.

### 6.2 Contact Form Delivery (`src/components/ContactFormView.tsx`)
- Posts JSON payloads (`name`, `email`, `topic`, `arrival_route`, `hajj_type`, `message`) to `VITE_CONTACT_ENDPOINT` or default `https://formsubmit.co/ajax/admin@hadjjourney.com` so static Replit deployments deliver inquiries to `admin@hadjjourney.com` without requiring a custom backend.
- Includes validation, loading state, success confirmation, and clipboard fallback if offline.

---

## 7. Performance, PWA Offline Strategy, Replit Deployment & Verification

- **Code Splitting (`src/App.tsx`):** Heavy client dependencies (`Hajj3DViewer` / Three.js, `RealHajjMap` / Leaflet, `PdfExportModal` / jsPDF + `html2canvas`, `PaperworkAndRegistrationView`, and `PilgrimToolkitView`) are dynamically imported with `React.lazy` + `Suspense`, reducing initial main chunk size to `~430 kB` (`~124 kB` gzip).
- **Image & Audio Budget:** All 15 panoramic place photos are compressed to WebP (`<=1600px`), and `public/images/kaaba-hero.jpg` is optimized for fast first paint alongside pre-recorded MP3 du‘as & POV voiceovers (`public/audio/`).
- **Offline PWA (`public/manifest.webmanifest`, `public/sw.js`):** Registers `/sw.js` in production (`src/main.tsx`) with network-first document navigation and stale-while-revalidate asset caching for offline resilience.
- **Pilgrim Toolkit (`src/components/PilgrimToolkitView.tsx`):** Houses the `localStorage`-backed Tawaf/Sa‘i counter (also embedded inline in Simulator Stages 3 & 7), adaptive packing checklist, heat safety/emergency contacts, Fiqh accordion, and Haversine/Great-Circle Qiblah calculator.
- **Type Checking & Production Bundling:** `npm run build` executes `tsc -b && vite build`, emitting static assets into `dist/`.
- **Replit Static Deployment (`.replit`):** Uses `modules = ["nodejs-20"]`, `deploymentTarget = "static"`, `build = ["npm", "run", "build"]`, and `publicDir = "dist"`.
- **Replit Vite Host Compatibility (`vite.config.ts`):** Explicitly configures `host: '0.0.0.0'` and `allowedHosts: true` on both `server` and `preview` so Vite 6 accepts Replit preview URLs (`*.replit.dev`) and custom domain requests (`hadjjourney.com`).
- **Local Preview:** `npm run preview` serves the production bundle on `0.0.0.0:4173`.
