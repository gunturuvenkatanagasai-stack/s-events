# S EVENTS — Ultra-Premium Luxury Event Management Platform

[![Framework](https://img.shields.io/badge/React-18-blue)](https://reactjs.org/)
[![Build System](https://img.shields.io/badge/Vite-5-purple)](https://vitejs.dev/)
[![Styling](https://img.shields.io/badge/Tailwind_CSS-3-gold)](https://tailwindcss.com/)
[![Deployment](https://img.shields.io/badge/Deployment-Vercel-black)](https://vercel.com/)

**S EVENTS** is a production-quality, frontend-only luxury event management, wedding palace, venue booking, decoration studio, and master chef catering platform founded by **Arjun Palaparthi** and developed by **Venkata naga sai**. Operating across three prime flagship branches in **Hyderabad (Gachibowli)**, **Bengaluru (Marathahalli)**, and **Andhra Pradesh (Chilakaluripet)**.

---

## 🌟 Client & Business Details

- **Business Name**: S EVENTS
- **Founder & Managing Director**: Arjun Palaparthi
- **Lead Developer**: Venkata naga sai
- **Flagship Branches**:
  1. **Gachibowli**, Hyderabad, Telangana 500032
  2. **Marathahalli**, Bengaluru, Karnataka 560037
  3. **Chilakaluripet**, Palnadu District, Andhra Pradesh 522616
- **Direct Phone Contact**: `+91 7780306792`
- **WhatsApp Contact**: `+91 7780306792`
- **Official Email**: `arjunpalaparthi360@gmail.com`
- **Instagram**: `@arjun984706`

---

## 🚀 Non-Negotiable Technology Stack

- **Core**: React 18, Vite 5, TypeScript
- **Styling**: Tailwind CSS, Custom Luxury Design System (Obsidian `#080808`, Gold `#D4AF37`, Ivory `#F8F3E8`)
- **Animation & Motion**: Framer Motion, GSAP, Custom Canvas Particle Engine
- **Icons & Visuals**: Lucide Icons
- **Data Visualization**: Recharts
- **Form Handling & Validation**: React Hook Form, Zod
- **Utilities**: jsPDF & html2canvas for instant client PDF quotations, QRCode.react for entry passes

---

## 🛠 Centralized Data Architecture (`src/data/`)

All client-specific information is centralized in plain TypeScript files. To change business details, prices, venue rules, or team photos, simply edit the corresponding file under `src/data/`:

- [`src/data/site.ts`](file:///d:/s%20events/src/data/site.ts): Founder Arjun Palaparthi bio, contact numbers (+91 7780306792), email, social handles, and editable stats.
- [`src/data/branches.ts`](file:///d:/s%20events/src/data/branches.ts): Gachibowli, Marathahalli, and Chilakaluripet branch addresses, managers, amenities, and Google Maps embed links.
- [`src/data/venues.ts`](file:///d:/s%20events/src/data/venues.ts): Venue halls, max guest capacities, specifications, and day/night image sets.
- [`src/data/services.ts`](file:///d:/s%20events/src/data/services.ts): 8+ event services (Weddings, Receptions, Sangeet, Corporate, Birthdays).
- [`src/data/packages.ts`](file:///d:/s%20events/src/data/packages.ts): Silver, Gold, Diamond, and Platinum package specifications.
- [`src/data/catering.ts`](file:///d:/s%20events/src/data/catering.ts): Veg/Non-Veg menus, Hyderabadi Dum Biryani, live stalls, and guest food quantity estimation formulas.
- [`src/data/decorations.ts`](file:///d:/s%20events/src/data/decorations.ts): Scenography themes (Royal Gold, Temple Heritage, Pastel Floral, Geometric).
- [`src/data/gallery.ts`](file:///d:/s%20events/src/data/gallery.ts): Pinterest masonry photos categorized by event type.
- [`src/data/videos.ts`](file:///d:/s%20events/src/data/videos.ts): 4K wedding films and drone walkthrough links.
- [`src/data/faq.ts`](file:///d:/s%20events/src/data/faq.ts): 40+ categorized FAQ entries indexed for the interactive keyword search assistant bot.
- [`src/data/planners.ts`](file:///d:/s%20events/src/data/planners.ts): 12-Month wedding milestone checklist & bride/groom entry options.
- [`src/data/calculators.ts`](file:///d:/s%20events/src/data/calculators.ts): Financial coefficients, default GST (18%), discount percentages, and room rates.

---

## ⚡ Quick Start & Development

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Local Development Server
```bash
npm run dev
```

### 3. Build for Production
```bash
npm run build
```

---

## ☁️ Vercel Deployment Instructions

1. Push your repository to GitHub, GitLab, or Bitbucket.
2. Log into your [Vercel Dashboard](https://vercel.com).
3. Click **Add New** -> **Project** and select your repository.
4. Vercel automatically detects Vite framework settings:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. Click **Deploy**. No environment variables or external backend servers are required!
