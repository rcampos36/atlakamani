# Atlakamani Surf Resort

Bilingual website for Atlakamani, a small surf hotel in Playa Las Flores, El Salvador.
Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion. Every page is static.

## Commands

| Command             | What it does                      |
| ------------------- | --------------------------------- |
| `npm install`       | Install dependencies              |
| `npm run dev`       | Development server on port 3000   |
| `npm run build`     | Production build                  |
| `npm start`         | Serve the production build        |
| `npm run lint`      | ESLint                            |
| `npm run typecheck` | Route types and TypeScript check  |

## Where to edit

| To change                                  | Edit                                       |
| ------------------------------------------ | ------------------------------------------ |
| Phone, address, links, hero video          | `src/content/site.ts`                      |
| Rooms, rates, beds                         | `src/content/rooms.ts`                     |
| Services, prices, meal times, breakfasts   | `src/content/services.ts`                  |
| Guest reviews                              | `src/content/reviews.ts`                   |
| Photos, alt text, captions, gallery order  | `src/content/images.ts`                    |
| All other Spanish and English text         | `src/content/dictionary/es.ts` and `en.ts` |
| Privacy policy and terms                   | `src/content/legal.ts`                     |
| Colors, type scale, shared styles          | `src/app/globals.css`                      |
| Page addresses in each language            | `src/lib/i18n.ts`                          |

A few sentences in the dictionaries repeat a price for search engines and directions
(room rates, $12 boards, $120 transfer). Search for `$` there after changing a rate.

## Structure

- `src/app/(es)` and `src/app/(en)/en`: one short file per route. Each language has its own
  root layout, so `<html lang>` is correct without middleware.
- `src/components/pages`: page compositions, shared by both languages.
- `src/components/sections`, `gallery`, `reservation`, `layout`, `motion`, `ui`: building blocks.
- `public/images`: photographs by subject, plus `branding` and `og` (share previews).

## Reservations

There is no booking engine. The inquiry form builds a WhatsApp message in the visitor's
browser and opens it to the resort's number. Nothing is stored or sent anywhere else.

## Deploying to Vercel

1. In Vercel choose Add New > Project, import the repository and deploy. No settings need to change.
2. Check the site on the `.vercel.app` address Vercel gives it.
3. In the Vercel project open Settings > Domains and add `atlakamani.com` and `www.atlakamani.com`.
   Keep `atlakamani.com` as the main one and let `www` redirect to it.
4. The domain is registered at GoDaddy, where it forwards to the previous Netlify site. Remove that
   forwarding, then add the DNS records Vercel shows. Leave any MX or TXT records alone.
5. When the new site answers at `https://atlakamani.com`, submit `/sitemap.xml` in Google Search Console.

If the final address is a different one, set `NEXT_PUBLIC_SITE_URL` in Vercel and deploy again.
Canonical links, hreflang, the sitemap and share previews all use it.

## Replacing or adding photos

One photo did not come from the resort: the aerial view in the homepage hero. It is
["Punta Mango (DJI 0927 (1))"](https://commons.wikimedia.org/wiki/File:Punta_Mango_(DJI_0927_(1)).jpg)
by Casa Presidencial El Salvador, released under CC0 (free for commercial use, no credit required).
The hero uses a wide and a portrait version, both set in `heroPhoto`. Two more crops of the same
photo, `shore` and `paddlingOut`, appear on the inner pages. None of them is in the gallery, whose
text says every picture there is of Atlakamani and its beach.

All photos share one warm color grade, so a new one may need its tones adjusted to match.

Put the file in the matching `public/images` folder and register it in `src/content/images.ts`.
Use originals at least 2400px wide for full-width sections. The current files come from the
previous website, where the largest is 1500 × 1000.
