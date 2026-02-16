# Lab — Personal Design & Code Laboratory

A personal site for design and code experiments, built as a Next.js project with an integrated shadcn component registry.

## Stack

- **Framework**: Next.js 16 (App Router, RSC, Turbopack)
- **Language**: TypeScript (strict)
- **Styling**: Tailwind CSS v4, CSS custom properties, OKLCH colors
- **Components**: shadcn/ui (New York style, neutral base)
- **Content**: MDX via next-mdx-remote, file-based with meta.json
- **Syntax highlighting**: shiki (dual-theme: github-light/github-dark)
- **Package manager**: pnpm

## Project Structure

```
src/
  app/
    (site)/          ← route group with shared Header/Footer layout
      experiments/   ← experiment index + [slug] detail (tabbed: Experience/Notes/Code)
      writing/       ← articles index + [slug] detail
      tag/[tag]/     ← cross-type tag filter
      registry/      ← browseable component registry page
    api/registry/    ← registry API endpoint
  components/
    ui/              ← shadcn components (do not edit directly)
    site/            ← site-level: Header, Footer, ContentCard, ContentFilter, MdxRenderer, ThemeToggle
    experiments/     ← per-experiment components (directory per slug)
  content/
    experiments/     ← each has meta.json + notes.mdx
    writing/         ← each has meta.json + content.mdx
  lib/
    content.ts       ← getAllContent, getContentBySlug, getContentByTag, getAllTags, getFeaturedContent
    registry.ts      ← getRegistryItems, getRegistrySource
    types.ts         ← ContentMeta, ContentType, ContentStatus
    utils.ts         ← cn() helper
registry/
  new-york/          ← registry component source files (shadcn build reads from here)
public/r/            ← generated registry JSON (output of `pnpm registry:build`)
```

## Key Commands

- `pnpm dev` — start dev server
- `pnpm build` — production build
- `pnpm registry:build` — rebuild shadcn registry (outputs to public/r/)
- `pnpm lint` — run ESLint

## Content System

Content lives in `src/content/{experiments,writing}/{slug}/`. Each piece has:
- `meta.json` — typed as `ContentMeta` (title, description, date, type, tags, status, featured, optional experienceUrl/relatedSlugs)
- `notes.mdx` (experiments) or `content.mdx` (writing) — MDX body

Content utilities in `src/lib/content.ts` read from the filesystem at build time. All dynamic routes use `generateStaticParams` for static generation.

## Registry

Custom shadcn registry defined in `registry.json` at project root. Components go in `registry/new-york/{component-name}/`. Run `pnpm registry:build` after adding/modifying registry components — this generates installable JSON in `public/r/`.

The `/registry` page reads from `registry.json` and renders live previews + syntax-highlighted source for each component.

## Conventions

- Fonts: Geist Sans (body), Geist Mono (code, metadata, tags, UI labels)
- Layout widths: `--content-width: 720px` (articles), `--wide-width: 1200px` (experiments, registry, indexes)
- Dark mode: class strategy on `<html>`, persisted to localStorage, defaults to system preference
- Tags are clickable and link to `/tag/{tag}`
- Experiments with `experienceUrl` in meta link to that page from the Experience tab
