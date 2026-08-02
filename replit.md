# MOTSB2B — B2B Lead Generation Website

A premium, conversion-focused B2B commercial acquisition website for MOTSB2B (powered by MOTM Technologies). Converts high-intent B2B searches into qualified consultations, pipeline assessments, and sales opportunities for Indian manufacturers, industrial companies, and B2B tech firms.

## Run & Operate

- `pnpm --filter @workspace/motsb2b run dev` — run the website (port set by workflow)
- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React 18 + Vite + Tailwind CSS v4 + Framer Motion + Wouter (routing)
- Fonts: Figtree (display/headlines) + Urbanist (body) — loaded via Google Fonts
- Palette: Navy #142E47, Teal #0B7C86 (accent), Blue #1F5E99, White/Light Grey backgrounds
- Lead capture: POST https://studio.b2botix.ai/api/leads — PROJECT_ID in `artifacts/motsb2b/src/config/site.ts`
- SEO: react-helmet-async, Organization + LocalBusiness JSON-LD, robots.txt, sitemap.xml

## Where things live

- `artifacts/motsb2b/src/pages/` — one file per route (Home, About, Services, Industries, Projects, Contact, Insights, InsightPost)
- `artifacts/motsb2b/src/components/layout/` — Navbar, Footer, Layout, AnnouncementBar
- `artifacts/motsb2b/src/components/sections/` — reusable section components, Quiz
- `artifacts/motsb2b/src/components/ui/consultation-modal.tsx` — lead capture modal (primary CTA)
- `artifacts/motsb2b/src/data/` — all content in typed data files (company.ts, posts.ts, images.ts)
- `artifacts/motsb2b/src/config/site.ts` — PROJECT_ID constant
- `artifacts/motsb2b/src/hooks/use-submit-lead.ts` — lead API hook
- `artifacts/motsb2b/src/data/images.ts` — central image registry (swap fallback → real image in one line)
- `image-manifest.json` — 8 image slots with generation prompts, paths, and dimensions

## Architecture decisions

- Light theme throughout — white/near-white backgrounds, #1F2933 dark ink text, Teal CTA accent only
- All colors as CSS custom properties in `src/index.css` (Tailwind v4 theme tokens) — zero hardcoded hex in components
- One card treatment site-wide: editorial bordered cards (1px border, subtle shadow)
- Lead capture is real fetch() to external endpoint — no simulated success states anywhere
- Blog/Insights posts array uses exact load-bearing field names (slug, title, excerpt, date, category, readTime, image) for automated pipeline compatibility
- Image slots: hero-level images use editorial fallback panels (icon + teal bg) until real files exist at `public/images/<id>.png`

## Product

- **Home**: Hero, Pain Points, Services Overview, How It Works (8 steps), Differentiators, Industries, Case Studies, Pipeline Assessment Quiz, Insights Preview, Footer CTA
- **About**: Mission, Approach, Differentiators, Qualification Framework, Stats, Closing CTA
- **Services**: Detailed section per service (B2B Lead Gen, Appointment Setting, ABM, Sales Outsourcing, Market Research, Digital Visibility)
- **Industries**: 12 industry sections with applications, buyer roles, sales triggers, outreach approach
- **Projects**: 3 anonymised case studies (EPC, Precision Manufacturing, Automation), Capabilities showcase
- **Contact**: Full B2B contact form (all fields), address block
- **Insights**: Blog listing + single-post template with 3 real on-topic articles

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

- Do NOT invent clients, metrics, testimonials, revenue figures, or conversion rates — omit silently if unavailable
- Phone and email are not available — do not add them to the Contact page
- The `posts` array field names are load-bearing for an automated pipeline — do not rename slug/title/excerpt/date
- To add a real image: drop the file at `public/images/<id>.png` and the registry in `src/data/images.ts` will pick it up automatically

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
- image-manifest.json at project root contains 8 prompts ready for image generation
