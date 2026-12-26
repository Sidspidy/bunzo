# BUNZO — Development Roadmap & Phase Tracker

> Living tracker kept inside the repo so no phase or upgrade task is forgotten.

## Brand & Theme Direction
- **Brand:** BUNZO — *Eat. Explore. Create.*
- **Updated Theme Swap:**
  - Main background canvas: **Bunzo Orange `#F47B35`** (with deeper alternating band `#E96D24`)
  - Primary button background: **Warm Cream `#FFF7EB`** with dark espresso text `#33251F`
  - Secondary / Grocery accent: **Fresh Green `#7DA76C`**
  - Accent / Alert: **Tomato Red `#D94C36`**
  - Cards & menu cards: Crisp `#FFF7EB` / `#FFFFFF` with warm shadows

---

## Completed Frontend Foundation (Phases 1–4)
- [x] **Phase 1:** Design system, typography (`Space Grotesk` + `Inter`), navbar, mobile bottom nav, shared Cart Drawer, Search Modal, Footer, Homepage.
- [x] **Phase 2:** Restaurant Menu (9 categories, filters, sort), Menu-Card Food Detail page (`/restaurant/:id`), Full Interactive Burger Builder (`/burger-builder`).
- [x] **Phase 3:** Compact Neighbourhood Grocery Shop (`/grocery`) with **Explore Shop** physical fixtures & **Quick Shop** mode, Grocery Product Detail (`/grocery/:id`).
- [x] **Phase 4:** Shared Checkout (`/checkout`) with React Hook Form + Zod, promo codes (`BUNZO10`, `FRESH5`, `FREESHIP`), payment simulation, and Order Confirmation (`/order-confirmation/:orderNumber`).

---

## Core Shopping Experience Philosophy
- **Restaurant = Premium Food Menu:** Menu-style cards with large photography, dish names, descriptions, prices, menu-card detail view with ingredients & customizations, smooth hover effects.
- **Grocery = Miniature Physical Shop:** Compact neighbourhood shop with open wooden produce baskets (separate vegetable & fruit displays), compact glass-door freezer, wooden bakery bread racks, and clickable wall-mounted grocery shelves.
- **Cart = One Unified Experience:** Floating basket icon in nav, **flying-to-basket animation**, immediate count update, mini-cart drawer, dedicated full `/cart` page — with a **Food Tray visual** for Restaurant items and a **Physical Shopping Basket visual** for Grocery items inside the single shared cart.

## Current Focus: Frontend Visual & Motion Upgrade Pass (Page by Page)
We are pausing Phase 5 to elevate the frontend UI, animations, Lenis smooth scroll, GSAP + ScrollTrigger choreography, and Framer Motion micro-interactions to true commercial flagship quality.

- [~] **Upgrade 1 — Homepage** *(Lenis + GSAP ScrollTrigger + Marquee + Flying-to-Basket + Scroll-Pinned Burger)*
- [ ] **Upgrade 2 — Restaurant Menu & Food Detail Menu Card**
- [ ] **Upgrade 3 — Burger Builder Studio**
- [ ] **Upgrade 4 — Bunzo Grocery Shop (Physical Explorer & Quick Shop)**
- [ ] **Upgrade 5 — Dedicated `/cart` Page (Food Tray + Shopping Basket Visuals), Cart Drawer, Checkout & Confirmation**
- [ ] **Upgrade 6 — About, Favorites & Account Pages (Frontend UI)**

---

## Upcoming Phases (After Frontend Upgrade Is Approved)

### Phase 5 — Backend (`e:\Bunzo\backend`) ✅
- [x] Scaffold NestJS + TypeScript + PostgreSQL + Prisma ORM
- [x] Database schema: Users, Addresses, Categories, Restaurant Items, Burger Builder Layers (with `imageUrl` for Admin uploads), Grocery Sections, Grocery Products, Orders, Order Items, Promotions, Favorites
- [x] JWT authentication & role-based authorization (`CUSTOMER`, `ADMIN`)
- [x] DTO validation with `class-validator` / `class-transformer`
- [x] Swagger API documentation (`/api/docs`)
- [x] Seed realistic fictional Bunzo Restaurant & Grocery data (`prisma/seed.ts`)
- [ ] Run `prisma db push` & `prisma seed` against your PostgreSQL database, then connect frontend TanStack Query hooks

### Phase 6 — Admin Dashboard (`/admin`) ✅
- [x] Dashboard Overview (revenue, orders, customers, popular products, weekly sales chart, Restaurant vs Grocery split)
- [x] Restaurant Menu Management (CRUD + Featured toggle)
- [x] Grocery Product & Section Management (CRUD + physical fixtures overview)
- [x] Category Management (add Restaurant & Grocery categories)
- [x] Orders Management & live status updates (synced with Checkout orders)
- [x] Inventory Management (inline stock `-`/`+` with auto status badges)
- [x] Customer Management & Promotions (create/toggle promo codes)
- [x] Settings (store info, hours, free delivery threshold, API base URL)

### Phase 7 — Final Polish & Deployment
- [ ] Full responsive QA (Desktop, Tablet, Mobile)
- [ ] Accessibility audit & `prefers-reduced-motion` verification
- [ ] Code splitting / image optimization (Cloudinary)
- [ ] Error boundaries, loading skeletons & empty states
- [ ] Environment configuration & deployment prep

---

## Out of Scope
- No Next.js (Vite + React + TypeScript only)
- No AI features (recommendations, recipe gen, fridge scanning)
- No real payment processing (simulated checkout only)
