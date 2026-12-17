# Aarma landing page

The public introduction page for Aarma, with download links.
**Next.js 16 (App Router) + TypeScript, exported as a static site**: `npm run build`
writes plain HTML/CSS/JS to `out/`, which any static host can serve.

## Run it
```bash
npm install
npm run dev        # http://localhost:3000, live reload
npm run build      # static site in out/
npm run typecheck
```
Preview the built site: `npx serve out` (or `python -m http.server -d out`).

## Settings
| Setting | Where | What |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | host environment, or `.env.local` (copy `.env.example`) | The real domain. Used for canonical links, sitemap, robots and share previews. **Set it before launch.** |
| `NEXT_PUBLIC_ALLOW_INDEXING` | host environment | Leave unset to keep search engines out (every page gets `noindex`, no sitemap in `robots.txt`). Set to `true` once the real domain is live. |
| `APP_STORE_URL`, `GOOGLE_PLAY_URL` | `lib/site.ts` | Store links. While empty, buttons say "Coming soon". |

## Files
| Path | What it is |
|---|---|
| `app/layout.tsx` | Fonts, SEO metadata, loading animation |
| `app/page.tsx` | The page, FAQ and structured data (JSON-LD) |
| `app/globals.css` | Design tokens and all styles |
| `app/privacy`, `app/terms`, `app/not-found.tsx` | Placeholder pages and 404 |
| `app/sitemap.ts`, `app/robots.ts`, `app/manifest.ts` | Generated `sitemap.xml`, `robots.txt`, web manifest |
| `app/icon.svg`, `app/favicon.ico`, `app/apple-icon.png`, `public/icon-*.png` | Icons (transparent shield; the iPhone icon is a red tile because iOS fills transparency with black) |
| `app/opengraph-image.png`, `app/twitter-image.png` | Share preview (1200×630) |
| `app/fonts/` | Inter 400–700 from the app, cut down to Latin characters, with its licence |
| `components/` | Header/footer, drawn phone screens, and the interactive parts (loader, Try-it demo, type picker, privacy switches, scroll reveal) |

## SEO included
Title and description, canonical URL, Open Graph and Twitter cards with image,
`robots.txt`, `sitemap.xml`, web manifest, theme colour, structured data
(MobileApplication, WebSite, FAQPage), one `<h1>` and semantic sections,
placeholder pages marked `noindex`.

## Design rules
- Colours, type and radii come from the app's design system
  (`mobile/lib/theme/atlas_theme.dart`); they are the CSS variables at the top
  of `app/globals.css`. Add no new colours.
- The phone screens (`components/Phones.tsx`) are drawn to match the real app.
  **When the app's screens change, update them here too.** Names, the place and
  the phone number on them are made up.
- Every animation stops for visitors who turn on "reduce motion".

## Before launch
| To do | Where |
|---|---|
| Set `NEXT_PUBLIC_SITE_URL` to the domain | host environment |
| Set `NEXT_PUBLIC_ALLOW_INDEXING=true` so search engines can list the site | host environment |
| Store links | `lib/site.ts` |
| Pricing question in the FAQ, once confirmed | `app/page.tsx`, `FAQS` |
| Contact link in the footer | `components/Chrome.tsx`, footer comment |
| Real privacy policy and terms; then remove their `noindex` and add them to `app/sitemap.ts` | `app/privacy`, `app/terms` |

## Hosting
Render: push this repo, then **New > Blueprint** (uses `render.yaml`), or
**New > Static Site** with build command `npm ci && npm run build` and publish
directory `out`.
