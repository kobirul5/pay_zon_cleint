# DERMÉA — Skin Care

<p align="center">
  <strong>A modern, editorial men's skincare web application built with Next.js 16, React 19, TypeScript, Tailwind CSS 4, and Motion.</strong>
</p>

**DERMÉA** (`skin_care_client`) is an art-directed skincare storefront and editorial landing experience featuring warm terracotta and peach aesthetics, custom **Gambarino** display typography, transparent cutout compositions, scroll-linked parallax depth, interactive product filtering, and a custom pendulum-lit Coming Soon / 404 experience.

---

## Visual System & Design Tokens

| Token / Element | Value | Usage |
|---|---|---|
| Display Font (`--font-gambarino`, `--font-serif`) | **Gambarino** (via Fontshare) | Editorial headlines, section titles, `DERMÉA` wordmarks |
| Body Font (`--font-sans`) | **Plus Jakarta Sans** (via Google Fonts) | Descriptions, navigation links, product details, FAQ answers |
| Hero Peach | `#FFA77F` | Hero backdrop and brand favicon tile |
| Espresso (`--color-espresso`) | `#672306` / `#612004` | Footer, Confidence center panel, primary CTA buttons |
| Deep Espresso (`--color-espresso-deep`) | `#4E1A04` / `#4B1A05` | Dark editorial serif ink |
| Terracotta (`--color-terracotta`) | `#C87249` | Secondary brand warmth and accents |
| Blush (`--color-blush`) | `#FDF0E7` / `#FDF1EA` | Ritual section backdrop and scrolled navbar surface |
| Ink (`--color-ink`) | `#2B1810` | Primary body copy |

---

## Homepage Architecture & Features

[src/app/page.tsx](src/app/page.tsx) composes the homepage strictly from independent, reusable section modules under `src/components/home/` and shared chrome under `src/components/shared/`:

1. **Shared Navbar (`src/components/shared/navbar/`)**
   - Fixed scroll-aware header with `light` and `dark` surface variants (`variant="dark"` used on `/coming-soon` and 404).
   - Smooth anchor navigation (`/#hero`, `/#products`, `/#about`, `/#ritual`, `/#faq`), mobile drawer menu, and `/coming-soon` action links (`Search`, `My Account`, `Bag`).

2. **Hero (`src/components/home/hero/`)**
   - Solid `#FFA77F` backdrop aligned within `max-w-7xl`.
   - Three-line masked headline entrance (`"Refined / Skincare for / Modern Men"`), delayed circular `"Shop Now"` CTA, transparent cutout portrait (`hero.png`), and foreground `Derméa.png` wordmark reveal.
   - Differential GPU-composited scroll parallax via `useHeroParallax` (`modelY`, `wordmarkY`, `contentY`) with `useReducedMotion()` support.

3. **About / Manifesto (`src/components/home/about/`)**
   - Pure white editorial canvas featuring `"NO FILTER / NO GIMMICKS"` and masked `"JUST REAL / SKIN CONFIDENCE"` headings.
   - SVG `stroke-dashoffset` curved peach wave (`CurvedWaveLine`) drawn behind three sharp-cornered, tilted floating portraits (`FloatingPortrait`) with subtle vertical float and scroll parallax (`useAboutParallax`).

4. **Featured Products (`src/components/home/products/`)**
   - Interactive category filtering (`All`, `Cleanser`, `Serum`, `Moisturizer`) via `useProductShowcase` and `ProductFilterBar`.
   - Four curated skincare product cards (`ProductCard`) with wishlist heart toggle and `/coming-soon` product & bag links.

5. **Craft Showcase (`src/components/home/craft/`)**
   - Full-bleed studio photography (`stone-bottles.jpg`) with subtle scale-down reveal, masked two-line `"Built to Improve / Your Skin"` headline, restrained scroll parallax (`useCraftParallax`), and `"Shop now"` CTA linking to `/coming-soon`.

6. **Ritual (`src/components/home/ritual/`)**
   - Warm blush `#fdf0e7` section transitioning seamlessly into the Confidence band below (`pb-0`).
   - Centered `"Refined Skin. / Modern Care."` header, transparent portrait (`center-model.png`) framed by a soft peach halo (`RitualHaloPortrait`), and four floating detail vignettes (`RitualVignette`), including a scalloped seal clip-path.

7. **Confidence (`src/components/home/confidence/`)**
   - Edge-to-edge three-panel split (`Confidence.tsx`) pairing close-up skincare portraits with a deep `#612004` center panel featuring `"CONFIDENCE STARTS / WITH SKIN"` and a rotating 24-ray `SunburstEmblem`.

8. **FAQ (`src/components/home/faq/`)**
   - Full-width (`max-w-7xl`) editorial accordion (`Faq.tsx`, `FaqItem.tsx`, `useFaqAccordion.ts`) with smooth height/opacity transitions and the second question expanded by default.

9. **Shared Footer (`src/components/shared/footer/`)**
   - Four-column link directory (`Categories`, `Menu`, `Skin Goals`, `Connect`) over `#672306` espresso background, topped off by a peach-tinted `DERMÉA` wordmark (`public/images/footer/dermea.png`).

10. **Coming Soon & Custom 404 (`src/components/not-found/`)**
    - Atmospheric dark `#111113` page shared by `/coming-soon` and unmatched 404 routes featuring a CSS pendulum `HangingLamp`, live `CountdownTimer`, interactive `WaitlistForm`, `SocialProof` avatars, and `ReturnHomeLink` back to `/`.

---

## Pages & Routes

| Route | Description |
|---|---|
| `/` | Main DERMÉA skincare homepage |
| `/#hero`, `/#about`, `/#products`, `/#craft`, `/#ritual`, `/#faq` | Homepage section anchors |
| `/coming-soon` | Launch countdown and waitlist experience |
| Unmatched routes (`not-found.tsx`) | Custom 404 page using the shared Coming Soon / Hanging Lamp layout |

---

## Tech Stack

| Technology | Version / Role |
|---|---|
| [Next.js](https://nextjs.org/) | `16.4.6` — App Router, Turbopack, `cacheComponents`, `partialPrefetching` |
| [React](https://react.dev/) | `19.3.0` — UI rendering |
| [TypeScript](https://www.typescriptlang.org/) | `^5` — Strict type checking |
| [Tailwind CSS](https://tailwindcss.com/) | `4.3.3` (`@tailwindcss/turbopack`) — Utility-first styling & `@theme inline` tokens |
| [Motion](https://motion.dev/) | `^14.14.0` — Staggered reveals, SVG path animation, and `useScroll` parallax |
| [Lucide React](https://lucide.dev/) | `^1.73.0` — Crisp UI icons |
| [Bun](https://bun.sh/) | `1.3.12` — Package manager & script runner |
| [ESLint](https://eslint.org/) | `^9` (`eslint-config-next` `16.4.6`) — Code linting |

---

## Project Structure

```text
skin_care_client/
├── public/
│   ├── favicon.ico                         # Multi-size brand favicon (16, 32, 48)
│   ├── favicon.png                         # High-res peach #FFA77F DERMÉA icon (512x512)
│   ├── logo/
│   │   └── Derméa.png                      # Source transparent DERMÉA wordmark
│   └── images/
│       ├── about/                          # Manifesto portraits (man-left, man-center, man-right)
│       ├── confidence/                     # Split-banner portraits (left-model, right-model)
│       ├── craft/                          # Full-bleed stone pedestals photography (stone-bottles.jpg)
│       ├── footer/                         # Peach-tinted footer wordmark (dermea.png)
│       ├── hero/                           # Cutout model (hero.png) & wordmark (Derméa.png)
│       ├── products/                       # Studio product shots (cleanser, serum, recovery-drops, moisturizer)
│       └── ritual/                         # Cutout center-model.png & floating pillar imagery
├── src/
│   ├── app/
│   │   ├── coming-soon/
│   │   │   └── page.tsx                    # Coming Soon route
│   │   ├── globals.css                     # Tailwind CSS v4 @theme tokens & lamp animation
│   │   ├── layout.tsx                      # Root layout, Fontshare/Google fonts, metadata & icons
│   │   ├── not-found.tsx                   # Custom 404 route
│   │   └── page.tsx                        # Thin homepage composition
│   └── components/
│       ├── home/
│       │   ├── about/                      # About.tsx, animations/, components/, data/, hooks/
│       │   ├── confidence/                 # Confidence.tsx, components/SunburstEmblem.tsx
│       │   ├── craft/                      # Craft.tsx, animations/, hooks/
│       │   ├── faq/                        # Faq.tsx, components/, data/, hooks/
│       │   ├── hero/                       # Hero.tsx, animations/, components/, hooks/
│       │   ├── products/                   # Products.tsx, components/, data/, hooks/
│       │   └── ritual/                     # Ritual.tsx, components/, data/
│       ├── not-found/                      # NotFoundPage, HangingLamp, CountdownTimer, WaitlistForm, etc.
│       └── shared/
│           ├── footer/                     # Footer.tsx, components/FooterColumns & FooterWordmark
│           └── navbar/                     # Navbar.tsx, NavbarActions.tsx
├── bun.lock                                # Bun lockfile
├── eslint.config.mjs                       # ESLint flat config
├── next.config.ts                          # Next.js, Unsplash remotePatterns, Turbopack & cacheComponents
├── package.json                            # Dependencies and scripts
└── tsconfig.json                           # Strict TypeScript config with @/* alias
```

---

## Getting Started

### Prerequisites

- **Node.js** `20+` (or `24+` recommended for Next.js production builds)
- **Bun** `1.3+` (recommended) or `npm`

### Clone & Install

```bash
git clone https://github.com/kobirul5/skin_care_client.git
cd skin_care_client
bun install
```

*(Using npm: `npm install`)*

### Run Development Server

```bash
bun dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Available Scripts

| Command | Purpose |
|---|---|
| `bun dev` | Start the Next.js development server with Turbopack |
| `bun run lint` | Run ESLint across the repository |
| `bunx tsc --noEmit` | Run strict TypeScript type-checking |
| `bun run build` | Build the optimized production bundle |
| `bun run start` | Serve the production build |

> **Note:** On environments where both Bun and Node are installed, ensure Node.js (`v20+`) is on your `PATH` when running `next build` so Next.js 16 Turbopack SSR workers execute under Node.

---

## Implementation Notes

- **Cache Components (`cacheComponents: true`)**: Enabled in `next.config.ts`. Server Components rendered into static routes (such as `Footer.tsx`) avoid unstable runtime calls like `new Date()` during prerendering.
- **Motion & Reduced Motion**: Section animations restrict transforms to GPU-composited `transform` and `opacity` properties and honor `prefers-reduced-motion` via `useReducedMotion()` in hooks/components and CSS media queries in `globals.css`.
- **Image Optimization**: Local photography resides in `public/images/`, while `next.config.ts` permits remote images from `images.unsplash.com` (used by `SocialProof.tsx`).

---

## Deployment

Deploy seamlessly on **Vercel** or any Node.js hosting platform supporting Next.js 16:

1. Import `kobirul5/skin_care_client` from GitHub.
2. Keep the root directory at the repository root.
3. Run the default `next build` pipeline (no environment variables required).
