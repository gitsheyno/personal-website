# AGENTS.md

This file applies to the whole repository. It records durable project conventions
for Codex and other contributors. Follow the user's current task when it changes
a convention here.

## Project map

This is a Next.js 16 App Router portfolio using React 19, strict TypeScript,
Tailwind CSS 3, and npm. The contact form uses a Resend server action.

Start with the files relevant to the task:

- `app/layout.tsx`: shared document, site chrome, global metadata, and global JSON-LD.
- `app/(home)/page.tsx` and `app/(home)/layout.tsx`: homepage content and SEO.
- `app/about/page.tsx` and `app/about/layout.tsx`: About content and SEO.
- `app/artifacts/`: listing, project detail, and architecture routes.
- `features/recommendations/`: LinkedIn fetch, validation, types, and cards.
- `config/profile.ts`: identity and contact details.
- `config/site.ts`: shared site metadata and URLs.
- `app/globals.css` and `tailwind.config.mjs`: global styles.

## Routes and SEO

- Keep `app/layout.tsx` for shared `html`/`body` structure, global chrome, and
  site-wide metadata. Put each route's title, description, canonical, social
  metadata, and route-specific JSON-LD in its `layout.tsx`. Keep page content in
  `page.tsx` rather than a route-sized view component.
- The route groups `(home)`, `(listing)`, and `(overview)` do not appear in URLs.
  The artifact listing and project overview use groups so their SEO does not
  leak into nested artifact routes. `app/artifacts/layout.tsx` shares the header
  and main wrapper.
- Use Next.js `metadata` or `generateMetadata` for head tags. Dynamic artifact
  layouts derive metadata from `features/portfolio/portfolio.data.ts`. Keep
  JSON-LD data in layouts and escape it with `lib/json-ld.ts`.
- Home and About fetch LinkedIn recommendations in their pages. Do not force
  a rendering mode in the layouts or on the fetch without a specific request.
  Verify the resulting mode in the production build. Do not add review stars
  or rating structured data for colleague recommendations.
- When changing a public route, canonical URL, or Open Graph image, check its
  layout, `app/sitemap.ts`, `app/robots.ts`, and `config/site.ts` as applicable.
  Never invent public project demo or source links.

## Feature ownership

Keep content, types, and feature-only components under `features/<feature>/`.
Use `index.ts` for public feature exports, relative imports within a feature,
and the `@/` alias for shared imports. Keep low-level controls in
`components/ui`, cross-feature composition in `components/shared`, and global
visual chrome in `components/layout`. Do not add catch-all root `data/`,
`types/`, or `actions/` directories.

Use a container/view split for interactive sections when it clarifies state
and presentation. Do not force it on a static page. Derive personal details
from `config/profile.ts` rather than copying them across features.

## Recommendations

- `features/recommendations/recommendations.api.ts` is server-only and reads
  `LINKEDIN_ACCESS_TOKEN`. Treat the response as `unknown` until its runtime
  guard validates the paging, elements, and snapshot fields.
- Map only visible snapshots with valid dates, preserving the API order. The
  homepage shows the first three; About shows the full visible list. Keep
  preview links and About anchors based on the same stable IDs.
- The current fetch returns an empty list on missing credentials or API
  failure, and the recommendation sections then hide. Preserve a usable page
  when the provider is unavailable. Never expose the token or raw provider
  responses to the browser or logs.

## TypeScript, React, and content

- Preserve strict types. Avoid `any`, unsafe assertions, and duplicated domain
  types. Keep domain interfaces beside the owning feature.
- Use Server Components by default. Add `"use client"` only for state, effects,
  browser APIs, or client event handlers. Keep secrets and service clients in
  server-only modules.
- Use stable IDs as React keys. Preserve semantic HTML, keyboard behavior,
  focus states, `aria-*` labels, reduced-motion support, and descriptive alt
  text. New-tab links need `rel="noopener noreferrer"`.
- Change static content in its owning feature data file, not view markup.
  For portfolio entries, edit `features/portfolio/portfolio.data.ts` and
  update `portfolio.types.ts` when adding a closed category. Use lowercase
  kebab-case IDs. Use `e-commerce` for shops and `package` for libraries.
  Add a filter only when projects use it; remove empty filters.
- Private projects use `links: {}` and say they are private or internal in the
  title. Verify public links before adding them. Keep technology names
  consistent: TypeScript, Node.js, Express.js, Next.js, and React.

## Styles and assets

- Preserve the restrained dark visual language unless a redesign is requested.
  Reuse `PageSection`, `SectionHeader`, and existing UI primitives. Use `cn`
  from `lib/utils.ts` for complex conditional classes. Do not assemble
  Tailwind class names from partial strings.
- Add new top-level source directories containing Tailwind classes to
  `tailwind.config.mjs` content globs. Do not add a second Tailwind or PostCSS
  config.
- Put assets in `public/` and use root-relative paths. Prefer optimized WebP
  for photographic cards and SVG for light abstract covers. Use `next/image`
  with truthful dimensions, `sizes`, and an allowed quality from
  `next.config.mjs`. Check usage rights for third-party images and verify new
  assets render before deleting superseded files.

## Secrets, dependencies, and verification

- Never print, commit, or expose API keys. Keep `.env` and `.env*.local`
  ignored; `.env.example` contains names and safe placeholders only. Never
  prefix a secret with `NEXT_PUBLIC_`.
- Resend uses `API_KEY` in `features/contact/actions/send-email.ts`. LinkedIn
  uses `LINKEDIN_ACCESS_TOKEN` in its server-only feature module. If a
  variable changes, update code, `.env.example`, deployment setup, and docs
  together. Do not expose provider errors or tokens through server actions.
- Material contact endpoint changes must include server-side input validation,
  abuse protection or rate limiting, and generic user-facing errors. Treat a
  credential flagged by secret scanning as compromised and rotate it.
- Use npm and keep `package.json` and `package-lock.json` synchronized.
  Review resolved lockfile versions after installs. Avoid unnecessary
  dependencies and do not use `npm audit fix --force` or unreviewed major
  upgrades.
- For small data, copy, or typed edits, run `npm run typecheck`,
  `npm run lint`, and `git diff --check`. Inspect the affected UI or asset
  after layout, style, responsive, or image changes.
- Run `npm run build` before deployment and after routing, Next.js config,
  dependency, server/client boundary, metadata, or build-pipeline changes.
  If Turbopack is blocked by the sandbox, use
  `npm run build -- --webpack` and report that fallback. Do not mask real
  application errors as sandbox failures. There is no automated test suite;
  report only checks actually run.

## Working tree and handoff

Inspect `git status` before editing and preserve unrelated changes. Keep
edits scoped, remove obsolete imports and empty directories, and do not reset,
rewrite history, force-push, or commit unless requested. At handoff, summarize
behavior changes, meaningful files, checks run, and remaining risks.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
