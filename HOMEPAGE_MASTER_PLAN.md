# BUNZO — Homepage Master Redesign Plan (Portfolio #1 Edition)

> **Goal:** Turn the BUNZO homepage from a long, content-heavy page into a **tight, memorable, studio-grade portfolio showpiece** where every single section earns its place, every animation feels intentional, and your custom transparent PNG assets (`hero-burger.png`, `float-fries.png`, `float-shake.png`, `burger-exploded.png`, `bunzo-basket.png`, `bunzo-logo.png`) are the unmistakable stars.

---

## 1. Honest Audit: What We Keep vs. What We Cut

### Keep (High-Impact Portfolio Moments)
- **Anchor-Measured 3-Act Scroll Flight** (`Hero Burger` → `Categories` → `Combo Feast`) — *genuinely rare, memorable engineering.*
- **Compact Borderless Ingredient Story** (`burger-scrub.mp4` + click-to-jump `01–05` layers).
- **Permanent Bottom-Right Open Woven Picnic Basket** (`bunzo-basket.png`) with slow flying-to-basket parabolic arc + catch bounce.
- **Studio-Lit Gradient Hero** (`#FFA84C → #F47B35 → #C94B1A → #6D2410`).
- **Hidden main scrollbar** + **Lenis smooth scroll** + **strict live PostgreSQL backend data**.

### Cut / Remove (Unwanted Clutter)
- ❌ Duplicate/redundant restaurant dish lists on the homepage (the full printed **Menu Board** already lives brilliantly on `/restaurant`!).
- ❌ Redundant grocery product card grids on the homepage (keep only a compact, tactile **Corner Shop Preview** linking cleanly to `/grocery`).
- ❌ Long multi-column generic SaaS footer with newsletter spam forms & filler links.
- ❌ Excessive text paragraphs, repeated proof badges, and duplicate CTAs.
- ❌ Old unused homepage components (`ExploreWorldsSection.tsx`, `PopularCravingsSection.tsx`, `BurgerBuilderPreview.tsx`, `BunzoMarketSection.tsx`, `BrandStorySection.tsx`, `UnifiedProofStrip.tsx`) — clean up from the repo.

---

## 2. The New Tight 6-Section Homepage Architecture

### **Header — Floating Minimal Bar**
- Transparent over the Hero, gently frosted espresso on scroll.
- Left: `bunzo-logo.png`
- Center: `Home` · `Restaurant` · `Grocery` · `About`
- Right: `Search` · `Likes` · `Account` *(zero Cart icon — the open woven basket at bottom-right IS the cart!)*

---

### **Section 1 — Studio-Lit Hero** *(Multi-Tone Orange Gradient)*
- **Visual Focus:** Clean, bold editorial composition — ZERO clutter.
- Left: Short punchy display headline:
  ```
  NOT JUST A
  BURGER.
  IT'S BUNZO.
  ```
  One-line subtitle (`Hot kitchen & corner grocery, packed into one basket.`)
  Two crisp buttons: `Explore Menu` (Cream) · `Visit Shop` (Dark Espresso)
- Right: Full-size crisp transparent **`hero-burger.png`** floating with studio spotlight behind it.
- **Motion:** Same single burger glides seamlessly into Section 2 on scroll.

---

### **Section 2 — The Iconic Trio / Categories** *(Warm Editorial Cream `#FFF7EB`)*
- Clean headline: **`PICK YOUR CRAVING.`**
- Exactly **3 sculptural cards** (no extra filler text!):
  1. **Burgers** *(Hero burger lands dead-center here!)*
  2. **French Fries** (`float-fries.png`)
  3. **Drinks & Shakes** (`float-shake.png`)
- **Motion:** On scroll down to Section 3, **all 3 cutouts lift & converge smoothly** onto the Combo Feast stage.

---

### **Section 3 — The Converged Combo Feast** *(Deep Espresso `#1A110E`)*
- Left: Dark spotlight pedestal where **Fries + Burger + Tall Oreo Shake** land together pixel-exact.
- Right: Live **Bunzo Signature Combo** pulled strictly from PostgreSQL:
  - Savings badge (`Save ₹3.30`)
  - Title + 1-line summary + compact included pills
  - Bold **`₹`** price + rating
  - **`Add Combo to Basket`** (flies straight into bottom-right `bunzo-basket.png`!) + `Customize →`

---

### **Section 4 — Layer By Layer** *(Vibrant Bunzo Orange `#F47B35`)*
- Compact, **zero-border** 3-column Smash Theory layout:
  - Left: **`BUILT LAYER BY LAYER.`** + clickable `01–05` pills + `Build Your Burger →`
  - Center: Borderless **`burger-scrub.mp4`** feathered seamlessly into `#F47B35`
  - Right: 5 crisp click-to-jump ingredient rows (`Brioche`, `Ember Sauce`, `Lettuce`, `Tomato`, `Smash Patty`)

---

### **Section 5 — Miniature Corner Shop Doorway** *(Deep Market Forest `#1F2E1C`)*
- **Replace heavy product grids** with one iconic, compact **physical shop preview**:
  - Headline: **`A TINY CORNER GROCERY.`**
  - 4 crisp architectural bays (**Produce Baskets**, **Glass-Door Freezer**, **Bakery Racks**, **Wall Shelves**) in a tight horizontal showcase — clicking any bay navigates straight to `/grocery?section=<id>`.
  - Zero clutter, maximum visual contrast against Section 4!

---

### **Section 6 — The Physical Shop Visiting Card Footer** *(SIGNATURE PORTFOLIO FINALE!)*
> **Instead of a boring generic website footer, the entire bottom of the site is designed like a tactile, real-world printed BUNZO Shop Visiting Card resting on a warm espresso table!**

#### Front Layout of the Visiting Card:
- Slightly tilted (`-1deg`, straightens smoothly on hover!) thick **textured cream cardstock (`#FFF4DC`)** with subtle rounded corners, inner dashed embossed hairline border, and soft deep table shadow.
- **Left Half (Identity Side):**
  - `bunzo-logo.png` mascot emblem
  - Bold `BUNZO` wordmark + tagline: *Eat. Explore. Create.*
  - Subtle **stamped corner badge**: `EST. 2026 · PORTFOLIO EDITION`
- **Right Half (Contact / Quick Directory Side):**
  - Crisp hairline info rows with minimal orange/green icons:
    - 📍 `248 Market Corner, Ember District`
    - 🕒 `Open Daily · 8:00 AM – 11:00 PM`
    - 📞 `+91 98765 43210`
    - ✉️ `hello@bunzo.kitchen`
  - Compact one-line nav row: `Home` · `Menu Board` · `Burger Builder` · `Grocery Shop` · `Admin`
  - Subtle **back-flip or hover shimmer** interaction (`Built as a full-stack React + NestJS + PostgreSQL portfolio project.`)

---

## 3. Global Motion & Visual Polish Rules
- **Consistent 3-surface rhythm:**
  `Orange Gradient` → `Cream` → `Espresso` → `Orange` → `Market Forest` → `Espresso Table + Cream Visiting Card`
- **Zero duplicate assets or filler sections** — every image used on the homepage is either a crisp transparent PNG cutout or a live backend photo.
- **One signature interaction per section:**
  1. Hero: Studio spotlight + continuous scroll burger
  2. Categories: Exact anchor-measured triple convergence
  3. Combo: Live PostgreSQL add + flying arc into bottom-right woven basket
  4. Layers: Scroll-scrubbed & click-to-jump video
  5. Market: Tactile 4-bay fixture doorways
  6. Footer: Interactive tilted **Shop Visiting Card** (hover straightens & subtly shimmers; optional click-to-flip back side showing creator/tech stack credit!)
- **Performance & Accessibility:** `prefers-reduced-motion` respected, GPU-composited transforms only, zero GSAP `pin-spacer` route bugs, hidden scrollbar with smooth Lenis scrolling.

---

## 4. Implementation Order (Once Approved)
1. Build the new **`VisitingCardFooter.tsx`** (with optional click-to-flip card back showing portfolio tech stack!).
2. Trim **`ForestMarketShowcase.tsx`** into the compact 4-bay doorway showcase (zero clutter).
3. Remove redundant sections (`EditorialMenuShowcase`, `BrandFinaleSection`) from **`HomePage.tsx`**.
4. Fine-tune spacing, typography scale, and **`StoryScrollFlow.tsx`** transitions across desktop, tablet, and mobile.
5. Delete unused legacy homepage files to keep the codebase spotless.
6. Run `tsc -b` + `vite build` verification.

---

## 5. Quick Decisions Before We Build
- **Visiting Card Flip:** Should clicking the Visiting Card **flip it 180° in 3D** to show a clean portfolio back side (`Designed & Built with React, TypeScript, Tailwind, Framer Motion, GSAP, NestJS, Prisma & PostgreSQL`)?
- **Keep or Cut Section 5 (`EditorialMenuShowcase`):** Confirmed we remove it from the Homepage since `/restaurant` already has the full printed **Menu Board**?
