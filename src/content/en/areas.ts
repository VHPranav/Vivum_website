import { appointmentRequest, wellbeingOverview } from "./wellbeing-pathways";
// Area pages — one structure for all four areas, after the Tresmares Capital "Financial Solutions"
// pages: symbol hero + facts row → scattered gallery with sticky text → grey table → other areas.
// Facts are descriptive only (no invented figures, dates, partners or prices). Consulting rows come
// from Sandra's source documents (see consulting.ts). Client approval required before launch.

import { consulting } from "./consulting";
import { workforceCta, workforceIntroduction } from "./workforce";

export type AreaFact = { k: string; v: string };
export type AreaTableGroup = { name: string; rows: string[][] };
/** Commercial summary shown under the audience section (18 Dec review, section 5). `draft` content is placeholder text, shown in review mode only until the partner confirms it. */
export type AreaCommercial = {
  heading: string;
  intro: string;
  lists: { title: string; items: string[] }[];
  role: { title: string; body: string };
  draft: boolean;
};
export type AreaPage = {
  /** Title split over two lines, as in the reference. */
  title: [string, string];
  lede: string;
  intro: { offer: string; audience: string; enquiryLabel: string };
  facts: AreaFact[];
  gallery: { heading: string; text: string; images: string[] };
  commercial?: AreaCommercial;
  table?: { heading: [string, string]; intro: string; columns: string[]; groups: AreaTableGroup[]; note?: string };
  cta: { label: string; href: string };
  approval: string;
};

export const areaPages = {
  wellbeing: {
    title: ["Longevity &", "Wellbeing"],
    lede: wellbeingOverview,
    intro: {
      offer: "Explore VIVUM wellbeing programmes and Ayurveda consultations and treatments at AYUSH clinics in Podgorica and London.",
      audience: "If you’re exploring a wellbeing programme in Podgorica or are interested in an Ayurveda consultation or treatment in Podgorica or London, we can help you choose a starting point.",
      enquiryLabel: "Enquire about wellbeing",
    },
    facts: [
      { k: "Pathways", v: "Podgorica · London · VIVUM programmes" },
      { k: "Focus", v: "Ayurveda · Wellbeing · Longevity" },
      { k: "Format", v: "Treatments & programmes" },
      { k: "Accommodation", v: "Arranged separately" },
      { k: "First step", v: "Personal consultation" },
      { k: "Languages", v: "English · Montenegrin" },
    ],
    gallery: {
      heading: "Personal care rooted in Ayurveda tradition",
      text: "At AYUSH, an individual consultation is the starting point. Your practitioner discusses your goals, explains which treatments may be suitable, and helps you decide how to proceed.",
      images: ["/images/vivum-wellbeing.webp", "/images/wheel-01.webp", "/images/wheel-02.webp", "/images/wheel-03.webp"],
    },
    table: {
      heading: ["Treatments &", "Programmes"],
      intro: "Our offer centres on treatments and programmes. Where partner hotels are involved, accommodation is arranged with the hotel and described separately.",
      columns: ["Offer", "What it is", "Format", "Delivered with"],
      groups: [
        { name: "Consultation", rows: [["Personal consultation", "One-to-one", "VIVUM"]] },
        { name: "Treatments", rows: [["Ayurveda treatments", "Individual sessions", "Qualified practitioners"]] },
        {
          name: "Programmes",
          rows: [
            ["Wellbeing programmes", "Multi-day", "VIVUM"],
            ["Longevity-related programmes", "Multi-day", "VIVUM"],
          ],
        },
      ],
    },
    cta: { label: appointmentRequest, href: "#enquiry" },
    approval: "treatment list, practitioners and partner hotels",
  },
  consulting: {
    title: ["Business Transformation", "& Executive Advisory"],
    lede: consulting.hero.value,
    intro: {
      offer: "We help businesses improve strategy, performance and day-to-day operations, and identify where AI can help.",
      audience: "We work with business owners, executives and management teams who want to set a clearer direction, improve how their company runs or assess where digital tools and AI can help.",
      enquiryLabel: "Discuss your business needs",
    },
    facts: [
      { k: "Led by", v: "Dr Sandra Kordić" },
      { k: "Service areas", v: "5" },
      { k: "For", v: "Owners, CEOs & management teams" },
      { k: "Sectors", v: "Growing & regulated companies" },
      { k: "Commercial basis", v: "Fixed fee, quote or retainer" },
      { k: "Digital delivery", v: "With technology partners" },
    ],
    gallery: {
      heading: "Clear direction and measurable results",
      text: "We start with how your company really works today, then agree outcome, duration and fee before any work begins.",
      images: ["/images/vivum-consulting.webp", "/images/wheel-04.webp", "/images/wheel-05.webp", "/images/wheel-07.webp"],
    },
    cta: { label: "Discuss your business needs", href: "#enquiry" },
    approval: "service descriptions and commercial basis (from Sandra’s documents)",
  },
  workforce: {
    title: ["International", "Workforce Solutions"],
    lede: workforceIntroduction,
    intro: {
      offer: "We introduce employers to Kinster, our recruitment partner, and help coordinate communication during the hiring process.",
      audience: "This service is for employers looking to hire internationally. You can start by sharing the roles you need to fill, how many people you need and when you expect them to start.",
      enquiryLabel: "Submit a staffing enquiry",
    },
    facts: [
      { k: "For", v: "Employers" },
      { k: "Introduction", v: "VIVUM" },
      { k: "Recruitment partner", v: "Kinster" },
      { k: "Hiring decision", v: "Employer" },
    ],
    gallery: {
      heading: "International recruitment for employers",
      text: "VIVUM introduces you to Kinster and helps you communicate throughout the process. You agree the recruitment services directly with Kinster.",
      images: ["/images/vivum-workforce.webp", "/images/wheel-09.webp", "/images/wheel-10.webp", "/images/wheel-06.webp"],
    },
    // DUMMY CONTENT: placeholder lists for the review site. VIVUM and Kinster must confirm the industries, profiles and benefits before launch
    // (see docs/REPLY-SANDRA-OPEN-ITEMS.md). Only the "role" wording comes from Sandra's 18 Dec review. Set `draft: false` once confirmed.
    commercial: {
      heading: "What employers can expect",
      intro: "A summary of the sectors, profiles and support available through our recruitment partner Kinster.",
      lists: [
        { title: "Key industries and sectors", items: ["Hospitality and tourism", "Construction", "Healthcare and care services", "Logistics and warehousing", "Manufacturing", "Retail and services"] },
        { title: "Professional profiles", items: ["Cooks, chefs and kitchen staff", "Hotel and restaurant staff", "Construction workers and site supervisors", "Drivers and warehouse operatives", "Nurses and care workers", "Technicians and skilled trades"] },
        { title: "Benefits for employers", items: ["Candidates sourced and screened by the recruitment partner", "One agreement, directly with the recruitment partner", "A local contact in Montenegro throughout the process", "Clear stages from agreement to arrival", "Support with documents and communication"] },
      ],
      role: {
        title: "VIVUM’s role",
        body: "VIVUM is a local and regional business partner that facilitates international recruitment. We introduce employers to Kinster and support business communication between the employer and the recruitment partner.",
      },
      draft: true,
    },
    cta: { label: workforceCta, href: "#enquiry" },
    approval: "employer and sourcing markets, sectors and example roles",
  },
  education: {
    title: ["International", "Education"],
    lede: "We present programmes from institutions we are authorised to represent and help prospective international students understand requirements and organise their application documents.",
    intro: {
      offer: "We help students explore study programmes from our authorised partners, understand entry requirements and prepare their application documents.",
      audience: "We support prospective international students who are comparing study options or preparing to apply. Tell us what you’d like to study and when you hope to start.",
      enquiryLabel: "Enquire about studying",
    },
    facts: [
      { k: "For", v: "International students" },
      { k: "Institutions", v: "Authorised partners only" },
      { k: "Support", v: "Requirements & documents" },
      { k: "Decision", v: "By the university" },
      { k: "First step", v: "Enquiry & conversation" },
      { k: "Languages", v: "English · Montenegrin" },
    ],
    gallery: {
      heading: "Your path to study, step by step",
      text: "From the first question to a complete application: clear guidance on programmes, requirements and documents.",
      images: ["/images/vivum-education.webp", "/images/wheel-11.webp", "/images/wheel-12.webp", "/images/wheel-08.webp"],
    },
    table: {
      heading: ["Application", "Journey"],
      intro: "The application journey, step by step. Admission and academic decisions always remain with the university.",
      columns: ["Journey", "Step", "", "Led by"],
      groups: [
        {
          name: "Before you apply",
          rows: [
            ["Enquiry and first conversation", "", "VIVUM"],
            ["Choosing a programme", "", "Student, with VIVUM"],
            ["Understanding requirements", "", "VIVUM"],
          ],
        },
        {
          name: "Application",
          rows: [
            ["Organising application documents", "", "Student, with VIVUM"],
            ["Application submitted to the university", "", "Student, with VIVUM"],
            ["Independent admission decision", "", "University"],
          ],
        },
      ],
      note: "VIVUM does not guarantee admission, visas or residence permits.",
    },
    cta: { label: "Enquire about study programmes", href: "#enquiry" },
    approval: "authorised institutions and programme list",
  },
} satisfies Record<string, AreaPage>;
