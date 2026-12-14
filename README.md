# Ing Vanly

Personal portfolio, blog, and shadcn component registry.

A single Next.js app with a workspaces-style home page, project and experience
sections, an MDX blog, and a registry of reusable UI components.

## Stack

- Next.js 16 (App Router)
- React 19 and TypeScript
- Tailwind CSS v4 and shadcn/ui
- MDX for content
- pnpm

## Getting started

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

The site runs at http://localhost:3000.

Set `NEXT_PUBLIC_APP_URL` in `.env.local` to the URL you use locally or in
production. Optional integrations (analytics, GitHub stars, Discord feedback,
Cloudflare R2 uploads) are documented inline in `.env.example`; the site works
without them.

## Scripts

```bash
pnpm dev            # development server
pnpm build          # production build
pnpm start          # serve the production build
pnpm test           # vitest
pnpm lint           # eslint
pnpm check-types    # tsc --noEmit
pnpm format:write   # prettier
```

`pnpm build` regenerates the component registry first, which requires
[Bun](https://bun.sh). The development server does not.

## Content

Pages live in `src/app`, shared UI in `src/components`, and feature modules in
`src/features`. Portfolio data is in `src/features/portfolio/data`, and blog and
component docs are MDX files under `src/features/doc/content`.

## Deployment

The app deploys to Vercel as-is. Set the environment variables from
`.env.example` in the project settings and point `NEXT_PUBLIC_APP_URL` at the
production domain.

## License

MIT. See [LICENSE](./LICENSE).
