export type StudyProgramme = {
  institution: string;
  location: string;
  overview: string;
  enquiryLabel: string;
  name: string;
  faculty?: string;
  qualification?: string;
  level: "Undergraduate" | "Bachelor" | "Master";
  duration: string;
  ects: number;
  language: string;
  admissionRequirements?: string;
  documents?: string;
  tuition?: string;
  intake?: string;
  deadline?: string;
  applicationProcess?: string;
  universityContact?: { label: string; href: string };
  /** Tuition, admission requirements and documents stay in the CMS and are hidden publicly until this is true. */
  detailsApproved?: boolean;
};

// Publication requires confirmation of the final programme details.
export const studyProgrammes: StudyProgramme[] = [
  {
    institution: "University Mediteran",
    location: "Podgorica, Montenegro",
    name: "Tourism and Hospitality Management",
    level: "Undergraduate",
    duration: "3 years",
    ects: 180,
    language: "ENG",
    overview: "The curriculum covers tourism and hotel operations, destination management, marketing and business, with modules in tourism and hospitality.",
    enquiryLabel: "Enquire about studying at University Mediteran",
    // Sourced from unimediteran.net on 8 Dec 2026. Held back (EDU-02, EDU-03): not shown publicly until detailsApproved is ticked.
    detailsApproved: false,
    tuition: "Pending approval: the university’s Faculty of Tourism lists bachelor tuition of €1,500 a year if paid once, €1,600 in two instalments or €1,650 in multiple instalments.",
    admissionRequirements: "Pending approval: completed four-year secondary education. Foreign citizens enrol under the same conditions as Montenegrin citizens, and may enrol conditionally while recognition of a foreign qualification is in progress.",
    documents: "Pending approval: secondary school certificates and diploma, birth certificate or copy of passport, and a completed application form. Foreign applicants also provide a certificate of citizenship, a health certificate and proof of knowledge of the language of instruction.",
    universityContact: { label: "University Mediteran enrolment conditions", href: "https://unimediteran.net/studies/admission/conditions-for-enrollment/?lang=en" },
  },
];
