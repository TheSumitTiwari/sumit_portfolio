# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev     # dev server on http://localhost:3000
npm run build   # production build (also runs lint)
npm run lint    # next lint (eslint-config-next, core-web-vitals)
npm start       # serve the production build
```

There is no test suite. Verify changes with `npm run build`, then check the affected pages in the browser.

Deployed on Vercel. The Node.js version comes from the Vercel project settings, because the repo doesn't pin one with `engines` or `.nvmrc`. Locally the project has been built on Node 20.

## Architecture

Personal portfolio built with Next.js 14 App Router in plain JavaScript (JSX). It uses Tailwind, shadcn-style Radix wrappers in `components/ui/`, framer-motion and Swiper. The `@/*` path alias maps to the repo root (`jsconfig.json`).

### Content lives in one config file

Everything shown on the site (profile, nav links, socials, stats, experience, education, skills, certificates, projects, SEO metadata) is in **`config/portfolio.js`**. Don't hardcode content in pages or components; add a field to the config and read it from there.

- **Icons are referenced by string name** (e.g. `icon: "react"`). `lib/icons.js` maps names to `react-icons` components and exports `<Icon name=…/>`. A new skill or social icon must be imported and added to that map.
- **Derived values live in `lib/portfolio.js`:**
  - `itemNumber(i)` gives the "01", "02" labels; there is no `num` field in the data.
  - `experienceYears()` is computed from `profile.careerStart` ("YYYY-MM").
  - `getStats()` resolves stats entries with `auto: "experienceYears" | "certificatesCount"`.
  - `getAboutInfo()` builds the About-tab rows from `profile` plus `about.extraInfo`.
- Empty-string links (e.g. a project's `documents`, `profile.cv`) are treated as "hide this".

### Server vs client split for time-based values

Date-derived values must be computed in **server components** and passed down as props, otherwise the client re-computes them and causes hydration mismatches. That is why:
- `app/page.jsx` (server) calls `getStats()` and passes `stats` to the client `components/Stats.jsx`.
- `app/resume/page.jsx` is a thin server wrapper that passes `aboutInfo` to the client `app/resume/Resume.jsx`.
- `app/layout.jsx` exports `revalidate = 86400`, so the static pages regenerate daily and experience years stay current without a redeploy.

The other pages (`certificates`, `projects`, `contact`) are `"use client"` and import the config directly.

### Layout and page transitions

`app/layout.jsx` renders `Header` (desktop `Nav` plus the `MobileNav` sheet), `StairTransition` and `PageTransition`, keyed on `usePathname()`. Pages fade their content in with a framer-motion `delay` of about 2.4s so it appears after the transition overlay. Keep that timing in mind when adding a page.

`Nav` hides entries marked `hideOnDesktop` in `config.navigation`, because the header has its own "Contact Me" button.

### Styling

Tailwind theme (`tailwind.config.js`):
- Colors: `primary` `#1c1c22` (background) and `accent` `#00ff99` / `accent-hover`.
- Custom breakpoints: `sm` 640, `md` 768, `lg` 960, `xl` 1200. `xl` is the main desktop breakpoint.
- Font: JetBrains Mono via the CSS variable `--font-jetbarinsMono`. The misspelling is intentional and must stay consistent.

`app/globals.css` defines the `.h1`/`.h2`/`.h3` and `.text-outline` helpers.

## Known issues

`BUGS.md` is an audit of open bugs with suggested fixes; check it before changing affected areas, and update it when you fix an item. The most significant open items are:
- the contact form has no submit handler;
- the mobile menu doesn't close on navigation;
- `next@14.2.5` has security advisories and needs an upgrade.
