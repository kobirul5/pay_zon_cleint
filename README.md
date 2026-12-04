# Payzon

Payzon is a responsive fintech landing page for a digital wallet and everyday payments. The homepage introduces the product, explains its security and payment features, and leads visitors to a call to action. It also includes a Coming Soon experience and a custom not-found page.

> **Prototype status:** This project currently contains the frontend experience only. Login, account creation, waitlist signup, and several footer destinations are placeholders; they are not connected to authentication, an API, or a mailing-list service. See [Prototype behavior](#prototype-behavior) before treating these controls as production features.

## Product experience

- **Hero:** headline, account calls to action, three payment-card illustrations, and an organic curved transition.
- **Security:** security overview, shield artwork, and three reusable security feature cards.
- **Payments:** alternating wallet-screen illustrations and descriptions for transfers, bills, and transaction history.
- **How it works:** three reusable setup steps.
- **Get started:** blue call-to-action section with a wallet dashboard mockup.
- **Shared site chrome:** responsive navigation, Payzon logo, and footer.
- **Coming Soon:** dark launch page with a hanging lamp, countdown, waitlist form, and return-home link. The custom 404 page reuses this experience.

## Technology

| Technology | Use |
| --- | --- |
| Next.js `16.4.6` | App Router, pages, image component, and production build |
| React `19.3.0` | UI components |
| TypeScript `^5` | Strictly typed application code |
| Tailwind CSS `4.3.3` | Utility-based styling; loaded from `src/app/globals.css` |
| Motion `14.14.0` | Entrance, scroll-reveal, and hanging-lamp animations |
| Lucide React `1.73.0` | Interface icons |
| Bun `1.3.12` | Declared package manager; `bun.lock` is committed |

The root layout loads Plus Jakarta Sans for the site. It also includes a Gambarino font stylesheet. Homepage styling is written with Tailwind utility classes; `globals.css` is the Tailwind entry point.

## Requirements

- Node.js `20.9.0` or newer (the installed Next.js package declares `>=20.9.0`).
- Bun `1.3.12` is recommended. npm can also be used to install dependencies and run the package scripts.

## Run locally

Install dependencies from the project root:

```bash
bun install
```

Start the development server:

```bash
bun run dev
```

Open [http://localhost:3000](http://localhost:3000).

Using npm instead:

```bash
npm install
npm run dev
```

## Scripts

| Command | Description |
| --- | --- |
| `bun run dev` | Start the development server. |
| `bun run lint` | Run ESLint. |
| `bunx tsc --noEmit` | Type-check TypeScript without generating output. |
| `bun run build` | Create a production build. |
| `bun run start` | Serve the production build; run `build` first. |

With npm, use `npm run dev`, `npm run lint`, `npm run build`, and `npm run start`. Run type checking with `npx tsc --noEmit`.

## Routes and homepage anchors

| URL | Content |
| --- | --- |
| `/` | Payzon homepage |
| `/#hero` | Hero section |
| `/#security` | Security section |
| `/#features` | Payment features |
| `/#how-it-works` | Three-step overview |
| `/#get-started` | Account call to action |
| `/coming-soon` | Coming Soon page |
| Any unmatched URL | Custom not-found page |

The shared navigation links to the homepage anchors. On the Coming Soon and not-found pages, the dark navbar keeps those links pointed at the homepage.

## Project structure

```text
public/
├── hero/                   # Three payment-card illustrations
├── logo/                   # Payzon icon and wordmark
├── payments/               # Wallet, bill-payment, and activity screens
└── security/               # Security shield illustration

src/
├── app/
│   ├── coming-soon/page.tsx
│   ├── globals.css          # Tailwind CSS entry point
│   ├── layout.tsx           # Root layout, fonts, and metadata
│   ├── not-found.tsx        # Custom 404 route
│   └── page.tsx             # Homepage composition
└── components/
    ├── home/                # Homepage sections and shared home UI
    ├── not-found/           # Coming Soon and 404 experience
    └── shared/
        ├── footer/          # Shared footer and link columns
        └── navbar/          # Shared responsive navbar and actions
```

### Homepage component map

`src/app/page.tsx` stays focused on composing the shared Navbar and Footer with the homepage sections:

| Component | Responsibility |
| --- | --- |
| `HeroSection.tsx` | Headline, calls to action, payment cards, and curved transition |
| `SecuritySection.tsx` | Security introduction, shield image, and security feature cards |
| `FeaturesSection.tsx` | Data-driven list of payment features |
| `FeatureItem.tsx` | Reusable alternating feature layout and wallet screen image |
| `HowItWorksSection.tsx` | Three-step section rendered from step data |
| `StepCard.tsx` | Reusable setup-step card |
| `CTASection.tsx` | Final call to action and wallet preview |
| `WalletMockup.tsx` | CSS-built balance, bills, and activity wallet screens |
| `ButtonLink.tsx`, `Eyebrow.tsx` | Shared homepage button and section-label UI |
| `animation.ts` | Shared Motion reveal settings |

Shared navigation and footer live under `src/components/shared/`. Coming Soon page elements live under `src/components/not-found/` and are composed by `NotFoundPage.tsx` for both `/coming-soon` and unmatched routes.

## Assets and styling

Static images live in `public/` and are referenced with root-relative paths, such as `/hero/1.png`. The site uses `next/image` for the logo, hero cards, security illustration, and payment-screen art. The CTA phone dashboard is composed from React and Tailwind classes rather than a screenshot asset.

The homepage uses a blue accent (`#087ef5`), dark navy text, white and light-gray surfaces, and responsive Tailwind utility classes. Repeated security features, payment features, and steps are data-driven. Motion animations use shared reveal settings in `src/components/home/animation.ts`; the hanging lamp has its own motion behavior.

## Prototype behavior

- Login and account-creation links currently route to `/coming-soon`.
- The countdown starts from a fixed demo duration of 3 days, 18 hours, 3 minutes, and 33 seconds. It is not tied to a launch date or timezone.
- The waitlist form validates the email field in the browser and displays a temporary success state, but does not send or store the address.
- Social links and most Company/Support links are placeholders that route to `/coming-soon`. The contact link uses the placeholder address `hello@payzon.example`.
- The “Join 10,000+ already onboard” line and avatar images are illustrative social proof, not live signup data.

Connect these controls to real product routes and services before using them for sign-in, account creation, mailing lists, or customer support.

## Build and run in production

```bash
bun run build
bun run start
```

No environment variables are currently required by the frontend. Add documented variables to this file if a future API or authentication integration needs them.
