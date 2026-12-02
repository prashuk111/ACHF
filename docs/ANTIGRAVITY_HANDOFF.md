# Aadhinath Collection — Redesign Handoff & Milestone Log

**Project Path:** `/Users/ibm/Downloads/aadhinath-collection`  
**Last Updated:** 2026-12-02  
**Current Status:** Luxury Editorial Header Redesign Complete (Validated Clean Build)

---

## Completed Milestones

- [x] **Milestone 1 — Inspection & Design System:** Audited Phase 1 structure; updated palette (`#F8F6F1`, `#EFE9DF`, `#D8C8B5`, `#A99885`, `#A58A60`, `#292722`, `#FFFFFF`), typography (`Cormorant Garamond` + `DM Sans`), and removed unused Vite starter assets (`src/assets/`, `public/icons.svg`).
- [x] **Milestone 2 — Navigation, Hero & Category Showcase:** Redesigned `AnnouncementBar`, `Header` (transparent-to-ivory scroll transition on Homepage + `Shop` dropdown), `HeroSection` (architectural split composition with `"Bring Home the Feeling of Luxury."`, unobstructed lifestyle photography, zero gradient scrims), and `CategoryShowcase` (asymmetrical multi-proportion editorial layout preserving category extensibility).
- [x] **Milestone 3 — Featured Collection, Brand Story, Campaign & Footer:** Redesigned `ProductCard` & `ProductGrid` (unboxed image-dominant presentation with inline INR pricing/discount and hover Quick View), `FeaturedCollection`, `BrandStorySection`, `PromotionalBanner` (unobstructed full-width photo + offset ivory inset), `WhyChooseUsSection` (typographic hairline index `01`–`04`, zero icon boxes), `NewsletterSection` (bottom-border editorial form with honest validation), and `Footer`.
- [x] **Milestone 4 — Product Detail & Shop Experience:** Created `ProductDetailPage` (`/product/:slug`) with image gallery, colour swatches, size/variant selector, quantity stepper, bag/wishlist actions, composition & care details, delivery guidance, and related products; refined `ShopPage` with understated typographic category filters; updated `SearchModal` and `WishlistDrawer` to route directly to product pages.
- [x] **Milestone 5 — GSAP & Micro-Interaction Refinement:** Refined `useGsapAnimations.ts` to use controlled hero image settle, quiet section entrances (`.reveal-section`), gentle scrubbed image movement (`.parallax-image-frame` / `.parallax-image`), `prefers-reduced-motion` guards, and clean `gsap.context()` cleanup on unmount/route change.
- [x] **Milestone 6 — Validation & Final Handoff:** Verified `npm run lint` (`oxlint`: 0 warnings, 0 errors across 44 files) and `npm run build` (`tsc -b && vite build`: 0 errors, built in 663ms).

---

## Key Design Decisions

1. **Removed Repetitive Card & Overlay Patterns:** Replaced identical category cards, boxed product borders, floating demo/discount badges, dark gradient scrims, and 4-column icon cards with varied architectural grids, unboxed photography, and hairline-divided typography.
2. **Product Navigation + Quick View:** Clicking product imagery/titles opens the dedicated `/product/:slug` detail view, while a discreet Quick View trigger remains available for fast modal previews.
3. **Zero Fake Data Claims:** Demonstration products remain clearly disclosed as illustrative samples, Newsletter/Contact validations disclose Phase 1 frontend-only state, and store address/phone/social details remain explicit placeholders.

---

## Known Issues / Remaining Next Steps

1. **Replace Towel SVG Placeholders:** `cat-towels-placeholder.svg` and `prod-towel-1-placeholder.svg` remain temporary local studio vector placeholders until real towel photography is added to `public/images/`.
2. **Business Contact & Legal Copy:** Replace `CONTACT_PLACEHOLDERS` in `src/data/brandContent.ts` and draft policy sections in `src/pages/PoliciesPage.tsx`.
3. **Phase 2 Backend Integration:** Wire `src/services/catalogService.ts` (`VITE_API_BASE_URL`), newsletter subscription, contact form submission, and checkout/order management to Spring Boot + PostgreSQL.

---

## Safety to Resume
Project is clean, lint-free, and builds with zero TypeScript or Vite errors.

---

## Motion Experience Progress

- [x] **Motion Batch 1:** Created `RevealImage.tsx` (`img.decode()`, blur-to-sharp settle, CLS-safe aspect containers, `fetchPriority="high"` support, error fallback) and upgraded `useGsapAnimations.ts` with `useHeaderEntrance`, `useHeroEntrance` (line-by-line mask + clip-path), and `useScrollReveal` choreography modes.
- [x] **Motion Batch 2:** Wired `HeroSection` (line-by-line mask + `RevealImage` with `priority`), `Header` (`useHeaderEntrance`), `MobileNav` & `SearchModal` (GSAP entrance), and `App.tsx` (`ScrollAndTransitionManager` route transitions + `ScrollTrigger.refresh()`).
- [x] **Motion Batch 3:** Wired `CategoryShowcase` (progressive reveal + clip-path mask + title/arrow hover), `ProductCard` (`RevealImage` + secondary hover crossfade + wishlist micro-interaction), `BrandStorySection` & `PromotionalBanner` (coordinated split/inset + scrubbed image travel), `Footer` (quiet reveal), and `ProductDetailPage` (`RevealImage` + `"Added"` feedback).
- [x] **Motion Batch 4:** Verified `npm run lint` (`oxlint`: 0 warnings, 0 errors across 45 files) and `npm run build` (`tsc -b && vite build`: 0 errors).
- [x] **Motion Batch 5 — Full-Site Motion Architecture & Secondary Pages:** Extracted shared `src/utils/motionConfig.ts` and `src/hooks/useOverlayMotion.ts` (`useDrawerSlide`, `useModalReveal`), added `useProductDetailEntrance` in `useGsapAnimations.ts`, wired GSAP choreography into `ShopPage`, `ProductDetailPage`, `AboutPage`, `ContactPage`, and `PoliciesPage`, unified drawer/modal entrances across `WishlistDrawer`, `BagDrawer`, `QuickViewModal`, `MobileNav`, and `SearchModal`, and verified `oxlint` (0 warnings, 0 errors across 47 files) + `tsc -b && vite build` (648ms).
- [x] **Header Redesign — Luxury Editorial Masthead, Mega-Menu & Mobile Drawer:** Redesigned `BrandLogo.tsx` with inline geometric `A` loom/shuttle monogram and live `Cormorant Garamond` serif lockup (`masthead`, `horizontal`, `compact`, `mark`); refined `AnnouncementBar.tsx` into a slim editorial strip with sentence-case typography; redesigned `Header.tsx` into a two-tier asymmetric desktop masthead (monogram + serif wordmark + Indore brand descriptor on left, spaced typographic Search/Wishlist/Bag utilities on right, separate navigation row below with title-case links, active hairline indicators, and compact scroll transition with hysteresis) plus dedicated mobile top bar; added `MegaMenu.tsx` (3-column numbered departments index, hover/focus-reactive category image preview, and Seasonal Edit feature with GSAP open/close choreography and `Escape` focus restoration); upgraded `MobileNav.tsx` into a full-height (`100dvh`) editorial drawer with smooth GSAP open/close transitions, body scroll lock, expandable departments, and `44px+` touch targets; isolated header styling in `src/styles/header.css` with `prefers-reduced-motion` support; verified `oxlint` (0 warnings, 0 errors across 48 files) and `tsc -b && vite build`.
