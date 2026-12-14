# Technical retest results (item 1C), 14 Dec 2026

Run on the local dev server in review mode (enquiries are checked but not sent or stored). Tested with the in-app Chrome-based browser on desktop and at a 375px mobile width.

## Bugs found and fixed during the retest

| # | Finding | Effect | Fix |
| --- | --- | --- | --- |
| 1 | **The anti-spam timestamp was reset to "0" on the first click in a form.** The server then treated every submission as too fast. | Every form could fail with "We could not accept this submission". This blocked the Contact form after the first interaction. | The form now sends how long it was open, measured in the visitor's browser, at submit time. Files: `EnquiryForm.tsx`, `StepForm.tsx`, `enquiry.ts`. |
| 2 | The old check compared the visitor's clock with the server clock. | A visitor with a device clock running ahead would have been rejected. | Fixed by the same change. |
| 3 | After pressing Escape, the mobile menu left focus on the page body. | Keyboard users lost their place. | Focus returns to the Menu button (and to the Services button for the desktop menu). `Header.tsx`. |
| 4 | Filtering Partners to an area with no partner left a blank grid. | No message, looks broken. | A "No partners match these filters yet" message appears. `PartnersPage.tsx`. |
| 5 | Privacy, Terms and Cookies had no canonical URL and no description. | Weaker SEO and inconsistent metadata. | Added both. |
| 6 | About and Contact titles repeated the brand ("Contact VIVUM Group — VIVUM Group"). | Untidy browser tab and search titles. | Titles now read "About VIVUM Group" and "Contact VIVUM Group". |

## What passed

| Area | Result |
| --- | --- |
| **Page status** (14 pages) | All return 200. Unknown URLs return 404. `/en` redirects, and `/wellbeing/ayush-montenegro` redirects to Podgorica. |
| **Titles, canonicals, h1** | One h1 per page, a title and canonical on every page. Pages are `noindex` while review mode is on. |
| **Links** | 26 internal links and 5 external links checked, none broken. Kinster, University Mediteran, NCCIH and Outrift links return 200. |
| **Images** | About 150 image URLs per page checked, including the 3840px variants. No failures. Images flagged as "incomplete" were lazy-loaded carousel images and loaded fine when fetched. |
| **Alt text** | Team portraits have descriptive alt text. Partner logos are decorative because the partner name sits beside them as text. No image is missing the alt attribute. |
| **Video** | The three About videos load (ready state 4), with posters and no errors. |
| **Mobile layout** | No horizontal overflow on any of the 14 pages at 375px. |
| **Mobile menu** | Opens, lists all 8 links, closes on Escape, locks page scroll while open. |
| **Partners** | Both filters (area, type) work. The detail panel opens, takes focus, closes on Escape and returns focus to its card. |
| **FAQs and map** | FAQs open and close. The Wellbeing map list links to all 3 pages. |
| **Forms (7 of 7)** | Contact (3 steps), Consulting, Workforce, Education, AYUSH Podgorica, AYUSH London and Programmes. Each shows validation of required fields and consent, then a success message naming the team it goes to. `/contact?area=education` preselects Education. |
| **Form routing** | Contact routes Workforce and Education to the same fields and team as their dedicated pages. |
| **Delivery tests** | The project's 5 delivery tests pass. |
| **Production SEO** | With review mode off: robots allows all, the sitemap has 11 URLs on `www.vivumgroup.me`. With review mode on: the sitemap is empty and robots blocks everything. |
| **Console** | No console errors. |

## Not covered, and why

| Item | Why |
| --- | --- |
| Safari, Edge, iOS Safari, Android Chrome | Not available on this machine. Needs real devices or a service such as BrowserStack. |
| **Evidence of enquiry receipt** (stored record, inbox message, acknowledgement) | Review mode previews only. It needs the production inboxes, Supabase and Resend settings (LCH-01), then a live test with labelled data. |
| CRM lead creation and assignment | CRM is not in scope unless VIVUM selects it (LCH-03). |
| WhatsApp link on mobile and desktop | The business number is not set yet. |
| Analytics events (enquiry, WhatsApp) | Needs a Google Tag Manager container and production mode. |
| Montenegrin content | After English approval. |
| Production domain checks (redirects from the old domain, live canonical, indexing) | Needs the production deployment with review mode off. |
| Keyboard-only walk through every page | Only the menu, partner panel and forms were tested with the keyboard. A full pass is still to do. |
| Lighthouse / performance and screen reader testing | Not run. |
