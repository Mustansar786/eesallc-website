# EESA Information Technology LLC — Corporate Website

Production website for [EESA Information Technology LLC](https://eesallc.com), built as a static Next.js export for AWS Amplify Hosting.

The previous public site was a Namecheap parked-domain page. This repository is a clean-slate frontend: there is no legacy application code to preserve.

## Stack

- Next.js App Router + TypeScript + Tailwind CSS
- Static export (`output: "export"`) for Amplify Hosting
- Framer Motion, GSAP + ScrollTrigger, Lenis, Lucide

## Why static export

AWS Amplify Hosting can serve a fully static site with HTTPS, CDN caching, and simple Git-based deploys. This project does not need a Node server at request time:

- All routes are known at build time, including `/services/[slug]/` via `generateStaticParams()`.
- The contact form validates in the browser and hands the enquiry to WhatsApp (or an optional endpoint).
- `sitemap.xml` and `robots.txt` are generated into the `out/` directory.

`next.config.ts` sets:

- `output: "export"`
- `images: { unoptimized: true }`
- `trailingSlash: true`
- `cacheComponents: false` and `partialPrefetching: false` (not supported with static export)

## Local development

```bash
npm ci
npm run dev
```

Production build:

```bash
npm run build
```

The static site is written to `out/`. Preview it with any static file server, for example:

```bash
npx serve out
```

## Deploy to AWS Amplify Hosting

### Option A — Git connection (recommended)

1. Push this repository to the Git provider Amplify will use.
2. In the AWS Amplify console, create a new app and connect the repository.
3. Amplify should detect `amplify.yml`. Confirm:
   - Build command: `npm run build`
   - Output directory: `out`
4. Save and deploy. Subsequent pushes to the connected branch rebuild automatically.

### Option B — Drag-and-drop `out/` zip

1. Run `npm ci && npm run build` locally.
2. Zip the **contents** of `out/` (not the parent folder).
3. In Amplify Hosting, choose deploy without a Git provider and upload the zip.

`amplify.yml` runs `npm ci`, `npm run build`, publishes `out`, and caches `node_modules` and `.next/cache`.

## DNS and HTTPS checklist for eesallc.com

Current observed state at project start:

- `https://www.eesallc.com/` served a Namecheap parked page.
- `http://eesallc.com` forwarded through Namecheap URL Forward to `https://www.eesallc.com/`.
- Bare `https://eesallc.com` failed TLS.

Before cutover:

1. **Do not delete MX, TXT, or other email DNS records.** Changing website hosting must not interrupt mail.
2. In Namecheap, turn off URL Forward / parking for the apex and `www` once Amplify is ready to receive traffic.
3. In Amplify Hosting, add the custom domains `eesallc.com` and `www.eesallc.com`.
4. Create the DNS records Amplify provides (typically CNAME/ALIAS or ANAME for `www`, and apex records as instructed by Amplify/Route 53).
5. Wait for Amplify to issue certificates for both apex and `www`.
6. Verify:
   - `https://eesallc.com/` loads the new site
   - `https://www.eesallc.com/` loads or redirects cleanly
   - HTTP redirects to HTTPS
   - Existing email still sends and receives

If apex HTTPS is still failing after Amplify is connected, the usual cause is leftover Namecheap forwarding or missing apex DNS — not the Next.js build.

## Contact configuration

Edit `src/config/site.ts`.

### Company email

Official addresses:

```ts
export const COMPANY_EMAIL = "info@eesallc.com";
export const SUPPORT_EMAIL = "support@eesallc.com";
```

General inquiries go to `info@eesallc.com`. Technical support goes to `support@eesallc.com`.

### Optional form backend

The contact form works without a server: it validates, shows a summary, and can open a prefilled email to `info@eesallc.com` or WhatsApp with the enquiry.

To also POST the enquiry JSON to an API or SES-backed endpoint, set:

```bash
NEXT_PUBLIC_CONTACT_ENDPOINT=https://your-endpoint.example/enquiry
```

The payload includes full name, company name, email, phone, service, and project description.

Phone and WhatsApp are already configured:

- Phone: `+971 50 548 3855` (`tel:+971505483855`)
- WhatsApp: `https://wa.me/971505483855`

## Content rules

- No fabricated client logos, metrics, awards, or case studies.
- Homepage solution showcases are labelled as illustrative concept blueprints.
- Technology names are listed as platforms EESA builds with, not as clients.

## Brand

The inline `EesaLogo` component recreates the official overlapping-square mark:

- Obsidian `#0b0b0c` on light surfaces, `#ffffff` on dark surfaces
- Translucent logo red `#E8423E` at 82% opacity, so the overlap lens shows the left square through
- Wordmark tracking `0.16em`

On dark surfaces the wordmark switches to `#ffffff` with a `#E8423E` accent dot. Favicon: `src/app/icon.svg`. Social card: `public/og-image.png`. Typography is Inter Tight.
