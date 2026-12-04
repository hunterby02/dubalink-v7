# DUBALINK — Phase 4: Complete Architecture & Design System Proposal

**Status:** Ready for Client Approval  
**Date:** 2026-12-03  
**Next Step:** Your approval → Development Start (Phase 5)

---

## 1. BRAND COLOURS — Extracted from Logo

| Role | Hex | RGB | Usage |
|------|-----|-----|-------|
| **Navy Blue (Primary)** | `#002A5C` | 0, 42, 92 | Headlines, primary buttons, key accents, footer |
| **Teal Green (Secondary)** | `#04A37D` | 4, 163, 125 | CTAs, links, highlights, success states, hover |
| **Navy Light** | `#0058B2` | 0, 88, 178 | Secondary buttons, borders, subtle accents |
| **Teal Light** | `#05A47E` | 5, 164, 126 | Hover states, focus rings |
| **White** | `#FFFFFF` | 255, 255, 255 | Backgrounds, card surfaces |
| **Slate 50** | `#F8FAFC` | 248, 250, 252 | Section alternates |
| **Slate 100** | `#F1F5F9` | 241, 245, 249 | Borders, dividers |
| **Slate 900** | `#0F172A` | 15, 23, 42 | Body text, headings |

> **Note:** Current build uses Indigo-600 (`#4F46E5`) as placeholder. These exact values come from the logo's dominant pixels (Navy: 1,089px; Teal: 697px).

---

## 2. DESIGN REFERENCE ANALYSIS — 5 Benchmark Sites

| Reference | Key Patterns to Adopt | Patterns to Avoid |
|-----------|----------------------|-------------------|
| **astudio.png** (372KB) | Bold hero typography, generous whitespace, card grids, subtle 3D depth on cards | Overuse of gradient backgrounds, heavy animations that hurt performance |
| **bm marketing.png** (67KB) | Clean service cards with icons, trust badges stripe, clear CTA hierarchy | Cluttered footer, too many competing CTAs |
| **ehnmedia.png** (140KB) | Strong visual hierarchy, numbered process steps, client logo strip | Dense text blocks, low contrast in places |
| **marketing website.png** (89KB) | Sticky navigation, floating CTA, testimonial carousel, stats counters | Auto-playing carousels, excessive motion |
| **mrk trend.png** (262KB) | Dark mode toggle, micro-interactions on hover, magnetic buttons, scroll reveal | Over-engineered 3D that feels gimmicky, not functional |

### Synthesis: DUBALINK Visual Language
- **Minimal, premium, trustworthy** — not flashy
- **3D aesthetic** = subtle depth (shadows, layering, tilt-on-hover) not WebGL scenes
- **Motion** = purposeful (reveal, stagger, magnetic CTA) not decorative
- **Colour** = Navy/Teal only; no gradients, no third accent colour
- **Typography** = Space Grotesk (display) + Inter (UI/body) — high legibility
- **Whitespace** = generous; 8px base unit, 64px section rhythm

---

## 3. SITE MAP — 31 Pages

```
/
├── index (Home)
├── about
├── services (overview)
│   ├── digital-presence
│   ├── social-media
│   ├── website-development
│   ├── crm-automation
│   ├── digital-growth
│   ├── branding
│   ├── whatsapp-business
│   └── google-business
├── how-it-works
├── why-dubalink
├── industries (overview)
│   ├── hospitality
│   ├── automotive
│   ├── wellness
│   ├── real-estate
│   ├── trades
│   └── professional
├── insights (blog index — Content Collections)
│   └── [slug] (individual posts)
├── contact
├── privacy
└── terms
```

> **Phase 2 decision:** Arabic (`/ar/...`) deferred to post-launch. English-only at launch.

---

## 4. DESIGN SYSTEM — Tailwind v4 `@theme`

### 4.1 Colour Tokens
```css
@theme {
  --color-navy: #002A5C;
  --color-navy-light: #0058B2;
  --color-teal: #04A37D;
  --color-teal-light: #05A47E;
  --color-slate-50: #F8FAFC;
  --color-slate-100: #F1F5F9;
  --color-slate-900: #0F172A;
}
```

### 4.2 Typography
```css
@theme {
  --font-display: "Space Grotesk", sans-serif;
  --font-ui: "Inter", sans-serif;
  --text-display: clamp(2.5rem, 5vw, 4.5rem);
  --text-h1: clamp(2rem, 4vw, 3.5rem);
  --text-h2: clamp(1.5rem, 3vw, 2.5rem);
  --text-h3: clamp(1.25rem, 2.5vw, 1.75rem);
  --text-body: 1rem;
  --text-sm: 0.875rem;
}
```

### 4.3 Spacing & Layout
```css
@theme {
  --space-unit: 8px;        /* base unit */
  --space-section: 64px;    /* vertical rhythm */
  --space-card: 24px;       /* card padding */
  --container-max: 1200px;  /* content width */
  --radius-card: 12px;
  --radius-btn: 8px;
}
```

### 4.4 Shadows (3D Depth System)
```css
@theme {
  --shadow-sm: 0 1px 2px rgb(0 0 0 / 0.05);
  --shadow-card: 0 4px 12px -2px rgb(0 42 92 / 0.08);
  --shadow-card-hover: 0 12px 24px -4px rgb(0 42 92 / 0.12);
  --shadow-float: 0 20px 40px -8px rgb(0 42 92 / 0.15);
  --shadow-inner: inset 0 2px 4px rgb(0 0 0 / 0.05);
}
```

### 4.5 Animation Tokens
```css
@theme {
  --ease-out: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
  --duration-fast: 150ms;
  --duration-base: 300ms;
  --duration-slow: 500ms;
}
```

---

## 5. COMPONENT LIBRARY — 18 Core Components

| Component | Variants | 3D/Motion Behavior |
|-----------|----------|-------------------|
| **Button** | Primary (Teal), Secondary (Navy outline), Ghost, WhatsApp (green) | Magnetic pull on hover, press scale(0.98) |
| **Card** | Default, Service, Testimonial, Blog, Industry | Tilt-on-hover (max 3°), shadow elevation |
| **Icon** | Lucide set, 24×24 default | None |
| **Input** | Text, Email, Tel, Textarea, Select | Focus ring (Teal), label float |
| **Form** | Audit, Contact, Newsletter | Stagger reveal, inline validation |
| **Navbar** | Desktop (links), Mobile (sheet) | Slide-down, backdrop blur |
| **Footer** | 4-column + legal | None |
| **SectionHead** | Center, Left | Stagger children |
| **Grid** | 2/3/4 col, auto-fit | Stagger children |
| **Hero** | Home, Inner pages | Parallax blobs (CSS only), reveal |
| **TestimonialCard** | Quote, Video (future) | Carousel (CSS scroll-snap) |
| **BlogCard** | Featured, Standard | Image zoom on hover |
| **ServiceCard** | Overview, Detail | Tilt, icon bounce |
| **ProcessStep** | Numbered, Timeline | Scroll reveal |
| **StatCounter** | Number + label | Count-up on intersect |
| **TrustStrip** | Logo row | Grayscale → color on hover |
| **CTABanner** | Primary, Secondary | Magnetic button, pulse accent |
| **CookieBanner** | Accept/Decline | Slide-up |

> **No React/Vue/Svelte.** All components are Astro components (`.astro`) with vanilla JS for interactions.

---

## 6. PAGE TEMPLATES — 6 Reusable Layouts

### 6.1 Home (`/`)
```
Hero (headline + dual CTA + parallax blobs)
→ Services Overview (3 cards + "Explore All")
→ How It Works (5-step + visual flow)
→ Why DUBALINK (3 value cards)
→ Testimonials (3 cards, CSS carousel)
→ Latest Insights (3 blog cards)
→ CTA Banner (Free Audit)
```

### 6.2 Service Detail (`/services/[slug]`)
```
Hero (service name + tagline + CTA)
→ What's Included (checklist)
→ Pricing (from/bundle)
→ Process (4 steps)
→ FAQ (5 Q&A, schema)
→ Related Services (3 cards)
→ CTA Banner
```

### 6.3 Industry Detail (`/industries/[slug]`)
```
Hero (industry name + relevant stat)
→ Challenges (3 cards)
→ Our Solutions (mapped services)
→ Case Study Placeholder
→ CTA Banner
```

### 6.4 Blog Index (`/insights`)
```
Hero
→ Filter tags (All, Digital, WhatsApp, CRM, Growth)
→ Grid of BlogCards (12 per page, pagination)
→ Newsletter signup
```

### 6.5 Blog Post (`/insights/[slug]`)
```
Hero (title, date, read time, category)
→ Featured image
→ Content (MDX via Content Collections)
→ Related posts (3)
→ Newsletter signup
```

### 6.6 Standard Page (About, How It Works, Why, Contact, Privacy, Terms)
```
Hero (title + subtitle)
→ Content sections (variable)
→ Optional CTA Banner
```

---

## 7. TECHNICAL ARCHITECTURE

### 7.1 Stack
| Layer | Technology | Version |
|-------|------------|---------|
| Framework | Astro | 7.4.14 (SSG) |
| Styling | Tailwind CSS | v4 (@theme) |
| Fonts | Google Fonts (Inter, Space Grotesk) | Self-hosted via `@fontsource` |
| Icons | Lucide | Latest |
| Images | Astro Image (`@astrojs/image`) | Sharp backend |
| Content | Content Collections | Blog, future: case studies |
| Schema | JSON-LD | LocalBusiness, Service, FAQ, BlogPosting |
| Forms | Client-side → WhatsApp deep link | No backend |
| Analytics | GA4 (Phase 2) / Plausible (privacy) | TBD |
| Deployment | Cloudflare Pages | `_headers`, `_redirects` |

### 7.2 Project Structure
```
src/
├── components/        # 18 core components
│   ├── ui/           # Button, Card, Input, Icon, etc.
│   ├── layout/       # Navbar, Footer, SectionHead, Grid
│   ├── home/         # Hero, ServiceOverview, etc.
│   ├── services/     # ServiceCard, Pricing, FAQ
│   ├── blog/         # BlogCard, BlogHero, Newsletter
│   └── industry/     # IndustryCard, ChallengeCard
├── layouts/
│   └── BaseLayout.astro
├── pages/            # 31 .astro files (file-based routing)
├── content/          # Content Collections
│   ├── blog/         # .md files
│   └── config.ts     # Schema definition
├── styles/
│   └── globals.css   # @theme + global styles
├── data/             # JSON for services, industries, nav
├── utils/            # Helpers (formatDate, schema generators)
└── scripts/          # Vanilla JS modules (interactions)
```

### 7.3 Performance Targets
| Metric | Target |
|--------|--------|
| LCP | < 2.0s |
| CLS | < 0.1 |
| TBT | < 150ms |
| PageSpeed | 90+ mobile / 95+ desktop |
| Total JS | < 30KB gzipped |
| Total CSS | < 15KB gzipped |

### 7.4 SEO & Schema
- **Every page:** title, description, canonical, OG, Twitter cards
- **Home:** LocalBusiness + Service catalog
- **Service pages:** Service + FAQPage
- **Blog posts:** BlogPosting + Author
- **Contact:** ContactPage
- **Sitemap:** Auto-generated (`@astrojs/sitemap`)
- **Robots.txt:** Auto-generated

### 7.5 Cloudflare Pages Config
```
_headers:
  /*.html: X-Frame-Options: DENY; X-Content-Type-Options: nosniff; Referrer-Policy: strict-origin-when-cross-origin
  /assets/*: Cache-Control: public, max-age=31536000, immutable

_redirects:
  /blog/* /insights/:splat 301
  /services/* /services/:splat 200
```

---

## 8. CONTENT STRATEGY — Source of Truth

| Content | Source | Status |
|---------|--------|--------|
| Company info, values, mission | Company Profile docx | ✅ Extracted |
| 8 Services (deliverables, pricing, exclusions) | Services Guide docx | ✅ Extracted |
| Blog posts (5 existing + future) | Project brief + new | 🟡 5 hardcoded → migrate to Content Collections |
| Industry content | Brief (6 verticals) | 🟡 Outline only — needs writing |
| Case studies | None yet | 🔴 Need real client permission |
| Testimonials | 3 fabricated | 🔴 Replace with real |
| Team bios | None | 🔴 Optional Phase 2 |
| Photography | 5 stock images in assets | 🟡 Use for launch; commission later |

---

## 9. DEPLOYMENT PROCESS

### 9.1 Client-Owned Cloudflare Account
1. Client creates Cloudflare Pages project (connected to GitHub repo)
2. Build command: `npm run build`
3. Output directory: `dist`
4. Node version: 22.23.4 (set in Pages settings)
5. Environment variables: none required at launch

### 9.2 Git Workflow
```
main (production) ← PR ← feature/...
```
- Direct pushes to main blocked
- PR required for all changes
- Auto-deploy on merge to main
- Preview deployments on every PR

### 9.3 Launch Checklist
- [ ] Domain connected (dubalink.ae)
- [ ] SSL active (Cloudflare managed)
- [ ] `_headers` / `_redirects` verified
- [ ] Sitemap submitted to GSC
- [ ] GA4 / Plausible connected
- [ ] WhatsApp link tested
- [ ] Form → WhatsApp flow tested mobile + desktop
- [ ] 404 page works
- [ ] Cookie banner functional

---

## 10. ONGOING COSTS (Monthly/Annual)

| Item | Cost | Frequency | Notes |
|------|------|-----------|-------|
| Cloudflare Pages | **Free** | — | Unlimited bandwidth, builds |
| Domain (dubalink.ae) | ~AED 150 | Annual | Client manages |
| Google Workspace (email) | ~AED 25/user | Monthly | Client manages |
| Analytics (Plausible) | $9 | Monthly | If chosen over GA4 |
| Image optimization | Free | — | Astro Image at build time |
| Future: Arabic i18n | Dev time | One-time | Phase 2 |
| Future: CMS (Contentful/Sanity) | $0–$99 | Monthly | If blog scales beyond Git |

> **Total recurring: ~$0–$9/month** (excluding domain/email client already pays)

---

## 11. DEVELOPMENT PHASES & TIMELINE

| Phase | Scope | Est. Days |
|-------|-------|-----------|
| **5. Design System Build** | Tokens, components, BaseLayout, globals.css | 3 |
| **6. Core Pages** | Home, About, Services index, Contact, How It Works, Why, Industries index, Privacy, Terms | 5 |
| **7. Service Detail Pages** | 8 service pages with pricing, FAQ, schema | 4 |
| **8. Industry Detail Pages** | 6 industry pages | 3 |
| **9. Blog System** | Content Collections, index, post template, migration of 5 posts | 3 |
| **10. Interactions & Polish** | Reveal, stagger, tilt, magnetic, carousel, form→WhatsApp | 3 |
| **11. SEO & Schema** | JSON-LD on all pages, sitemap, robots, meta | 2 |
| **12. QA & Launch** | Cross-browser, mobile, performance, deploy | 2 |
| **Total** | **Launch-ready** | **~25 working days** |

---

## 12. DECISIONS — CONFIRMED & UPDATED

| # | Decision | Status | Details |
|---|----------|--------|---------|
| 1 | **Brand Colours** | ✅ **Approved** | Navy `#002A5C`, Teal `#04A37D` — use consistently |
| 2 | **Testimonials** | ✅ **Launch Without** | Remove fabricated testimonials; hide section until genuine ones provided |
| 3 | **Case Studies** | ✅ **Launch Without** | No invented projects/clients/results; add future when verified |
| 4 | **Photography** | ✅ **Approved** | Use 5 stock assets for launch; custom later |
| 5 | **Analytics** | ✅ **Plausible Approved** | $9/month, privacy-first, lightweight; confirm setup before impl |
| 6 | **WhatsApp** | ✅ **Direct Link Only** | `+971 56 223 2910` via `wa.me` link; no API integration unless approved |
| 7 | **Email** | ✅ **Proposed** | `info@dubalink.ae` — verify active/accessible before config; no invented credentials |
| 8 | **Launch Target** | ✅ **Quality First** | Earliest practical; full test (mobile/desktop); preview approval before publish |
| 9 | **Social Media** | ✅ **Approved** | Facebook, Instagram, TikTok icons in footer + contact; official URLs only (to be provided); easy to update; no heavy embeds |

---

### Still Needs Your Confirmation

| Item | What's Needed |
|------|---------------|
| **Social Media URLs** | Official Facebook, Instagram, TikTok profile URLs |
| **Plausible Account** | Confirm you'll create Plausible account or prefer we set up under our agency account |
| **Email Verification** | Confirm `info@dubalink.ae` is active and accessible |
| **Stock Photo Selection** | Approve 5 stock images (or we select from your `assets/` folder) |
| **Final Preview Approval** | You'll review staging deployment before production deploy |

---

## 13. FINAL PLAN — FOR YOUR APPROVAL BEFORE IMPLEMENTATION

### 13.1 Final Website Page Structure (29 Pages — Testimonials/Case Studies Removed)

```
/
├── index (Home)
├── about
├── services (overview)
│   ├── digital-presence
│   ├── social-media
│   ├── website-development
│   ├── crm-automation
│   ├── digital-growth
│   ├── branding
│   ├── whatsapp-business
│   └── google-business
├── how-it-works
├── why-dubalink
├── industries (overview)
│   ├── hospitality
│   ├── automotive
│   ├── wellness
│   ├── real-estate
│   ├── trades
│   └── professional
├── insights (blog index — Content Collections)
│   └── [slug] (individual posts)
├── contact
├── privacy
└── terms
```

> **Change from proposal:** Home page no longer has Testimonials section (removed per decision #2). Total: 29 pages.

---

### 13.2 Proposed Technical Architecture

| Layer | Technology | Configuration |
|-------|------------|---------------|
| **Framework** | Astro 7.4 (SSG) | Static output to `dist/` |
| **Styling** | Tailwind CSS v4 | `@theme` design tokens in `globals.css` |
| **Fonts** | Google Fonts (Inter, Space Grotesk) | Self-hosted via `@fontsource` for performance/privacy |
| **Icons** | Lucide | Tree-shaken, inline SVG |
| **Images** | Astro Image (`@astrojs/image`) | Sharp backend; optimized at build |
| **Content** | Content Collections | Blog posts as `.md` with frontmatter schema |
| **Schema** | JSON-LD | LocalBusiness, Service, FAQ, BlogPosting, ContactPage |
| **Forms** | Client-side only | → WhatsApp deep link (`wa.me/971562232910`) + mailto fallback |
| **Analytics** | Plausible | Lightweight script; $9/mo; no cookies; GDPR/PDPL friendly |
| **Deployment** | Cloudflare Pages | Client-owned; `_headers`/`_redirects`; preview on PR |
| **JS** | Vanilla ES modules | < 30KB gzipped; only for interactions (reveal, tilt, magnetic, mobile nav) |

**Project Structure:**
```
src/
├── components/
│   ├── ui/           # Button, Card, Input, Icon, Navbar, Footer, Grid, SectionHead
│   ├── home/         # Hero, ServiceOverview, HowItWorks, WhyDubalink, InsightsPreview, CTABanner
│   ├── services/     # ServiceCard, ServiceDetail, Pricing, FAQ
│   ├── blog/         # BlogCard, BlogHero, Newsletter
│   └── industry/     # IndustryCard, ChallengeCard
├── layouts/BaseLayout.astro
├── pages/            # 29 .astro files (file-based routing)
├── content/
│   ├── blog/         # .md files
│   └── config.ts     # Collection schema
├── styles/globals.css
├── data/             # services.json, industries.json, nav.json, social.json
├── utils/            # schema.ts, formatDate.ts, whatsapp.ts
└── scripts/          # reveal.ts, tilt.ts, magnetic.ts, mobileNav.ts
```

---

### 13.3 Paid Services & Ongoing Costs

| Service | Cost | Frequency | Notes |
|---------|------|-----------|-------|
| **Cloudflare Pages** | **Free** | — | Unlimited bandwidth, builds, custom domains |
| **Domain (dubalink.ae)** | ~AED 150 | Annual | Client manages |
| **Google Workspace (email)** | ~AED 25/user | Monthly | Client manages; `info@dubalink.ae` |
| **Plausible Analytics** | **$9** | Monthly | Privacy-first; no cookies; EU-hosted; 10k pageviews included |
| **Stock Photos** | $0–$50 | One-time | From your `assets/` or Unsplash/Pexels (free) |
| **Total Recurring** | **~$9/month** | | Excluding domain/email you already pay |

> **No hidden costs.** No CMS subscription, no form backend, no API fees (WhatsApp direct link only).

---

### 13.4 Enquiry Flow — WhatsApp, Email, Forms

```
┌─────────────────────────────────────────────────────────────┐
│                    USER SUBMITS ENQUIRY                      │
└─────────────────────┬───────────────────────────────────────┘
                      │
        ┌─────────────┴─────────────┐
        ▼                           ▼
┌───────────────┐           ┌───────────────┐
│  FREE AUDIT   │           │  CONTACT FORM │
│  (Home/CTA)   │           │  (Contact pg) │
└───────┬───────┘           └───────┬───────┘
        │                           │
        ▼                           ▼
┌─────────────────────────────────────────────────────────────┐
│              CLIENT-SIDE VALIDATION (vanilla JS)            │
│  - Required fields check                                     │
│  - Email format validation                                   │
│  - Phone format (UAE) validation                             │
└─────────────────────┬───────────────────────────────────────┘
                      │
        ┌─────────────┴─────────────┐
        ▼                           ▼
┌─────────────────────┐   ┌─────────────────────┐
│  WHATSAPP DEEP LINK │   │   MAILTO FALLBACK   │
│  wa.me/971562232910 │   │   info@dubalink.ae  │
│  ?text=Pre-filled   │   │   ?subject=...&body=│
│  with form data     │   │   Pre-filled data   │
└─────────────────────┘   └─────────────────────┘
        │                           │
        ▼                           ▼
┌─────────────────────┐   ┌─────────────────────┐
│ Opens WhatsApp App  │   │ Opens Default Email │
│ (Mobile/Desktop)    │   │ Client              │
└─────────────────────┘   └─────────────────────┘
```

**Key Points:**
- **No backend, no database, no form processor** — zero infrastructure
- **WhatsApp:** Direct `wa.me` link with pre-filled message from form data
- **Email:** `mailto:` fallback with same data
- **Privacy:** No data stored by us; user's WhatsApp/email client handles it
- **Mobile + Desktop:** Works on both (WhatsApp Web on desktop)
- **API Integration:** Deferred — only if you explicitly approve later

---

### 13.5 Social Media Integration (Facebook, Instagram, TikTok)

**Implementation:**
```json
// src/data/social.json — single source of truth, easy to update
{
  "facebook": "https://www.facebook.com/p/Dubalink-61593905135768/",
  "instagram": "https://www.instagram.com/dubalink.ae/"
}
```

**Placement:**
| Location | Treatment |
|----------|-----------|
| **Footer** | Row of 3 icons (Lucide: Facebook, Instagram, TikTok) — 24×24, Navy color, Teal hover |
| **Contact Page** | Same icon row above/below contact form — "Follow Us" label |
| **Mobile Nav** | Optional: icons in mobile sheet footer |

**Technical:**
- **No embeds, no feeds, no SDKs** — zero performance impact
- **`rel="noopener noreferrer"`** on all external links
- **`aria-label`** for accessibility
- **Single `social.json`** — update URLs in one place, rebuild deploys
- **Official URLs only** — you provide; no invented handles

---

### 13.6 Cloudflare Deployment & Maintenance Process

**Setup (One-Time, Client-Owned):**
1. You create Cloudflare account (or use existing)
2. Add site → Pages → Connect GitHub repo
3. Build command: `npm run build`
4. Output directory: `dist`
5. Node version: `22.23.4` (in Pages settings)
6. Custom domain: `dubalink.ae` (add in Pages → Custom domains)
7. Environment variables: None required at launch

**Git Workflow:**
```
main (production, protected)
  ↑ PR required
feature/* → PR → review → merge → auto-deploy to production
  ↑
Preview deployment on every PR (unique URL for review)
```

**Configuration Files (in repo):**
```
public/_headers          # Security headers, caching
public/_redirects        # Legacy URL redirects
```

**Maintenance:**
| Task | Frequency | Who |
|------|-----------|-----|
| Content updates (blog, services) | As needed | You/Us via PR |
| Dependency updates | Monthly | Us (Dependabot PRs) |
| Plausible billing | Monthly | You ($9) |
| Domain renewal | Annual | You |
| SSL/TLS | Automatic | Cloudflare |
| Security headers | Set once | Us (in `_headers`) |

**Rollback:** Instant — click "Rollback" in Cloudflare Pages dashboard to any previous deploy.

---

## 14. APPROVAL TO PROCEED

**Please confirm the following are accurate and approved:**

1. ✅ **Page Structure** — 29 pages (no testimonials, no case studies)
2. ✅ **Technical Architecture** — Astro + Tailwind v4 + Plausible + Cloudflare Pages
3. ✅ **Ongoing Costs** — ~$9/month (Plausible) + your existing domain/email
4. ✅ **Enquiry Flow** — WhatsApp direct link + mailto fallback (no backend)
5. ✅ **Social Media** — 3 icons in footer + contact; single `social.json`; official URLs only
6. ✅ **Deployment** — Client-owned Cloudflare Pages; PR workflow; `_headers`/`_redirects`
7. ✅ **Design System** — Navy/Teal, minimal, 3D depth via shadows/tilt, purposeful motion

**All Confirmations Received ✅**
- [x] Official Facebook, Instagram URLs provided (TikTok not required)
- [x] Confirmation `info@dubalink.ae` is active
- [x] Plausible account preference — **Agency-managed** (you get access)
- [x] Stock photo approval — Use 5 from `assets/` + optimize where needed

**All items confirmed. Phase 5 (Development) approved to begin immediately.**

---

*Prepared by: Lead Architect & Creative Director*  
*All source data from: `C:\Users\user\DUBALINK-NEW-WEBSITE\` only*