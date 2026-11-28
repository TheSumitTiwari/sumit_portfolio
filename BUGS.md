# Bug report — portfolio site

Audit date: 2026-11-28 · Next.js 14.2.5

Items marked ✅ were fixed as part of moving the content into `config/portfolio.js`.
Everything else is still open.

## High — broken features users will notice

| # | Where | Bug | Suggested fix |
|---|-------|-----|---------------|
| 1 | `app/contact/page.jsx` | ✅ Fixed. **Contact form does nothing.** No `onSubmit`/`action`, inputs have no `name`, and the button submits the form, so clicking "send message" reloads the page and loses what the visitor typed. | Add a submit handler (Formspree, EmailJS, Resend via a route handler, or a `mailto:` fallback), `name` attributes, `required`, and a success/error state. |
| 2 | `components/MobileNav.jsx` | ✅ Fixed. **Mobile menu stays open after tapping a link.** The Radix `Sheet` is uncontrolled and nothing closes it on navigation, so the menu covers the new page. | Wrap each link in `SheetClose asChild`, or control `open` and close it when `pathname` changes. |
| 3 | `app/page.jsx` | ✅ **"Download CV" button had no link.** Now reads `profile.cv` from the config. *Still to do: put your CV PDF in `/public` and set `cv`.* | — |
| 4 | `components/WorkSliderBtns.jsx` | ✅ Fixed. **Project slider arrows only work if you hit the icon itself.** `onClick` is on the `<svg>`, not the `<button>`, so clicks on the button padding do nothing. | Move `onClick` to the `<button>`, add `type="button"` and `aria-label`. |
| 5 | `app/projects/page.jsx` | ✅ Fixed. **Project tooltips are unstyled.** `Tooltip*` is imported straight from `@radix-ui/react-tooltip` instead of `@/components/ui/tooltip`, so the styling is lost. | Import from `@/components/ui/tooltip` (as the resume page does). |
| 6 | `app/projects/page.jsx` | ✅ **askQ "Documents" link pointed at `""`**, which reloads the current page. Empty links are now hidden. | — |
| 7 | `config/portfolio.js` (askQ) | **askQ description is a copy-paste of dataM's** ("desktop application for state government school management…"). Marked with a TODO in the config. | Write the real askQ description. |
| 8 | Home stats | ✅ **"12 Certifications Acquired" while only 11 are listed.** Now counted from the list automatically. | — |
| 9 | Home stats vs Resume | ✅ **Experience was stale and contradictory**: "2+ Years" on Home, "2.5+ Years" on Resume, actual ≈ 4.4 years. Both are now worked out from `profile.careerStart`, and pages refresh daily (`revalidate` in `app/layout.jsx`). | — |
| 10 | `package.json` | ✅ Fixed. **`next@14.2.5` has known security advisories** (`npm audit` marks it critical, e.g. cache poisoning GHSA-gp8f-8m3g-qvj9 and an image-optimizer DoS GHSA-g77x-44xx-532m). Transitive `cross-spawn`, `glob`, `brace-expansion` are flagged high. | Upgrade to the latest patched `14.2.x` (or move to 15/16), then `npm audit fix`. |

## Medium — wrong behaviour, invalid HTML, accessibility

| # | Where | Bug | Suggested fix |
|---|-------|-----|---------------|
| 11 | `components/Nav.jsx`, `MobileNav.jsx` | ✅ Fixed. `${active && "text-accent …"}` adds a literal **`false` class** to every inactive link. | `${active ? "text-accent border-b-2 border-accent" : ""}` |
| 12 | `components/Header.jsx`, `app/projects/page.jsx` | ✅ Fixed. **Buttons inside links** (`<Link><Button/></Link>`, `<Link><TooltipTrigger/></Link>`) create `<button>` inside `<a>`, which is invalid HTML and confuses keyboard and screen-reader users. | Use `<Button asChild><Link/></Button>` and `TooltipTrigger asChild`. |
| 13 | `components/PageTransition.jsx`, `StairTransition.jsx` | ✅ Fixed. **Exit animations never run.** `AnimatePresence`'s direct child is a plain `<div>` with no `exit` prop, so the stairs' `exit` variant is never used. `StairTransition` also draws a second full-screen fade overlay on top of the one in `PageTransition`. | Make the keyed child a `motion.div` with `exit`; delete the duplicate overlay. |
| 14 | All pages | ✅ Fixed. **Content is hidden for 2–2.4 s on every page** (`delay: 2.4` fades), on top of a 1.4 s overlay. Slow to first view, and hurts LCP/SEO. | Cut the delays to about 0.3–0.6 s. |
| 15 | `app/contact/page.jsx` | ✅ Fixed. `motion.section initial={{}}`: there's no starting opacity, so the fade-in does nothing on this page. | `initial={{ opacity: 0 }}` |
| 16 | `app/contact/page.jsx` | ✅ Fixed. **Invalid input types**: `type="firstname"`, `"lastname"`, `"phone"`. | `text`, `text`, `tel`; add `autoComplete`. |
| 17 | `app/projects/page.jsx` | ✅ Fixed. `<Image>` has no `alt` (lint warning) and no `sizes` with `fill`, so full-width images are downloaded. | `alt={project.title}` and `sizes="(min-width:1200px) 50vw, 100vw"`. |
| 18 | `app/projects/page.jsx` | ✅ Fixed. `<ul>` contains `<span>` children (invalid list markup). The `category` and `role` fields are never shown; the "project category" comment sits over the title. | Use `<li>`s, or a `<p>`. Show category and role, or remove them. |
| 19 | `app/resume/Resume.jsx` | ✅ Fixed. `ScrollArea` has no height, so it never scrolls. Cards are fixed at `h-[184px]`, so long titles get clipped. | Give it `h-[400px]` (as intended), or drop it; use `min-h`. |
| 20 | `app/resume/Resume.jsx` | ✅ Fixed. Education description is `""`, which still renders an empty `<p>` and leaves a 30 px gap. | Render the `<p>` only when there is text. |
| 21 | Header / pages | ✅ Fixed. **Two `<h1>`s per page**: the logo "Sumit." is an `<h1>` in the header, and every page has its own. | Make the logo a `<span>`/`<div>`. |
| 22 | Icon-only controls | No accessible names on the menu trigger, slider arrows, certificate arrow links or project icon links. *(Social icons ✅ now have `aria-label`.)* | Add `aria-label`s. |
| 23 | External links | ✅ Fixed. Certificate, GitHub and document links open in the same tab and take the visitor off your site. The mailto social link uses `target="_blank"`, which opens a blank tab. | `target="_blank" rel="noopener noreferrer"` for external links; no `target` for `mailto:`. |
| 24 | `app/contact/page.jsx` | ✅ Fixed. The email shown on the contact page isn't clickable. | Wrap it in `mailto:`. |

## Low — typos, dead code, polish

| # | Where | Bug |
|---|-------|-----|
| 25 | `app/certificates/page.jsx` | ✅ Fixed. `loading-none` typo (should be `leading-none`), so the class has no effect. |
| 26 | `app/resume/Resume.jsx` | ✅ Fixed. `item-center` typo (should be `items-center`) on the About rows. Skills heading is `text-4xl` while the others are `text-3xl`. |
| 27 | `app/projects/page.jsx` | ✅ Fixed. WorkSliderBtns styles: `xl:justify-none` isn't a Tailwind class; `hover:bg-accent` equals `bg-accent`, so there's no hover feedback (use `hover:bg-accent-hover`). `group-hover` on the title has no `group` parent. |
| 28 | `components/Photo.jsx` | ✅ Fixed. SVG `xmlns="https://…"` (should be `http://www.w3.org/2000/svg`); circle is `w-[500px]` × `h-[506px]` at xl. |
| 29 | Unused imports | ✅ Fixed. `layout.jsx`: `Hedvig_Letters_Sans`, `Variable`. `projects`: `delay`, `React`. `Stairs.jsx`: `animate`. `MobileNav.jsx`: non-existent `CIMenuFries`. `contact`: the whole `Select` set, which adds bundle weight. |
| 30 | `app/layout.jsx` | ✅ Fixed. Loads 8 JetBrains Mono weights (100–800); only about 3 are used. CSS variable is misspelled `--font-jetbarinsMono` (works only because it's spelled the same wrong way everywhere). |
| 31 | `public/` | ✅ Fixed. `assets/Profile.png` (5.7 MB) is unused, and so are `next.svg` and `vercel.svg`. `3d_Profile.png` is 932 KB but served at `quality={100}`. |
| 32 | `.eslintrc.json` | ✅ Fixed. `react/no-unescaped-eslint/quotes`, `avoidEscape` and `allowTemplateLiterals` aren't ESLint rules (ignored only because they're set to off). |
| 33 | SEO | Default Next.js favicon; no Open Graph/Twitter metadata, `sitemap` or `robots`; description is just "Sumit Tiwari Portfolio". |
| 34 | `components/Stats.jsx` | ✅ Fixed. CountUp renders an empty `<span>` on the server, so no numbers appear without JS or to crawlers. |
| 35 | Content | ✅ Fixed. Some certificate links use `http://` (ude.my, coursera). "Advance ML" should be "Advanced ML". README is a single line. |


## Still open (needs your input)

- **#3** Put your CV PDF in `/public` and set `profile.cv` in the config.
- **#7** Replace the askQ description in `config/portfolio.js` (still a copy of dataM's).
- **#10** `next` upgraded to the latest 14.x; remaining `npm audit` items may need `npm audit fix --force` (major bumps).
- **#33** Added OG/Twitter metadata, a better description and `robots.txt`. A custom favicon and `sitemap` (needs the production URL) are not done.
- **#30** The font CSS variable keeps its misspelled name on purpose; weights trimmed to 400–800.
- **#35** The README is still one line.
