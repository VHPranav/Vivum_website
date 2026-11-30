# Content approval register (starter, v1)

Use this register to track content and approvals before publication.

Status values: Missing · Draft · Submitted · Approved.

## Brand & corporate

| Item | Where | Status |
| --- | --- | --- |
| Approved VIVUM logo (vector: SVG/PDF, plus a light version for dark backgrounds) | Header, footer, favicon. Confirm the supplied logo files and variants | Missing |
| Confirm palette & fonts (navy `#0d3b7a`, greens `#6a9a1f`–`#8bc34a`, gold `#c9a23a`; DM Sans currently used) | Whole site | Draft |
| Exact legal identity ("VIVUM Group d.o.o.") and AYUSH relationship/ownership wording | Footer, Network section | Draft |
| Final domain | `NEXT_PUBLIC_SITE_URL`, canonicals, sitemap | Missing |

## Decisions to confirm

| Item | Status |
| --- | --- |
| Consulting grouped into Sandra's five areas (the master brief asked for six fixed categories) | Approval required |


## Homepage

| Item | Status |
| --- | --- |
| Hero H1, supporting line, CTAs (taken verbatim from brief §4) | Draft |
| Division card texts and CTAs (from brief §4) | Draft |
| Why VIVUM / How We Work copy (written by Outrift from the brief) | Draft |
| Network wording for AYUSH, University Mediteran, Kinster, consulting partners | Draft (approval required) |
| Partner logos plus written permission for each | Missing |
| Team: names, roles, bios, portraits for the Wellbeing, Education and Workforce leads | Missing |
| Dr Sandra Kordić: approved biography and portrait | Draft (text from her documents) |

## Corporate and partner publication approvals

| Item | VIVUM input needed | Status |
| --- | --- | --- |
| Four division names | Feedback confirms Longevity & Wellbeing, Business Transformation & Executive Advisory, International Workforce Solutions and International Education | Approved |
| Corporate positioning | Approve mission, vision, values, legal identity, leadership bios, market coverage and differentiating capabilities | Draft |
| AYUSH and its specialist network | Confirm legal relationship, approved locations, specialist roles, services supported, customer benefits, logo and publication permission | Awaiting VIVUM |
| University Mediteran | Confirm scope of cooperation, approved services and student benefits, agreement wording, logo and publication permission | Awaiting VIVUM |
| Kinster | Confirm sourcing markets, responsibilities, supported roles, employer benefits, logo and publication permission | Awaiting VIVUM |
| Outrift Media | Confirm digital delivery responsibilities, supported services, client benefits, logo and publication permission | Awaiting VIVUM |
| Other partners, projects and testimonials | Supply verified details, assets, attribution and permission before listing | Awaiting VIVUM |
| Events | Supply approved event details and dates. Keep sample events off the site. CMS publishing and archiving remain to be implemented | Awaiting VIVUM / CMS pending |

## Consulting (`/consulting`)

| Item | Status |
| --- | --- |
| Six-category structure (brief §9 / §19.5) and service descriptions (from the VIVUM 1 documents) | Draft |
| Indicative fee tables (from *VIVUM Price List 2026*): approve publishing, or switch to quotation wording only | Approval required |
| Payment terms (40/40/20, €100/h additional work) | Approval required |
| Independence statement (no services to banks; conflict-of-interest check) | Draft |
| Whether the introductory conversation is free or paid (the site currently does not say "free") | Missing |
| FAQ answers | Draft |

## Wellbeing / Education / Workforce (stubs)

| Item | Status |
| --- | --- |
| AYUSH London: address, hours, practitioners, treatments, GBP prices, booking flow, UK terms | Missing |
| AYUSH Montenegro: address, hours, practitioners, treatments, EUR prices, booking flow, ME terms | Missing |
| VIVUM programmes: which of the six categories are approved, durations (5/7/14/21/28 days), packages, EUR prices, clinical wording review | Missing |
| Education: University Mediteran programme list, English-taught courses, intakes, tuition, VIVUM service fees, approved cooperation wording | Missing |
| Workforce: Kinster responsibility matrix, confirmed sectors, process with responsible parties, employer fee model | Missing (sources in `VIVUM 2` still to be reviewed) |

## Contact & operations

| Item | Status |
| --- | --- |
| Verified mailboxes for each route (see `docs/SITEMAP.md`) | Missing |
| WhatsApp business number | Missing |
| Email provider and lead store (forms validate but do not deliver yet) | Missing |
| Privacy notice, terms and cookie policy text | Missing |
| Analytics / consent choice | Missing |

## AI-generated images in use (Google Flow, Nano Banana 2.1) — client approval required

`public/images/vivum-hero.webp` (mountains above clouds), `vivum-wellbeing.webp`, `vivum-consulting.webp`, `vivum-workforce.webp`, `vivum-education.webp`, each 2446×1376 (Flow 2K upscale, cropped to remove the Gemini mark). They are illustrative, not photos of real VIVUM venues, clients, partner hotels or universities; replace with genuine photography where it would otherwise imply a real place or person.

## Imagery needed (no stock implying real clinics, people or partner sites)

| Hero landscape | full-bleed, 16:9 and portrait crops | A Montenegrin mountain or coastal landscape (the painted ridges are a stand-in; clouds are rendered live on top) |

Every image slot is a soft gradient placeholder labelled with the photograph it needs. Images should be self-hosted in `/public/images`; each slot already sets crop-aware `sizes`.

| Slot | Crop | Needed |
| --- | --- | --- |
| Wellbeing card | 4:3 (desktop), square (phone) | Calm treatment or programme setting in Montenegro, genuine VIVUM/AYUSH photography |
| Education card | 4:3 | Students in a Montenegrin campus or city setting (university imagery only with permission) |
| Workforce card | 4:3 | Hospitality or construction team at work (confirmed sectors only) |
| Consulting card | 4:3 | Workshop or board-room working session |
| Team portraits ×4 | 4:5 | Approved portraits of the division leads |
| Consulting benefits | 16:9 | Working session with a client team (approved) |
| Dr Sandra Kordić | 4:5 | Approved professional portrait |

## Wellbeing pathway rollout

| Pathway | Publishable details to supply or confirm |
| --- | --- |
| AYUSH London | Legal and operating relationship, address and contact details, opening hours, practitioner profiles and verified qualifications, approved treatment descriptions and suitability guidance, durations, GBP prices and appointment policies |
| AYUSH Montenegro | Same approval set with EUR prices, confirmation of Budva readiness and local contacts, and separate approval for Podgorica or future locations |
| VIVUM programmes | Approved categories, audience, duration, packages, locations, schedules, inclusions and exclusions, optional extras, prices and any separate hotel terms |

Programme templates can accommodate the proposed 5-, 7-, 14-, 21- and 28-day formats and Essential, Signature and Advanced packages as approved. Planned categories include Stress Management & Recovery, Longevity & Preventive Wellbeing, Respiratory Wellness, Integrative Physiotherapy & Ayurveda and Long-Stay Wellness.

The site collects location-specific enquiries and preferred dates. Apply the AYUSH enquiry database migration and verify the two notification inboxes before enabling live delivery. The next booking stage is to confirm a provider and connect approved services and locations to availability, then add confirmations, reminders, changes and cancellations. Agree the scope and costs of payments or deposits, WhatsApp, CRM integration and CMS editing before enabling them.

### Executive advisory publication approvals

| Item | VIVUM input needed |
| --- | --- |
| Lead consultant profile | Approve the full biography, qualifications, executive roles, achievements and references for publication |
| Consulting products | Confirm product-level scope, activities, deliverables and expected outcomes across the five categories |
| Pricing | Confirm which fixed fees may be published. Current public copy explains the quotation basis |
| Digital Solutions and Outrift Media | Approve Outrift’s portfolio, responsibilities and customer benefits before naming the partnership or publishing a dedicated partner page |

### Workforce publication approvals

| Item | VIVUM and Kinster input needed |
| --- | --- |
| Kinster profile | Approved corporate profile, recruitment expertise, sourcing and selection methodology, respective contractual responsibilities, employer benefits and permission to publish |
| Sectors and markets | Confirm the example roles, supported industries, authorised sourcing and employer markets and applicable licensing |
| Candidate opportunities | Provide verified vacancies and the responsible partner’s application link. Confirm the approved secure process for identity documentation |
| Employer proposal | Approve the public quotation explanation and responsibilities for documentation, arrival and follow-up |

### International Education publication approvals

| Item | Input needed |
| --- | --- |
| University Mediteran profile | Approved institutional information, campus locations, faculties, English-taught offers, logo and permission. Approve the scope of cooperation and check any exclusivity wording against the signed agreement |
| Programme catalogue | Confirm each programme’s faculty, award, level, duration, ECTS, language, requirements, documents, tuition, deadlines, intakes, application process and contacts. Prioritise Tourism and Hospitality if available |
| Studying in Montenegro | Approve practical and student-life information, housing and indicative living costs. Review any claims about recognition, employment rights, visas or residence permits |
| Recruitment network | Confirm relevant Indian recruitment contacts and partners for the Education and International Network sections. Capture other student markets as agreements are approved |

### About and International Network approvals

| Item | Input needed |
| --- | --- |
| Corporate background | Approve company origins, milestones, legal identity and any specific office locations |
| Leadership | Confirm names, roles, biographies, credentials and portraits for publication |
| International relationships | Approve the precise AYUSH relationship, India education recruitment contacts, and any additional markets or locations before listing them |
| Partner benefits | Confirm each partner’s role, benefits to clients, approved wording and publication permission across the four divisions |
