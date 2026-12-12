# hadjjourney.com — Complete Interactive Hajj Guide

An interactive educational web application demonstrating how Hajj is performed step by step—from departing your home country through every Hijri day of Hajj—complete with Madinah vs. Jeddah Miqat routing, interactive Kaaba/Sa‘i/Mashair/Jamarat simulators, an actual Leaflet GPS map, 18 Arabic du‘as with transliteration, an on-demand 10-page PDF generator, and a contact form routed to `admin@hadjjourney.com`.

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Deploying to `hadjjourney.com` on Replit

This repository includes `.replit` and `vite.config.ts` pre-configured for Replit:

1. **Import Repository:** Push this repo to GitHub, then in Replit choose **Create Repl → Import from GitHub**.
2. **Workspace Preview (Optional):** Click **Run** (`npm run dev`). `vite.config.ts` sets `host: '0.0.0.0'` and `allowedHosts: true` so Replit’s webview works without host-header errors.
3. **Publish as a Static Site:**
   - Open **Deployments** in Replit and click **Deploy** (or **Set up your published app**).
   - Select **Static** deployment (configured automatically by `.replit`):
     - **Build command:** `npm run build`
     - **Public directory:** `dist`
4. **Connect Custom Domain (`hadjjourney.com`) & Contact Form:**
   - In Replit **Deployments → Settings → Custom Domains**, add `hadjjourney.com` (and optionally `www.hadjjourney.com`).
   - Copy the DNS records Replit gives you (`A` record and `TXT` verification record, plus `CNAME` if adding `www`) into your domain registrar’s DNS panel.
   - Once live, submit one test message in the **Contact** page and click FormSubmit’s one-time activation link sent to `admin@hadjjourney.com` (or set `VITE_CONTACT_ENDPOINT` in Replit Secrets to use Formspree or a custom endpoint).

## Documentation

- [Product Requirements Document](docs/PRD.md)
- [Technical & UI Design Document](docs/DESIGN.md)
