# Salil Rajkarnikar: portfolio site

Next.js (App Router, TypeScript) + Tailwind CSS 4 + Sanity (editor at `/studio`).
Contact enquiries are emailed with Resend. Nothing personal is stored in Sanity.

## 1. Run it (works straight away)

```bash
npm install
cp .env.example .env.local
npm run dev        # http://localhost:3000
```

With no Sanity keys the site shows the built-in sample content from `src/lib/seed.ts`, so you can see everything immediately.

## 2. Connect Sanity (so you can edit from a portal)

1. Create a project at <https://www.sanity.io/manage> (free plan is fine). Copy the **Project ID**.
2. Put it in `.env.local` as `NEXT_PUBLIC_SANITY_PROJECT_ID` (dataset stays `production`).
3. In Sanity manage > **API > CORS origins**, add `http://localhost:3000` and your live site URL (tick "Allow credentials"). This is what lets `/studio` log in.
4. Run `npm run dev` and open <http://localhost:3000/studio>. Log in.
5. Fill the Studio with the current copy in one go: create an **Editor** token (manage > API > Tokens), put it in `.env.local` as `SANITY_API_WRITE_TOKEN`, then run `npm run seed`. It only creates documents that don't exist yet, so it never overwrites your edits. (`npm run seed -- --dry` shows what it would create.)

What you can edit in the Studio: site settings (email, hero, About, stats, titles), Services, Steps, Who it's for, Sound familiar cards, Fix list, FAQ, and **Recent work**.

**Recent work** stays hidden until you publish at least one item. Each item takes a screenshot (and optional phone screenshot), a link, and an "Allow live preview" switch. Many sites refuse to be shown inside another page, so visitors always get the screenshot plus a "Visit site" link as a fallback.

Icons and the little illustrations (service previews, phone mock-ups) are picked from a list in the Studio, because they are drawn in code.

### Refresh the site when you publish (optional but recommended)

The site re-checks Sanity every 60 seconds on its own. To make changes appear instantly, add a webhook in Sanity manage > **API > Webhooks**:

- URL: `https://YOUR-SITE/api/revalidate?secret=YOUR_SECRET`
- Trigger on: create, update, delete. Method: POST.
- Set the same `YOUR_SECRET` as `SANITY_REVALIDATE_SECRET` in your hosting environment.

## 3. Contact form email

1. Create a free account at <https://resend.com>, add and verify your sending domain, and create an API key.
2. Set `RESEND_API_KEY`, `CONTACT_TO_EMAIL` and `CONTACT_FROM_EMAIL` (an address on your verified domain).
3. Optional but recommended: add a free [Cloudflare Turnstile](https://www.cloudflare.com/products/turnstile/) widget and set `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY`.

Built-in protection: a hidden honeypot field, input limits, and a basic rate limit. If `RESEND_API_KEY` is missing in production, the form tells visitors to email you directly instead of pretending it worked.

## 4. Deploy on Netlify

1. Push this folder to a GitHub repository.
2. In Netlify: **Add new site > Import from Git**. The build command (`npm run build`) is in `netlify.toml`; Netlify detects Next.js by itself.
3. Add the environment variables from `.env.example` under **Site configuration > Environment variables**. Set `NEXT_PUBLIC_SITE_URL` to the final address.
4. Use the generated `*.netlify.app` address to check everything first. Only move your real domain across when you are happy.
5. Domain: serve one address as the main one (for example the `.com`) and redirect the other to it. Netlify handles HTTPS automatically.

## 5. Before it goes public (please read)

- **Priestacy font licence.** The handwritten name in the header uses *Priestacy*, which is free for **personal use only**. A business website is commercial use, so buy the commercial/web licence from the author, or replace it. The font files are in `public/fonts/` and wired up in `src/app/globals.css`.
- **Privacy notice.** The contact form collects names and email addresses, so add a short privacy notice (who you are, why you collect the data, how long you keep it, how to ask for deletion). Clients in the UK and EU expect this. Have it checked by someone qualified before launch.
- **Analytics.** None is installed. If you add some, use a cookie-free tool (Plausible or Umami) to avoid needing a cookie banner.
- **Claims.** The "98 / <2s / 100 / 0" numbers in the fix-list band are editable in the Studio. Run Lighthouse on the live site and make sure they are true.
- **Sample business names** in the phone mock-ups (The Corner House, The Copper Fox, Wren & Co., Fold Studio) are invented examples. The prices shown in the studio mock-up are sample content.

## Project map

```
src/app/page.tsx          the page, in section order
src/components/           one file per section
src/lib/seed.ts           built-in sample content (also the fallback)
src/lib/content.ts        loads content from Sanity (60s cache)
sanity/schemaTypes/       the Studio's content types
src/app/api/contact       enquiry form endpoint
src/app/api/revalidate    webhook endpoint for instant refresh
src/app/globals.css       design styles, palette and fonts
```

Palette: Oxblood `#35181F`, Blush `#F3E8E3`, Ivory `#FAF6F1`, Wine `#8C2B42`, Gold `#A8843F`.
Fonts: Space Grotesk (headings), Inter (body), JetBrains Mono (labels), Montserrat (menu and buttons), Priestacy (name). All except Priestacy are self-hosted from npm, so no requests go to Google Fonts.
