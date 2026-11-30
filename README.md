[![CI](https://github.com/Jc-hammond/portfolio-website/actions/workflows/ci.yml/badge.svg)](https://github.com/Jc-hammond/portfolio-website/actions/workflows/ci.yml)

# Connor Hammond - iOS Developer Portfolio

A dark-themed, single-page portfolio for Connor Hammond, an iOS developer building production apps with SwiftUI, React Native and AI-assisted workflows. The site is built with Next.js (App Router), TypeScript and Tailwind CSS. Its copy lives in JSON files that you can edit through Tina CMS. It is deployed on Netlify.

## What's on the site

The home page (`app/page.tsx`) is made of these sections, in order:

- **Hero**: intro and calls to action
- **Stats band**: headline metrics
- **Featured apps**: showcase of shipped apps (currently Rewire, ROSE, Muunifi and LBH Skincare), with problem / approach / result details
- **Process**: development workflow and methodology
- **Tech stack**: tools and technologies
- **About**
- **Testimonials & contributions**
- **Career timeline**
- **Contact** and footer

The site also serves two static support pages for the Zombie Forge iOS game:

- `/zombiforge/support`
- `/zombiforge/privacy`

These are plain HTML route handlers in `app/zombiforge/`.

## Tech stack

- **Framework**: Next.js 14 (App Router) with React 18
- **Language**: TypeScript
- **Styling**: Tailwind CSS (custom colors in `tailwind.config.ts`)
- **Animation**: Framer Motion
- **Theming**: next-themes (dark by default)
- **Content**: Tina CMS, backed by JSON files in `content/`
- **Hosting**: Netlify (`@netlify/plugin-nextjs`)

## Content editing

All section copy and data live in `content/*.json`. Components import these files directly:

| File | Used for |
| --- | --- |
| `content/apps.json` | Featured apps |
| `content/jobs.json` | Career timeline |
| `content/page-content.json` | Section headings and copy |
| `content/settings.json` | Site-wide settings (name, links, etc.) |
| `content/stats.json` | Stats band |
| `content/process.json` | Process section |
| `content/tech-stack.json` | Tech stack |
| `content/testimonials.json` | Testimonials & contributions |

The Tina schema is defined in `.tina/config.ts`. You can edit the JSON by hand, or through the Tina admin UI. To use the admin UI, run `npm run dev` and open `/admin/index.html`. Uploaded media goes in `public/uploads/`.

Tina Cloud credentials (`NEXT_PUBLIC_TINA_CLIENT_ID`, `TINA_TOKEN`) are read from environment variables. You don't need them for local development.

## Local development

You need Node.js 22 (see `.nvmrc`).

```bash
npm ci          # install dependencies from the lockfile
npm run dev     # start Tina CMS + Next.js dev server at http://localhost:3000
```

Other scripts:

```bash
npm run build            # production build (next build)
npm run build:with-tina  # build the Tina admin locally, then next build
npm run start            # serve the production build
```

## Deployment

The site deploys on Netlify using `netlify.toml`:

- Build command: `npm run build`
- Publish directory: `.next`
- Plugin: `@netlify/plugin-nextjs`

## Continuous integration

`.github/workflows/ci.yml` runs on pushes to the default branch and on pull requests. It installs dependencies with `npm ci`, then runs a TypeScript type check (`tsc --noEmit`) and `npm run build`.

## Project structure

```
app/
  layout.tsx            root layout, metadata, theme provider
  page.tsx              home page composed of section components
  globals.css           global styles
  zombiforge/           static support and privacy pages
components/             one component per page section
content/                JSON content edited via Tina CMS
.tina/                  Tina CMS schema and generated client
public/uploads/         images and resume
netlify.toml            Netlify build config
```

## License

The code is source-available for reference only. All rights reserved. See [LICENSE](LICENSE).
