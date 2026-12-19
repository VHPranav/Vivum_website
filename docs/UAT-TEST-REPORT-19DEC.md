# VIVUM website: technical and user acceptance test report

**For:** Dr Sandra Kordić, VIVUM Group
**From:** Outrift Media
**Date:** 19 December 2026
**Responds to:** section 7 of the 18 December review ("Final Technical and User Acceptance Testing")

## How these tests were run

- **What was tested:** a production build of the current site code (branch `feat/framed-site-redesign`), served locally, with review mode switched on (the site hides from search engines and no enquiry is delivered in this mode).
- **How:** an automated crawl of every page, automated layout checks in a desktop browser at four widths, and manual checks of search, menus and the enquiry form.
- **Not covered by this report:** the live domain, real phones and tablets, and anything that needs a login to Zoho, the database or the hosting account. Each such item is marked **Not tested** below, with the reason.

Status key: **Pass** · **Pass with notes** · **Fixed today** (found during testing, fixed, needs deploying) · **Open** · **Not tested**.

## Summary

| # | Area | Status |
|---|---|---|
| 1 | Internal and external links | Pass |
| 2 | Pages, images and buttons | Pass with notes |
| 3 | Desktop, tablet and mobile layout | Pass with notes |
| 4 | Site search | Pass with notes |
| 5 | Enquiry forms and email notifications | Pass with notes (live check of the new reference number is open) |
| 6 | Zoho integration | Not tested |
| 7 | WhatsApp | Pass with notes |
| 8 | Loading speed and performance | Pass with notes (live measurement open) |
| 9 | SEO, metadata and indexation | Pass with notes (two items fixed today, one open) |
| 10 | Privacy, cookies and security | Pass with notes (security headers fixed today) |
| 11 | Administrator access, documentation, backups | Open |

## 1. Links

- **33 pages** were reached by following links from the homepage. All returned a normal page. There are no broken internal links.
- **130 images and files** referenced by those pages all loaded.
- **External links** all work: WhatsApp (`wa.me/38269567200`), Kinster (`kinstergroup.com/about-us/`), University Mediteran (two links), Outrift Media, and the NCCIH reference page.
- `info@vivumgroup.me` and `+382 69 567 200` are the same on every page.

## 2. Pages, images and buttons

- Every page has exactly one main heading, a unique title and a unique description. No image is missing its alternative text.
- A page that does not exist shows the branded "page not found" page and returns the correct 404 status.
- **Buttons and controls tested by hand:** the main menu, the "Our Services" menu, the mobile menu, the search bar, the enquiry form (next, back, skip and send) and the tabs and filters on the Consulting and AI Solutions pages.
- **Note:** not every button on every page was clicked individually. The pages are built from shared components, so the ones above cover the same controls used everywhere.

## 3. Desktop, tablet and mobile

- All 33 pages were checked at **390 px (phone), 768 px (tablet), 1024 px (small laptop) and 1440 px (desktop)**: 132 checks. None of them scrolls sideways, and each has one main heading.
- The only element reaching past the edge is the rotating photo ring in "Our Network" on the homepage, which is cropped on purpose.
- **Note:** this used emulated screen widths in one browser. It was not tried on real phones or tablets, or in Safari and Firefox. Visual review was done by eye on the main pages, not on every page at every width.

## 4. Site search

Eleven searches were tried: "AI readiness", "tuition", "AYUSH London", "Kinster", "GDPR", "pricing", "wellness programme", "University Mediteran", "recruitment", "GT Group" and a nonsense word.

- Results are relevant and none is repeated. "AI readiness" now returns two different pages (the strategy and oversight page, and the assessment page), not duplicates.
- A search with no match shows a helpful message.
- **Note:** "GT Group" found nothing in the first test. The GT Group International card was then published in the CMS and now appears in the Partners page and in search on the live site.

## 5. Enquiry forms and email notifications

**Tested today (review build):**

- The form needs a name and an email address, rejects an invalid email address, and needs the consent box ticked before it can be sent.
- Moving between questions, skipping optional ones and going back all work. The confirmation shows what was sent and which team receives it.
- The review build does not deliver mail. It checks the form and shows "Preview complete — enquiry not sent".

**Automated delivery tests (7 pass):** a stored enquiry is never lost if the email fails; a failed database write is reported as a failure and not as success; every form reaches the shared inbox; and the new reference number has the right format and carries the right area and date.

**Earlier test (18 December, live site):** all 12 enquiry forms reached `info@vivumgroup.me` and the database, each with its "Enquiry submitted from" label. See `DELIVERY-TEST-18DEC`.

**New in this version:** every enquiry now gets a readable reference number (for example `VIV-EDU-261219-K7QF`) and a date and time, shown on the confirmation screen, in the email subject and body, and in the database record.

**Open:** the reference number has been tested in code but not yet on the live site. After deployment we will repeat the 12-form delivery test and check the number in the confirmation, the email and the database.

## 6. Zoho integration

**Not tested.** It needs Zoho administrator access, which is still to be set up for Sandra Kordić and Maja Vukčević. The Zoho DKIM record is also still missing; it is needed so that messages from the site are trusted by mail providers.

## 7. WhatsApp

- The WhatsApp link opens correctly and uses `+382 69 567 200` on every page. The standard WhatsApp icon is used on the floating button and the "Chat on WhatsApp" buttons.
- **Open:** the number is to be confirmed during final testing, as noted in your review, and an actual chat should be tested from a phone.

## 8. Loading speed and performance

Measured on a local production build (the figures on the live domain will differ):

| | Result |
|---|---|
| Server response | 4–32 ms |
| Page HTML (compressed) | 26–64 KB |
| JavaScript (compressed) | about 300 KB on every page |
| Stylesheet (compressed) | 18 KB |
| Images | optimised automatically; a full page's images total 3–3.8 MB, most of it loaded only as you scroll |

- **Note:** the JavaScript is the largest cost, mostly the animation libraries. It is acceptable, but it is the first place to look if speed needs improving.
- **Open:** a Google PageSpeed or Lighthouse run on the live domain was not done and should be repeated after deployment.

## 9. SEO, metadata and indexation

- Every page has a title, a description and a canonical link. The page language is set to English.
- **Fixed today:** pages had no Open Graph or Twitter tags, so links shared on LinkedIn or WhatsApp showed no preview. They are added and show the page title, description and a photo. This needs deploying.
- **Open (content):** 15 page descriptions are longer than 160 characters and will be cut off in Google results. The longest are Workforce (311 characters), Data Protection (263), EU Projects (244), EU AI Act (249) and AI Programme (239). We suggest shortening them.
- **By design while in review:** all pages say "noindex", `robots.txt` blocks everything and the sitemap is empty. When review mode is switched off for launch, `robots.txt` allows search engines and the sitemap lists all pages (this works in the code but could not be tried while review mode is on).
- **Not present:** structured data (schema.org organisation information) is not added. We suggest adding it at launch.

## 10. Privacy, cookies and security

- **Cookies:** the site sets no cookies. Analytics is off by default and starts only if the visitor allows it. The choice is kept in the browser and can be changed from "Analytics preferences" in the footer. Analytics does not load at all while review mode is on.
- **Privacy pages:** Privacy notice, Website terms and Cookies and analytics are published and linked from the footer and the forms.
- **Forms:** consent is required, the forms ask visitors not to send health information or identity documents, and there is hidden spam protection.
- **Fixed today:** the site sent none of the standard browser security headers. They are added: no content-type guessing, no embedding in other sites, a referrer policy, camera and microphone off, and forced HTTPS. The software name header is also removed. This needs deploying.
- **Secrets:** the database and email keys are only used on the server. None appears in the files sent to visitors.
- **Database:** access is locked to the server only (row-level security is on and public access is removed), per the database setup files. The live database was not checked.
- **Open:** a stricter content-security policy is not set, because it needs to be tuned with the analytics tool. The Sanity editing screen (`/studio`) is reachable and asks for a login.

## 11. Administrator access, documentation, backups and maintenance

- **Documentation:** the project has a README and a `docs` folder with the content register, delivery status, launch plan and tracker, handoff notes and test records.
- **Code:** all work is in version control on GitHub, with full history.
- **Open, to confirm with the hosting and database accounts:** automatic database backups and how long they are kept, a backup or export of the Sanity content, who holds the administrator accounts (hosting, Sanity, Supabase, Zoho), and a short maintenance routine. These cannot be checked from the code and are best agreed at hand-over.

## Issues found and their status

| # | Issue | Status |
|---|---|---|
| 1 | No Open Graph or Twitter tags | Fixed today, needs deploying |
| 2 | No browser security headers | Fixed today, needs deploying |
| 3 | Education form answer cards were beige, not white | Fixed today, needs deploying |
| 4 | Plain default "page not found" page | Fixed (earlier this week) and re-checked today |
| 5 | 15 page descriptions longer than 160 characters | Open (content) |
| 6 | GT Group International not yet in the live Partners list or search | Fixed (published in the CMS on 19 December; logo, website and description still to come from Sandra) |
| 7 | Reference number not yet checked on the live site | Open (after deployment) |
| 8 | Zoho access and DKIM record | Open (needs Zoho administrator access) |
| 9 | WhatsApp number to be confirmed | Open (Sandra) |
| 10 | Data retention period | Open (Sandra, after the internal data-protection review) |
| 11 | Speed test on the live domain, and real phone and tablet testing | Open |
| 12 | Backups, accounts and maintenance routine | Open |
| 13 | Structured data and a content-security policy | Suggested for launch |

## Left unchanged by decision

Two items from section 1 of your review were left as they are: the homepage opening section keeps its full-screen height, and some homepage sections keep their scroll animations. The inner pages use the shorter opening.
