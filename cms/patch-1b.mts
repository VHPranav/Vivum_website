// One-off content patch for the 13 Dec client review (item 1B).
// Why: Sanity values override the static copy in src/content, and arrays are replaced whole, so
// changed strings must be written to the existing documents.
// Safe by design: a field is changed only if it still holds the exact old text (editors' edits are
// never overwritten), and nothing is written without --apply.
// Usage: npx tsx cms/patch-1b.mts                      (dry run, needs no token)
//        SANITY_WRITE_TOKEN=… npx tsx cms/patch-1b.mts --apply
import { createClient } from "@sanity/client";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "lflok4yt";
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const token = process.env.SANITY_WRITE_TOKEN;
const apply = process.argv.includes("--apply");
if (apply && !token) { console.error("Set SANITY_WRITE_TOKEN (Editor token from sanity.io/manage → API → Tokens) to use --apply."); process.exit(1); }
const client = createClient({ projectId, dataset, token, apiVersion: "2025-02-19", useCdn: false });

type Change = { doc: string; path: string; from: string; to: string };
/** Remove an array member, but only if its label still matches (so an edited entry is left alone). */
type Removal = { doc: string; path: string; labelPath: string; label: string };
/** Append an array member, but only if no member with the same id exists yet. */
type Insert = { doc: string; array: string; id: string; item: Record<string, unknown> };
const changes: Change[] = [
  // 18 Dec review, item 2: lead consultant profile (the nine-country / 40-country detail is the new `highlights` list in code).
  { doc: "section-consulting-en", path: "people.bio", from: "Dr Sandra Kordić holds a PhD in Process Management and has around 20 years of banking experience. She served as Executive Director for Business and a Management Board member at CKB Banka, led the integration of Podgorička Banka and CKB, and gained international experience in process optimisation at Société Générale in Paris.", to: "Dr Sandra Kordić holds a PhD in Process Management and has around 20 years of banking experience. She served as Executive Director for Business and a Management Board member at CKB Banka (OTP Group), and led the integration of CKB and Podgorička Banka." },
  // 18 Dec review, section 4: University Mediteran exclusivity (Sandra's own wording).
  { doc: "section-partnersPage-en", path: 'items[_key=="k0"].summary', from: "University Mediteran in Podgorica is VIVUM’s academic partner for international education.", to: "University Mediteran in Podgorica is VIVUM’s academic partner for international education, and VIVUM works with it in exclusive cooperation, in accordance with our agreement." },
  { doc: "section-partnersPage-en", path: 'items[_key=="k1"].website', from: "https://kinster.ae/", to: "https://kinstergroup.com/about-us/" },
  {
    doc: "section-legalPages-en", path: "privacy.body",
    from: "This notice explains how VIVUM Group uses information submitted through its website. It is a draft for legal review and approval before launch.",
    to: "This notice explains how VIVUM Group uses information submitted through its website.",
  },
  {
    doc: "section-legalPages-en", path: "cookies.body",
    from: "This notice explains what the website stores in your browser. It is a draft for legal review and approval before launch.",
    to: "This notice explains what the website stores in your browser.",
  },
  {
    doc: "section-legalPages-en", path: 'privacy.sections[_key=="k5"].body',
    from: "Retention periods are to be confirmed by VIVUM before launch. Enquiries are kept only as long as needed to respond and follow up, unless the law requires longer.",
    to: "Enquiries are kept only as long as needed to respond and follow up on your request. They are then deleted or anonymised, unless the law requires them to be kept longer. You can ask us to delete your enquiry at any time.",
  },
  {
    doc: "section-siteText-en", path: "wellbeingPage.clinicIntro",
    from: "Clinic address, opening hours and contact details are to be confirmed. Use the appointment request form to share your preferences.",
    to: "Tell us which consultation or treatment interests you and your preferred dates. The team will confirm availability and send you the clinic details.",
  },
  // Education partner for the Indian market: Sandra's 3 Dec and 13 Dec emails both say "GT".
  { doc: "section-siteText-en", path: "education.partnerName", from: "ZT Group International", to: "GT Group International" },
  // 16 Dec review 4.15: no tuition figures on the site.
  { doc: "section-studyProgrammes-en", path: 'items[_key=="k0"].tuition', from: "Pending approval: the university’s Faculty of Tourism lists bachelor tuition of €1,500 a year if paid once, €1,600 in two instalments or €1,650 in multiple instalments.", to: "Tuition fees on request" },
  { doc: "section-partnersPage-en", path: 'items[_key=="k0"].profile.facts[_key=="k2"].v', from: "€1,500–1,650 a year", to: "Tuition fees on request" },
  { doc: "section-partnersPage-en", path: 'items[_key=="k0"].profile.facts[_key=="k2"].sub', from: "Depends on the payment plan. From the university’s website, pending approval", to: "Ask us through the enquiry form" },
  // 16 Dec review 4.16: bespoke services are priced on request.
  { doc: "section-consultingTraining-en", path: "terms[1]", from: "Open seminar: EUR 150–250 per participant per day", to: "Open seminar: price on request" },
  { doc: "section-consultingTraining-en", path: "termsNote", from: "Indicative prices in EUR, excluding VAT, are in the price list. The final price is confirmed after an initial conversation.", to: "Prices are on request and confirmed in a written quotation after an initial conversation. See Pricing & Quotations." },
  // 16 Dec review 3.12: one public address.
  { doc: "section-siteText-en", path: "contactDetails.email", from: "sandrakordic8@gmail.com", to: "info@vivumgroup.me" },
  // 16 Dec review 4.17: VIVUM programmes lead, AYUSH shown as partner clinics.
  { doc: "section-siteText-en", path: "wellbeingPage.pathwaysTitle", from: "Choose your wellbeing pathway", to: "VIVUM Longevity & Wellbeing Programmes" },
  { doc: "section-siteText-en", path: "wellbeingPage.clinicsTitle", from: "AYUSH clinics", to: "AYUSH Partner Clinics" },
  { doc: "section-siteText-en", path: "wellbeingPage.clinicsMapLabel", from: "AYUSH locations", to: "AYUSH clinic locations" },
  // 16 Dec review, item 1.1: plain-language area cards with the actions Sandra named.
  { doc: "section-divisions-en", path: 'items[_key=="k0"].description', from: "Ayurveda consultations and treatments in Podgorica and London, and VIVUM wellbeing programmes in Podgorica.", to: "VIVUM longevity and wellbeing programmes in Podgorica, and Ayurveda treatments at our partner clinics in Podgorica and London." },
  { doc: "section-divisions-en", path: 'items[_key=="k1"].description', from: "Strategy, performance, process improvement and responsible AI, with digital solutions delivered alongside technology partners.", to: "Practical help with strategy, performance, processes and responsible AI, plus EU projects, marketing and data protection (GDPR)." },
  { doc: "section-divisions-en", path: 'items[_key=="k2"].description', from: "Introductions to Kinster for employers seeking international recruitment.", to: "We introduce employers to Kinster, our recruitment partner, to find qualified international staff." },
  { doc: "section-divisions-en", path: 'items[_key=="k3"].description', from: "Study programmes at authorised institutions, with support through the application journey.", to: "Study at authorised universities, with help choosing a programme and preparing your application." },
  { doc: "section-divisions-en", path: 'items[_key=="k0"].cardCta', from: "Explore wellbeing", to: "Explore wellbeing programmes" },
  { doc: "section-divisions-en", path: 'items[_key=="k1"].cardCta', from: "Explore consulting", to: "Explore consulting services" },
  { doc: "section-divisions-en", path: 'items[_key=="k2"].cardCta', from: "Explore workforce", to: "Find international staff" },
  { doc: "section-divisions-en", path: 'items[_key=="k3"].cardCta', from: "Explore education", to: "Enquire about studying" },
  { doc: "section-home-en", path: "services.statement", from: "Explore each area to meet the specialists and find the right next step.", to: "Choose the area that fits what you need. Each card says what we offer, who it is for and where to go next." },
];

const removals: Removal[] = [
  // (16 Dec review 4.15: the Tuition fact now stays and reads "Tuition fees on request"; see changes above.)
];

const inserts: Insert[] = [
  // 16 Dec review 4.17 / 2.8: AYUSH listed as a partner company.
  {
    doc: "section-partnersPage-en",
    array: "items",
    id: "ayush",
    item: {
      _key: "k3",
      id: "ayush",
      name: "AYUSH",
      area: "wellbeing",
      type: "Wellbeing",
      location: "London, UK and Podgorica, Montenegro",
      role: "Ayurveda partner clinics",
      summary: "AYUSH is VIVUM’s partner company for Ayurveda consultations and treatments, with clinics in London and Podgorica.",
      vivumRole: "VIVUM introduces guests and arranges VIVUM wellbeing programmes in Podgorica.",
      partnerRole: "AYUSH provides Ayurveda consultations and treatments at its clinics.",
    },
  },
  // 18 Dec review, section 4: GT Group International on the Partners page (logo and website still to be supplied).
  {
    doc: "section-partnersPage-en",
    array: "items",
    id: "gt-group-international",
    item: {
      _key: "k-gt-group",
      id: "gt-group-international",
      name: "GT Group International",
      area: "education",
      type: "Education",
      location: "India",
      role: "Education partner for India",
      summary: "GT Group International is VIVUM’s education partner for prospective students in India.",
      vivumRole: "VIVUM helps prospective students explore study options in Montenegro and prepare their applications.",
      partnerRole: "GT Group International supports prospective students in India who are interested in studying in Montenegro.",
    },
  },
];

const read = async (doc: string, path: string) => {
  const v = await client.fetch<unknown>(`*[_id==$doc][0].${path}`, { doc });
  return (Array.isArray(v) ? v[0] : v) as string | null | undefined; // a [_key==…] filter returns an array
};
let tx = client.transaction();
let n = 0;
for (const c of changes) {
  const current = await read(c.doc, c.path);
  if (current === c.to) { console.log(`= already updated   ${c.doc} ${c.path}`); continue; }
  if (current !== c.from) { console.log(`! SKIPPED (edited in the Studio or missing)   ${c.doc} ${c.path}\n    now: ${String(current).slice(0, 100)}`); continue; }
  console.log(`${apply ? "+" : "~"} ${apply ? "updating" : "would update"}   ${c.doc} ${c.path}`);
  tx = tx.patch(c.doc, (p) => p.set({ [c.path]: c.to }));
  n++;
}
for (const r of removals) {
  const current = await read(r.doc, r.labelPath);
  if (current === undefined || current === null) { console.log(`= already removed   ${r.doc} ${r.path}`); continue; }
  if (current !== r.label) { console.log(`! SKIPPED (entry changed)   ${r.doc} ${r.path}`); continue; }
  console.log(`${apply ? "-" : "~"} ${apply ? "removing" : "would remove"}   ${r.doc} ${r.path}`);
  tx = tx.patch(r.doc, (p) => p.unset([r.path]));
  n++;
}
for (const ins of inserts) {
  const ids = await client.fetch<string[] | null>(`*[_id==$doc][0].${ins.array}[].id`, { doc: ins.doc });
  if (ids?.includes(ins.id)) { console.log(`= already listed   ${ins.doc} ${ins.array} ${ins.id}`); continue; }
  console.log(`${apply ? "+" : "~"} ${apply ? "adding" : "would add"}   ${ins.doc} ${ins.array} ${ins.id}`);
  tx = tx.patch(ins.doc, (p) => p.setIfMissing({ [ins.array]: [] }).append(ins.array, [ins.item]));
  n++;
}
if (apply && n) { await tx.commit(); console.log(`Done: ${n} field(s) updated. Live pages refresh within about a minute.`); }
else console.log(apply ? "Nothing to update." : `Dry run: ${n} field(s) would change. Re-run with --apply to write.`);
