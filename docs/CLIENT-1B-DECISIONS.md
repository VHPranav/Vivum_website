# Client review 13 Dec 2026: item 1B, decisions, confirmations and scope

Prepared for the reply to Sandra Kordić. Each row says what is still needed from VIVUM, or what is out of the current scope.

## 1. Decisions and confirmations needed from VIVUM

| # | Topic | What we need | Status on the site now |
| --- | --- | --- | --- |
| 1 | Kinster link | Kinster (or VIVUM) confirms `https://kinstergroup.com/about-us/`. If Kinster prefers `kinster.ae`, record the approval in the tracker (PAR-02). | Code and CMS patch use the new URL. It returns HTTP 200. |
| 2 | Education partner name | VIVUM confirms **ZT Group International** or **GT Group International**. Our 8 Dec brief said "ZT". Sandra's 3 Dec and 13 Dec emails both say "GT". | Changed to "GT Group International" (`siteText.education.partnerName`, plus a guarded entry in `cms/patch-1b.mts`). Please confirm "GT" is right. |
| 3 | Education details | Approved tuition, admission requirements and document list, plus intake dates and deadlines. | Held in the CMS and hidden. Ticking `detailsApproved` on the programme publishes them. |
| 4 | Corporate contact | Approved corporate email, address and phone. Destination inbox for each form (General, Wellbeing, Education, Workforce, Consulting, AYUSH London, AYUSH Podgorica, and the new EU projects, Marketing and GDPR areas). | Only the interim phone and email are public. Routes with no verified address link to the form. |
| 5 | WhatsApp | Verified business number. | The WhatsApp icon, footer icon and Contact line stay hidden until `VERIFIED_WHATSAPP_NUMBER` is set. |
| 6 | Privacy retention | Retention period for enquiries, for example "24 months after the last contact". Privacy contact (email or address for data requests). Legal approval of the three notices. | The placeholder is replaced with neutral wording: kept only as long as needed, then deleted or anonymised. No period is promised. |
| 7 | Consulting biography | Confirm the text in section 2 below. | Visible only on the review deployment, with no pending label. Hidden when review mode is off. |
| 8 | Wellbeing clinic data | Verified clinic links, addresses, hours, practitioner profiles, treatment and programme details and prices (EUR for Podgorica and the programmes, GBP for London). Details: WEL-02 to WEL-08, WEL-12. | The page layout is ready and shows only the fields that are filled in. Nothing is shown now. |

## 2. Consulting biography: copy for final confirmation

> **Dr Sandra Kordić** · Lead, Business Transformation & Executive Advisory
>
> Dr Sandra Kordić holds a PhD in Process Management and has around 20 years of banking experience. She served as Executive Director for Business and a Management Board member at CKB Banka, led the integration of Podgorička Banka and CKB, and gained international experience in process optimisation at Société Générale in Paris.
>
> Through VIVUM, she advises leadership teams on strategy execution, performance management, process improvement and AI governance.

Please also confirm the portrait.

## 3. Wellbeing: scope of any live calendar, EPR or payment integration

Today every "Request an appointment" is an **enquiry**. The team confirms availability. The pages say so, and the form stores the request and notifies the team.

| Integration | What VIVUM must decide or provide first | What Outrift builds | Separate quote |
| --- | --- | --- | --- |
| Live calendar and booking | Provider (for example Calendly, Cal.com or a clinic system), the bookable services and durations, one calendar per practitioner or location, confirmation, change and cancellation rules, time zones (Podgorica and London) | Provider embed or API link per page, service selection that carries into the booking, confirmation emails, tests for double booking and time zones | Yes (WEL-10) |
| EPR (electronic patient record) | The EPR vendor and API access, the legal basis and data-protection assessment for health data, which fields may leave the website, who is the controller | Mapping from the form to the EPR, with access controls and logging. **Not advised** for a public website form without a data-protection review. Health data is special-category data under GDPR. | Yes, and a legal review first |
| Online payment | Payment provider (for example Stripe), deposit or full payment per service, currencies (EUR and GBP), refund and cancellation policy, VAT treatment, merchant account | Checkout per service, payment confirmation tied to the booking, webhook handling, refund tests | Yes (WEL-11) |

Until these are decided, the site stays enquiry-only (WEL-09). The enquiry form already stores the location or programme, so nothing needs redoing when a calendar is added.

## 4. What was changed on the site (1B)

- Kinster link updated in code and in the CMS patch.
- Public "Pending approval" notes removed from Education and Consulting. Held details stay in the CMS.
- The Tuition line on the University Mediteran partner profile is removed (it was labelled pending).
- Placeholders ("Address, Email, WhatsApp to be confirmed") removed from Contact, the footer and the floating button.
- Legal pages: "Draft for review" badge and draft sentences removed. The retention placeholder is replaced.
- "Analytics preferences" control added to the footer of every page. The choice is stored, can be changed, and measurement loads only after consent.
- Wellbeing: optional clinic-details layout with EUR and GBP price formatting. No Budva references were found in code, in the CMS content or on the rendered Wellbeing pages.
- Sanity: `cms/patch-1b.mts` applies the text changes to the live CMS. Dry run first, then `--apply` with an editor token.
