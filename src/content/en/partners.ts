import type { DivisionId } from "./common";

export type Partner = {
  id: string;
  name: string;
  area: DivisionId;
  type: string;
  location?: string;
  role: string;
  summary: string;
  vivumRole: string;
  partnerRole: string;
  website?: string;
  logo?: string;
  photo?: string;
  /** Optional detail for the featured section on the division page. Sourced from the partner pack; indicative only. */
  profile?: {
    eyebrow: string;
    facts: { k: string; v: string; sub?: string }[];
    stepsLabel: string;
    steps: { name: string; time?: string }[];
    note: string;
  };
};

export const outRiftMediaPartner: Partner = {
  id: "outrift-media",
  name: "Outrift Media",
  area: "consulting",
  type: "Technology",
  location: "UAE",
  role: "Technology delivery",
  summary: "Outrift Media is VIVUM’s technology delivery partner.",
  vivumRole: "VIVUM helps clients define business requirements and oversee implementation.",
  partnerRole: "Outrift develops and implements the agreed digital solutions.",
  website: "https://www.outriftmedia.com/about",
  logo: "/images/partners/outrift-logo.png",
  profile: {
    eyebrow: "Technology delivery partner",
    facts: [
      { k: "Role", v: "Builds and implements the agreed solution" },
      { k: "Based in", v: "UAE" },
      { k: "VIVUM’s part", v: "Assessment, requirements and oversight" },
      { k: "Scope", v: "Agreed per project", sub: "Integrations and technical handover where scoped" },
    ],
    stepsLabel: "How a digital project runs",
    steps: [
      { name: "Business assessment and design", time: "VIVUM" },
      { name: "Technology delivery", time: "Outrift Media" },
      { name: "Governance and performance", time: "VIVUM" },
    ],
    note: "VIVUM assesses the business and sets priorities, Outrift Media builds and implements the agreed solution, and where agreed VIVUM oversees implementation and reviews performance against agreed measures.",
  },
};

export const partnersPage = {
  title: ["VIVUM", "Partners"] as [string, string],
  lede: "Explore how VIVUM works with specialist organisations across its four divisions.",
  filterLabel: "Filter by",
  filters: { area: "Area", type: "Partner type" },
  all: "All",
  rows: { area: "Area", type: "Partner type", location: "Location", role: "Role" },
  contact: "Ask about this partnership",
  moreInfo: "More information",
  panel: {
    vivumRole: "VIVUM’s role",
    partnerRole: "{partner}’s role",
    visit: "Visit {partner} website",
    websitePending: "Website to be confirmed",
    factPending: "TBC – VIVUM input",
  },
  close: "Close",
  approval: "partner names, logos, descriptions and permission to publish",
  items: [
    {
      id: "university-mediteran",
      name: "University Mediteran",
      area: "education",
      type: "Academic",
      location: "Podgorica, Montenegro",
      role: "International education",
      summary: "University Mediteran in Podgorica is VIVUM’s academic partner for international education, and VIVUM works with it in exclusive cooperation, in accordance with our agreement.",
      vivumRole: "VIVUM helps prospective students explore study options, understand entry requirements and prepare their applications.",
      partnerRole: "The university manages formal applications and makes admission decisions.",
      website: "https://unimediteran.net/?lang=en",
      logo: "/images/partners/unimediteran-logo-full.png",
      profile: {
        eyebrow: "Academic partner",
        facts: [
          { k: "Programme", v: "Tourism and Hospitality Management", sub: "Undergraduate, three years, 180 ECTS" },
          { k: "Based in", v: "Podgorica, Montenegro" },
          { k: "Admission", v: "Decided by the university" },
        ],
        stepsLabel: "How an application runs",
        steps: [
          { name: "Share your study interests", time: "You" },
          { name: "Discuss suitable options", time: "VIVUM and you" },
          { name: "Prepare your documents", time: "VIVUM and you" },
          { name: "Apply through the university", time: "You" },
          { name: "Review and admission decision", time: "University" },
        ],
        note: "Admission and academic decisions remain with the university. VIVUM does not guarantee admission, visas or residence permits.",
      },
    },
    {
      id: "gt-group-international",
      name: "GT Group International",
      area: "education",
      type: "Education",
      location: "India",
      role: "Education partner for India",
      summary: "GT Group International is VIVUM’s education partner for prospective students in India.",
      vivumRole: "VIVUM helps prospective students explore study options in Montenegro and prepare their applications.",
      partnerRole: "GT Group International supports prospective students in India who are interested in studying in Montenegro.",
      // Logo and website to be supplied by VIVUM (18 Dec review, section 4); see docs/REPLY-SANDRA-OPEN-ITEMS.md.
    },
    {
      id: "kinster",
      name: "Kinster",
      area: "workforce",
      type: "Recruitment",
      location: "India and the UAE",
      role: "International recruitment",
      summary: "Kinster is VIVUM’s recruitment partner for employers seeking international talent.",
      vivumRole: "VIVUM introduces employers to Kinster and facilitates business communication.",
      partnerRole: "Kinster contracts directly with employers and delivers the recruitment services agreed with them.",
      website: "https://kinstergroup.com/about-us/",
      logo: "/images/partners/kinster-logo.svg",
      profile: {
        eyebrow: "Recruitment partner",
        facts: [
          { k: "Licensed recruiter", v: "Ministry of External Affairs, Government of India", sub: "RA No. B-1928/KER/PER/100/5/10371/2023" },
          { k: "Contract", v: "Directly with the employer, for the services agreed" },
          { k: "Indicative timeline", v: "About 90–120 days from signed agreement to arrival" },
          { k: "VIVUM’s part", v: "Introduction and business communication" },
        ],
        stepsLabel: "From agreement to arrival",
        steps: [
          { name: "Service agreement", time: "About 1 day" },
          { name: "Job order", time: "About 1 day" },
          { name: "Sourcing", time: "14–21 days" },
          { name: "Screening", time: "7–10 days" },
          { name: "Shortlist", time: "About 7 days" },
          { name: "Employer interviews and offer", time: "Varies" },
          { name: "Permits", time: "About 30 days" },
          { name: "Travel and arrival", time: "14–20 days" },
        ],
        note: "Timings are indicative and depend on the employer, the authorities and the role. Fees are agreed in Kinster’s service agreement. Visas and permit outcomes are not guaranteed.",
      },
    },
    outRiftMediaPartner,
    {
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
  ] satisfies Partner[],
};
