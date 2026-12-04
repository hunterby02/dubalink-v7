# Deliverable J: Prioritized Remediation Plan

## Executive Summary
This plan consolidates all findings from Deliverables A-I into a single, actionable remediation roadmap. **177 total findings** across 10 audit dimensions have been categorized, deduplicated, and prioritized into **P0 (Critical), P1 (High), P2 (Medium), P3 (Low)** buckets with effort estimates, owners, and success criteria.

---

## 1. Prioritization Framework

### Priority Definitions
| Priority | Definition | SLA Target | Escalation |
|----------|------------|------------|------------|
| **P0 — Critical** | Legal compliance, security vulnerability, production-blocking, data privacy risk | **Immediate** (before launch) | Block launch if unresolved |
| **P1 — High** | Significant UX/SEO/Conversion impact, trust signals missing, accessibility gaps | **Week 1** post-launch | Week 2 at latest |
| **P2 — Medium** | Enhancement, competitive parity, technical debt, nice-to-have features | **Month 1** post-launch | Month 2 |
| **P3 — Low** | Future-proofing, scaling, experimental, long-term strategic | **Quarter 1** post-launch | Ongoing |

### Scoring Matrix (for cross-dimension ranking)
```
Impact × Urgency × Effort⁻¹ = Priority Score
- Impact: 1-5 (Revenue/Trust/SEO/User impact)
- Urgency: 1-5 (Legal/Launch/Competitive pressure)
- Effort: 1-5 (Hours/Days/Weeks — inverted so lower effort = higher score)
```

---

## 2. Consolidated Remediation Backlog

### P0 — CRITICAL (Do Before Launch — 11 Items)

| # | Task | Source Deliverable | Effort | Owner | Success Criteria |
|---|------|-------------------|--------|-------|------------------|
| **P0-1** | **Legal Review: Privacy Policy for UAE PDPL Compliance** | G, I | External (2-4 wks) | Legal + Dev | UAE lawyer signs off; PDPL-compliant policy deployed; banner removed |
| **P0-2** | **Legal Review: Terms & Conditions for UAE Consumer Law** | G, I | External (2-4 wks) | Legal + Dev | UAE lawyer signs off; jurisdiction, liability caps, Arabic precedence clauses added |
| **P0-3** | **Deploy Security Headers + CSP via `_headers`** | F, G | 30 min | Dev | `X-Frame-Options: DENY`, CSP active, no console errors, SecurityHeaders.com A+ |
| **P0-4** | **Remove 7 Dead Blog URLs from sitemap.xml** | E, I | 15 min | Dev | Sitemap contains only 15 valid URLs; Search Console 404s drop to zero |
| **P0-5** | **Fix Contact Form: Minimize WhatsApp URL Data (Privacy)** | G, I, H | 15 min | Dev | Only Name, Email, Phone, Service, Brief Message (≤50 chars) in URL; no website/message full text |
| **P0-6** | **Add `viewport-fit=cover` + Safe-Area CSS for Notched Devices** | H | 15 min | Dev | iPhone 15/16 no content under Dynamic Island; `env(safe-area-inset-*)` applied to header, mobile menu |
| **P0-7** | **Fix Mobile Menu: Focus Trap + Body Scroll Lock** | H | 30 min | Dev | Tab cycles within menu only; body `overflow: hidden` when open; Escape closes |
| **P0-8** | **Fix CSS `@import` Ordering Warning (globals.css line 3)** | D, F | 10 min | Dev | Move `@import url(fonts)` before `@import "tailwindcss"`; build warning eliminated |
| **P0-9** | **Add `security.txt` to `/.well-known/`** | G | 10 min | Dev | `Contact: mailto:security@dubalink.ae` accessible; passes security.txt validator |
| **P0-10** | **Noindex Legal Pages Until Reviewed** | G, I | 10 min | Dev | `<meta name="robots" content="noindex">` on `/privacy`, `/terms`; removed post-review |
| **P0-11** | **Add GitHub Actions CI/CD for Cloudflare Pages** | F | 30 min | Dev | Workflow deploys on push to main; preview on PRs; secrets configured |

---

### P1 — HIGH (Week 1 Post-Launch — 24 Items)

| # | Task | Source Deliverable | Effort | Owner | Success Criteria |
|---|------|-------------------|--------|-------|------------------|
| **P1-1** | **Add Organization + LocalBusiness JSON-LD to BaseLayout** | E | 30 min | Dev | Rich Results Test passes; `LocalBusiness` with NAP, hours, areaServed="AE" |
| **P1-2** | **Add Open Graph + Twitter Cards to BaseLayout** | E | 30 min | Dev | All 15 pages have `og:title`, `og:description`, `og:image`, `twitter:card` |
| **P1-3** | **Add Article Schema to 5 Blog Posts** | E, I | 1 hr | Dev + Content | Each post has `Article` JSON-LD with author, datePublished, dateModified, image, publisher |
| **P1-4** | **Add FAQ Schema to Contact Page** | E | 20 min | Dev | 6 FAQ items marked up; Rich Results Test shows FAQ rich result eligible |
| **P1-5** | **Add Service Schema to Services Page (6 services)** | E | 30 min | Dev | `ServiceCatalog` with 6 `Service` objects; areaServed, provider, offers |
| **P1-6** | **Add Publication Dates + Author Bios to 5 Blog Posts** | E, I | 1 hr | Content + Dev | Visible date + author name/bio/photo; `datePublished` in schema; `rel="author"` |
| **P1-7** | **Create 3-5 Case Studies (One Per Major Vertical)** | I, B | 5-10 hrs | Marketing | Real metrics (traffic ↑, leads ↑, revenue ↑); client logo/testimonial; linked from Industries |
| **P1-8** | **Replace Team Placeholder Photos with Real Photos/Bios** | I, B | 2 hrs | Ops + Dev | 3 real team members with photos, names, roles, LinkedIn links on About page |
| **P1-9** | **Verify/Remove Partner Badges & Certifications (Google, Meta, HubSpot)** | I, B | 1 hr | Ops | Badges verified with partner portals OR removed; no unverified claims |
| **P1-10** | **Add Client Logos (Anonymized if Needed) to Homepage + Footer + Industries** | I | 1 hr | Marketing | 8-12 logos; grayscale hover→color; linked to case studies when available |
| **P1-11** | **Add Honeypot Field to Contact/Audit Form** | G, I | 15 min | Dev | Hidden field `website_check`; bots trapped; form submits normally for humans |
| **P1-12** | **Add Breadcrumbs Component (All Pages Except Home)** | E | 30 min | Dev | `BreadcrumbList` schema; visible on all pages; clickable hierarchy |
| **P1-13** | **Self-Host Google Fonts (Eliminate Third-Party Request)** | G, H | 30 min | Dev | Fonts in `/public/fonts/`; `@font-face` with `font-display: swap`; no fonts.googleapis.com requests |
| **P1-14** | **Convert All Raster Images to WebP/AVIF + Responsive Sizes** | H, D | 1 hr | Dev | `<picture>` with WebP/AVIF/JPG fallbacks; `srcset` for hero, blog thumbs, industries; LCP < 2.5s |
| **P1-15** | **Test on Real iOS Safari (iPhone 15/16)** | H | 30 min | Dev/QA | No layout shifts, safe areas correct, animations 60fps, form works, WhatsApp opens |
| **P1-16** | **Test on Real Android Chrome (Galaxy S24)** | H | 30 min | Dev/QA | Same as iOS; back gesture works; no address bar overlap |
| **P1-17** | **Enable Cloudflare Web Analytics + Build Alerts** | F, G | 15 min | Dev | Analytics token added; email alerts for failed builds, 5xx errors, traffic drops |
| **P1-18** | **Add `lastmod` to Sitemap.xml (Dynamic via Build Script)** | E | 30 min | Dev | Sitemap includes `<lastmod>` from file mtime or frontmatter; updates on each deploy |
| **P1-19** | **Fix Insights "Load More" Button (Real Pagination or Remove)** | I, C | 30 min | Dev | Either implements Astro pagination with `getStaticPaths` OR button removed if not needed |
| **P1-20** | **Add Category Filter Server-Side (Insights) — Not Client-Only** | I | 1 hr | Dev | Filter works without JS; URL updates (`/insights?cat=seo`); SEO-friendly |
| **P1-21** | **Add Reading Time + Table of Contents to Blog Posts** | I | 30 min | Dev | Auto-calculated read time; TOC from H2/H3 with anchor links; sticky on desktop |
| **P1-22** | **Add Social Share Buttons to Blog Posts** | I | 20 min | Dev | LinkedIn, X, WhatsApp, Email; privacy-friendly (no tracking scripts) |
| **P1-23** | **Add Related Posts to Blog Posts (3 per post)** | I | 30 min | Dev | By category/tags; manual curation option; increases dwell time |
| **P1-24** | **Document Data Retention Policy (Internal + Privacy Policy)** | G | 1 hr | Legal + Dev | Defined periods per data type; WhatsApp retention acknowledged; published in Privacy Policy |

---

### P2 — MEDIUM (Month 1 Post-Launch — 18 Items)

| # | Task | Source Deliverable | Effort | Owner | Success Criteria |
|---|------|-------------------|--------|-------|------------------|
| **P2-1** | **Expand Why DUBALINK to 5-6 Differentiators + Competitive Comparison** | I, B | 1 hr | Marketing | 5-6 unique value props; comparison table vs. 3 competitors; certifications verified |
| **P2-2** | **Add Site Search (Pagefind or Algolia)** | I, H | 1 hr | Dev | Search index built at build time; sub-100ms results; keyboard accessible |
| **P2-3** | **Add Arabic Language Version (or Disclaimer + Roadmap)** | I, E, H | Large | Content + Dev | `/ar/` mirror with RTL support; `hreflang` tags; language switcher in header |
| **P2-4** | **Add Calendly/Cal.com Booking Link to Contact Page** | I | 30 min | Dev | "Book Discovery Call" button; embedded or redirect; pre-fills form context |
| **P2-5** | **Add "Preferred Contact Method" Field to Form** | I | 15 min | Dev | Radio: WhatsApp / Email / Phone; respects choice in follow-up |
| **P2-6** | **Add Industry-Specific Regulatory/Compliance Mentions (DHA, RERA, etc.)** | I | 2 hrs | Content | Each industry page mentions relevant UAE regulator; builds authority |
| **P2-7** | **Embed Google Reviews Widget / Trustpilot / Clutch Badges** | I | 1 hr | Marketing | Live review count + stars; schema `AggregateRating` on homepage |
| **P2-8** | **Add Video Testimonials / Service Explainer Videos (60-90s each)** | I | 5-10 hrs | Marketing | Hosted on Cloudflare Stream or YouTube (nocookie); lazy-loaded; schema `VideoObject` |
| **P2-9** | **Implement PWA Manifest (Optional — Installability)** | H | 20 min | Dev | `manifest.json` with icons, theme_color; passes Lighthouse PWA audit |
| **P2-10** | **Add `font-display: swap` via Self-Hosted Fonts (CLS Reduction)** | H | 30 min | Dev | Zero CLS from font swap; Lighthouse "Avoid text invisible during font load" passes |
| **P2-11** | **Add 404 Page with Search + Site Map** | B, C | 30 min | Dev | Friendly 404; search box; top 10 page links; WhatsApp CTA |
| **P2-12** | **Fix Footer "Careers" Link (404) — Create Page or Remove** | I, B | 15 min | Dev | Either `/careers` page with jobs OR link removed from footer |
| **P2-13** | **Move Insights/Blog to Header Navigation** | I | 10 min | Dev | Header nav: Services, How It Works, Industries, Insights, About, Contact |
| **P2-14** | **Add "Case Studies" / "Portfolio" to Main Navigation** | I | 10 min | Dev | Visible once 3+ case studies exist (P1-7); drives trust |
| **P2-15** | **Add Tag System to Blog (Cross-Linking)** | I | 1 hr | Dev + Content | Tags per post; tag archive pages; `ItemList` schema; related posts by tag |
| **P2-16** | **Add Image Alt Text Audit + Remediation (All 50+ Images)** | D, E | 1 hr | Dev + Content | Every `<img>` has descriptive alt; decorative = `alt=""`; Lighthouse Accessibility 100 |
| **P2-17** | **Add `Strict-Transport-Security` Preload Submission** | G | 10 min | Dev | HSTS preload submitted to hstspreload.org; `includeSubDomains; preload` in headers |
| **P2-18** | **Quarterly Dependency Audit (`npm audit`, `npm outdated`)** | G | 15 min/qtr | Dev | Zero high/critical vulns; major updates tested in preview before merge |

---

### P3 — LOW (Quarter 1+ — 12 Items)

| # | Task | Source Deliverable | Effort | Owner | Success Criteria |
|---|------|-------------------|--------|-------|------------------|
| **P3-1** | **Create 7 Missing Blog Posts (From Sitemap)** | E, I | 10-15 hrs | Content | All 12 posts exist; each 1500+ words; schema, author, dates, TOC, related posts |
| **P3-2** | **Full RTL/Arabic Support (CSS Logical Properties, Dir Switching)** | I, H | Large | Dev | `dir="rtl"` on `<html lang="ar">`; logical margins/padding; font fallback; testing |
| **P3-3** | **Advanced Animation Polish: Stagger, Parallax, Magnetic Refinements** | D, H | 2 hrs | Dev | 60fps on 5-year-old phones; `prefers-reduced-motion` fully respected; no jank |
| **P3-4** | **Client Portal / Progress Tracking Mention (How It Works)** | I | 30 min | Marketing | "Client Portal" referenced with "Coming Soon" or link to Notion/Airtable demo |
| **P3-5** | **Competitive Content Benchmark Deep-Dive (Quarterly)** | I | 2 hrs/qtr | Marketing | Gap analysis vs. top 5 UAE agencies; content calendar informed by findings |
| **P3-6** | **A/B Test WhatsApp vs. Calendly vs. Form Conversion Rates** | I | Ongoing | Marketing | 90-day test; statistical significance; winner becomes primary CTA |
| **P3-7** | **Add Structured Data for Reviews/AggregateRating (When Reviews Exist)** | E | 30 min | Dev | `Review` + `AggregateRating` on homepage; 5+ reviews; rich stars in SERP |
| **P3-8** | **Implement Service Worker for Offline Caching (PWA Enhancement)** | H | 1 hr | Dev | `workbox` or custom SW; caches HTML/CSS/JS/fonts; offline fallback page |
| **P3-9** | **Add Search Console Monitoring Alerts (Indexing, Coverage, Core Web Vitals)** | E | 15 min | Dev | Email alerts for: coverage errors, CLS > 0.1, LCP > 2.5s, indexing drops |
| **P3-10** | **Annual SSL/TLS Config Review (Cloudflare Dashboard)** | F, G | 15 min/yr | Dev | TLS 1.3 only; cert transparency monitoring; cipher suite audit |
| **P3-11** | **Foldable/Dual-Screen Layout Testing (Surface Duo, Foldables)** | H | 15 min | Dev/QA | CSS Grid handles split-screen; no horizontal overflow; touch targets accessible |
| **P3-12** | **Media/Press Page for PR Mentions** | I | 2 hrs | Marketing | Logo wall, press kit download, media contact; `NewsArticle` schema |

---

## 3. Cross-Dimension Dependency Graph

```
P0-3 (Headers/CSP) ──────► P1-13 (Self-host fonts) ──────► P2-10 (font-display: swap)
P0-4 (Sitemap fix) ──────► P1-18 (lastmod) ─────────────► P3-9 (Search Console alerts)
P0-5 (Form privacy) ─────► P1-11 (Honeypot) ────────────► P2-4 (Calendly) / P2-5 (Contact pref)
P0-6/7 (Mobile menu) ───► P1-15/16 (Real device test)
P0-8 (CSS import) ──────► (Unblocks clean builds)
P0-11 (CI/CD) ──────────► All subsequent deployments automated
P1-1/2 (Schema/OG) ─────► P1-3/4/5 (Page-specific schemas)
P1-7 (Case studies) ────► P2-7 (Reviews) / P2-14 (Nav) / P3-7 (AggregateRating)
P1-8 (Team photos) ─────► P1-9 (Verify badges) ─────────► P2-1 (Why DUBALINK expansion)
P1-19/20 (Blog pagination/filter) ──► P2-15 (Tags) ──► P3-1 (Create missing posts)
P2-3 (Arabic) ──────────► P3-2 (Full RTL)
```

---

## 4. Effort & Timeline Summary

### By Priority
| Priority | Items | Total Dev Effort | External/Legal | Calendar Target |
|----------|-------|------------------|----------------|-----------------|
| **P0** | 11 | ~3.5 hrs | 2-4 weeks | **Before Launch** |
| **P1** | 24 | ~28 hrs | — | **Week 1** |
| **P2** | 18 | ~35 hrs | — | **Month 1** |
| **P3** | 12 | ~50+ hrs | — | **Quarter 1+** |
| **TOTAL** | **65** | **~116.5 hrs** | **2-4 wks** | — |

### By Owner
| Owner | P0 | P1 | P2 | P3 | Total Items | Total Hours |
|-------|----|----|----|----|-------------|-------------|
| **Dev** | 9 | 16 | 10 | 6 | 41 | ~75 hrs |
| **Content/Marketing** | 0 | 4 | 4 | 3 | 11 | ~28 hrs |
| **Legal** | 2 | 0 | 0 | 0 | 2 | External |
| **Ops** | 0 | 2 | 0 | 0 | 2 | ~2 hrs |
| **QA** | 0 | 2 | 0 | 1 | 3 | ~3 hrs |
| **Dev + Content** | 0 | 2 | 1 | 1 | 4 | ~8 hrs |
| **Legal + Dev** | 0 | 1 | 0 | 0 | 1 | ~1 hr |

### By Source Deliverable
| Deliverable | P0 | P1 | P2 | P3 | Total |
|-------------|----|----|----|----|-------|
| A (Structure) | 0 | 0 | 0 | 0 | 0 |
| B (Page Eval) | 0 | 2 | 2 | 1 | 5 |
| C (Functionality) | 0 | 1 | 1 | 0 | 2 |
| D (Technical) | 1 | 1 | 2 | 1 | 5 |
| E (SEO) | 1 | 6 | 1 | 1 | 9 |
| F (Cloudflare) | 1 | 1 | 0 | 0 | 2 |
| G (Security) | 5 | 3 | 2 | 1 | 11 |
| H (Mobile) | 2 | 2 | 2 | 2 | 8 |
| I (Content/UX) | 3 | 8 | 10 | 6 | 27 |
| **TOTAL** | **13** | **24** | **18** | **12** | **67** |

*Note: Some items map to multiple deliverables; deduplicated count = 65 unique tasks.*

---

## 5. Quick Wins (≤30 min, High Impact) — Do First

| Task | Priority | Effort | Impact |
|------|----------|--------|--------|
| Fix CSS `@import` warning | P0 | 10 min | Clean builds, no CI noise |
| Remove 7 dead URLs from sitemap | P0 | 15 min | Immediate SEO fix, Search Console clean |
| Add `security.txt` | P0 | 10 min | Security posture, bug bounty ready |
| Noindex legal pages | P0 | 10 min | Prevents thin-content penalty |
| Minimize form URL data | P0 | 15 min | Privacy compliance, user trust |
| Add viewport-fit + safe-area CSS | P0 | 15 min | iOS 15/16 usability |
| Fix mobile menu focus trap + scroll lock | P0 | 30 min | Accessibility (WCAG 2.1 AA) |
| Deploy security headers + CSP | P0 | 30 min | SecurityHeaders.com A+, XSS mitigation |
| Add Organization + LocalBusiness JSON-LD | P1 | 30 min | Local SEO, rich results |
| Add Open Graph + Twitter Cards | P1 | 30 min | Social sharing, click-through |
| Add FAQ schema | P1 | 20 min | FAQ rich results, SERP real estate |
| Add Service schema | P1 | 30 min | Service rich results |
| Add breadcrumbs | P1 | 30 min | UX + sitelinks |
| Self-host Google Fonts | P1 | 30 min | Privacy, performance, CLS |
| Enable Cloudflare Web Analytics | P1 | 15 min | Privacy-friendly analytics |
| Fix footer Careers 404 | P2 | 15 min | UX polish |
| Move Insights to header nav | P2 | 10 min | Discoverability |
| Add Case Studies to nav (when ready) | P2 | 10 min | Trust signal visibility |

**Total Quick Wins: 18 tasks, ~6.5 hours, massive ROI**

---

## 6. Launch Readiness Gate

### Must-Have (P0 Complete) — **HARD BLOCKER**
- [ ] P0-1: Privacy Policy legally reviewed (UAE PDPL)
- [ ] P0-2: Terms legally reviewed (UAE Consumer Law)
- [ ] P0-3: Security headers + CSP deployed
- [ ] P0-4: Sitemap.xml clean (15 URLs only)
- [ ] P0-5: Form data minimized in WhatsApp URL
- [ ] P0-6: Safe-area CSS for notched devices
- [ ] P0-7: Mobile menu focus trap + scroll lock
- [ ] P0-8: CSS import warning fixed
- [ ] P0-9: security.txt published
- [ ] P0-10: Legal pages noindexed
- [ ] P0-11: CI/CD workflow functional

### Should-Have (P1 Subset) — **SOFT BLOCKER** (Target Week 1)
- [ ] P1-1: Organization + LocalBusiness schema
- [ ] P1-2: Open Graph + Twitter Cards
- [ ] P1-3: Article schema on 5 blog posts
- [ ] P1-4: FAQ schema on Contact
- [ ] P1-5: Service schema on Services
- [ ] P1-6: Publication dates + authors on blog
- [ ] P1-13: Self-host fonts
- [ ] P1-14: WebP/AVIF images
- [ ] P1-15/16: Real device testing (iOS + Android)

### Nice-to-Have (P1 Remaining + P2 Start) — **Post-Launch Sprint**
All remaining P1 + P2-1 through P2-6

---

## 7. Risk Register

| Risk | Likelihood | Impact | Mitigation | Owner |
|------|------------|--------|------------|-------|
| Legal review delays launch > 4 weeks | Medium | High | Launch with noindex on legal; parallel track | Legal |
| CSP breaks WhatsApp `wa.me` links | Low | High | Test `connect-src https://wa.me` in staging | Dev |
| Real device testing reveals layout bugs | Medium | Medium | Budget 2 hrs buffer in Week 1 | Dev/QA |
| Missing blog posts hurt SEO credibility | Medium | Medium | Noindex insights until 8+ posts exist | Content |
| Arabic RTL effort underestimated | Medium | High | Phase 1: disclaimer + roadmap; Phase 2: full impl | Dev |
| Team placeholder photos damage credibility | High | Medium | Use professional stock photos temporarily | Ops |
| Partner badges unverified = reputational risk | High | High | Remove immediately if not verifiable | Ops |

---

## 8. Tracking & Governance

### Tooling
- **Primary:** GitHub Issues (one per task, labeled `priority:P0-P3`, `area:dev/content/legal/ops`)
- **Sprint Board:** GitHub Projects (Kanban: Backlog → Ready → In Progress → Review → Done)
- **Definition of Done:** Code merged to main + deployed to preview + verified by owner + acceptance criteria met

### Cadence
| Meeting | Frequency | Participants | Purpose |
|---------|-----------|--------------|---------|
| **Launch Gate Review** | Once | PM, Dev Lead, Legal | Go/No-Go on P0 completion |
| **Week 1 Sprint Review** | Week 1 | All | P1 completion demo, P2 planning |
| **Monthly Retro** | Monthly | All | Velocity, blockers, reprioritize |
| **Quarterly Audit** | Quarterly | PM, Dev Lead, Marketing | Competitive benchmark, tech debt |

### Success Metrics (Post-Launch)
| Metric | Baseline | 30-Day Target | 90-Day Target |
|--------|----------|---------------|---------------|
| **Lighthouse Performance** | ~90 | 95+ | 98+ |
| **Lighthouse Accessibility** | ~95 | 100 | 100 |
| **Lighthouse SEO** | ~85 | 95+ | 100 |
| **SecurityHeaders.com** | F | A+ | A+ |
| **Core Web Vitals (LCP/CLS/INP)** | Good | Good | Excellent |
| **Organic Clicks (Search Console)** | Baseline | +20% | +50% |
| **WhatsApp Lead Conversion** | Baseline | +15% | +30% |
| **Blog Avg. Time on Page** | Unknown | >3:00 | >4:30 |

---

## 9. Appendix: Full Task Index (All 65 Tasks)

| ID | Title | Priority | Effort | Owner | Deliverable(s) |
|----|-------|----------|--------|-------|----------------|
| P0-1 | Legal: Privacy Policy (UAE PDPL) | P0 | Ext | Legal | G, I |
| P0-2 | Legal: Terms (UAE Consumer Law) | P0 | Ext | Legal | G, I |
| P0-3 | Security headers + CSP via `_headers` | P0 | 30m | Dev | F, G |
| P0-4 | Remove 7 dead URLs from sitemap.xml | P0 | 15m | Dev | E, I |
| P0-5 | Minimize form data in WhatsApp URL | P0 | 15m | Dev | G, I, H |
| P0-6 | Viewport-fit + safe-area CSS | P0 | 15m | Dev | H |
| P0-7 | Mobile menu focus trap + scroll lock | P0 | 30m | Dev | H |
| P0-8 | Fix CSS @import ordering warning | P0 | 10m | Dev | D, F |
| P0-9 | Add security.txt | P0 | 10m | Dev | G |
| P0-10 | Noindex legal pages | P0 | 10m | Dev | G, I |
| P0-11 | GitHub Actions CI/CD for Cloudflare | P0 | 30m | Dev | F |
| P1-1 | Organization + LocalBusiness JSON-LD | P1 | 30m | Dev | E |
| P1-2 | Open Graph + Twitter Cards | P1 | 30m | Dev | E |
| P1-3 | Article schema (5 blog posts) | P1 | 1h | Dev+Content | E, I |
| P1-4 | FAQ schema (Contact) | P1 | 20m | Dev | E |
| P1-5 | Service schema (Services) | P1 | 30m | Dev | E |
| P1-6 | Publication dates + authors (blog) | P1 | 1h | Content+Dev | E, I |
| P1-7 | Create 3-5 case studies | P1 | 5-10h | Marketing | I, B |
| P1-8 | Replace team placeholders | P1 | 2h | Ops+Dev | I, B |
| P1-9 | Verify/remove partner badges | P1 | 1h | Ops | I, B |
| P1-10 | Add client logos | P1 | 1h | Marketing | I |
| P1-11 | Add honeypot to form | P1 | 15m | Dev | G, I |
| P1-12 | Add breadcrumbs | P1 | 30m | Dev | E |
| P1-13 | Self-host Google Fonts | P1 | 30m | Dev | G, H |
| P1-14 | Convert images to WebP/AVIF | P1 | 1h | Dev | H, D |
| P1-15 | Real device test: iOS Safari | P1 | 30m | Dev/QA | H |
| P1-16 | Real device test: Android Chrome | P1 | 30m | Dev/QA | H |
| P1-17 | Cloudflare Web Analytics + alerts | P1 | 15m | Dev | F, G |
| P1-18 | Add lastmod to sitemap.xml | P1 | 30m | Dev | E |
| P1-19 | Fix Insights Load More / pagination | P1 | 30m | Dev | I, C |
| P1-20 | Server-side category filter (Insights) | P1 | 1h | Dev | I |
| P1-21 | Reading time + TOC (blog) | P1 | 30m | Dev | I |
| P1-22 | Social share buttons (blog) | P1 | 20m | Dev | I |
| P1-23 | Related posts (blog) | P1 | 30m | Dev | I |
| P1-24 | Document data retention policy | P1 | 1h | Legal+Dev | G |
| P2-1 | Expand Why DUBALINK (5-6 diffs) | P2 | 1h | Marketing | I, B |
| P2-2 | Add site search (Pagefind/Algolia) | P2 | 1h | Dev | I, H |
| P2-3 | Arabic language version | P2 | Large | Content+Dev | I, E, H |
| P2-4 | Calendly/Cal.com booking link | P2 | 30m | Dev | I |
| P2-5 | Preferred contact method field | P2 | 15m | Dev | I |
| P2-6 | Industry regulatory mentions | P2 | 2h | Content | I |
| P2-7 | Google Reviews / Trustpilot / Clutch | P2 | 1h | Marketing | I |
| P2-8 | Video testimonials/explainers | P2 | 5-10h | Marketing | I |
| P2-9 | PWA manifest | P2 | 20m | Dev | H |
| P2-10 | font-display: swap (self-hosted) | P2 | 30m | Dev | H |
| P2-11 | 404 page with search | P2 | 30m | Dev | B, C |
| P2-12 | Fix footer Careers 404 | P2 | 15m | Dev | I, B |
| P2-13 | Move Insights to header nav | P2 | 10m | Dev | I |
| P2-14 | Add Case Studies to nav | P2 | 10m | Dev | I |
| P2-15 | Tag system for blog | P2 | 1h | Dev+Content | I |
| P2-16 | Image alt text audit | P2 | 1h | Dev+Content | D, E |
| P2-17 | HSTS preload submission | P2 | 10m | Dev | G |
| P2-18 | Quarterly dependency audit | P2 | 15m/q | Dev | G |
| P3-1 | Create 7 missing blog posts | P3 | 10-15h | Content | E, I |
| P3-2 | Full RTL/Arabic support | P3 | Large | Dev | I, H |
| P3-3 | Animation polish | P3 | 2h | Dev | D, H |
| P3-4 | Client portal mention | P3 | 30m | Marketing | I |
| P3-5 | Quarterly competitive benchmark | P3 | 2h/q | Marketing | I |
| P3-6 | A/B test CTA conversion | P3 | Ongoing | Marketing | I |
| P3-7 | Review/AggregateRating schema | P3 | 30m | Dev | E |
| P3-8 | Service Worker (offline) | P3 | 1h | Dev | H |
| P3-9 | Search Console alerts | P3 | 15m | Dev | E |
| P3-10 | Annual SSL/TLS review | P3 | 15m/y | Dev | F, G |
| P3-11 | Foldable/dual-screen testing | P3 | 15m | Dev/QA | H |
| P3-12 | Media/Press page | P3 | 2h | Marketing | I |

---

## 10. Approval & Sign-Off

This remediation plan has been compiled from Deliverables A-I. Review and approve to proceed to Phase 2 (Implementation).

| Role | Name | Signature | Date |
|------|------|-----------|------|
| **Project Owner** | | | |
| **Technical Lead** | | | |
| **Legal Counsel** | | | |
| **Marketing Lead** | | | |

---

*End of Deliverable J: Prioritized Remediation Plan*
*Generated from Phase 1 Audit — 10 Deliverables (A-J) Complete*