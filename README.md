# ASCELYN — Creative Digital Marketing Agency Website

Complete multi-page React, TypeScript, Tailwind CSS, Three.js, GSAP, and Framer Motion web application built for **ASCELYN**.

---

## 1. Tech Stack

- **Framework:** React 19 + TypeScript + Vite
- **Routing:** React Router (`react-router-dom`)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **3D & Motion:** Three.js (`HeroCanvas3D`), GSAP + ScrollTrigger, Framer Motion (`motion/react`)
- **Maps:** Google Maps Platform (`@vis.gl/react-google-maps`)
- **Icons:** Lucide React
- **Lead Intake Backend:** Google Apps Script Web App → Google Sheets (`/google-apps-script/Code.gs`)

---

## 2. Project Structure

```text
├── docs/
│   ├── AI_CHECKLIST_VERIFICATION.md   # 8 AI checklist verification template & status
│   └── GOOGLE_SHEETS_SETUP.md         # Step-by-step Apps Script deployment guide
├── google-apps-script/
│   └── Code.gs                        # Google Sheets doPost/doGet backend script
├── src/
│   ├── assets/images/                 # Bundled visual assets
│   ├── components/                    # Reusable UI, 3D hero, Navbar, Footer, Map, WhatsApp
│   ├── config/
│   │   └── agencyConfig.ts            # Central editable placeholders (Sheets, Social, WhatsApp, Map)
│   ├── data/                          # Typed content datasets (services, portfolio, about, stats)
│   ├── pages/                         # Home, About, Services, Portfolio, Contact, 404
│   ├── App.tsx                        # Router, page transitions, global layout
│   ├── index.css                      # Brand tokens & Tailwind v4 theme
│   └── main.tsx                       # App entrypoint & Maps quota listeners
├── index.html                         # SEO metadata, Schema.org JSON-LD, SVG favicon, fonts
├── metadata.json                      # App manifest metadata
└── vite.config.ts                     # Vite build & env configuration
```

---

## 3. Local Setup & Commands

1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Run development server (port 3000):**
   ```bash
   npm run dev
   ```
3. **Type-check & lint:**
   ```bash
   npm run lint
   ```
4. **Create production build:**
   ```bash
   npm run build
   ```
   The deployable static bundle is output to `dist/`.

---

## 4. External Configuration Instructions

All editable agency placeholders live in **`src/config/agencyConfig.ts`** (and optional `.env` variables documented in `.env.example`):

1. **Google Sheets Contact Form Integration:**
   - Follow [`docs/GOOGLE_SHEETS_SETUP.md`](docs/GOOGLE_SHEETS_SETUP.md) to deploy `/google-apps-script/Code.gs`.
   - Set `VITE_GOOGLE_APPS_SCRIPT_URL` in `.env` or paste the `/exec` URL into `agencyConfig.googleSheetsScriptUrl`.
2. **WhatsApp Floating Button:**
   - Update `agencyConfig.whatsapp.phoneNumber` (digits only with country code) in `src/config/agencyConfig.ts`.
3. **Social Media Icons (Instagram, LinkedIn, Facebook, Behance):**
   - Replace the placeholder URLs and handles inside `agencyConfig.socialLinks`.
4. **Google Maps Studio Location:**
   - Update `agencyConfig.location` (`lat`, `lng`, `heading`, `addressNote`) with your verified office coordinates.
   - Ensure `VITE_GOOGLE_MAPS_API_KEY` is configured in your environment and restricted by HTTP referrers for production deployment.
5. **Official Brand Logo & Metrics:**
   - Swap the SVG mark in `src/components/BrandLogo.tsx` if supplying an image logo file.
   - Update demonstration stats in `src/data/statsData.ts` and demonstration projects in `src/data/portfolioData.ts`.

---

## 5. Deployment (Static Hosting)

Because this application compiles to a standard static Vite bundle (`npm run build` → `dist/`), it can be deployed directly to **Vercel**, **Netlify**, **Cloudflare Pages**, or **Firebase Hosting** with SPA fallback routing (`/* -> /index.html`). Remember to add `VITE_GOOGLE_MAPS_API_KEY` and `VITE_GOOGLE_APPS_SCRIPT_URL` in your hosting provider's environment variables.
