# BUNZO — Eat. Explore. Create.

A full-stack food ordering and neighbourhood grocery web application uniting **Bunzo Restaurant** and **Bunzo Market** inside one unified shopping experience.

![BUNZO Logo](./frontend/public/assets/bunzo-logo.png)

---

## Highlights

- **Interactive Homepage**
  - Studio-lit orange gradient hero with continuous anchor-measured scroll flight (**Hero Burger → Categories → Converged Combo Feast**).
  - Borderless scroll-scrubbed exploded burger video (`burger-scrub.mp4`) with click-to-jump ingredient rows (`01–05`).
  - Compact 4-bay corner grocery preview and a tactile **Shop Visiting Card** footer.
- **Bunzo Restaurant (`/restaurant`)**
  - Printed **Food Menu Board** view (default) with alternating circular food photos + toggleable **Photo Grid** view.
  - 9 categories, search, quick filters (`Popular`, `Offers`, `Spicy`, `Under ₹199`), and sorting.
  - Menu-card **Food Detail** page (`/restaurant/:slug`) with customizations, ingredients, ratings, and pairings.
  - Full interactive **Burger Builder Studio** (`/burger-builder`) with live Exploded/Stacked preview and dynamic pricing.
- **Bunzo Market (`/grocery`)**
  - Physical corner-shop fixture shelves:
    - **Fresh Produce:** Dark slatted market crates with overhead lighting & shelf-edge price tags.
    - **Meat & Frozen Foods:** Brushed-slate `-18.0°C` glass-door display freezer.
    - **Bakery:** Warm honey-oak bread racks.
    - **Grocery Essentials:** Floating solid-wood pantry wall shelves.
  - Product detail pages (`/grocery/:slug`) with stock availability, origin, and storage tips.
- **Unified Open Picnic Basket Cart**
  - Permanent bottom-right **Bunzo Basket** (`bunzo-basket.png`) with slow flying-to-basket parabolic animation and catch bounce.
  - Single cart drawer separating **Restaurant Food Tray** and **Grocery Shopping Basket** items, with Indian Rupee (`₹`) pricing and promo codes.
- **Checkout & Order Confirmation**
  - Validated Checkout (`/checkout`) with React Hook Form + Zod, delivery method selector, promo codes (`BUNZO10`, `FRESH100`, `FREESHIP`), and simulated order placement persisted to **PostgreSQL**.
  - Celebratory Order Confirmation (`/order-confirmation/:orderNumber`) with status tracker.
- **Auth, Profile & Likes**
  - Standalone full-screen **Login / Register** (`/login`, `/register`) backed by JWT + `bcryptjs`.
  - Protected **Account** hub (`/account`) with profile editing, saved delivery addresses CRUD, and order history.
  - **Likes / Favorites** (`/favorites`) synced live with the backend.
- **Admin Dashboard (`/admin`)**
  - Dedicated espresso-sidebar console with weekly sales chart, Restaurant vs Grocery split, menu/grocery/category CRUD, live orders status updates, inventory `-`/`+` stock controls, customers, promotions, and settings.

---

## Tech Stack

### Frontend (`frontend/`)
- React 19 + TypeScript + Vite
- Tailwind CSS v4
- React Router v7
- Framer Motion + GSAP ScrollTrigger + Lenis Smooth Scroll
- TanStack Query + Zustand
- React Hook Form + Zod
- Lucide Icons

### Backend (`backend/`)
- NestJS 11 + TypeScript
- PostgreSQL + Prisma ORM
- JWT Authentication (`passport-jwt` + `bcryptjs`) + Role-Based Authorization (`CUSTOMER`, `ADMIN`)
- DTO Validation (`class-validator` / `class-transformer`)
- Swagger / OpenAPI Documentation (`/api/docs`)

---

## Project Structure

```text
Bunzo/
├── frontend/                  # React + Vite + TypeScript client
│   ├── public/assets/         # Brand logo, PNG cutouts & videos
│   └── src/
│       ├── components/        # Layout, home, restaurant, grocery, shop, motion & UI
│       ├── data/              # TypeScript interfaces & shared types
│       ├── hooks/             # TanStack Query API hooks
│       ├── lib/               # API client & currency/class utilities
│       ├── pages/             # Storefront, Auth, Account, Favorites & Admin pages
│       └── store/             # Zustand stores (cart, auth, orders, UI, admin)
├── backend/                   # NestJS + Prisma REST API
│   ├── prisma/
│   │   ├── schema.prisma      # Relational PostgreSQL schema
│   │   └── seed.ts            # Full Indian ₹ seed (24 dishes, 24 groceries, 27 layers)
│   └── src/
│       ├── auth/              # Register, Login, Me, JWT Strategy
│       ├── categories/        # Menu & Grocery categories
│       ├── restaurant/        # Menu items & Burger Builder layers
│       ├── grocery/           # Physical sections, products & inventory
│       ├── favorites/         # User likes API
│       ├── users/             # Profile & saved addresses API
│       ├── promotions/        # Promo code validation & CRUD
│       └── orders/            # Checkout order creation, history & admin stats
├── HOMEPAGE_MASTER_PLAN.md
└── ROADMAP.md
```

---

## Local Setup

### Prerequisites
- Node.js 20+
- `pnpm`
- PostgreSQL running locally (or a hosted PostgreSQL URL)

### 1. Backend Setup
```bash
cd backend
pnpm install
cp .env.example .env
# Update DATABASE_URL and JWT_SECRET inside backend/.env

npx prisma generate
npx prisma db push
npx prisma db seed
npm run start:dev
```
- API base URL: `http://localhost:3000/api`
- Swagger docs: `http://localhost:3000/api/docs`

### 2. Frontend Setup
```bash
cd frontend
pnpm install
cp .env.example .env
# Default: VITE_API_URL=http://localhost:3000/api

pnpm dev
```
- App URL: `http://localhost:5173/`

---

## Seeded Demo Accounts & Promo Codes

| Role | Email | Password |
|---|---|---|
| Admin | `admin@bunzo.kitchen` | `BunzoAdmin123!` |
| Customer | `maya@bunzo.kitchen` | `BunzoGuest123!` |

**Promo Codes:**
- `BUNZO10` — 10% off your entire basket
- `FRESH100` — ₹100 off orders above ₹499
- `FREESHIP` — Free neighbourhood delivery (free by default over ₹499)

---

## License
© 2026 BUNZO Kitchen & Market.
