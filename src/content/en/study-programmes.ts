export type StudyProgramme = {
  institution: string;
  name: string;
  faculty: string;
  qualification: string;
  level: "Bachelor" | "Master";
  duration: string;
  ects: number;
  language: string;
  admissionRequirements: string;
  documents: string;
  tuition: string;
  intake: string;
  deadline: string;
  applicationProcess: string;
  universityContact?: { label: string; href: string };
};

// Add programmes once the university confirms the details and VIVUM approves publication.
export const studyProgrammes: StudyProgramme[] = [];
