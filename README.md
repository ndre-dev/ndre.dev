# ndre.dev

Andre's personal site. A static Next.js site in two languages:

- English at `/`, with a page per small tool at `/<tool>`
- Brazilian Portuguese at `/pt-br` and `/pt-br/<tool>`

## Run it

1. `npm install`
2. `npm run dev`
3. Open http://localhost:3000

## Change the content

Copy, links and projects live in `lib/site.ts`. The small tools live in `lib/tools.ts`. Each piece of copy has an English (`en`) and a Portuguese (`pt`) version.

- To change page copy, edit both languages in `copy`.
- To show LinkedIn, set `linkedin` to the profile URL.
- Each tool has a `search` title and description in `lib/tools.ts`, for search engines and shared links.
- Tool pictures are WebP, at twice their drawn size. To convert one: `cwebp -q 90 -sharp_yuv -metadata icc in.png -o public/tools/name.webp`.
- To change the work section, edit `work` in `copy`. Words between asterisks stand out. The code sample link is `sample`.
- To change the email address, edit `email`. The page, the footer, the share image and the search data all use it.
- To add a project, add an entry to `projects`. Give the note in both languages. Project names do not change.
- To add a tool, add an entry to `tools` and its screenshot to `public/tools/`. A tool can also have a silent demo video, which plays in place of the screenshot. The tool gets its own page, share image and sitemap entry.

## Files

| What                                                  | Where                                                   |
| ----------------------------------------------------- | ------------------------------------------------------- |
| Home page (shared by both languages)                  | `lib/home.tsx`                                          |
| Tool pages                                            | `lib/tool-page.tsx`                                     |
| Routes: English and Portuguese                        | `app/(en)/`, `app/(pt)/pt-br/`                          |
| Fonts, metadata, structured data for search engines   | `lib/root.tsx`                                          |
| 404 page                                              | `app/global-not-found.tsx`                              |
| Colours, themes, type, lists, intro, hover            | `app/globals.css`                                       |
| The full stop that moves to links                     | `lib/full-stop.tsx`                                     |
| Tab icon, home screen icon, web app manifest          | `app/icon.svg`, `app/apple-icon.tsx`, `app/manifest.ts` |
| Share images, one per page and language               | `lib/og.tsx`                                            |
| Fonts for the generated images (OFL licence included) | `assets/fonts/`                                         |
| Dobrigado logo                                        | `public/dobrigado/`                                     |
| Tool screenshots                                      | `public/tools/`                                         |
| Security and caching headers                          | `public/_headers`                                       |

The first visit follows the device's light or dark setting. Without JavaScript the page is dark. The button in the top bar switches themes, and the browser remembers the choice. `lib/theme.ts` and `lib/theme-toggle.tsx` hold the theme code.

## Design

The site is related to the Dobrigado site but does not share its design system.

- Colour: dark mode is a soft black `#171717` with off-white `#f3f3f3`. Light mode is white with black `#0a0a0a`. Both use one aqua `#a3d6d3`, the same as Dobrigado. The background is flat. On white, the aqua is too pale to read (1.6:1), so use `--aqua` for the big full stop only. Use `--accent` (`#27696a` on white) for small full stops, text, underlines and focus rings.
- Places to change a colour: `app/globals.css` (page), `lib/theme.ts` (browser bar, manifest), `lib/mark.tsx` (share images), `app/icon.svg` (icons).
- Name: "andre." fills the page from edge to edge. `--fit` in `app/globals.css` is the width of the word in em. If the word, font or letter spacing changes, measure it again.
- Full stop: round. The one after the name never moves. A small one marks the link a visitor points at or tabs to. It comes out of the pointer and goes back into it. When a link opens another page of this site, it moves to that page's heading. To include a link, add `data-stop` to it and put a `<Stop />` inside. The Dobrigado panel has none, because its logo already ends in a full stop. With reduced motion or no JavaScript, it does not move.
- Tab icon: "a." on a black tile, or on a white tile when the device is in dark mode. The home screen icon is made from the same file.
- Text sizes: five, set as `--text-*` in `app/globals.css`. Use one of them for new text. Only the big names and the install command have their own sizes.
- Corners: 16px on the Dobrigado panel, 12px on the command box.
- Work: a short paragraph, not a list. Rows are only for things a visitor can open.
- Lists: projects and tools use the same row: name, then note. An arrow marks a link: `↗` leaves the site, `→` stays on it.

## Dobrigado logo

The logo files `dobrigado-logo-ink.svg` and `dobrigado-logo-white.svg` are copies. The masters are in a separate brand repository. The panel is always the opposite colour of the page, so dark mode shows the ink file and light mode shows the white one. Do not recolour or retype the logo.

Browsers cache the logo files for a week, so give a changed logo a new file name.

## Headers

`public/_headers` sets security headers for every page, and a one-year cache for build files in `/_next/static/`.

The Content Security Policy allows scripts only from this site and from Cloudflare Web Analytics. If you add a script or font from another site, add its address to the policy, or the browser blocks it.

## Analytics

Visitor numbers come from Cloudflare Web Analytics. It uses no cookies, so the site needs no consent banner. The sitemap is at `/sitemap.xml`.

## Deploy

The site runs on Cloudflare Workers as static files.

Every merge to `main` deploys the site. GitHub blocks a merge until the pull request's Cloudflare build passes, and it blocks direct pushes. Cloudflare Workers Builds runs `npm run build`, then `npx wrangler deploy`. Build logs are on the `ndre-dev` Worker's Deployments tab in the Cloudflare dashboard.

To deploy by hand:

1. Run `npx wrangler whoami` and check it shows the account in `wrangler.jsonc`.
2. Run `npm run deploy`.

The build writes the site to `out/`. `wrangler.jsonc` points Cloudflare at that folder.
