# Neva Cafe Restaurant — Next.js Website

A full multi-page website for **Neva Cafe Restaurant**, Kayseri.

## Pages
- `/` — Landing page (Hero, About, Tent Concept, Menu Preview, Gallery, Why Us, Contact)
- `/events` — Events & Organisation (8 event types, How It Works, 3 packages, Testimonials)
- `/menu` — Full Menu (İftar packages with real prices, Breakfast, Main Dishes, Desserts, Drinks)
- `/about` — About Us (Story, 6 Values, Numbers, Tent Concept, Find Us)
- `/contact` — Contact & Reservation (Form with validation, Google Maps, FAQ accordion)

## Features
- ✅ TR / EN bilingual toggle (React context, no page reload)
- ✅ Custom cursor (rust dot + ring)
- ✅ Scroll reveal animations (IntersectionObserver)
- ✅ Sticky navbar — transparent → frosted pill on scroll
- ✅ Mobile hamburger menu with scroll lock
- ✅ Sticky tab navigation on Menu page
- ✅ FAQ accordion on Contact page
- ✅ Reservation form with client-side validation + success state
- ✅ Google Maps embed
- ✅ Fully responsive (mobile, tablet, desktop)
- ✅ SEO metadata per page

## Stack
- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS (design tokens)
- Google Fonts: Playfair Display, Cormorant Garamond, DM Sans

## Setup

```bash
# 1. Install dependencies
npm install

# 2. Run dev server
npm run dev

# 3. Open browser
open http://localhost:3000
```

## Build for production
```bash
npm run build
npm start
```

## Design Tokens
All CSS custom properties live in `styles/globals.css`:
```css
--charcoal: #1a1a18
--rust: #c0441a
--gold: #c9a84c
--cream: #f5f0e8
--warm-white: #faf7f2
--stone: #8c8070
```

## Business Info
- **Address:** Barbaros Mah. Kaldırım Cad. K.B.B No:2, 38080 Kocasinan / Kayseri
- **Phone 1:** +90 554 881 16 60
- **Phone 2:** +90 506 066 62 06
- **Hours:** Every day 08:00 – 00:00
- **Instagram:** @nevacafekayseri

## Upcoming
- `/gallery` page — waiting for client photos
- Replace Unsplash images with real restaurant photos
- Add WhatsApp click-to-chat button
