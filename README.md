# EduNest — Boarding Schools in India

A local, full-stack **Next.js 16 + PostgreSQL** directory of **100 boarding schools in India**, built with a strong focus on **SEO and AEO** (Answer Engine Optimization).

All fees are in **Indian Rupees (₹)**, curricula cover **CBSE, ICSE (CISCE), IB, Cambridge IGCSE, and State Boards**, and schools span **22 Indian states** (North, South, East, West, Central, and Northeast regions). All campus images are served **locally** from `public/images/` — no external Unsplash URLs, so images never break offline or due to hotlink limits.

## Quick Start

PostgreSQL database `boarding_schools` is already created and seeded. A production build is pre-rendered.

```bash
cd /home/ag/boarding-schools

# (Optional) Re-create and re-seed all 100 Indian schools in PostgreSQL
npm run seed

# Production mode (pre-renders all 100 detail pages)
npm run build
npm run start
# -> http://localhost:3000

# Or development mode
npm run dev
```

### Environment (`.env.local`)
```
DATABASE_URL=postgresql://ag@localhost:5432/boarding_schools
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```
Set `NEXT_PUBLIC_SITE_URL` to your real domain (e.g. `https://www.yourdomain.in`) before deploying for correct canonical URLs, sitemap, and structured data.

## Pages

1. **Home (`/`)**
   - Hero search (keyword + state) and popular board/city links
   - Live database stats and AEO "Quick answer" block
   - Featured boarding schools, 4-step "How it works", CBSE vs ICSE vs IB/Cambridge guide
   - Browse by state, quick category cards, **Top 10 highest-rated schools** ranking table
   - Parent guides (fees & budgeting, application documents, daily hostel life), NRI family testimonials, and FAQs

2. **Listing (`/schools`)**
   - Filters: keyword, state, region of India, curriculum/board (CBSE, ICSE, IB, Cambridge IGCSE, State Board), Co-ed/Boys/Girls, boarding style (Full/Weekly/Flexible), annual fee budget (under ₹5L, ₹5–10L, above ₹10L), min/max tuition in ₹, minimum star rating, scholarships/financial aid
   - Sorting: featured, rating, fees low→high, fees high→low, enrollment, name A–Z, newest
   - Views: card grid or comparison table (`?view=list`)
   - Compare up to 3 schools side by side (`?compare=slug1,slug2`)
   - Pagination, browse-by-state directory, and directory FAQs

3. **School Details (`/schools/[slug]`) — 100 static pages**
   - Local image gallery, table of contents, "At a glance" summary, full profile
   - Board pass rate, Class 12 average %, higher-studies placement, safety & satisfaction bars
   - Fee breakdown table in ₹ (tuition, hostel/boarding, registration fee) and state-average benchmarks
   - Interactive scholarship / fee-concession calculator
   - Curriculum, coaching programmes (JEE, NEET, CUET, NDA, etc.), languages, affiliations
   - Sports (cricket, kabaddi, hockey...), clubs, hostel facilities, contact details (+91 phone numbers), and OpenStreetMap embed

## SEO & AEO Features
- Unique `meta_title` and `meta_description` per school, canonical URLs, Open Graph (`en_IN`) and Twitter cards, `lang="en-IN"`
- JSON-LD structured data: `Organization`, `WebSite` (+ `SearchAction`), `BoardingSchool` (+ `PostalAddress` with `addressCountry: "IN"`, `AggregateRating`), `BreadcrumbList`, `FAQPage`, `ItemList`, and `WebPage` with `SpeakableSpecification`
- Direct answer blocks and FAQ sections phrased around real Indian parent queries
- `/sitemap.xml` (all 102 URLs) and `/robots.txt` (allows Google and AI crawlers like GPTBot, ClaudeBot, PerplexityBot)
- Local images in `public/images/` optimized via `next/image`, statically generated detail pages via `generateStaticParams`

## Note on Data & Rankings
School names, fees, ratings, and contact details are **mock demonstration data** (`.edu.example` domains). On-page and technical SEO/AEO best practices are implemented, but real-world #1 rankings also depend on domain authority, backlinks, original content, and search engine indexing.

## Lead generation & counsellor workflow (EduNest)

- **No direct school contact details are published** on profiles, cards, headers, footers, or JSON-LD. Phone numbers, emails, and websites remain only in PostgreSQL for internal reference.
- **"Talk to a Counsellor"** CTAs appear in the header, school cards, listing page, school profiles (buttons + modal), counselling landing page, and footer.
- **Dedicated landing page:** `/counselling` (SEO metadata, `ContactPage` + `Service` + `FAQPage` + `BreadcrumbList` schema).
- **Lead storage:** `POST /api/leads` validates submissions (name, 10–15 digit phone, optional valid email) and stores them in the PostgreSQL table `counselling_leads` (auto-created on first request). View leads with:
  ```bash
  psql "$DATABASE_URL" -c "SELECT * FROM counselling_leads ORDER BY created_at DESC LIMIT 20;"
  ```

## SEO architecture

- **Static SSG pages:** 100 school detail pages, 5 board landing pages (`/boarding-schools/cbse`, `/icse`, `/ib`, `/cambridge-igcse`, `/state-board`), and state landing pages (`/states/<state-slug>`).
- **Canonical + faceted indexing rules:** clean landing pages have self-referencing canonicals; filtered/sorted/search/comparison URLs (`/schools?...`) get `noindex, follow` and canonicalize to `/schools` so crawl budget is not wasted on thin duplicate combinations.
- **Structured data:** `Organization` (with counselling `contactPoint`, no public phone/email), `WebSite` + `SearchAction`, `BoardingSchool`, `CollectionPage`, `ContactPage`, `Service`, `ItemList`, `BreadcrumbList`, `FAQPage`, and `WebPage` (`SpeakableSpecification`).
- **Security & caching headers:** `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, immutable caching for `/images/*`, and `poweredByHeader: false` in `next.config.ts`.

## Starting after a system reboot

If PostgreSQL and the Next.js server are not running after a machine/container restart:
```bash
sudo mkdir -p /run/postgresql && sudo chown postgres:postgres /run/postgresql
sudo -u postgres /usr/bin/pg_ctl -D /var/lib/postgres/data -l /var/lib/postgres/pg.log -o "-p 5432 -k /run/postgresql" start
cd /home/ag/boarding-schools
npm run build
setsid /usr/bin/npx next start -p 3000 > /tmp/next-start.log 2>&1 < /dev/null &
```

Before deploying to a live domain:
1. Set `NEXT_PUBLIC_SITE_URL=https://yourdomain.com` in `.env.local` (rebuild so canonicals, sitemap, OG, and JSON-LD URLs match your domain).
2. Replace demonstration school data with verified school data and remove the demonstration notice if applicable.
3. Connect an email/CRM webhook to `/api/leads` if leads should also notify counsellors immediately.
4. Verify the domain in Google Search Console and Bing Webmaster Tools, submit `/sitemap.xml`, and monitor Core Web Vitals and crawl reports.

---

## Deploy to Vercel via GitHub

> **Important:** Vercel cannot connect to your local PostgreSQL (`localhost` or this machine's IP). You **must** use a hosted PostgreSQL database for Vercel. School photos and icons are local files inside `public/`, so they deploy automatically with the repo (no external image host or S3 setup needed).

### Step 1 — Push this project to GitHub
This folder is a Git repository with `.env*` and `.next` ignored, so secrets and build output are not committed.

```bash
cd /home/ag/boarding-schools
# Create an empty repository on github.com (do NOT add a README/license on GitHub), then:
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

### Step 2 — Create a hosted PostgreSQL database
Recommended options (free tiers available):
- **Vercel Postgres / Neon** (native in Vercel Storage tab — easiest, gives you a pooled connection string)
- **Supabase** (use the **Transaction pooler** connection string, typically port `6543`)
- **Neon directly** (use the `-pooler` hostname)

Copy the connection string, e.g. `postgresql://user:pass@host-pooler.neon.tech/dbname?sslmode=require`.
The app automatically enables SSL for hosted Postgres URLs (`src/lib/pg-config.ts`) and keeps `ssl: false` for `localhost`.

### Step 3 — Seed the hosted database (run once from your computer)
Seed the remote DB **before or right after** the first deploy (so static pages build with data):

```bash
cd /home/ag/boarding-schools
DATABASE_URL="postgresql://USER:PASSWORD@HOST/dbname?sslmode=require" npm run seed
```
This creates `schools` (100 demo schools — `DROP TABLE IF EXISTS schools` runs on seed, so back up first if you add real data later) and `counselling_leads` (created if missing, never dropped by seed).

### Step 4 — Import GitHub repo into Vercel
1. Go to [vercel.com/new](https://vercel.com/new) → **Import Git Repository** → pick your repo.
2. Vercel detects **Next.js** automatically (`npm run build` / `npm install`). Leave defaults.
3. Under **Environment Variables**, add for **Production** (and **Preview** if you use hosted DB there):
   - `DATABASE_URL` = your hosted Postgres pooled connection string
   - `NEXT_PUBLIC_SITE_URL` = `https://<your-project>.vercel.app` (or your custom domain `https://www.yourdomain.com`).  
     If omitted, EduNest automatically falls back to Vercel's `VERCEL_PROJECT_PRODUCTION_URL` / `VERCEL_URL`.
   - Optional: `PGPOOL_MAX=2` (default is already `2` on Vercel to protect DB connection limits).
4. Click **Deploy**.

### Step 5 — Custom domain & SEO (do this for production SEO)
1. In Vercel → **Settings → Domains**, add your domain (e.g. `www.edunest.in`) and update DNS records as Vercel instructs.
2. In Vercel → **Settings → Environment Variables**, set `NEXT_PUBLIC_SITE_URL=https://www.yourdomain.com` (Production) to that exact domain.
3. **Redeploy** (Deployments → ⋯ → Redeploy) so pre-rendered canonicals, OpenGraph URLs, JSON-LD, and `/sitemap.xml` use the real domain instead of the `.vercel.app` preview URL. If you have both `yourdomain.com` and `www.yourdomain.com`, add both in Domains and set **Redirect to** your primary domain in Vercel so there is one canonical host.
4. After deploy, open:
   - `https://yourdomain.com/sitemap.xml`
   - `https://yourdomain.com/robots.txt`
5. Submit `https://yourdomain.com/sitemap.xml` in **Google Search Console** and **Bing Webmaster Tools**.
6. (Recommended for production latency) In Vercel → **Settings → General → Function Region**, choose a region close to your Postgres database (e.g. `bom1` / Mumbai if your DB is in India, or match your DB provider's region). Keeping app functions and DB in the same region greatly speeds up `/schools` SSR and `/api/leads`.

### Leads in production
Counselling leads submitted on Vercel are saved into `counselling_leads` in your hosted PostgreSQL database. Check them via your DB provider's SQL editor:
```sql
SELECT id, parent_name, phone, email, school_name, city, student_class, budget, created_at
FROM counselling_leads
ORDER BY created_at DESC
LIMIT 50;
```
For email/WhatsApp/CRM notifications on each new lead, add a webhook call inside `src/app/api/leads/route.ts` after `pool.query(...)`.
