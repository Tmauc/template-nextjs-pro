# template-nextjs-pro

This repository is a reusable Next.js App Router starting point. It keeps the
architecture patterns from `tobari-web`, but every domain concept has been
replaced with generic `acme` placeholders so the project is safe to reuse.

## Purpose

Use this template when you want:

- locale-aware routing from day one
- a clean split between UI copy, structured content, and seed data
- production metadata, sitemap, robots, tests, linting, formatting, and CI
- a starting point that is opinionated about structure, but not about domain

## Architecture Rules

These patterns are intentional. Keep them unless you have a concrete reason not
to.

### 1. Root layout stays minimal

`app/layout.tsx` only defines `metadataBase` and returns `children`.

Why:

- `next-intl` expects the locale-aware application shell to live under
  `app/[locale]`
- locale-specific metadata, providers, and `<html lang dir>` belong in one
  place

### 2. Locale layout owns the shell

`app/[locale]/layout.tsx` is the real application shell. It handles:

- `NextIntlClientProvider`
- `generateStaticParams`
- `generateMetadata`
- locale validation and `setRequestLocale`
- `dir` support for future RTL locales
- the top bar, footer, and accessibility preference sync

### 3. i18n wiring is isolated

The `i18n/` directory has three distinct responsibilities:

- `routing.ts`: supported locales and prefix strategy
- `request.ts`: message loading
- `navigation.ts`: locale-aware `Link`, `redirect`, router helpers

If you add a locale:

1. update `i18n/routing.ts`
2. update `proxy.ts`
3. add `messages/<locale>.json`
4. add `content/<locale>/sections.json`
5. add metadata copy in `app/[locale]/layout.tsx`
6. extend locale labels in `components/TopBar.tsx` and `components/Footer.tsx`

### 4. Content and seed data are separate

The template keeps the same merge pattern as `tobari-web`.

- `content/<locale>/sections.json` stores locale-specific structured content
- `lib/data/sections.ts` stores locale-agnostic seeds and merges them with
  localized content
- `types/app.ts` owns domain types and the `resolve()` helper for
  `LocalizedString`

This matters because routes, visuals, and internal keys should stay stable even
when copy changes across locales.

### 5. Generic config stays in `lib/config.ts`

`lib/config.ts` replaces the Tobari-specific lore config. It is meant for UI
configuration with i18n key references:

- architecture pillars
- delivery stages
- page accents

Keep static visual/config logic there instead of scattering literals through
pages.

### 6. Metadata routes are first-class

The template includes:

- `app/opengraph-image.tsx`
- `app/sitemap.ts`
- `app/robots.ts`

Update them when you add real routes or change the public base URL contract.

### 7. Accessibility preferences are explicit

`components/Footer.tsx` exposes a simple accessibility dialog that persists a
decorative-effects preference in `localStorage` and broadcasts a custom event.

`components/AccessibilityPreferencesSync.tsx` applies that preference to the
document so CSS can react without coupling pages to the footer.

### 8. Quality gates are part of the template

Do not treat the tooling as optional.

- `pnpm check` runs lint, typecheck, unit tests, component tests, and Prettier
  checks
- `pnpm check:full` adds Playwright
- Husky + lint-staged run on commit
- GitHub Actions runs `pnpm check` and `pnpm build`

## Customization Order

When turning this into a real project, change things in this order:

1. Replace `acme` placeholders in metadata, copy, and docs.
2. Set `NEXT_PUBLIC_BASE_URL` in `.env.local`.
3. Update `messages/` and `content/` for your product.
4. Adjust routes and section seeds in `lib/data/sections.ts`.
5. Refresh the OG image, top bar branding, and footer copy.
6. Update Playwright expectations and any content-layer tests.

## Notes For Future Agents

- Prefer adding new structured content through `content/` + `lib/data/`.
- Keep locale-specific layout logic in `app/[locale]/layout.tsx`.
- If you add routes that should appear in search, update `app/sitemap.ts`.
- If you add a locale, keep the matcher in `proxy.ts` in sync.
- If you remove or rename the accessibility preference keys, update the unit and
  component tests in `tests/`.
