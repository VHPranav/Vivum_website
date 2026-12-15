# VIVUM website tracker: client review of 13 Dec 2026

Status is **Done** or **Pending**. The last column says what was done, or why the item is pending.

"Done" means built and checked on the local dev server. Nothing is committed or deployed yet. Items marked **needs Sanity patch** also need `cms/patch-1b.mts --apply` run once.

## 1A. Enquiry buttons and scroll

| Task | Status | Why / note |
| --- | --- | --- |
| `#enquiry` section clipped by the sticky header (`/workforce`, `/education`, `/wellbeing`) | Done | The target now sits 88px below the top. Heading, label and first field are visible. |
| "Request an appointment" on AYUSH Podgorica, AYUSH London, Programmes | Done | The buttons now reach the form and open the right location. |
| Homepage links, in-page links, direct `#enquiry` URLs, refresh, Back button, new page opens at top | Done | Tested on desktop and mobile width. |
| Consulting buttons preselect the correct service (12 links) | Done | All 12 checked. |
| Test in Safari, Edge, iOS Safari, Android Chrome | Pending | Not available on this machine (no Xcode, Edge or Android). Needs a manual check on real devices. |

## 1B. Public content and partner links

| Task | Status | Why / note |
| --- | --- | --- |
| Kinster link changed to `kinstergroup.com/about-us/` | Pending | Code is done, but it needs the Sanity patch. Kinster or VIVUM must also confirm the URL. |
| Education partner name: "ZT" vs "GT" Group International | Done | Changed to "GT Group International" (Sandra's 3 Dec and 13 Dec emails both say GT; our 8 Dec brief said ZT). Live text also needs the Sanity patch. Ask VIVUM for a one-line confirmation. |
| Remove "Pending approval" notes from Education | Done | Unapproved details are hidden and kept in the CMS. |
| Remove "Tuition … pending approval" from the University Mediteran profile | Pending | Removed in code, but it needs the Sanity patch. |
| Publish tuition, admission requirements, document lists | Pending | VIVUM has not confirmed them. They stay hidden until approved. |
| Add intake dates and deadlines | Pending | VIVUM has not supplied them. |
| Keep University Mediteran programme and student enquiry | Done | Both are unchanged and still visible. |
| Wellbeing: three separate pages kept | Done | Podgorica, London and Programmes pages are unchanged. |
| Wellbeing: layout for clinic links, addresses, hours, practitioners, treatments | Done | Ready and hidden until data is added. |
| Wellbeing: EUR for Podgorica, GBP for London | Done | Applied to the price formatting. |
| Wellbeing: fill in real clinic details and prices | Pending | VIVUM has not verified the addresses, hours, practitioners and prices (WEL-02 to WEL-08). |
| Wellbeing: check for Budva references | Done | None found in code, CMS content or rendered pages. |
| Wellbeing: live calendar / EPR / payment documentation | Done | Written up in `docs/CLIENT-1B-DECISIONS.md`. Building any of them is a separate quote. |
| Wellbeing: replace "clinic details to be confirmed" intro | Pending | Code is done, but it needs the Sanity patch. |
| Consulting: remove "Proposed biography · pending approval" label | Done | The label is gone. The bio still shows only on the review deployment. |
| Consulting: send biography copy for confirmation | Pending | The copy is in `docs/CLIENT-1B-DECISIONS.md`. Sandra still needs to confirm it. |
| Contact and homepage: hide "Address / Email / WhatsApp to be confirmed" | Done | The placeholders no longer show anywhere. |
| Use approved corporate contact details and per-form inboxes | Pending | VIVUM has not confirmed the corporate email, address or the inbox for each form. |
| Activate WhatsApp and test on mobile and desktop | Pending | VIVUM has not confirmed the business number. It switches on once the number is set. |
| Privacy, Terms, Cookies: remove "Draft for review" | Done | The badge and the draft sentences are removed in code. The CMS text needs the Sanity patch. |
| Privacy: replace the retention placeholder | Pending | The wording is replaced in code, but it needs the Sanity patch. VIVUM must also choose the actual retention period. |
| Privacy, Terms, Cookies: final legal approval | Pending | VIVUM must approve the wording and name a privacy contact. |
| "Analytics preferences" control in the footer | Done | The footer control now works. The choice is stored and can be changed. |
| Analytics tracking actually running | Pending | It needs a Google Tag Manager container, the production switch (review mode off), and a consenting visitor. |

## 1C. Technical retest (started, details in `docs/RETEST-1C.md`)

| Task | Status | Why / note |
| --- | --- | --- |
| Check all 14 pages, links, redirects, titles | Done | No broken links. Titles and canonicals fixed where needed. |
| Images, video, alt text, mobile layout | Done | No failures and no overflow at 375px. |
| Form validation and success messages (7 forms) | Done | All pass. Found and fixed a bug that rejected submissions after the first click. |
| Contact routes Workforce and Education like their dedicated forms | Done | Verified. |
| Menu, partner panel, filters, FAQs, map | Done | Fixed focus return after Escape and added a "no match" message on Partners. |
| Canonical domain, sitemap, indexing (production mode) | Done | Sitemap has 11 URLs and robots is correct. Still to re-check on the live domain after launch. |
| Evidence of receipt (stored record, inbox, acknowledgement) | Pending | Review mode only previews. VIVUM must confirm the domain, sender and inboxes (LCH-01) before a live test. |
| CRM lead creation | Pending | Only if VIVUM selects CRM (LCH-03). |
| Browser and device coverage (Safari, Edge, iOS, Android) | Pending | No real devices here. |
| Full keyboard walk-through, performance, screen reader | Pending | Not run yet. |
| Analytics and WhatsApp conversion events | Pending | Needs the GTM container, production mode and the WhatsApp number. |
| Montenegrin content and testing | Pending | After the English copy is approved. |
| CMS access and demonstration for the VIVUM team | Pending | VIVUM must send the administrator names and emails (LCH-08). |

## 2. Service Catalogue (built locally, not deployed, awaiting client review)

| Task | Status | Why / note |
| --- | --- | --- |
| Confirm receipt of the catalogue and add it to the tracker | Pending | Reply to Sandra still to be sent. |
| Propose main navigation for the four categories | Done | Written in `docs/NAVIGATION-PROPOSAL.md`. **Not yet sent to Sandra.** The menu was built as option A (Consulting panel inside Our Services) so there is something to review. If VIVUM picks B or C, only the menu and footer change. |
| Four category pages: `/consulting`, `/eu-projects`, `/marketing-communications`, `/data-protection` | Done | All four live locally, with every sub-page (19 content pages in total). |
| `/consulting` redesign of Training courses, In practice and Service catalogue | Done | In the page's own ruled, hairline style. Training courses: grid of 7 cells; choosing one opens the course below (problem, solution, result, steps, what you get). In practice: filter by sector; opening a case spreads it across the row. Service catalogue: expanding category panels and a service list. Wording unchanged. Sandra reviewed the earlier layout, so show her the new look. |
| Nine-step engagement path with detail pages | Done | Detail pages under `/consulting/…`, listed on `/consulting`. |
| Merge the existing Consulting offers, no duplicates, keep preselection | Done | The seven offers keep their form preselection. Each matching catalogue page opens the form with its offer selected. |
| AI solutions page with filters and search | Done | `/consulting/ai-solutions`: 34 solutions, area filters (GB, FS, RD), search, empty state. The count comes from the data, not the code. |
| CMS: add solutions and areas without a developer | Pending | Built (Studio group "Service catalogue"), but the content must first be loaded into Sanity with the seed script, which needs an editor token. |
| Enquiry form: add EU projects, Marketing, GDPR; every service preselects | Done | New areas are on the Contact page and the general form. Each AI solution opens the form with its code and name. Tested: all three route to their own team. |
| Destination inbox for each new area | Pending | VIVUM must confirm (`ENQUIRY_TO_EUPROJECTS`, `ENQUIRY_TO_MARKETING`, `ENQUIRY_TO_DATAPROTECTION`). The database also needs the new migration `202612150001_catalogue_enquiry_routes.sql` before launch. |
| Editable price fields showing "Price on request" | Done | 9 price lines in the CMS, all empty, so every price reads "Price on request" until VIVUM supplies them. |
| SEO per page | Done | Own title, description and canonical on each page. Production sitemap lists all of them. |
| Montenegrin structure | Pending | Content uses the same per-language structure. Translation follows English approval. |
| Redesign of the catalogue pages (EU Projects, Marketing, GDPR, AI solutions, Price list) | Done | New editorial look matching /consulting: large titles, a strip linking all six catalogue pages, numbered service grid that opens each service, engagement models as cards, AI solutions as an openable grid, price list as ruled rows. Business Transformation & Advisory pages keep their original layout. Wording unchanged. |
| Timeline and preview link for client review | Pending | Needs the branch deployed to the shared preview. |

## 3. Ayurvedic Wellness Experiences document (built locally, not deployed)

| Task | Status | Why / note |
| --- | --- | --- |
| Five programmes with 1, 2, 3, 7, 14 and 21-day structures | Done | Redesigned (cinematic): a pinned full-screen showcase swaps programme as you scroll, with tabs for Overview, What's included and Day by day (pick 1, 2, 3, 7, 14 or 21 days). Phones get a stacked version. |
| Duration table, personalised selection text | Done | Taken word for word from the client's document. |
| Mandatory disclaimers visible on the page | Done | Not medical weight loss (programme 3), Shirodhara only where suitable and by authorised professionals, "do not replace medical care or promise cure, ageing reversal, detox or weight loss". Always visible, not hidden. |
| Call to action leads to the enquiry form | Done | Each programme has "Enquire about …" which opens the form with that programme (and the chosen length) selected. A closing "Begin your VIVUM wellness journey" section also links to the form. |
| Interactive duration explorer | Done | Pick a length of stay (1 to 21 days) to see what each programme offers for it, with an enquiry link that carries the choice. |
| Photography | Pending | The five programme backgrounds are existing site images used as stand-ins. VIVUM or Outrift should supply wellness photography for each programme. |
| CMS-editable, no prices | Done | Studio section "Wellness programmes". No prices are shown because the document gives none. |
| Replaces or extends the current programmes page? | Pending | Built as an addition on `/wellbeing/programmes`. VIVUM must confirm. |
| AYUSH treatments the client mentioned separately | Pending | Not in this document. VIVUM to send them. |
| Load into Sanity | Pending | Needs the seed script and an editor token. |

## Reply to the client

| Task | Status | Why / note |
| --- | --- | --- |
| Update the existing client tracker (URL, expected vs actual, device, owner, status, due date, evidence) | Pending | To do after the fixes are deployed. |
| Propose dates for the fixes, production retest and final acceptance | Pending | Depends on the answers to the pending VIVUM decisions. |
