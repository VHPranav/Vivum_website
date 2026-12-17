import { workforceCta } from "./workforce";
import { appointmentRequest } from "./wellbeing-pathways";
// Shared English copy: navigation, the four business areas, footer and form wording.
// Area names, navigation and calls to action follow Sandra Kordić's direction of 12 Nov 2026
// ("Vivum website — answer on WhatsApp proposals"), which supersedes the 7 Nov master brief on these points.

export type DivisionId = "wellbeing" | "consulting" | "workforce" | "education";

export type Division = {
  id: DivisionId;
  n: string;
  name: string;
  /** Short label for tabs and anchors. */
  short: string;
  description: string;
  /** Link label on cards. */
  cardCta: string;
  /** The page's one primary action. */
  pageCta: string;
  href: string;
  audience: string;
  highlights: string[];
  /** Sub-paths shown in the services menu. */
  paths: { label: string; href: string }[];
  imageNeed: string;
  /** Self-hosted image (AI-generated in Google Flow; client approval required). */
  photo?: { src: string; alt: string };
};

export const divisions: Division[] = [
  {
    id: "wellbeing",
    photo: { src: "/images/vivum-wellbeing.webp", alt: "Calm treatment room with Mediterranean light" },
    n: "01",
    name: "Longevity & Wellbeing",
    short: "Wellbeing",
    description: "VIVUM longevity and wellbeing programmes in Podgorica, and Ayurveda treatments at our partner clinics in Podgorica and London.",
    cardCta: "Explore wellbeing programmes",
    pageCta: appointmentRequest,
    href: "/wellbeing",
    audience: "Individuals and guests looking for treatments and programmes",
    highlights: ["Ayurveda treatments", "Wellbeing & longevity programmes", "Accommodation arranged separately"],
    paths: [
      { label: "Treatments & programmes", href: "/wellbeing" },
      { label: appointmentRequest, href: "/wellbeing#enquiry" },
    ],
    imageNeed: "Calm treatment or programme setting in Montenegro (genuine photography; warm tone)",
  },
  {
    id: "consulting",
    photo: { src: "/images/vivum-consulting.webp", alt: "Team working session in a bright meeting room" },
    n: "02",
    name: "Business Transformation & Executive Advisory",
    short: "Consulting",
    description: "Practical help with strategy, performance, processes and responsible AI, plus EU projects, marketing and data protection (GDPR).",
    cardCta: "Explore consulting services",
    pageCta: "Discuss your business needs",
    href: "/consulting",
    audience: "Owners, CEOs and management teams",
    highlights: ["Strategy & performance", "Process improvement", "AI readiness & governance"],
    paths: [
      { label: "Services", href: "/consulting#services" },
      { label: "Discuss your business needs", href: "/consulting#enquiry" },
    ],
    imageNeed: "Workshop or working session with a management team",
  },
  {
    id: "workforce",
    photo: { src: "/images/vivum-workforce.webp", alt: "Hospitality team at work in a hotel kitchen by the sea" },
    n: "03",
    name: "International Workforce Solutions",
    short: "Workforce",
    description: "We introduce employers to Kinster, our recruitment partner, to find qualified international staff.",
    cardCta: "Find international staff",
    pageCta: workforceCta,
    href: "/workforce",
    audience: "Employers seeking international recruitment",
    highlights: ["Staffing requirements", "Introduction to Kinster", "Direct agreement with Kinster"],
    paths: [
      { label: workforceCta, href: "/workforce#enquiry" },
    ],
    imageNeed: "Hospitality or construction team at work (confirmed sectors only)",
  },
  {
    id: "education",
    photo: { src: "/images/vivum-education.webp", alt: "Students crossing a sunny stone university courtyard" },
    n: "04",
    name: "International Education",
    short: "Education",
    description: "Study at authorised universities, with help choosing a programme and preparing your application.",
    cardCta: "Enquire about studying",
    pageCta: "Enquire about study programmes",
    href: "/education",
    audience: "Prospective international students",
    highlights: ["Authorised institutions & programmes", "Application document support", "Clear application journey"],
    paths: [
      { label: "Study programmes", href: "/education#programmes" },
      { label: "Enquire about study programmes", href: "/education#enquiry" },
    ],
    imageNeed: "Students in a Montenegrin campus or city setting (with permission)",
  },
];

export const nav = {
  home: { label: "Home", href: "/" },
  about: { label: "About", href: "/about" },
  services: { label: "Our Services", href: "/#services" },
  partners: { label: "Partners", href: "/partners" },
  contact: { label: "Contact", href: "/contact" },
};

export const ui = {
  skipToContent: "Skip to content",
  menu: "Menu",
  close: "Close",
  languageSoon: "Montenegrin version in preparation",
  contactCta: "Get in touch",
  approvalRequired: "Client approval required",
  imagePlaceholder: "Image placeholder",
  scroll: "Scroll",
  localTime: "Podgorica",
  homeLabel: "VIVUM Group home",
  mainNavLabel: "Main",
  mobileNavLabel: "Mobile",
  languageLabel: "Language",
};

export const footer = {
  statement: "Every next step starts with a conversation.",
  cta: "Contact us",
  groups: [
    { title: "Our services", links: divisions.map((d) => ({ label: d.name, href: d.href })) },
    {
      title: "Company",
      links: [
        { label: "About VIVUM", href: "/about" },
        { label: "Partners", href: "/partners" },
        { label: "Contact", href: "/contact" },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Privacy", href: "/privacy" },
        { label: "Terms", href: "/terms" },
        { label: "Cookies", href: "/cookies" },
      ],
    },
  ],
};

export const formCopy = {
  required: "Required",
  optional: "optional",
  name: "Full name",
  email: "Email",
  phone: "Phone or WhatsApp",
  country: "Country",
  message: "Message",
  consent:
    "I agree that VIVUM Group may use these details to respond to my enquiry, as described in the Privacy notice. Please do not include health information or identity documents in this form.",
  privacyLink: "Privacy notice",
  sending: "Sending…",
  successTitle: "Thank you — your enquiry has been received.",
  successBody: "The right person will reply by email. A copy of your request is shown below for reference.",
  previewNote:
    "Review build: the form validates on the server, but delivery to a mailbox is not connected until VIVUM confirms the recipient address.",
  errorSummary: "Please check the highlighted fields.",
  routedTo: "Goes to",
};
