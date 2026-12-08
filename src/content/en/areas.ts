import { appointmentRequest, wellbeingOverview } from "./wellbeing-pathways";
// Area pages — one structure for all four areas, after the Tresmares Capital "Financial Solutions"
// pages: symbol hero + facts row → scattered gallery with sticky text → grey table → other areas.
// Facts are descriptive only (no invented figures, dates, partners or prices). Consulting rows come
// from Sandra's source documents (see consulting.ts). Client approval required before launch.

import { consulting } from "./consulting";
import { workforceCta, workforceIntroduction } from "./workforce";

export type AreaFact = { k: string; v: string };
export type AreaTableGroup = { name: string; rows: string[][] };
export type AreaPage = {
  /** Title split over two lines, as in the reference. */
  title: [string, string];
  lede: string;
  facts: AreaFact[];
  gallery: { heading: string; text: string; images: string[] };
  table?: { heading: [string, string]; intro: string; columns: string[]; groups: AreaTableGroup[]; note?: string };
  cta: { label: string; href: string };
  approval: string;
};

export const areaPages = {
  wellbeing: {
    title: ["Longevity &", "Wellbeing"],
    lede: wellbeingOverview,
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
    table: {
      heading: ["Service", "Overview"],
      intro: "Five service areas, one consistent way of working. Each can be contracted on its own; most clients start with a short, well-defined engagement.",
      columns: ["Service area", "Typical duration", "", "Commercial basis"],
      groups: consulting.services.categories.map((c) => ({
        name: c.name,
        rows: c.duration.split(" · ").map((d, i) => [d, "", i === 0 ? c.pricingBasis : ""]),
      })),
    },
    cta: { label: "Discuss your business needs", href: "#enquiry" },
    approval: "service descriptions and commercial basis (from Sandra’s documents)",
  },
  workforce: {
    title: ["International", "Workforce Solutions"],
    lede: workforceIntroduction,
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
    cta: { label: workforceCta, href: "#enquiry" },
    approval: "employer and sourcing markets, sectors and example roles",
  },
  education: {
    title: ["International", "Education"],
    lede: "We present programmes from institutions we are authorised to represent and help prospective international students understand requirements and organise their application documents.",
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
