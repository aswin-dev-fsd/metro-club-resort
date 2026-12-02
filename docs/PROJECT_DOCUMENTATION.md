# Metro Club Resort — Complete Project Documentation

> **Project:** Full-stack resort website redesign & rebuild  
> **Client:** Metro Club Resort, Sultanpet, Coimbatore, Tamil Nadu  
> **Tech Stack:** Next.js 16 · React 19 · TypeScript · Tailwind CSS v4  
> **Status:** Build verified · 42/42 static pages · Zero errors  
> **Last Updated:** December 2026 (see [Change Log](#16-change-log))

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Technology Stack](#2-technology-stack)
3. [Project Directory Structure](#3-project-directory-structure)
4. [Brand Identity & Design System](#4-brand-identity--design-system)
5. [Data Layer](#5-data-layer)
6. [Component Library](#6-component-library)
7. [Page Architecture](#7-page-architecture)
8. [SEO & Structured Data](#8-seo--structured-data)
9. [WhatsApp CRO Integration](#9-whatsapp-cro-integration)
10. [Responsive Design Strategy](#10-responsive-design-strategy)
11. [Configuration Files](#11-configuration-files)
12. [Workspace Rules & Coding Standards](#12-workspace-rules--coding-standards)
13. [GitHub Deployment Guide](#13-github-deployment-guide)
14. [Vercel Deployment Guide](#14-vercel-deployment-guide)
15. [Future Roadmap & Planned Improvements](#15-future-roadmap--planned-improvements)
16. [Change Log](#16-change-log)

---

## 1. Project Overview

### What Was Built

Metro Club Resort's website was fully redesigned and rebuilt from scratch as a high-performance, SEO-optimised, conversion-focused Next.js web application. The platform spans 42 static pre-rendered routes covering accommodations, event venues, day-out packages, 16 individual celebration formats, and direct WhatsApp reservation flows.

### Business Goals Achieved

| Goal | Implementation |
|---|---|
| Instant page loads | 100% static pre-rendering (SSG with Turbopack) — no server wait |
| Higher WhatsApp conversions | Every CTA deep-links with pre-filled booking message |
| Mobile-first guest experience | Responsive layouts, touch menus, native tel: links |
| SEO-ready from day 1 | JSON-LD schema, sitemap.xml indexing 40 URLs, robots.txt, Open Graph |
| Brand consistency | PDF-compliant color ratios, typography, spacing enforced |
| Self-contained media assets | 80 local images (~14 MB, mostly WebP) and 4 compressed videos (~33 MB) — nothing is loaded from another website |
| Zero vendor lock-in | Standard Next.js — deployable anywhere (Vercel, AWS, Hostinger, cPanel) |

### Media Architecture & Local Asset Hosting
Every image lives in `public/images/` and every video in `public/videos/`. Raw DSLR photography (61-Megapixel exports) is compressed and converted to WebP with `sharp` (quality 80–82, auto-orientation, longest side max 1920px).

**Rule: never hotlink images from another website.** Until December 2026 several images were loaded from the old WordPress site (`metroclubresort.in/wp-content/...`). When the domain moved to this Vercel site those URLs returned 403 and the hero, amenities, gallery and celebration photos went blank in production. All images are now local, and `next.config.ts` allows no remote image hosts, so a hotlinked image fails the build instead of breaking the live site.

**Processing scripts** (`scripts/process-images.js`, `scripts/process-occasions.js`, `scripts/process-dec-2026-update.js`) read the client's raw photos from `temp/` and write WebP files into `public/images/`. Both `scripts/` and `temp/` are gitignored, so the scripts and source photos exist only on the developer machine; the generated files in `public/` are what is committed and deployed.

**Videos** are compressed with FFmpeg to 720p H.264 (CRF 27, AAC 96k, `+faststart`) with a JPEG poster frame, and load only when the visitor presses play (`preload="none"`).

---

## 2. Technology Stack

### Core Framework

| Technology | Version | Purpose |
|---|---|---|
| **Next.js** | 16.3.0 | App Router, SSG, Server Components |
| **React** | 19.2.8 | UI rendering library |
| **TypeScript** | 5.x | Type-safe development |
| **Tailwind CSS** | 4.x | Utility-first responsive styling |
| **Tailwind PostCSS** | 4.x | Build pipeline integration |
| **Sharp** | 0.35.x | High-performance image processing & WebP optimization |

### UI & Icon Libraries

| Package | Version | Purpose |
|---|---|---|
| **lucide-react** | 1.31.0 | Premium icon system (Phone, MapPin, Menu, etc.) |

---

## 3. Project Directory Structure

```
d:\Aswin\Projects\Metro_Club_Resort\
│
├── .agents/                          # Antigravity AI workspace rules & brand guides
│   ├── AGENTS.md                     # Engineering standards & brand rules
│   └── rules/
│
├── docs/                             # Full technical documentation
│   └── PROJECT_DOCUMENTATION.md      # Architecture, specs & deployment
│
├── public/                           # Static assets served at root URL
│   ├── images/                       # Self-contained image library (no remote images)
│   │   ├── amenities/                # Campfire, turf, rain dance, horse cart, kids area, restaurant, halls, lawn, games
│   │   ├── celebrations/             # One cover per celebration + gallery/ (shared 5-photo set)
│   │   ├── gallery/                  # Gallery-only photos (December 2026 client update)
│   │   ├── logo/                     # Official logos & favicons
│   │   ├── og/                       # 1200x630 social share image
│   │   ├── packages/                 # Corporate, friends, college, lawns
│   │   ├── resort/                   # Hero, aerial and pool-building shots
│   │   └── rooms/                    # Standard, Deluxe, Deluxe Balcony, Master
│   └── videos/                       # Compressed MP4 videos + poster JPEGs
│
├── scripts/                          # (gitignored) image processing scripts
│   ├── process-images.js             # August 2026 room/amenity/package photos
│   ├── process-occasions.js          # Celebration cover photos
│   └── process-dec-2026-update.js    # December 2026 update + recovered WordPress photos
│
├── temp/                             # (gitignored) raw client photos, videos & notes
│
├── src/
│   ├── app/                          # Next.js App Router — 40 static routes
│   │   ├── layout.tsx                # Root layout: metadata, fonts, Navbar, Footer
│   │   ├── globals.css               # Brand CSS variables & base typography
│   │   ├── page.tsx                  # Home page (/)
│   │   ├── robots.ts                 # /robots.txt — crawling rules
│   │   ├── sitemap.ts                # /sitemap.xml — dynamic 40-URL sitemap
│   │   ├── about/                    # /about
│   │   ├── rooms/                    # /rooms & /rooms/[slug] (4 pre-rendered)
│   │   ├── amenities/                # /amenities
│   │   ├── banquet-hall/             # /banquet-hall
│   │   ├── outdoor-lawn/             # /outdoor-lawn
│   │   ├── corporate/                # /corporate
│   │   ├── day-out-packages/         # /day-out-packages
│   │   ├── celebrations/             # /celebrations & /celebrations/[slug] (16 pre-rendered)
│   │   ├── gallery/                  # /gallery — 32 categorized photos
│   │   ├── testimonials/             # /testimonials — reviews + video reviews
│   │   ├── weather/                  # /weather
│   │   ├── nearby-attractions/       # /nearby-attractions
│   │   ├── faqs/                     # /faqs
│   │   └── contact/                  # /contact — enquiry form + map
│   │
│   ├── components/                   # Reusable UI, Layout, and SEO components
│   ├── data/                         # Content layer (rooms, packages, amenities, gallery, testimonials)
│   └── lib/                          # Utilities (WhatsApp URL builder)
```

---

## 4. Brand Identity & Design System

### Core Color Palette (PDF-Compliant)

The resort's official brand PDF mandates strict color distribution ratios. These are implemented as CSS custom properties in `globals.css`:

```css
/* globals.css — Brand Token System */
:root {
  /* Forest Green — 60% dominance: hero backgrounds, navbars, primary sections */
  --forest-green:       #1B4332;
  --forest-green-dark:  #112d22;  /* Deep hero banners */
  --forest-green-light: #2d5e49;  /* Hover states */

  /* Campfire Gold — 15%: CTAs, sub-headings, borders, highlights */
  --campfire-gold:      #D48C00;
  --campfire-gold-hover:#b87900;
  --campfire-gold-light:#fef3d6;  /* Soft badge backgrounds */

  /* Pool Teal — 15%: Water amenity accents (pool, rain dance) */
  --pool-teal:          #0077B6;
  --pool-teal-hover:    #005b8c;
  --pool-teal-light:    #e0f4fc;

  /* Clean Slate — body text and UI neutrals */
  --clean-slate:        #2D312E;
  --clean-slate-muted:  #5e6660;

  /* Soft Cream — page background canvas */
  --soft-cream:         #FCFBFA;
  --soft-cream-alt:     #F4F1EA;
  --soft-cream-border:  #E8E3D9;
}
```

### Typography System (Brand PDF Rules)

| Element | Font | Style | Rule |
|---|---|---|---|
| Headings (h1–h6) | Liberation Serif → Georgia | Bold | Fallback chain enforced in CSS |
| Sub-heading Labels | Liberation Sans → Helvetica/Arial | Bold, UPPERCASE, 0.1em tracking | Never mix unauthorized fonts |
| Body Copy | Liberation Sans → Arial | Regular | 1.65 line-height |
| Code / Numbers | Monospace (font-mono) | Regular | Pricing displays only |

### Spacing & Layout Philosophy

- **Hero Sections:** `pt-28 pb-16 md:pt-36 md:pb-20` — inner pages have dark Forest Green hero banners from the very top edge, eliminating the white gap above the fixed Navbar.
- **Content Sections:** `py-16 md:py-24` — generous breathing room between sections.
- **Max Width:** `max-w-7xl` container centering prevents content from stretching on ultra-wide screens.
- **Card Rounding:** `rounded-2xl` (16px) for cards, `rounded-3xl` (24px) for major content blocks.

---

## 5. Data Layer

### Architecture Principle

All marketing copy, pricing, and content is **completely separated from JSX UI components** and lives exclusively in `src/data/`. This means updating room prices or amenities never requires touching any page or component code — only the relevant data file.

---

### `src/data/rooms.ts`

Defines the `Room` interface and exports `roomsData` — an array of all 4 room types.

**Room Data Model:**
```typescript
interface Room {
  id: string;            // Unique identifier
  slug: string;          // URL slug (e.g. "deluxe-double-room")
  name: string;          // Display name
  tagline: string;       // One-line marketing copy
  size: string;          // Room size (e.g. "350 sq.ft.")
  maxOccupancy: string;  // "2 Adults" or "4 Adults"
  pricePerNight: number; // INR pricing
  bedType: string;       // Bed configuration
  image: string;         // Primary hero image URL
  gallery: string[];     // Additional images array
  description: string;   // Marketing description paragraph
  amenities: string[];   // In-room amenity list
  whatsappMessage: string; // Pre-filled WhatsApp booking message
}
```

**Rooms Catalogue:**

| Room | Size | Max Guests | Price/Night |
|---|---|---|---|
| Standard Room | 200 sq.ft. | 2 Adults | ₹2,499 |
| Deluxe Room | 350 sq.ft. | 2 Adults | ₹4,499 |
| Deluxe Room with Balcony | 450 sq.ft. | 2 Adults | ₹5,499 |
| Master Room with Pool View | 600 sq.ft. | 4 Adults | ₹6,999 |

> Prices have been in the code since the first build and have **not yet been confirmed by the client** (December 2026). The Master Room main photo is the client's single WhatsApp room photo (1600px); higher-quality photos are still awaited.

---

### `src/data/amenities.ts`

Exports `amenitiesData` — 11 amenities, each with a category, tagline, description, local image and an optional `highlight` flag (the home page shows the first 6 highlighted ones).

**Categories:** `Recreation`, `Wellness`, `Dining`, `Event & Leisure`

| Amenity | Category | Image |
|---|---|---|
| Camp Fire | Recreation | `amenities/campfire.webp` |
| Swimming Pool | Wellness | `resort/hero-pool-party.webp` |
| Sports Turf Arena | Recreation | `amenities/sports-turf.webp` |
| Rain Dance with Music | Recreation | `amenities/rain-dance.webp` |
| Indoor Games & Activities | Recreation | `amenities/indoor-games-arena.webp` |
| Conference & Meeting Hall | Event & Leisure | `amenities/conference-hall.webp` |
| Lush Outdoor Lawn | Event & Leisure | `amenities/destination-wedding-lawn.webp` |
| Grand Banquet Hall | Event & Leisure | `amenities/banquet-stage-decor.webp` |
| Multi-Cuisine Restaurant | Dining | `amenities/restaurant-dining.webp` |
| Horse Cart Ride | Recreation | `amenities/horse-cart-ride.webp` |
| Kids Play Area | Recreation | `amenities/kids-play-area.webp` |

---

### `src/data/resortInfo.ts`

Single source of truth for all resort metadata:

```typescript
resortInfo = {
  name: "Metro Club Resort",
  fullAddress: "1/47 Puliyamarathupalayam, Varapatti, Sultanpet, Coimbatore – 641658",
  phoneDisplay: "+91 90430 01599",
  phoneRaw: "+919043001599",
  whatsappNumber: "919043001599",
  checkInTime: "12:00 PM",
  checkOutTime: "11:00 AM",
  geo: { latitude: 10.9167, longitude: 77.1500 },
  stats: [ /* 4 key metrics */ ],
  quickFeatures: [ /* 4 highlight banners */ ],
  officialTestimonial: { /* Dinesh Raja, Google review (featured quote on Home & About) */ },
  faqs: [ /* 5 FAQ entries */ ]
}
```

---

### `src/data/gallery.ts`

32 gallery images across 4 categories: **Rooms**, **Pool & Water**, **Activities**, **Dining & Events**. Items `g-17` to `g-32` are from the December 2026 client update.

---

### `src/data/testimonials.ts`

- `testimonialsData` — the client's 5 Google reviews (Sakthi Muruganantham, Aravindhan P, Dinesh Raja, Mohammed Riyaz, Dhiwakar Kumar). Each has the full `text`; a long review can also have a shorter `excerpt`, which the rotating slider shows instead of the full text.
- `videoTestimonials` — 2 guest video reviews (family and friends group) shown on `/testimonials`.

---

### `src/data/packages.ts`

- `IMAGES` — shared image paths for day-out and corporate packages.
- `CELEBRATIONS` — 16 celebration formats. Each has a cover image, the shared 5-photo gallery (`/images/celebrations/gallery/`), and an optional `video` (`SiteVideo`: `src`, `poster`, `title`, `orientation`). Sangeet and Birthday have videos.

---

## 6. Component Library

### `src/components/layout/Navbar.tsx`

**Type:** Client Component (`"use client"`)

**Behavior:**
- **Home page (`/`):** Transparent on scroll position 0, transitions to solid Forest Green (`#1B4332`) with gold border on scroll down.
- **All inner pages** (`/about`, `/rooms`, `/amenities`, `/gallery`, `/contact`): **Always solid Forest Green** — no transparent state regardless of scroll position.
- **Mobile:** Collapses to a hamburger icon that opens an animated full-screen slide-down menu drawer.
- **Active Route Highlighting:** Current page link is highlighted with gold color and underline.

**Navigation Links:**
```
Home | Rooms | Amenities | Gallery | About | Contact
```
Plus a prominent "Book Now" WhatsApp CTA button in the top right.

---

### `src/components/layout/Footer.tsx`

**Type:** Server Component

**Sections:**
1. **Brand Column:** Logo wordmark + tagline + WhatsApp CTA button
2. **Quick Links:** All 6 navigation routes
3. **Contact Info:** Address, phone (tel: link), email, check-in/out times
4. **Location CTA:** Google Maps navigation link
5. **Bottom Bar:** Copyright notice + compliance links

---

### `src/components/ui/RoomCard.tsx`

**Type:** Server Component

**Displays:**
- Room hero image with hover zoom effect
- Room name + tagline
- Size, max occupancy, bed type badges
- Starting price pill in Campfire Gold
- "View Details" link → `/rooms/[slug]`
- "Book on WhatsApp" button with pre-filled message

---

### `src/components/ui/AmenityCard.tsx`

**Type:** Server Component

**Displays:**
- Amenity icon (Lucide React)
- Category badge (Teal for water, Gold for sports, neutral for others)
- Amenity name + description

---

### `src/components/ui/SectionHeading.tsx`

**Type:** Server Component

**Props:** `tag` (small uppercase label), `title` (serif heading), `subtitle` (body paragraph)

Used on every major content section. Enforces dual-font typography: Gold tag in Liberation Sans, title in Liberation Serif.

---

### `src/components/ui/TestimonialSlider.tsx`

**Type:** Client Component

Rotates through `testimonialsData` every 6.5 seconds (pauses on hover), with dot and arrow controls. All quotes are stacked in one CSS grid cell, so the card always has the height of the longest quote and the page below doesn't jump as slides change. Shows `excerpt` when a review has one.

---

### `src/components/ui/SiteVideoPlayer.tsx`

**Type:** Server Component

Renders a `SiteVideo` as a native `<video controls playsInline preload="none">` with its poster image and caption. Landscape videos use a 16:9 frame. Portrait videos (Sangeet) use a tall 9:16 frame on phones; on tablets and laptops they sit centred inside a 16:9 frame whose sides show a blurred, darkened copy of the poster, so there's no empty space beside the video and it fits the screen.

---

### `src/components/ui/FloatingWhatsApp.tsx`

**Type:** Client Component

**Behavior:** Fixed to bottom-right corner of every page. Pulses gently with CSS animation. On click, opens WhatsApp with a generic greeting pre-filled. Stays visible on all screen sizes.

---

### `src/components/seo/JsonLd.tsx`

**Type:** Server Component

**Outputs:** XSS-safe `<script type="application/ld+json">` tag containing full `schema.org/Resort` structured data including:
- `LodgingBusiness` + `Resort` type
- Official name, address, geo coordinates
- Phone, email, website URL
- Check-in/check-out times
- Price range
- Aggregated rating (from TripAdvisor review data)

**XSS Safety:** JSON is serialized through `.replace(/</g, '\\u003c')` before injection.

---

## 7. Page Architecture

All pages are **100% statically pre-rendered at build time** (SSG). There is no server-side rendering or API waiting time for real visitors.

### Home Page — `/`

**Route:** `src/app/page.tsx`  
**Type:** Server Component  
**Sections:**

1. **Hero Banner** — Full-viewport Forest Green section with animated heading, gold accent tag, key stats bar, and dual CTA buttons (WhatsApp Book + Explore Rooms)
2. **Quick Feature Banners** — 4 icon-driven trust signals (WiFi, Parking, Breakfast, Concierge)
3. **About Teaser** — Brand story excerpt with 4 stat counters, linking to `/about`
4. **Featured Rooms** — 4 `RoomCard` components with pricing
5. **Amenities Highlights** — Selected amenity cards
6. **Featured Testimonial** — Dinesh Raja's Google review (`resortInfo.officialTestimonial`) in a styled quote block
7. **Location Block** — Address + directions + resort map context

---

### About Page — `/about`

**Route:** `src/app/about/page.tsx`  
**Sections:** Vision & story, verified resort stats, brand values, guest review

**Header Pattern:** Dark `#112d22` hero section starts from the top edge (`pt-28 md:pt-36`), no white gap. `text-white` explicitly on `<h1>` to override CSS specificity.

---

### Rooms Listing — `/rooms`

**Route:** `src/app/rooms/page.tsx`  
**Sections:** Hero header + 4 `RoomCard` grid + pricing inclusions table + day outing CTA

---

### Room Detail — `/rooms/[slug]`

**Route:** `src/app/rooms/[slug]/page.tsx`  
**Type:** SSG with `generateStaticParams()`  
**Pre-rendered Slugs:**
```typescript
['standard-room', 'deluxe-room', 'deluxe-room-balcony', 'master-room-pool-view']
```

**Sections:**
- Breadcrumb back link
- Room name, size, occupancy, price header
- Hero image gallery
- Full description paragraph
- In-room amenities checklist
- Prominent WhatsApp Book CTA
- "Other Rooms" cross-sell grid (3 other rooms)

**Metadata:** Each slug generates unique `<title>`, `<meta description>`, and Open Graph tags for that specific room.

---

### Amenities Page — `/amenities`

**Route:** `src/app/amenities/page.tsx`  
**Sections:** Hero header + all 11 amenity cards in responsive grid + day outing WhatsApp CTA

---

### Celebration Detail — `/celebrations/[slug]`

**Route:** `src/app/celebrations/[slug]/page.tsx`  
**Type:** SSG with `generateStaticParams()` (16 slugs)  
**Sections:** Hero banner → *What's included* → *Watch the celebration* (only when the celebration has a `video`: Sangeet and Birthday) → *A look around* (5-photo gallery) → enquiry form

---

### Testimonials — `/testimonials`

**Route:** `src/app/testimonials/page.tsx`  
**Sections:** Hero banner → *Guest Highlights* (`TestimonialSlider`) → *Video Reviews — Hear it from our guests* (2 videos side by side) → *In their words* (all review cards with full text)

---

### Gallery Page — `/gallery`

**Route:** `src/app/gallery/page.tsx`  
**Type:** Client Component (interactive filter)  
**Filter Categories:** All · Rooms · Pool & Water · Activities · Dining & Events

**Image Grid:** `grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4` — responsive masonry-style layout. Images have hover zoom + title overlay.

---

### Contact Page — `/contact`

**Route:** `src/app/contact/page.tsx`  
**Type:** Client Component (interactive form)

**Sections:**
1. **Contact Cards Row** — WhatsApp, Direct Call, Google Maps directions
2. **Reservation Generator Form** — Guest name, check-in/out dates, room selector (driven by `roomsData`), guest count, special notes → generates a formatted WhatsApp message on submit
3. **FAQ Accordion** — 5 FAQs from `resortInfo.faqs`, expand/collapse with animation

---

### Technical SEO Pages

| Route | File | Purpose |
|---|---|---|
| `/sitemap.xml` | `src/app/sitemap.ts` | Auto-generated sitemap for all routes |
| `/robots.txt` | `src/app/robots.ts` | Crawling rules for search engines |

---

## 8. SEO & Structured Data

### Per-Page Metadata

Every page exports a `metadata` object with:
```typescript
export const metadata: Metadata = {
  title: "Metro Club Resort | [Page-specific title]",
  description: "[Unique, keyword-rich description]",
  openGraph: {
    title: "...",
    description: "...",
    images: [{ url: "/og-image.jpg" }],
  },
  alternates: {
    canonical: "https://metroclubresort.in/[page]",
  },
};
```

### JSON-LD Structured Data (`JsonLd.tsx`)

Injected in root `layout.tsx`. Schema types: `Resort`, `LodgingBusiness`  
Fields: name, address (PostalAddress), geo, telephone, email, checkinTime, checkoutTime, aggregateRating, url, priceRange

Search engines (Google) read this to power **Rich Snippets** in search results (star ratings, address, price range).

### Sitemap

`/sitemap.xml` lists all 42 pre-rendered routes with priorities and change frequencies:
- Home: priority 1.0 (weekly)
- Rooms listing + 4 room detail pages: priority 0.9 / 0.85 (weekly)
- Core static pages (About, Amenities, Gallery, Contact, Banquet Hall, Lawn, Corporate, Day Out, Attractions, celebrations list): priority 0.8 (monthly)
- 16 dynamic celebration sub-routes: priority 0.8 (monthly)
- FAQs, Testimonials: priority 0.7 (monthly)
- Weather: priority 0.6 (monthly)

---

## 9. WhatsApp CRO Integration

### The Core Utility — `src/lib/whatsapp.ts`

```typescript
export const WHATSAPP_NUMBER = "919043001599";
export const DISPLAY_PHONE = "+91 90430 01599";

export function createWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
```

### Where WhatsApp CTAs Are Used

| Location | Pre-filled Message |
|---|---|
| Navbar "Book Now" button | Generic enquiry |
| Home Hero | Generic "I want to book a stay" |
| Each RoomCard | Specific room name + price + occupancy |
| Room Detail page | Specific room name + price + availability request |
| Contact form submit | Fully formatted enquiry with guest name, dates, room type, guests, notes |
| Gallery page CTA | "I loved the gallery and would like to book" |
| Amenities day outing CTA | Day outing specific enquiry |
| Floating WhatsApp badge | Generic greeting |
| Footer | Generic enquiry |

### Direct Phone Link
All phone number displays use `<a href="tel:+919043001599">` to trigger native phone dialer on mobile.

### Google Maps
All location CTAs link to `https://maps.google.com/?q=Metro+Club+Resort+Sultanpet+Coimbatore` which opens in Google Maps app on mobile or Google Maps website on desktop.

---

## 10. Responsive Design Strategy

### Breakpoint System (Tailwind)

| Breakpoint | Width | Target |
|---|---|---|
| (default) | 0px+ | Mobile phones |
| `sm:` | 640px+ | Large phones / small tablets |
| `md:` | 768px+ | iPad and tablets |
| `lg:` | 1024px+ | Laptops |
| `xl:` | 1280px+ | Large desktops |

### Navigation Responsiveness

- **Mobile:** Hamburger icon → animated full-screen overlay menu
- **Desktop:** Horizontal nav bar with inline links

### Grid Responsiveness

| Component | Mobile | Tablet | Desktop |
|---|---|---|---|
| Room Cards | 1 column | 2 columns | 2 or 4 columns |
| Amenity Cards | 1 column | 2 columns | 3 columns |
| Gallery Grid | 1 column | 2 columns | 4 columns |
| Contact Cards | 1 column | 3 columns | 3 columns |
| Quick Features | 2 columns | 2 columns | 4 columns |

### Image Optimization

All images use Next.js `<Image />` component with:
- `sizes` prop for responsive image loading (browser loads correct size for screen width)
- `priority` flag on above-the-fold hero images
- `fill` with `object-cover` for responsive aspect ratio containers
- No CLS (Cumulative Layout Shift) — dimensions always explicit

---

## 11. Configuration Files

### `next.config.ts`

```typescript
const nextConfig: NextConfig = {};
```

Intentionally empty. There are **no `images.remotePatterns`**, so `<Image />` only accepts local paths like `/images/...`. If someone uses a full `https://` image URL, the build fails instead of the live site silently showing a blank image. To add a new photo, convert it into `public/images/` — don't add a remote host.

### `tsconfig.json`

- Strict TypeScript enabled
- `@/*` path alias maps to `./src/*`
- Target: ES2017, Module: ESNext

### `.gitignore`

Standard Next.js gitignore — excludes `.next/`, `node_modules/`, `.env*`, `*.log` — plus project folders `temp/` (raw client media), `scripts/` (processing scripts), `.agents/` and `CLAUDE.md`.

---

## 12. Workspace Rules & Coding Standards

Defined in `.agents/AGENTS.md`, enforced automatically by the Antigravity AI assistant:

1. **Plan-first execution:** Major changes require `implementation_plan.md` approval
2. **Data separation:** No hardcoded content in JSX — always use `src/data/`
3. **WhatsApp CRO:** All booking CTAs use `createWhatsAppUrl()` with pre-filled messages
4. **Build verification:** Every change session ends with `npm run build` — zero error tolerance
5. **Image rules:** Always use `<Image />` with explicit dimensions; no `<img>` tags
6. **SEO compliance:** Every page must export `metadata`; single `<h1>` per page; semantic HTML
7. **Brand compliance:** Color ratios, font stack, and spacing must match PDF specifications
8. **No unauthorized fonts:** Only Liberation Serif/Georgia (headings) and Liberation Sans/Arial (body)

---

## 13. GitHub Deployment Guide

### Step 1: Initialize Git

Open terminal in the project root and run:

```bash
git init
git add .
git commit -m "feat: initial Metro Club Resort Next.js redesign

- Full App Router architecture with 15 static pages
- Brand-compliant design system (Forest Green, Gold, Teal palette)
- WhatsApp CRO integration across all CTAs
- schema.org Resort JSON-LD structured data
- Responsive mobile-first design with interactive gallery and FAQ
- Build verified: 15/15 pages generated with zero errors"
```

### Step 2: Create GitHub Repository

1. Go to **github.com** → click **"New repository"**
2. Repository name: `metro-club-resort`
3. Set to **Private** (recommended until launch)
4. Do **NOT** initialize with README (you already have one)
5. Click **"Create repository"**

### Step 3: Connect & Push

```bash
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/metro-club-resort.git
git branch -M main
git push -u origin main
```

Replace `YOUR_GITHUB_USERNAME` with your actual GitHub username.

> [!IMPORTANT]
> Make sure `.gitignore` exists and includes `node_modules/` and `.next/` before pushing — both directories are large and must never be pushed to GitHub.

---

## 14. Vercel Deployment Guide

### Step 1: Connect to Vercel

1. Go to **vercel.com** → Sign in with your GitHub account
2. Click **"Add New Project"**
3. Select your `metro-club-resort` repository from the list
4. Click **"Import"**

### Step 2: Configure Project Settings

Vercel auto-detects Next.js. Verify these settings:

| Setting | Value |
|---|---|
| Framework Preset | Next.js |
| Root Directory | `./` (default) |
| Build Command | `npm run build` |
| Output Directory | `.next` (auto) |
| Install Command | `npm install` |

### Step 3: Set Domain

After first deploy:
1. Go to **Project → Settings → Domains**
2. Add `metroclubresort.in` as a custom domain
3. Vercel provides DNS records (CNAME/A records) to add in your domain registrar

### Step 4: Deploy

Click **"Deploy"**. Vercel will:
1. Pull code from GitHub
2. Run `npm install`
3. Run `npm run build` (pre-render all 42 pages)
4. Deploy globally to Vercel's Edge Network (CDN)

Every time you push new code to GitHub's `main` branch, Vercel **automatically re-deploys** within 1-2 minutes.

### Environment Variables

Currently no environment variables are required. If in the future you add:
- Analytics keys
- Email service API keys
- CMS tokens

Add them in **Vercel → Project → Settings → Environment Variables**.

> [!TIP]
> Vercel's free Hobby plan supports unlimited personal/client projects with global CDN, SSL certificates, and automatic GitHub deployments at no cost.

---

## 15. Future Roadmap & Planned Improvements

### Phase 2 — Image Asset Migration ✅ Done (December 2026)
- ~~Move all images off the WordPress site~~ — all images are now local in `public/images/`
- Add `alt` text audit for all images (accessibility compliance)
- Implement AVIF format optimization

### Phase 3 — Enhanced Booking Flow
- WhatsApp Business API integration for automated booking confirmation
- Real-time room availability calendar widget
- Inline pricing calculator (per-night × number of nights)

### Phase 4 — Content Management
- Integrate **Sanity.io** or **Contentful** CMS so the resort team can update rooms, prices, and gallery without code changes
- Admin dashboard for viewing WhatsApp enquiry analytics

### Phase 5 — Performance & Analytics
- Google Analytics 4 integration
- Hotjar heatmaps for CRO optimization
- Core Web Vitals monitoring dashboard

### Phase 6 — Advanced Features
- Multi-language support (Tamil, English)
- Loyalty/returning guest recognition
- Day outing online booking form with payment gateway

---

## Build Output Reference

```
Route (app)
┌ ○ /                         Home page
├ ○ /_not-found               404 page
├ ○ /about                    About page
├ ○ /amenities                Amenities page
├ ○ /banquet-hall             AC Banquet Hall page
├ ○ /celebrations             Celebrations list page
├   /celebrations/[slug]      SSG celebrations venues details
│ ├ ● /celebrations/birthday
│ ├ ● /celebrations/anniversary
│ ├ ● /celebrations/engagement
│ └ ● [+13 more paths]
├ ○ /contact                  Contact & FAQ page
├ ○ /corporate                Corporate team outings page
├ ○ /day-out-packages         Day out packages page
├ ○ /faqs                     FAQs page
├ ○ /gallery                  Photo gallery (filtered)
├ ○ /nearby-attractions       Nearby attractions page
├ ○ /outdoor-lawn             Outdoor lawns page
├ ○ /robots.txt               Crawling rules
├ ○ /rooms                    Rooms listing
├   /rooms/[slug]             SSG room details
│ ├ ● /rooms/standard-room
│ ├ ● /rooms/deluxe-room
│ ├ ● /rooms/deluxe-room-balcony
│ └ ● /rooms/master-room-pool-view
├ ○ /sitemap.xml              Search engine sitemap
├ ○ /testimonials             Guest reviews page
└ ○ /weather                  Weather forecast page

○ = Static (pre-rendered HTML)
● = SSG (generateStaticParams)

Total: 42 pages | 0 errors | 0 TypeScript warnings
```

---

## 16. Change Log

### December 2026 — Image recovery & client content update

**Fixed: blank images in production.** About 12 images were still hotlinked from the old WordPress site and returned 403 once the domain pointed to Vercel. They were replaced with local files:
- The original WordPress photos (hero, aerial pool, pool & building, campfire, rain dance, celebration gallery) were recovered from the Next.js dev image cache and saved as WebP.
- `images.remotePatterns` was removed from `next.config.ts`.
- A 1200x630 Open Graph image (`/images/og/og-default.jpg`) replaced the dead WordPress share image.

**Client update** (`temp/website update-20261202T075633Z-1-001`):
- New amenity photos: turf, rain dance, horse cart, kids play area, restaurant, banquet hall.
- Gallery grew from 16 to 32 photos.
- Corporate day out photo: company name, date and banner text removed (`packages/corporate-team-day-out.webp`).
- Testimonials replaced with the client's 5 Google reviews; featured quote now Dinesh Raja.
- Videos: two guest video reviews on `/testimonials`; Sangeet and Birthday videos on their celebration pages.
- Master Room with Pool View now uses the client's new room photo.
- Testimonial slider no longer makes the page jump (stacked slides + excerpt for long reviews).
- Sangeet's portrait video now sits on a blurred background in a wide frame on laptops instead of a tall column with empty space on both sides.

**Open items awaiting the client:**
- Higher-quality Master Room photos.
- "Add Standard Room / remove spa / change Booking.com link to MakeMyTrip": the site already has the Standard Room, has no spa and no Booking.com link — probably written against the old WordPress site or the Google Business profile. The FAQ text still mentions Booking.com and MakeMyTrip listings.
- Google Ads conversion tracking: needs the `AW-` conversion ID and label.
- Confirm room prices (Standard ₹2,499, Deluxe ₹4,499, Deluxe Balcony ₹5,499, Master ₹6,999).

**Known minor issues:** the Rain Dance amenity uses the same photo as the Sangeet card; the Horse Cart card crops most of the horse; the home About card cuts the featured quote mid-word.

---

*Documentation written August 2026, updated December 2026 | Metro Club Resort Next.js Redesign Project*
