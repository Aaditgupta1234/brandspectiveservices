# Brandspective Services

Official website for **Brandspective Services** — a performance marketing, quick commerce, and brand growth agency headquartered in Dehradun, Uttarakhand, India.

> **We Build Brands. We Create Growth.**  
> Helping businesses grow through strategic digital marketing, creative storytelling, and result-oriented brand solutions.

---

## Tech Stack

- **Framework:** React 18 + TypeScript
- **Build Tool:** Vite 5 (`base: '/brandspectiveservices/'`)
- **Styling:** Tailwind CSS 3 (custom pure-black `#000000`, warm cream `#FAF4EB`, and brushed champagne-gold palette)
- **Animations:** Framer Motion (`<MotionConfig reducedMotion="user">`)
- **Icons:** Lucide React + custom brand SVG marks

---

## Key Features

- **Scroll-Spy Navigation** (`src/components/layout/Navbar.tsx`): Automatically highlights the active section as you scroll, with a mobile drawer menu.
- **Asymmetric Commerce Hero** (`src/components/sections/HeroSection.tsx`): Rotating headline copy, animated ascending gold bar chart & arrow, tilted smartphone quick-commerce frame, floating KPI badges, and continuous service marquee.
- **Interactive Core Services & Deep-Dive Modals** (`src/components/sections/ServicesSection.tsx`): Covers Performance Marketing, Quick Commerce Marketing, Meta Ads Management, Google Ads Management, Social Media Management, Lead Generation, Influencer Marketing, and WhatsApp Marketing—each with a deliverables & 30/60/90-day roadmap modal.
- **Why Choose Us & Agency Comparison** (`src/components/sections/WhyUsSection.tsx`): Six growth pillars, a Brandspective vs. Typical Agencies comparison matrix, and a floating CTA bar.
- **Dedicated Quick Commerce Section** (`src/components/sections/QuickCommerceSection.tsx`): Highlights Blinkit, Zepto, and Swiggy Instamart onboarding, catalogue optimization, and sponsored campaigns.
- **Live Telemetry Console & Case Study Breakdowns** (`src/components/sections/SelectedWorkSection.tsx`): Interactive channel switcher (`Meta Ads`, `Google Ads`, `Quick Commerce`) with animated KPIs and detailed case study modals.
- **Growth Potential Estimator** (`src/components/sections/GrowthEstimatorSection.tsx`): Interactive monthly ad spend slider and channel selector projecting reclaimable ad spend and custom audit checklists.
- **Creative & Retention Studio** (`src/components/sections/CreativeRetentionSection.tsx`): Interactive mobile preview switcher for Instagram Reel Ads, Creator UGC Collabs, and WhatsApp Retention Flows.
- **Partnership Tiers, Testimonials, About Us, Playbooks & FAQ**:
  - `src/components/sections/PartnershipTiersSection.tsx`
  - `src/components/sections/TestimonialsSection.tsx`
  - `src/components/sections/AboutSection.tsx`
  - `src/components/sections/PlaybooksSection.tsx`
  - `src/components/sections/FaqSection.tsx`
- **Lead Capture** (`src/components/sections/ContactSection.tsx`, `src/components/lead-capture/EnquiryModal.tsx`, `src/components/lead-capture/FloatingWhatsAppButton.tsx`): Pre-filled WhatsApp inquiry routing with email (`mailto:`) fallback.

---

## Project Structure

```text
├── index.html                        # Entry HTML with OpenGraph & JSON-LD SEO schema
├── public/                           # Static logo assets, favicon, and media
├── src/
│   ├── App.tsx                       # Page layout & modal state
│   ├── main.tsx                      # React entry point
│   ├── data/brandConfig.ts           # Centralized copy, contact info, services & FAQs
│   ├── styles/globals.css            # Tailwind base, gold metallic & sheen utilities
│   └── components/
│       ├── brand/                    # BrandLogo & Framer Motion primitives
│       ├── layout/                   # Navbar & Footer
│       ├── lead-capture/             # EnquiryModal & FloatingWhatsAppButton
│       └── sections/                 # All page sections
├── tailwind.config.js                # Custom color tokens, typography & shadows
├── vite.config.ts                    # Vite config (base: '/brandspectiveservices/')
└── .github/workflows/deploy.yml      # GitHub Pages deployment workflow
```

---

## Getting Started

### Prerequisites
- Node.js 20+ and npm

### Install & Run Locally

```bash
npm install
npm run dev
```

Vite serves the app under the configured base path:

```text
http://localhost:5173/brandspectiveservices/
```

### Production Build & Preview

```bash
npm run build
npm run preview
```

`npm run build` runs TypeScript type-checking (`tsc -b`) followed by `vite build`, outputting production assets to `dist/`.

---

## Customization Before Publishing

1. **Contact Details:** Update `contact.whatsappNumber`, `contact.email`, and copy in `src/data/brandConfig.ts`.
2. **Social Links:** Add your live Instagram and LinkedIn profile URLs in `src/components/layout/Footer.tsx`.
3. **SEO Schema & Meta:** Update domain/image URLs in `index.html` if hosting on a custom domain (and adjust `base` in `vite.config.ts` to `'/'` if not hosted at `/brandspectiveservices/`).

---

## Deployment

Pushes to the `main` branch automatically trigger `.github/workflows/deploy.yml`, which builds `./dist` with Node 20 and deploys to **GitHub Pages**.
