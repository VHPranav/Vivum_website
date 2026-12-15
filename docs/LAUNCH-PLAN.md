# VIVUM completion plan

## Implemented in the current local changes

- Retain the original Our services showcase; omit the additional four-card block per the latest request.
- Primary buttons linked to each area's own enquiry section; workforce wording matches the PDF.
- A tailored form on each of the four landing pages.
- Contact-page fields change with the selected business area.
- Process steps, FAQs, and a description of responsibilities on all four landing pages.
- Employer staffing requests use the Workforce route. Student enquiries use International Education and have a separate form and inbox. The general form has no employment application journey.
- Server-side validation, required consent and explicit preview-only confirmation when delivery is unconfigured.
- Supabase enquiry-storage and Resend notification adapters; a private enquiry-table migration.

New non-consulting FAQ and process copy is draft, based on the brief. VIVUM must check service details before launch. Existing consulting copy is reused. No qualifications, partner endorsements, job openings or testimonials have been invented.

## Recommended services

- Sanity Studio for approved service, programme, partner and bilingual editorial content: https://www.sanity.io/docs/studio/schemas-and-forms
- Supabase for private enquiry records and new / in progress / closed status: https://supabase.com/docs/guides/database/overview
- Resend for notification emails from a verified sender domain: https://resend.com/docs/api-reference/emails/send-email

The homepage is ready to read approved events from Sanity once a project is configured. Other content remains in the repository. Supabase and Resend adapters are prepared but not live until the following setup is completed.

## Connect enquiries

1. Create the Supabase project in the agreed region. Apply `supabase/migrations/202611190001_enquiries.sql` and ensure this table is exposed to the server-side Data API. Browser roles have no table access.
2. Configure `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` as private Vercel environment variables. Never expose the service-role key in client code.
3. Set up Resend, verify the sender domain, and add `RESEND_API_KEY` and `ENQUIRY_FROM_EMAIL`.
   - To send every form to one shared inbox, set `ENQUIRY_TO_ALL` (currently `info@vivumgroup.me`). It overrides the per-area `ENQUIRY_TO_<AREA>` settings; remove it to route by area again.
4. Confirm each recipient mailbox with VIVUM and configure `ENQUIRY_TO_GENERAL`, `ENQUIRY_TO_WELLBEING`, `ENQUIRY_TO_CONSULTING`, `ENQUIRY_TO_WORKFORCE`, and `ENQUIRY_TO_EDUCATION`.
5. Redeploy and test all five routes using approved test addresses. Check storage, consent timestamp, email content, visitor reply address and failure behaviour.
6. Assign an enquiry-inbox owner. The Supabase table is the initial internal inbox, not a custom CRM UI. Failed or missing email notifications remain visible as failed/pending records. There is no automatic retry worker in this change; add scheduled retry and alerting before depending on email alone.

Storage is the source of truth. Storage failure shows an error. A stored enquiry is received even if notification fails; it must be followed up from the inbox. With no storage configuration, review mode shows a clearly labelled preview. Launch mode refuses to report success. Review mode is not a data sandbox: with storage configured, submissions are stored.

## CMS and Montenegrin implementation

1. Create Sanity project/dataset and define service, FAQ, process, practitioner, programme, partner and site-settings schemas with language and publication-approval fields.
2. Import existing English copy as drafts, connect published content to the Next.js pages and add preview/revalidation.
3. Add Montenegrin drafts, obtain native-language review, then enable `/me` routes, the language switch and language-specific metadata/sitemap entries. Do not enable a switch that serves English under a Montenegrin label.
4. Give VIVUM editors accounts and verify their publish workflow. No CMS accounts, project or editor permissions have been created yet.

## Content and launch dependencies

VIVUM must supply or confirm:

- Approved treatments/programmes, practitioners and qualifications, locations and hotel arrangements.
- Authorised universities/programmes, requirements, intakes and contact details.
- Recruitment/technology partner names, responsibilities and publication approvals.
- Approved biographies, genuine team photographs and any testimonials with permission to publish.
- Confirmed public email addresses and WhatsApp business number.
- Privacy controller/contact details, purposes, lawful basis, retention, processors/transfers and the applicable approved privacy/terms/cookie text. The legal pages remain placeholders; do not present them as completed legal documents.

After the content and integrations are approved: replace review markers, enable only confirmed contacts, test keyboard/mobile/desktop flows, set the final canonical domain and disable review-mode indexing restrictions. Consent UI already exists; this does not replace the final privacy information.

## Contact management rollout

- Confirm and test the proposed public addresses with VIVUM: info@vivumgroup.me, wellbeing@vivumgroup.me, consulting@vivumgroup.me, workforce@vivumgroup.me and education@vivumgroup.me. Set the corresponding `VERIFIED_CONTACT_EMAIL_GENERAL`, `VERIFIED_CONTACT_EMAIL_WELLBEING`, `VERIFIED_CONTACT_EMAIL_CONSULTING`, `VERIFIED_CONTACT_EMAIL_WORKFORCE` and `VERIFIED_CONTACT_EMAIL_EDUCATION` values only after verification. The proposed addresses stay out of the website until configured.
- Apply the AYUSH route migration. Set private notification destinations separately with `ENQUIRY_TO_AYUSHLONDON` and `ENQUIRY_TO_AYUSHMONTENEGRO`. Test each route end to end with a test enquiry and reconcile the stored reference with the team email. Set `ENQUIRY_ACKNOWLEDGEMENTS=on` once the Resend sender and acknowledgement copy are approved, and test the customer email in launch mode.
- Use Supabase as the private intake record and Resend for email. For a full CRM, connect an approved provider through a server-side sync that creates or updates the lead using the enquiry reference as its unique key. Map division, approved source and campaign fields, assigned owner, follow-up due date, lead status, communication history and conversion. Give teams access only to their assigned records and report by division.
- Agree an owner and response target per route. Until automated escalation is configured, review pending and failed notifications and unanswered enquiries from the intake queue. The proposed CRM workflow should retry failed syncs and alert a backup owner when the response target is missed. Confirm retention and access permissions before syncing customer data.
- Request the verified WhatsApp business number from VIVUM and configure it as `VERIFIED_WHATSAPP_NUMBER` in international format. This enables direct chat links. Confirm whether to use separate numbers per division. Booking confirmations, reminders and automated follow-ups require an approved WhatsApp Business integration, messaging consent, templates and CRM mapping.

### CMS event pilot and editor handover

- Add `cms/event-schema.mjs` to a VIVUM-owned Sanity Studio. Configure `SANITY_PROJECT_ID`, `SANITY_DATASET` and a server-side `SANITY_READ_TOKEN` if the dataset requires it. Keep the token out of public environment variables.
- Assign editing and publishing access separately where supported by the selected setup. The approval checkbox controls website visibility. It does not replace publisher permissions. Have an authorised reviewer confirm the date, venue, description and translation before checking approval and publishing.
- In staging, verify that a draft stays hidden, a published approved future event appears after cache refresh, and an archived, expired or unapproved event disappears. Confirm that the homepage omits the section when there are no public events.
- Remaining CMS models and website connections: corporate pages and media, navigation and SEO, service and treatment catalogues with prices, packages, AYUSH locations and practitioners, consulting offers, workforce sectors and roles, university programmes with fees and intakes, partners, news, and verified contacts. Connect English and Montenegrin entries to their corresponding pages as translations are approved.
- Before handover, agree the roles, backup and restore process, and documentation owner. Train VIVUM editors to create, review, publish, revise and archive content, and have an editor complete the staging checks independently.

### Montenegrin and device acceptance

- Review the translated homepage, About, all division pages and wellbeing pathways, partner and programme information, navigation, footer, calls to action and event labels.
- Review form fields, placeholders, options, consent, validation, success and failure messages, and acknowledgement emails in both languages. Verify legal and privacy copy with the appropriate reviewer.
- Once the translated page and metadata coverage is complete, register Montenegrin content and enable the locale. Check that the switch opens the equivalent page in both directions, including nested wellbeing pages. Verify the HTML language, canonical and language alternates, and sitemap URLs.
- Check the header, service navigation, catalogues and forms at phone, tablet and desktop widths. Test keyboard navigation and focus, text wrapping, contrast and image alternatives, reduced-motion behaviour, loading performance and the full enquiry flow in both languages.

### Search and measurement acceptance

- Confirm the canonical domain in `NEXT_PUBLIC_SITE_URL`. Verify Search Console ownership with `GOOGLE_SITE_VERIFICATION` or DNS, then submit the production sitemap. Review builds emit noindex metadata and omit public sitemap entries. Confirm the final old-URL list and configure cross-domain redirects on the former host.
- Configure `GTM_CONTAINER_ID` in launch only after approving the container and analytics consent copy. Configure GA4 in that container and use the site's `vivum_page_view`, `vivum_enquiry_received` and `vivum_whatsapp_click` events. Map division to a custom dimension. Disable duplicate automatic page views when using the site's page view event.
- Test acceptance, rejection and withdrawal, inspect network requests for unauthorised tags, and check that only successfully stored enquiries count as conversions. Do not send form values, emails or enquiry references to analytics.
- Test standard UTM campaigns in GA4, agree naming and reporting by division, market, source and campaign, and reconcile enquiry counts with the CRM once connected. WhatsApp clicks measure interest. Confirmed bookings require a trusted booking completion event after a provider is connected. CRM reports and marketing campaign management are separate from the website tracking setup.

### Legal and security launch acceptance

- Obtain approval for the privacy, website terms and cookie drafts, including the controller and privacy contact, processing basis, recipients and transfers, retention periods and rights procedure. Use the current rules listed by Montenegro's data protection authority: https://www.azlp.me/me/propisi/10024.
- Verify that nobody can query or write enquiry rows using anonymous or end-user database credentials. Restrict production access by role, configure backups, test recovery, and agree a deletion process that also covers email and future CRM copies.
- Test real form submissions with synthetic data only. Confirm server validation, required consent, spam handling, private storage, team permissions and delivery. Assess rate limiting before opening the forms to production traffic.
- Approve separate clinic, recruitment and education handling procedures before collecting health records or identity documents. Confirm the provider, terms, cancellation and refunds for each paid or bookable service before enabling any booking or payment integration.
