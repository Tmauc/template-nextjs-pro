# template-nextjs-pro

`template-nextjs-pro` is a reusable, production-ready Next.js 16 App Router
starter.

It ships with a small generic `acme` application so you can verify routing,
metadata, localization, testing, and automation immediately, then replace the
placeholder content with your own.

## Stack

- Next.js 16 App Router
- React 19
- TypeScript strict mode
- Tailwind CSS v4
- next-intl v4
- GSAP and Three.js included in the stack
- Node 26 and pnpm 12, with hardened installs (see below)
- ESLint flat config
- Prettier
- Vitest + Testing Library + jsdom
- Playwright
- Husky + lint-staged
- GitHub Actions CI

## Quick Start

```bash
pnpm install
cp .env.local.example .env.local
pnpm dev
```

Default local URL: `http://localhost:3000`

## Hardened installs

- Node version: `.nvmrc` (local and CI); `engines.node` gives Vercel the major version.
- pnpm is pinned in `devEngines.packageManager` and `packageManager` (Vercel only reads the
  latter, with `ENABLE_EXPERIMENTAL_COREPACK=1` set in the project). Install it with
  `npm install -g pnpm@12.22.0` (Node 26 no longer ships corepack). `npm install` is refused.
- `pnpm-workspace.yaml`: no version younger than 7 days is installed, install scripts run only
  for packages listed in `allowBuilds`, exotic sub-dependencies and trust downgrades are refused.
- Urgent security fix: add `package@version` under `minimumReleaseAgeExclude` in the PR that
  bumps it, with the date to remove the line.
- CI actions are pinned to a commit SHA; Dependabot waits 7 days before proposing an update
  (security updates are not delayed).

The template starts with two locales:

- `en` as the default locale
- `fr` as the secondary locale

The locale prefix strategy is `as-needed`, so:

- `/about` serves English
- `/fr/about` serves French

## What The Template Includes

- minimal `app/layout.tsx` and locale-aware `app/[locale]/layout.tsx`
- locale routing via `next-intl` with `proxy.ts`
- localized messages in `messages/`
- localized structured content in `content/`
- a seed + merge data layer in `lib/data/sections.ts`
- generic domain types in `types/app.ts`
- a fixed top bar with locale switching
- a footer with an accessibility preference dialog
- production metadata, sitemap, robots, and OG image routes
- unit, component, and end-to-end tests
- linting, formatting, git hooks, and CI

## Project Structure

```text
template-nextjs-pro/
├── app/
│   ├── [locale]/
│   │   ├── about/page.tsx
│   │   ├── features/page.tsx
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── globals.css
│   ├── icon.svg
│   ├── layout.tsx
│   ├── opengraph-image.tsx
│   ├── robots.ts
│   └── sitemap.ts
├── components/
│   ├── AccessibilityPreferencesSync.tsx
│   ├── Footer.tsx
│   └── TopBar.tsx
├── content/
│   ├── en/sections.json
│   └── fr/sections.json
├── i18n/
│   ├── navigation.ts
│   ├── request.ts
│   └── routing.ts
├── lib/
│   ├── accessibility.ts
│   ├── config.ts
│   └── data/sections.ts
├── messages/
│   ├── en.json
│   └── fr.json
├── tests/
│   ├── components/Footer.test.tsx
│   ├── e2e/locale-switching.spec.ts
│   └── unit/
│       └── lib/
├── types/app.ts
├── proxy.ts
└── package.json
```

## Core Patterns

### Locale-first layout

The root layout is intentionally minimal. The real shell lives in
`app/[locale]/layout.tsx`, where the locale is validated, request state is set,
messages are provided, metadata is generated, and RTL support is prepared.

### Content layer

The template keeps a strict split between:

- stable seed data in `lib/data/sections.ts`
- locale-specific content in `content/<locale>/sections.json`

This makes it easy to add locales without rewriting route structure or visual
configuration.

### Generic config layer

`lib/config.ts` holds UI configuration with i18n key references, replacing the
Tobari-specific lore config pattern with a generic equivalent.

### Production metadata

The template includes:

- localized metadata in `app/[locale]/layout.tsx`
- an OG image route in `app/opengraph-image.tsx`
- a localized sitemap in `app/sitemap.ts`
- a `robots.txt` route in `app/robots.ts`

## Scripts

- `pnpm dev`: start the development server
- `pnpm build`: create a production build
- `pnpm start`: run the production build
- `pnpm lint`: run ESLint
- `pnpm lint:fix`: fix ESLint issues
- `pnpm typecheck`: run TypeScript without emitting
- `pnpm format`: format the repo with Prettier
- `pnpm format:check`: verify formatting
- `pnpm test`: run Vitest in watch mode
- `pnpm test:unit`: run unit tests
- `pnpm test:components`: run component tests
- `pnpm test:coverage`: run coverage
- `pnpm test:e2e`: run Playwright
- `pnpm test:e2e:headed`: run Playwright headed
- `pnpm test:e2e:ui`: run Playwright UI mode
- `pnpm test:e2e:install`: install Playwright browsers
- `pnpm check`: lint + typecheck + unit tests + component tests + format check
- `pnpm check:full`: `check` plus Playwright

## Customization Checklist

Replace the placeholder project in roughly this order:

1. Search for `Acme` and `acme` across the repo.
2. Update `NEXT_PUBLIC_BASE_URL` in `.env.local`.
3. Replace the copy in `messages/` and `content/`.
4. Update route seeds in `lib/data/sections.ts`.
5. Refresh the metadata copy in `app/[locale]/layout.tsx`.
6. Replace the OG image markup in `app/opengraph-image.tsx`.
7. Update the locale labels in `components/TopBar.tsx` and `components/Footer.tsx`
   if you add more locales.
8. Adjust tests to match your new content and route structure.

## Adding A Locale

To add a third locale, update all of the following:

1. `i18n/routing.ts`
2. `proxy.ts`
3. `messages/<locale>.json`
4. `content/<locale>/sections.json`
5. metadata copy in `app/[locale]/layout.tsx`
6. locale labels in `components/TopBar.tsx`
7. locale labels in `components/Footer.tsx`

## Environment

The template expects:

- `NEXT_PUBLIC_BASE_URL` for canonical URLs, sitemap, robots, and metadata
- optionally `PLAYWRIGHT_BASE_URL` if you want Playwright to target an existing
  server

See `.env.local.example`.
