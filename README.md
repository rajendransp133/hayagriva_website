# Hayagriva International School — website

Next.js 15 (App Router) + Tailwind v4 + Supabase (content, admin login, picture storage, enquiries).
Live address: **https://hayagrivainternationalschool.com** (hosted on Vercel).

## Run on this computer
```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # production build check
```
Without Supabase keys the site runs on the starter content in `src/lib/seed-data.ts`.

## Environment variables
| Name | Where | What |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | `.env.local` + Vercel | Supabase → Project settings → API |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | `.env.local` + Vercel | Publishable (anon) key |
| `NEXT_PUBLIC_SITE_URL` | `.env.local` + Vercel | `https://hayagrivainternationalschool.com` (canonical URLs, sitemap, link previews) |
| `NEXT_PUBLIC_GA_ID` | Vercel (optional) | Google Analytics 4 measurement ID `G-XXXXXXX`; GA stays off without it |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Vercel (optional) | Search Console "HTML tag" code (only the `content` value) |
| `SUPABASE_SERVICE_ROLE_KEY` | `.env.local` **only** | For `npm run seed`. **Never add it to Vercel.** |

## Deploy (Vercel)
1. Push this folder to a GitHub repository → Vercel → **Add New Project** → import it (root directory = `website` if the repo holds the whole `hayagriva` folder). Framework preset: Next.js.
2. Add the environment variables above (Production + Preview) → Deploy.
3. **Domains** (Project → Settings → Domains): add `hayagrivainternationalschool.com` and `www.hayagrivainternationalschool.com`; set **www → redirect (308) to the apex**.
   At the domain registrar's DNS:
   - `A` record, host `@` → `76.76.21.21`
   - `CNAME` record, host `www` → `cname.vercel-dns.com`
   (Use the exact values Vercel shows if they differ.) HTTPS is issued automatically.
4. **Supabase** → Authentication → URL Configuration: Site URL = `https://hayagrivainternationalschool.com`, add it to Redirect URLs. In SQL editor run `supabase/schema.sql` once (safe to re-run), incl. `alter table public.settings add column if not exists admission_year text;`.
5. Vercel → Project → **Analytics** → Enable (Web Analytics, no cookie banner needed).

## After going live (SEO)
1. **Google Search Console** → Add property → *Domain* `hayagrivainternationalschool.com` (verify with the DNS TXT record) — or *URL prefix* with the HTML tag in `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`. Then **Sitemaps → submit `sitemap.xml`** and use *URL inspection → Request indexing* for the home and admissions pages.
2. **Google Business Profile** (biggest local win): create/claim "Hayagriva International School", category *School* / *CBSE school*, same address and phone as the website (+91 81226 23546), website link, photos of the campus. Add the admission office as its own listing only if it has its own signboard.
   - Primary category **"CBSE school"**, extra categories *School*, *English medium school*, *Kindergarten*, *Primary school*. Description should say "English-medium CBSE school in Kaikurichi, Pudukkottai, LKG to Grade VIII".
   - Hours 9:00 a.m. – 3:30 p.m., add a post for every notice/event, upload new campus photos monthly.
   - **Reviews**: ask every enrolled family for a Google review and reply to each one. Reviews + distance decide who shows in "school near me" / "schools in Pudukkottai" map results.
   - After it is live, paste its share link in **/admin → Settings → School pages elsewhere** (one link per line, with Facebook / Instagram / YouTube links). These go into the site's structured data as `sameAs`. First run in Supabase SQL Editor: `alter table public.settings add column if not exists social_links text;`
3. **Bing Webmaster Tools** → import from Search Console.
3a. **Same name, address and phone everywhere** (citations): Justdial, Sulekha, Edustoke, Yellow Slate, Facebook page, Instagram, YouTube channel, and the CBSE SARAS page once affiliated. Each should link to https://hayagrivainternationalschool.com. Local news (Dinamalar / Dinathanthi Pudukkottai edition) mentioning the website also helps.
4. **Google Analytics 4** → create a property → web stream for the domain → copy `G-…` into Vercel → redeploy. Sent enquiries are reported as `generate_lead` events.
5. Check link previews: paste the URL in WhatsApp; or https://www.opengraph.xyz.
6. Check structured data: https://search.google.com/test/rich-results and https://validator.schema.org.

## Where things live
- Facts: `src/lib/site.ts` · starter content: `src/lib/seed-data.ts` · Supabase reads: `src/lib/data.ts`
- SEO: `src/lib/seo.ts` (per-page canonical + Open Graph/Twitter), `src/app/layout.tsx` (site defaults, verification, analytics), `src/app/(site)/layout.tsx` (School JSON-LD), `src/app/sitemap.ts`, `src/app/robots.ts`, link-preview picture `public/og/hayagriva-og.jpg` (replaceable in `/admin/images`)
- Security headers / caching: `next.config.ts`
- Admin: `/admin` (Supabase email + password; only emails in the `admins` table)
