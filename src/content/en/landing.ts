import { consulting } from "./consulting";
import type { DivisionId } from "./common";

// Draft answers use only the supplied brief and existing service copy. VIVUM should review
// service details before launch; approved names, qualifications and testimonials are separate.
export type LandingContent = {
  audience: string;
  process: { title: string; body: string }[];
  faq: { q: string; a: string }[];
  responsibilities: { title: string; body: string }[];
  evidenceNeeded: string;
};

export const landingContent: Record<DivisionId, LandingContent> = {
  wellbeing: {
    audience: "For people exploring Ayurveda treatments in Podgorica and London or wellbeing programmes in Podgorica.",
    process: [
      { title: "Tell us your interests", body: "Choose a consultation, treatments or a programme and share your preferred dates. Please keep medical details out of the enquiry form." },
      { title: "Start with a consultation", body: "Discuss your goals and suitability with the practitioner before deciding on treatments." },
      { title: "Agree your programme", body: "Confirm the proposed treatments, delivery location, dates and fees before booking." },
      { title: "Confirm any accommodation separately", body: "Where a partner hotel is involved, treatment services and accommodation are explained separately." },
    ],
    faq: [
      { q: "Where do I start?", a: "Request an appointment and share your preferred dates. The team will confirm availability." },
      { q: "Is accommodation included?", a: "Our offer centres on treatments and programmes. Accommodation with a partner hotel is described and arranged separately; confirm the inclusions before booking." },
      { q: "Can I choose a treatment before the consultation?", a: "You can tell us what interests you. The practitioner will discuss suitability and recommendations during your consultation." },
      { q: "Should I send my medical history with the enquiry?", a: "Please do not include health information in this form. Discuss relevant medical details directly with the practitioner during the consultation." },
    ],
    responsibilities: [
      { title: "Practitioners", body: "Discuss individual needs and suitability for treatments. Ask for the relevant practitioner's qualifications before booking." },
      { title: "Partner hotels", body: "Provide accommodation under the hotel's own booking arrangements. Treatment and accommodation inclusions should be confirmed separately." },
    ],
    evidenceNeeded: "approved treatment and programme details, practitioner names and verified qualifications, delivery locations and partner hotels",
  },
  consulting: {
    audience: "For business owners, leaders and management teams seeking clearer direction and practical improvements.",
    process: consulting.process.steps,
    faq: consulting.faq.items,
    responsibilities: [
      { title: "VIVUM advisory", body: "Leads the advisory work, diagnoses needs, designs processes and specifies requirements. Coordinates partners and checks agreed results." },
      { title: "Technology and legal partners", body: "Technology partners deliver development, integration and licences. Engaged legal experts confirm legal applicability and provide legal opinions. Their scope and fees are agreed separately." },
    ],
    evidenceNeeded: "approved biography, verified qualifications and portrait for Dr Sandra Kordić, and any authorised partner or client references",
  },
  workforce: {
    audience: "For employers hiring internationally through Kinster.",
    process: [
      { title: "Share your staffing requirements", body: "Tell VIVUM which roles you need to fill, how many people you need, the work location and your expected start date. VIVUM introduces you to Kinster and facilitates communication." },
      { title: "Agree the scope and job order", body: "You sign a service agreement directly with Kinster. You provide the job descriptions, required qualifications and employment conditions, and Kinster reviews the job order with you." },
      { title: "Review Kinster’s shortlist", body: "Kinster sources and screens candidates using a vacancy advert you approve. Kinster verifies qualifications and experience and sends you a shortlist." },
      { title: "Interview and make offers", body: "You interview and select candidates, then issue offers and employment contracts. Kinster explains the terms to selected candidates and records their acceptance." },
      { title: "Prepare for arrival", body: "You complete the employer-side permit steps and arrange pickup, accommodation and induction. Kinster prepares candidate documents, supports visa steps, briefs candidates, arranges travel and confirms arrival." },
    ],
    faq: [
      { q: "What should I include in my staffing request?", a: "Include the roles, headcount, work location and expected start date, plus the contract duration, required qualifications and employment conditions you can offer." },
      { q: "Who provides recruitment services and agrees fees?", a: "Kinster contracts directly with you for the agreed recruitment services and sets out fees in its service agreement. VIVUM facilitates the introduction and business communication." },
      { q: "Who advertises roles, screens candidates and makes hiring decisions?", a: "Kinster uses an advert you approve, sources candidates, verifies their experience and qualifications, and sends a shortlist. You interview candidates and make the final hiring decision." },
      { q: "Who handles work and residence permits?", a: "You handle the employer-side permit application. Kinster prepares and checks candidate documents and supports candidate-side visa steps. Workers can start only once their work and residence permits are valid for the employer, role and location." },
      { q: "How long does recruitment take?", a: "Kinster’s pack gives an indicative timeline of about 90–120 days from a signed service agreement to arrival, depending on visa approval. Confirm timing with Kinster for your vacancy." },
    ],
    responsibilities: [
      { title: "VIVUM", body: "Introduces employers to Kinster and facilitates business communication as the local contact." },
      { title: "Kinster", body: "Contracts directly with employers and delivers the agreed recruitment services, including sourcing, screening, candidate documents and visa support." },
      { title: "Employer", body: "Defines the roles and employment conditions, makes hiring decisions, issues contracts, and handles employer-side permits, workplace arrangements and induction." },
    ],
    evidenceNeeded: "employer and sourcing markets, sectors and example roles approved by VIVUM and Kinster",
  },
  education: {
    audience: "For prospective international students exploring programmes and preparing an application.",
    process: [
      { title: "Share your study interests", body: "Tell us your country, intended study level, programme interests and preferred intake." },
      { title: "Discuss suitable options", body: "Review programmes from institutions VIVUM is authorised to present and clarify the entry requirements." },
      { title: "Prepare your application", body: "VIVUM can explain the requirements and help you organise the documents." },
      { title: "Apply through the university", body: "Submit your formal application through the university’s process. The university reviews it and makes the admission decision." },
    ],
    faq: [
      { q: "Which universities and programmes can I enquire about?", a: "VIVUM presents only institutions and programmes it is authorised to represent. Ask for the confirmed programme list and relevant intake details." },
      { q: "What information should I provide first?", a: "Share your country, intended study level, programme interests and preferred intake. Please do not upload identity documents through this enquiry form." },
      { q: "What support does VIVUM provide?", a: "Support includes understanding programme requirements and organising application documents. The scope and relevant contacts should be confirmed for your chosen programme." },
      { q: "Does VIVUM decide whether I am admitted?", a: "No. Admission and academic decisions remain with the university. VIVUM does not guarantee admission, visas or residence permits." },
    ],
    responsibilities: [
      { title: "VIVUM", body: "Presents authorised opportunities and helps students understand requirements and organise application documents." },
      { title: "Students and universities", body: "Students provide application information and documents. Universities set programme requirements and make admission and academic decisions." },
    ],
    evidenceNeeded: "authorised institution names, programme details, intake dates, partner approvals and relevant contacts",
  },
};
