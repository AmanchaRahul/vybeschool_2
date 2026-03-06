# VybeSchool – Main Site

VybeSchool is India's AI learning platform where users can learn AI in their own language (Telugu, Hindi, English) through recordings, live classes, and 1:1 mentorship. Built with Next.js App Router, React 19, and Tailwind CSS.

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| Runtime | Node.js 18+ |
| UI Library | React 19 |
| Styling | Tailwind CSS v4 |
| Component Primitives | Radix UI (shadcn/ui) |
| Icons | lucide-react |
| Fonts | Inter + JetBrains Mono (Google Fonts) |
| Package Manager | pnpm |

## Getting Started

1. Install [Node.js 18+](https://nodejs.org) and [pnpm](https://pnpm.io).
2. Install dependencies:
   ```bash
   pnpm install
   ```
3. Start the dev server:
   ```bash
   pnpm dev
   ```
4. Open [http://localhost:3000](http://localhost:3000)

### Other scripts
```bash
pnpm build   # Production build
pnpm start   # Start production server
pnpm lint    # Lint
```

## Repository Layout

```
app/
  layout.tsx              — Root layout (fonts, GlobalNavigation)
  globals.css             — App-level CSS (Tailwind imports, animations)
  page.tsx                — Home page (all 7 sections)
  hire-mentor/
    page.tsx              — Hire a Mentor 3-step wizard
components/
  GlobalNavigation.tsx    — Fixed navbar with hide-on-scroll, mobile menu
  theme-provider.tsx      — next-themes wrapper
  ui/                     — shadcn/ui Radix-based primitives
hooks/
  use-mobile.ts
  use-toast.ts
lib/
  utils.ts                — cn() helper (clsx + tailwind-merge)
public/
  Maneesh.jpg             — Founder photo
  veerla-anjudeep-professional.jpg — Founder photo
  WHAT IS VYBESCHOOL VIDEO.mp4 — Hero section video
styles/
  globals.css             — CSS variable tokens (shadcn theme)
```

## Routes

| Route | File | Description |
|---|---|---|
| `/` | `app/page.tsx` | Full homepage with all sections |
| `/hire-mentor` | `app/hire-mentor/page.tsx` | 3-step mentor booking wizard |

## Homepage Sections (`app/page.tsx`)

1. **Hero** — Headline (Learn AI in Telugu/Hindi/English), intro video, two CTAs: *Start Learning AI* (→ Learn AI For Free section) and *Hire a Mentor* (→ `/hire-mentor`)
2. **1:1 Mentorship** — 3-step flow: Choose Outcome → Pick Time → Learn Live. CTA links to `/hire-mentor`
3. **Customized AI Learning** — Animated search bar cycling through AI build examples + two-column outcome list. WhatsApp CTA.
4. **Learn AI For Free** — 3 cards: YouTube (`@Vybeschool`), Instagram (`@lumi.ai_`), Discord
5. **Social Proof** — Testimonial carousel (desktop 4-up grid + mobile horizontal scroll), 8 learner quotes
6. **AI Bootcamps** — 3 bootcamp cards (Vibe Coding, AI Engineering, Gen AI Filmmaking) — all marked **Coming Soon**
7. **Footer** — Founders (Maneesh Bommakanti & Anjudeep Veerla), Quick Links, Get In Touch (WhatsApp, YouTube, Instagram), metrics (50k+ community, 200+ mentored)

## Hire a Mentor Page (`app/hire-mentor/page.tsx`)

A 3-step wizard:
- **Step 1 — Choose Outcome**: Select from 10 outcome-based skill pills (e.g. "Build AI tools with ChatGPT", "Automate boring work with AI") or type a custom one. Select preferred language (English / Telugu / Hindi).
- **Step 2 — Pick Duration**: 30 min ($19), 1 hour ($29), 2 hours ($49), or custom. Shows session summary.
- **Step 3 — Confirm Match**: Simulates mentor matching (~1.8s delay) from 3 mock mentors, shows mentor card with session details and a Google Meet link.

> **Note:** Mentor data and Meet links are currently mocked. Replace `MOCK_MENTORS` and `findBestMentor` in `app/hire-mentor/page.tsx` with a real backend/API when ready.

## Navbar (`components/GlobalNavigation.tsx`)

Fixed top navbar with auto-hide on scroll down. Links:
- HOME → `/`
- LEARN AI → `/#mentorship`
- 1:1 GUIDANCE → `/#customized-learning`
- ABOUT → `/#footer`
- **HIRE A MENTOR** (CTA) → `/hire-mentor`

Mobile: full-screen overlay menu with hamburger toggle.

## Design System

- **Style**: Neo-brutalist — thick black borders (`border-4 border-black`), hard offset shadows (`shadow-[6px_6px_0_0_#000]`), heavy typography (`font-black`), rounded corners
- **Primary palette**: `#FFD700` gold (backgrounds), `#4285F4` blue, `#FF4757` red, `#2ECC71` green, `#9B59B6` purple, `#000` black
- **Scroll animations**: `IntersectionObserver` toggles `.animate-in` / `.scroll-section` classes for fade-up entrance effects

## Social Links

| Platform | Handle / Link |
|---|---|
| YouTube | [@Vybeschool](https://www.youtube.com/@Vybeschool) |
| Instagram | [@lumi.ai_](https://www.instagram.com/lumi.ai_/?hl=en) |
| Discord | [discord.gg/ZrsTvPGa](https://discord.gg/ZrsTvPGa) |
| WhatsApp | [+91 63019 62520](https://wa.me/916301962520) |

## Assets
- Place images/videos under public/ and reference as /file.ext
- Large videos (e.g., /Bootcamp Video.mp4) are used on landing pages.

## Accessibility & SEO
- Provide meaningful alt text.
- External links use target="_blank" and rel="noopener noreferrer".
- Interactive elements include aria-label/title where appropriate.

## Known Issues
- npm install peer dependency conflict (React 19 vs vaul@0.9.9). Workaround:
  npm install --legacy-peer-deps
- PowerShell uses ';' for chaining commands instead of '&&'.

## Development Tips
- Reuse components from components/ui/ and Radix primitives.
- Keep components small, readable; avoid deep nesting.
- Use TypeScript annotations for component props and exported APIs.
- Prefer Next Image for future optimization if adding many images.

## Adding a New Page
- Create app/your-page/page.tsx exporting a default component.
- Add assets to public/ and reference via /your-asset.png.
- Use components/ui/ elements where possible.

## Environment Variables
- None required currently. Add .env.local for any future secrets and document here.

## Deployment
- Recommended: Vercel.
- Ensure npm run build succeeds. Public assets are automatically served via CDN.

## Ownership
- Marketing pages: app/*
- Shared UI: components/ui/*
- Imagery and videos: public/*

Welcome to VybeSchool! Ship confidently, keep pages fast, and preserve the bold, accessible visual style.
