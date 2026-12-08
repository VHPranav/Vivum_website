import { workforceIntroduction } from "./workforce";

// Area pages still "in preparation". Each shows its audience, structure and real enquiry form now,
// so the URL can already be shared (Sandra, 12 Nov: each landing page must work on its own).

export type StubPage = {
  label: string;
  title: string;
  lede: string;
  /** Audience paths (Sphere-style routing), e.g. For employers. */
  paths?: { id: string; title: string; body: string; points: string[] }[];
  stepsTitle?: string;
  steps?: string[];
  sections: string[];
  note?: string;
};

const landing = [
  "A headline addressing this audience",
  "Client needs and how we help",
  "Services or programmes",
  "How the process works",
  "Verified credentials, partners or testimonials",
  "Frequently asked questions",
  "One primary call to action and a tailored enquiry form",
];

export const pages = {
  wellbeing: {
    label: "Longevity & Wellbeing",
    title: "Treatments and programmes for lasting wellbeing.",
    lede: "Ayurveda, wellbeing and longevity-related treatments and programmes in Montenegro, starting with a personal consultation.",
    stepsTitle: "What this page will explain",
    steps: [
      "Who the services are designed for",
      "Available treatments and programmes",
      "What you can expect from the experience",
      "Practitioners and their verified qualifications",
      "Where services are delivered",
      "How to request an appointment",
    ],
    sections: landing,
    note: "Our offer centres on treatments and programmes. Where partner hotels are involved, accommodation is arranged with the hotel and described separately. Health-related wording will be reviewed before publishing.",
  },
  workforce: {
    label: "International Workforce Solutions",
    title: "International recruitment for employers",
    lede: workforceIntroduction,
    sections: landing,
  },
  education: {
    label: "International Education",
    title: "Study opportunities, with support from first question to application.",
    lede: "We present programmes from institutions we are authorised to represent and help prospective international students understand requirements and organise their application documents.",
    stepsTitle: "The application journey",
    steps: [
      "Enquiry and first conversation",
      "Choosing a programme",
      "Understanding requirements",
      "Organising application documents",
      "Application submitted to the university",
      "The university’s independent decision",
    ],
    sections: landing,
    note: "Admission and academic decisions remain with the university. VIVUM does not guarantee admission, visas or residence permits.",
  },
  about: {
    label: "About",
    title: "About VIVUM Group",
    lede: "An international group rooted in Montenegro, connecting expertise, people and opportunities across four areas of activity.",
    stepsTitle: "This page will introduce",
    steps: ["Our company and story", "Our expertise", "International connections", "Our hands-on approach", "The people behind each area"],
    sections: [],
    note: "Company history, legal identity and team profiles require VIVUM approval.",
  },
  partners: {
    label: "Partners",
    title: "Partners and experience",
    lede: "The universities, recruitment partners, technology partners and partner hotels we work with, and the projects we have delivered together.",
    stepsTitle: "This page will show",
    steps: ["Approved partner logos and descriptions", "The role of each partner", "Relevant projects", "Verified testimonials"],
    sections: [],
    note: "Only partners, projects and testimonials confirmed for publication will be shown.",
  },
} satisfies Record<string, StubPage>;

export const legalPages = {
  privacy: {
    title: "Privacy notice",
    body: "This notice explains how VIVUM Group uses information submitted through its website. It is a draft for legal review and approval before launch.",
    sections: [
      { title: "Who we are", body: "VIVUM Group d.o.o., Podgorica, Montenegro, is responsible for the information you send through this website. Questions about this notice can be sent through the Contact page." },
      { title: "Information you send us", body: "Depending on the form, we ask for your name, email address, phone number, country, preferred service and the details needed to understand your enquiry. Please leave out medical history, identity documents and document numbers." },
      { title: "Why we use it", body: "We use your details to reply to your enquiry, route it to the right team, discuss the service you asked about and keep a record of the conversation. We rely on your consent, which you give by ticking the box on the form, and on our legitimate interest in running the service." },
      { title: "How we handle enquiries", body: "When enquiry delivery is enabled, the site stores your submission, a reference and the time you confirmed this notice. Your enquiry goes to the team responsible for responding. Hosting, storage and email providers process it on our behalf." },
      { title: "Partners", body: "If you ask about studying or hiring, we may share your enquiry with the relevant partner, such as University Mediteran or Kinster, only so that they can respond to you. They handle it under their own notices." },
      { title: "How long we keep it", body: "Retention periods are to be confirmed by VIVUM before launch. Enquiries are kept only as long as needed to respond and follow up, unless the law requires longer." },
      { title: "Your rights", body: "You can ask to see the information we hold about you, correct it, delete it, restrict its use, object to it or withdraw your consent at any time. You can also complain to the data protection authority in Montenegro or in your own country." },
      { title: "International transfers", body: "Our providers may process information outside Montenegro. Where they do, we ask for appropriate safeguards." },
      { title: "Contact", body: "Use the Contact page to ask about information you submitted, request a correction or ask for deletion. Include your enquiry reference if you have it." },
    ],
  },
  terms: {
    title: "Website terms",
    body: "The website explains VIVUM Group’s services and lets you submit an enquiry.",
    sections: [
      { title: "Enquiries and service agreements", body: "An enquiry does not confirm an appointment, a price or a contract. Before committing, confirm the provider, scope, total cost and applicable payment, cancellation and refund terms in writing." },
      { title: "Wellbeing and accommodation", body: "Discuss treatment suitability with the responsible practitioner. If you choose hotel accommodation, confirm the accommodation terms separately with the hotel." },
      { title: "Workforce and education", body: "Employers make hiring decisions and universities make admission decisions. Submitting an enquiry does not guarantee a placement, admission, visa, permit or residence status." },
    ],
  },
  cookies: {
    title: "Cookies and analytics",
    body: "This notice explains what the website stores in your browser. It is a draft for legal review and approval before launch.",
    sections: [
      { title: "What are cookies", body: "Cookies and similar browser storage are small files a website saves on your device so it can remember choices or measure how it is used." },
      { title: "Essential storage", body: "The website keeps only what it needs to work, such as remembering your language and your cookie choice. This does not need your consent and is not used for advertising." },
      { title: "Optional analytics", body: "Analytics stays off until you allow it. If you allow it, the website can measure page visits, completed enquiries and clicks to WhatsApp so we can improve the site. Your enquiry details are kept separate from analytics." },
      { title: "No advertising cookies", body: "The website does not use cookies to show you advertising or to follow you across other websites." },
      { title: "Changing your choice", body: "Use Analytics preferences at the bottom of the website to change your choice at any time. You can also clear saved site preferences and cookies from your browser settings." },
      { title: "Contact", body: "Questions about cookies can be sent through the Contact page." },
    ],
  },
};

export const contactPage = {
  label: "Contact",
  title: "Contact VIVUM Group",
  lede: "Choose the area you are interested in so your message reaches the right person. You can also reach us by phone or email.",
};
