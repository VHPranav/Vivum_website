# Handoff: Sandra's 16 Dec review ("Final Design, Usability and Acceptance Review")

Source email: `/Users/pranav/Downloads/VIVUM Website Updates  Final Design, Usability and Acceptance Review.pdf` (Sandra Kordić, 16 Dec). Read it first. Its four attached screenshots were not in the PDF.

## Project basics

- Repo: `/Users/pranav/Nextstep/Outrift/vivum`, Next.js 16.3.6 (App Router, `[lang]` routes, Turbopack), React 19, Tailwind 4, GSAP/Lenis. Read `AGENTS.md` and `node_modules/next/dist/docs/` before writing Next code: this Next version has breaking changes.
- Work branch: **`feat/homepage-area-cards`** (pushed). Last commit `f1691c8`. `main` is what Vercel deploys (`https://vivum-website-rho.vercel.app`, review mode, noindex). Merge only when the user asks.
- Dev server: the user usually runs one on **http://localhost:3000**. Do not start a second one (`next dev` refuses).
- Checks before every commit: `npx tsc --noEmit`, `npx eslint src`, `node --test scripts/enquiry-delivery.test.mjs`. Verify in a browser at 1440, 1024 and 375 px; check no horizontal overflow (`document.documentElement.scrollWidth > innerWidth`).
- Commit/push only when the user asks. End commit messages with the user's attribution line.

### Content and Sanity (important)

- Copy lives in `src/content/en/*.ts`, but **Sanity overrides it** for any document that has been seeded (`section-*-en` ids, e.g. `section-divisions-en`, `section-home-en`, `section-siteText-en`, `section-footer-en`, `section-partnersPage-en`, `section-legalPages-en`). Arrays are replaced whole.
- So a text change in code does **not** show locally or live until Sanity is patched. Add a guarded entry to `cms/patch-1b.mts` (`{ doc, path, from, to }`; it only writes if the field still holds `from`). Dry run: `npx tsx cms/patch-1b.mts`. The user runs `--apply` with their token. Never run `--apply` yourself.
- Note: `cms/patch-1b.mts` still contains a Kinster URL change to `kinstergroup.com`. Sandra now asks whether `kinster.ae` is right (item 19). Resolve before anyone runs `--apply`.
- Catalogue copy (`src/content/en/catalogue.ts`) is **generated** by `scripts/import-catalogue.mjs` from the client's package (`/Users/pranav/Downloads/VIVUM Service Catalogue - web implementation package/catalogue.json`). It is not in Sanity. Put naming changes in the script's `names` map, then re-run: `node scripts/import-catalogue.mjs "<path to catalogue.json>"`.
- To read Sanity (read-only, no token): write a small `.mts` with `@sanity/client` (projectId `lflok4yt`, dataset `production`, apiVersion `2025-02-19`, `useCdn: false`), place it in `cms/`, run with `npx tsx`, then delete it.

### Email delivery (already live)

- Forms store in Supabase (`public.enquiries`) and email via Resend to `ENQUIRY_TO_ALL=info@vivumgroup.me` (Vercel env). Zoho receives (`mail.zoho.in`). Code: `src/lib/enquiry-delivery.ts`, routes/teams in `src/lib/site.ts` (`contactRoutes`).
- Zoho DKIM is still not added (needs the Zoho admin).

## Done on `feat/homepage-area-cards`

| Item | What was done | Where |
| --- | --- | --- |
| 1.1 Four areas near top | Pinned scroll showcase replaced by a full-width row of four cards under the hero: image on top, name, plain description, "For:" line, square navy button. CTAs: Explore wellbeing programmes / Explore consulting services / Find international staff / Enquire about studying. No numbering. | `src/components/home/AreaCards.tsx`, `src/app/[lang]/page.tsx`, `src/content/en/common.ts` (divisions description, cardCta), `src/content/en/home.ts` (services.statement). Sanity entries added to `cms/patch-1b.mts` (needs `--apply` to show). |
| 1.2 Consistent names | One name per service everywhere: Business Transformation & Executive Advisory; Marketing, Communications & Digital Solutions; Personal Data Protection (GDPR); AI Solutions; Pricing & Quotations (title only). Menu catalogue row grouped under "Business Transformation & Executive Advisory", no numbers. Footer rebuilt as five link columns with equal gaps; footer image links go to specific pages/sections. Contact form area names match. | `scripts/import-catalogue.mjs`, `src/content/en/catalogue.ts`, `src/content/en/site-text.ts` (`catalogue.groupLabel`, `aiSolutions`, `priceList`, `contact.*Option`, `site.footerContactHeading`), `src/app/[lang]/layout.tsx` (`carouselHref`, footer props), `src/components/Header.tsx`, `src/components/Footer.tsx`, `src/components/FooterCarousel.tsx`, `docs/NAVIGATION-PROPOSAL.md` |

Not committed: `docs/NAVIGATION-PROPOSAL.pdf` (now out of date; regenerate from the `.md` if needed).

## Still to do (numbered as in the email)

### 1. Easier to use

- **1.3 Service pages lead with offer, audience, how to enquire.** For `/consulting`, `/workforce`, `/education`, `/wellbeing`, `/eu-projects`, `/marketing-communications`, `/data-protection`: the first screen should state what the service offers, who it is for, and a clear enquiry button. Area pages render via `src/components/area/renderArea.tsx` / `AreaDetail.tsx`; catalogue pages via `src/components/catalogue/*` (`CatalogueHero.tsx`, `ModernPageView.tsx`). Keep the detailed catalogue explorable below.
- **1.4 Enquiry carries the selection; fewer required fields.** Selected service/programme already preselects via `?interest=`, `?solution=`, `?service=`, `?programme=`, `?duration=` (see `src/components/forms/*`). Review each form's required fields and keep only what VIVUM needs to respond. Check the selection survives refresh, Back and direct links.
- **1.5 Site search.** New feature. Visible Search in desktop header and mobile menu. Index all pages incl. Service Catalogue (`catalogue.ts`: pages, aiSolutions.solutions), Wellbeing (incl. wellness programmes), Education, Partners. Results: title, short description, direct link. Must find "AI readiness", "tuition", "AYUSH London". A static, build-time index (JSON from content) with client-side filtering is enough.

### 2. Visual design

- **2.8 Partners page** (`src/app/[lang]/partners/`, content `src/content/en/partners.ts` + Sanity `section-partnersPage-en`): heading, intro, filters, cards in a clear order; smaller heading, less white space; consistent cards with partner name, role and a "more information" link. Also add AYUSH as a partner (see 4.17).
- **2.9 Consulting leadership profile**: compact section, better-framed portrait, full name **Dr Sandra Kordić**, role, short bio; name and role must fit the width; portrait and text stack on mobile. Find it in the consulting page components (`src/components/area/`, search "Kordi").
- **2.10 Numbering and card order**: no layout should read 1, 3, 4, 5 at a glance. Where a number is a count (four business areas, three enquiry steps) put it in the heading/copy. Keep 1, 2, 3 only for real steps (the enquiry form steps, `src/components/forms/StepForm.tsx`), on desktop and mobile.
- **2.11 Site-wide polish**: consistent heading sizes, margins, spacing, image proportions, button styles. Fix awkward line breaks, clipped content, overlap, horizontal scroll. **Remove decorative numbering** from "Why work with us" on the homepage (`WhyGrid` in `src/components/home/Tresmares.tsx`). Also remove remaining decorative numbers: mobile menu division items still show 01–04 (`Header.tsx`, `MobileItem`/division list), catalogue strip and service explorer numbers (`src/components/catalogue/CatalogueHero.tsx`, `ServiceExplorer.tsx`), `Division.n` usage elsewhere. Keep numbers that guide steps.

### 3. Contact details and confirmations

- **3.12 Email**: replace `sandrakordic8@gmail.com` with `info@vivumgroup.me` everywhere shown (homepage, Contact page, footer, mailto links). Source: `src/lib/site.ts` (`displayEmail`) and `text.contactDetails.email` (site-text + Sanity `section-siteText-en`); grep the repo and Sanity for the Gmail address.
- **3.13 WhatsApp**: visible "Chat on WhatsApp" on homepage and Contact page, footer shortcut. Number comes from env `VERIFIED_WHATSAPP_NUMBER` (`src/lib/site.ts`); VIVUM must confirm the number first. Build the UI so it appears once the env is set; test link opens the right chat.
- **3.14 Readable source label**: replace the technical reference shown to visitors (success message) with e.g. "Enquiry submitted from: International Education", plus selected service, programme and duration. Put the same in the notification email (`src/lib/enquiry-delivery.ts`, currently subject "VIVUM <area> enquiry · <uuid>" and body "Reference: <uuid>") and in the database `fields`. Keep the UUID internally. Update `scripts/enquiry-delivery.test.mjs`.

### 4. Content

- **4.15 Education**: remove all tuition amounts, ranges and payment-plan notes (incl. €1,500–€1,650). Use "Tuition fees on request" linking to `/education#enquiry`. Check `src/content/en/areas.ts`, `study-programmes`, `partners.ts` and Sanity (`section-studyProgrammes-en`, `section-areaPages-en`, `section-partnersPage-en`) — add patch entries.
- **4.16 Consulting pricing**: page title is now "Pricing & Quotations"; use "Price on request" for bespoke services (`src/components/catalogue/PriceList.tsx`, `prices` in `catalogue.ts`); align body references to "indicative price list" (e.g. catalogue.ts lines mentioning "see the indicative price list") with what is published. Body-text edits go through the import script's map or a post-step, since catalogue.ts is generated.
- **4.17 Wellbeing order**: on `/wellbeing`, VIVUM Longevity & Wellbeing Programmes become the main offer near the top, with a short intro and primary **Explore VIVUM Programmes** button to `/wellbeing/programmes`. AYUSH shown as a partner company: **AYUSH Partner Clinics** section with AYUSH London and AYUSH Podgorica as secondary links. If the map stays, put it below the programmes and use it for clinic locations. Same order wherever Wellbeing is promoted on the homepage. List AYUSH on the Partners page. Each clinic page shows current availability.
- **4.18 Programme titles and durations**: prepare a table (titles + 1/2/3/7/14/21-day structure from `src/content/en/wellness-programmes.ts` or similar) for Sandra's approval. Document only; no code change.
- **4.19 Partners**: confirm `kinster.ae` vs `kinstergroup.com`; send link/section where GT Group International is listed. Ask the user; do not guess.

### 5. Verify before handover (mostly the user's tasks)

- Match Sandra's "VIVUM QA Test" enquiries to Zoho inbox and Supabase (`notification_status`), check source, service details, reply-to = visitor.
- Confirm Zoho admin access, database access, retention/deletion settings (for the Privacy notice); secure handover channel.
- Real-device tests: Windows Chrome + Edge, iPhone Safari, Android Chrome: menu, search, images, links, Analytics Preferences, enquiry links land with heading and first field below the fixed header (offset logic in `src/lib/scroll-to-hash.ts`), selection retained on direct link/refresh/Back.
- Usability test with someone unfamiliar: find a consulting service, submit staffing enquiry, ask about tuition, find the right AYUSH clinic.
- Send Sandra **desktop and mobile previews of Homepage, Wellbeing, Consulting and Partners first**, with a delivery date for the rest.

## Suggested order

1.3 → 2.10/2.11 numbering cleanup → 4.17 Wellbeing → 2.8 Partners (+AYUSH) → 2.9 Consulting profile → 3.12 email → 4.15 / 4.16 content → 3.14 confirmations → 1.4 forms → 1.5 search → 3.13 WhatsApp (when number confirmed). Previews of Homepage, Wellbeing, Consulting and Partners go to Sandra first.
