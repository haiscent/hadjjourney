# Product Requirements Document (PRD): hadjjourney.com

**Product Name:** hadjjourney.com — Complete Interactive Hajj Guide  
**Production Domain:** `https://hadjjourney.com` (Deployed via Replit Static Deployment)  
**Version:** 1.0.0  
**Document Date:** December 12, 2026  

---

## 1. Executive Summary & Vision

**hadjjourney.com** is a client-side interactive educational website and visual pilgrimage simulator designed to teach how Hajj is performed from the moment a pilgrim prepares in their home country through every Hijri day of the pilgrimage (*Yawm al-Tarwiyah*, *Yawm al-Arafah*, *Muzdalifah*, *Yawm al-Nahr*, *Ayyam al-Tashriq*, and *Tawaf al-Wada‘*).

Many Hajj guides are either dense text manuals or fragmented checklists that fail to show physical movements, spatial geography, Arabic recitations with diacritics, or the critical logistical and jurisprudential (*fiqh*) differences between **landing in Madinah (MED)** versus **landing in Jeddah (JED)**. **hadjjourney.com** unifies these into an interactive web application with:
- A welcoming editorial **Landing Page** explaining what Hajj is and why it is spiritually foundational.
- A **9-stage Step-by-Step Simulator** featuring an interactive **First-Person (POV) 3D Animated Journey** (Three.js/WebGL with fullscreen cinema mode, drag look-around, synced Arabic/transliteration/translation HUD, and optional voice narration) alongside 2D movement diagrams (Ihram, Tawaf, Sa‘i, Mashair, Jamarat).
- An **Actual Geographic GPS Map** (Leaflet) of Makkah, the Mashair, Madinah, airports, and all 5 Miqat boundaries.
- A **10-page On-Demand PDF Generator** tailored to the user’s selected route and *Nusuk*, plus a **Contact Form** routing inquiries to `admin@hadjjourney.com`.

---

## 2. Target Audience & User Personas

| Persona | Goals | Pain Points Solved |
| :--- | :--- | :--- |
| **First-Time International Pilgrim** | Understand every action, prayer rule, posture, and du‘a from home departure to return. | Clarifies the in-flight Miqat requirement when flying into Jeddah vs. land Miqat when landing in Madinah. |
| **Pilgrim Selecting a Hajj Type** | Compare *Tamattu‘*, *Qiran*, and *Ifrad* cleanly without losing track of Ihram state. | Dynamic *Nusuk* switcher updates Niyyah, arrival Tawaf/Sa‘i, 8th Dhul Hijjah re-Ihram, and 10th Dhul Hijjah Hady/Sa‘i rules. |
| **Male & Female Pilgrims** | Know gender-specific rulings (e.g., *Idtiba‘*, *Raml*, *Niqab*/gloves, *Halq* vs. *Taqsir*, menstruation exemptions). | Dedicated **Men & Women / Men / Women** filter and side-by-side guidance cards on every stage. |
| **Hajj Teachers & Group Leaders** | Share a printable, tailored guide or walk students visually through Kaaba circuits and Jamarat order. | Animated Tawaf/Sa‘i/Jamarat simulators, 10-page custom PDF export, and Contact inquiry support. |

---

## 3. Product Scope & Functional Requirements

### 3.1 Website Landing Page (`Home`)
- **FR-1.1 Hero Showcase:** Display Qur’an 3:97 in Arabic and English, editorial introduction, primary CTAs (*Start Step-by-Step Simulator*, *Actual Geographic Map*, *Complete PDF*), quick *Landing in Madinah / Jeddah* flight shortcuts, and a high-resolution Kaaba photograph (`public/images/kaaba-hero.jpg`) with soft transparent feathered edges blending seamlessly into the hero canvas.
- **FR-1.2 "What Is Hajj?" Education:** Explain the Fifth Pillar of Islam, *Istita‘ah* (physical/financial ability), the appointed dates of **8th–13th Dhul Hijjah**, and the Prophetic lineage.
- **FR-1.3 "Why Is Hajj So Important?" Section:** Present four thematic cards with authentic Qur’anic and Hadith references (*Complete Spiritual Rebirth*, *Radical Equality & Global Unity*, *Rehearsal for the Hereafter*, *Living Legacy of Ibrahim, Hajar & Isma‘il*).
- **FR-1.4 Stage Jump Cards & Toolkit CTA:** Six summary cards linking directly into corresponding stages of the Simulator, plus quick triggers for the PDF modal, Contact form, and Du‘a Treasury.

### 3.2 Global Pilgrim Configuration Controls
Persistent controls on all interactive pages dynamically filter and adapt the curriculum:
- **FR-2.1 Entry Airport (`entryCity`):** `Madinah (MED)` vs. `Jeddah (JED)`.
- **FR-2.2 Hajj Type (`hajjType`):** `Tamattu‘` (default), `Qiran`, or `Ifrad`.
- **FR-2.3 Gender View (`genderView`):** `Men & Women` (both), `Men`, or `Women`.
- **FR-2.4 Fiqh Notes Toggle (`showMadhabNotes`):** Show/hide scholarly consensus and Madhab nuance cards (Hanafi, Shafi‘i, Maliki, Hanbali).
- **FR-2.5 Progress Tracking:** Per-stage *"Mark Stage Reviewed"* toggle updating a global completion counter (`0/9` to `9/9`).

### 3.3 Nine-Stage Step-by-Step Simulator (`Simulator`)
Must cover every stage sequentially with Hijri dates, Arabic day names, Ihram status, prayer rules (*Qasr*, *Jam‘ Taqdim*, *Jam‘ Ta’khir*), physical movements, gender rulings, du‘as, Madhab notes, and common mistakes:
1. **Stage 1 (`prep-departure`):** Preparation & Departing Home Country (*Pre-Dhul Hijjah*) — carry-on Ihram packing rule for Jeddah vs. Madinah, *Du‘a al-Safar*.
2. **Stage 2 (`arrival-miqat`):** Landing in Madinah vs. Jeddah & Entering Ihram (*Early Dhul Hijjah*) — interactive Miqat map, flight corridors, Ihram posture & prohibitions (*Mahzurat*).
3. **Stage 3 (`makkah-umrah`):** Masjid al-Haram: Tawaf, Maqam Ibrahim, Zamzam & Sa‘i — interactive 7-round Tawaf and 7-lap Sa‘i simulators; *Tamattu‘* exit vs. *Qiran/Ifrad* stay in Ihram.
4. **Stage 4 (`day-8-mina`):** 8th Dhul Hijjah (*Yawm al-Tarwiyah*) — re-entering Ihram in Makkah (*Tamattu‘*), Mina camp stay, *Qasr* without combining.
5. **Stage 5 (`day-9-arafah`):** 9th Dhul Hijjah (*Yawm al-Arafah*) — Dhuhr + Asr combined (*Jam‘ Taqdim + Qasr*), Wadi Uranah boundary warning, Qiblah-facing *Wuquf* until exact sunset, not praying Maghrib in Arafah.
6. **Stage 6 (`night-9-muzdalifah`):** Night of 9th → Dawn of 10th (*Muzdalifah*) — delayed combined Maghrib + Isha (*Jam‘ Ta’khir*), open-sky rest, pebble collection, early Fajr, *Mash‘ar al-Haram* du‘a before sunrise.
7. **Stage 7 (`day-10-nahr`):** 10th Dhul Hijjah (*Yawm al-Nahr* / Eid) — Aqabah-only Rami (7 pebbles, Talbiyah stops on 1st throw), Hady, *Halq/Taqsir* (*Tahallul al-Awwal*), and *Tawaf al-Ifadah* + Sa‘i (*Tahallul al-Akbar*).
8. **Stage 8 (`days-11-13-tashriq`):** 11th–13th Dhul Hijjah (*Ayyam al-Tashriq*) — overnight *Mabit* in Mina, post-*Zawal* stoning in strict order (*Sughra* + long du‘a → *Wusta* + long du‘a → *Kubra* without du‘a), 12th before sunset (49 pebbles) vs. 13th (70 pebbles).
9. **Stage 9 (`farewell-wada`):** *Tawaf al-Wada‘* & Departure — 7 farewell circuits (no Sa‘i/Raml/Idtiba‘), menstruation exemption, post-Hajj Madinah visit for Jeddah arrivals.

### 3.4 Interactive Visualizers, 3D POV & Maps
- **FR-4.0 First-Person (POV) 3D Hajj Journey (`Hajj3DViewer`):** Interactive Three.js WebGL 3D experience embedded in every stage of the Simulator using **real-life high-resolution photographs** projected onto a curved 3D panoramic viewport with smooth eye-level dolly/pan motion, Fullscreen Cinema Mode, drag-to-look-around, progress scrubber, synchronized Arabic/transliteration/translation HUD, and **pre-generated natural neural Arabic & English MP3 voiceover tracks**. Supports all 9 stages including Madinah vs. Jeddah flights/Miqat, Haram entry, Kaaba first sight, Tawaf, Maqam Ibrahim/Zamzam, Sa‘i green lights, Mina tents, Arafah Wuquf sunset, Muzdalifah starry night & pebble pickup, 10th Aqabah, and 11th–13th 3-Jamarat stoning.
- **FR-4.1 Schematic Miqat Map (`MiqatMapVisualizer`):** Visualizes the 5 classical Miqats, Jeddah inside the Miqat perimeter, Madinah outside it, and selectable flight origin corridors (*West/North*, *South/SE Asia*, *East/GCC*, *Northeast*).
- **FR-4.2 Ihram Posture Guide (`IhramPostureGuide`):** SVG diagrams comparing Men’s normal Ihram vs. *Idtiba‘* (Tawaf only) and Women’s Ihram (face & hands uncovered), plus prohibited vs. permitted checklists.
- **FR-4.3 Haram Simulator (`TawafSaiSimulator`):** Play/pause/step animation of 7 counter-clockwise Tawaf circuits (Hajar al-Aswad green line, Hatim exclusion, Rukn al-Yamani, Maqam Ibrahim, Raml rounds 1–3) and 7 Sa‘i laps (Safa ↔ Marwah + Green Lights jogging zone).
- **FR-4.4 Mashair Route Schematic (`MashairMapSimulator`):** Contextual route highlights across Makkah, Jamarat, Mina, Wadi Muhassir, Muzdalifah, Wadi Uranah, and Arafah.
- **FR-4.5 Jamarat Simulator (`JamaratSimulator`):** Click-to-throw 7-pebble counter per pillar with 10th (Aqabah-only) vs. 11th–13th (3-pillar sequential) modes and 49 vs. 70 pebble departure toggle.
- **FR-4.6 Actual Geographic Map (`RealHajjMap`):** Real-coordinate Leaflet map covering 15 places across 5 categories (*Masjid al-Haram*, *Mashair*, *Miqat*, *Airport*, *Madinah*), 3 tile layers (*Street Map*, *Satellite*, *Minimal Light*), 4 fly-to zoom presets, route polylines, and interactive place directory.

### 3.5 Reference Views (`Madinah vs. Jeddah`, `Calendar & Nusuk`, `Du‘as`)
- **FR-5.1 Madinah vs. Jeddah Route Comparison:** Side-by-side table across 7 operational and fiqh dimensions + interactive Miqat map.
- **FR-5.2 Hijri Calendar & 3 Nusuk Matrix:** Complete Hijri timeline table + *Tamattu‘* vs. *Qiran* vs. *Ifrad* comparison matrix.
- **FR-5.3 Du‘a & Dhikr Treasury:** 18 authentic du‘as filterable by 7 categories and keyword search, each with full Arabic script (with *tashkeel*), phonetic transliteration, English translation, recitation etiquette, copy-to-clipboard, and browser Arabic TTS playback (`speechSynthesis`).

### 3.6 On-Demand PDF Export & Contact Form (`PdfExportModal`, `ContactFormView`)
- **FR-6.1 Dynamic 10-Page PDF Generation:** Client-side generation of `hadjjourney-<entryCity>-<hajjType>.pdf` containing a cover page (selected route, Nusuk, Hijri matrix) plus 1 dedicated A4 page per stage, preserving Arabic script and layout without mid-card page splits.
- **FR-6.2 Print View & File Share:** Clean `@media print` stylesheet for browser native printing/PDF saving plus native `navigator.share` file sharing where supported.
- **FR-6.3 Direct Contact Form (`admin@hadjjourney.com`):** Contact tab and Landing Page CTA allowing visitors to submit inquiries (Name, Email, Topic, Arrival Route/Nusuk context, Message) directly to `admin@hadjjourney.com` via FormSubmit (`VITE_CONTACT_ENDPOINT` overridable).

---

## 4. Non-Functional Requirements

- **NFR-1 Zero Backend Requirement & Local Persistence:** Runs 100% client-side as a static Vite React bundle; pilgrim preferences (`entryCity`, `hajjType`, `genderView`, `showMadhabNotes`), reviewed stages, packing checklist items, and live Tawaf/Sa‘i counter state persist locally via `localStorage` with no external server storage.
- **NFR-2 Typography & RTL Integrity:** Uses Google Fonts `Amiri` for crisp RTL Arabic script with diacritics, `Cormorant Garamond` for headings, and `Plus Jakarta Sans` for UI text, with system font fallbacks.
- **NFR-3 Browser Compatibility, Accessibility & Responsiveness:** Responsive mobile drawer navigation, collapsible filter summary bar, mobile card layouts for tables, keyboard/ARIA accessibility on dialogs, scrubbers, and interactive SVG nodes; zero TypeScript strict-mode errors (`tsc -b`).
- **NFR-4 Print & PDF Fidelity:** PDF rasterization at `2x` scale (`html2canvas`) ensures identical Arabic glyph shaping across platforms without missing font embeds.
- **NFR-5 Field Performance & Offline PWA:** On-demand route/module code splitting (`React.lazy`), optimized WebP panoramic imagery (`<=1600px`), and a production Service Worker (`/sw.js`) + `/manifest.webmanifest` for offline reliability in Makkah, Mina, and Arafah.

---

## 5. Implemented Companion Features (Pilgrim Toolkit) & Future Roadmap

- **Implemented in v1.1 (Docs & Visa `#registration` + Pilgrim Toolkit `#toolkit`):**
  0. **Registration, Visa & Administrative Paperwork (`#registration`):** Complete channel comparison (Nusuk Direct `hajj.nusuk.sa` vs. National Quotas vs. Saudi Domestic/Iqama), 4-phase annual timeline, eWallet SAR funding rules, `localStorage`-persisted document & mandatory vaccination checklist (ACYW Meningitis, Polio, COVID-19, Flu, medical fitness exclusions), 3-tier travel agency/hotel/flight rules, and Nusuk Card / Rawdah / Adahi permit guidelines.
  1. **Live Tawaf & Sa‘i Pocket Counter:** One-thumb `0–7` counter with optional vibration feedback, `localStorage` persistence, and round-by-round du‘a/Raml/Green Lights guidance (embedded in Simulator Stages 3 & 7 and in `#toolkit`).
  2. **Interactive Packing, Document & Nusuk Checklist:** Persisted readiness list tailored dynamically to landing city (Jeddah carry-on vs. Madinah checked) and Men/Women rulings.
  3. **Fiqh “What If?” & Mistake / *Dam* Quick-Solver:** Practical troubleshooting Q&A for forgotten Ihram rules, unsure Tawaf counts, Hatim entry, menstruation rulings, and Hady alternatives.
  4. **Extreme Heat Safety & Live Qiblah Finder:** Saudi emergency numbers (`911`/`997`, `937`, `1966`), heatstroke precautions (`45°C+`), and Great-Circle GPS Qiblah bearing & distance to the Holy Kaaba (`21.4225° N, 39.8262° E`).
- **Remaining Roadmap:**
  1. **Multilingual Localization:** Add Urdu, Bahasa Indonesia/Melayu, Turkish, and French UI translations.
