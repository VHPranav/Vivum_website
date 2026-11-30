export const wellbeingPathways = [
  { slug: "ayush-london", name: "AYUSH London", kind: "ayushLondon", description: "Explore specialist Ayurveda consultations and individual treatments in London.", website: "https://ayushuk.com/", image: "/images/ayush-london-tower-bridge.webp", imageAlt: "Illustration of Tower Bridge over the Thames in London" },
  { slug: "ayush-montenegro", name: "AYUSH Montenegro", kind: "ayushMontenegro", description: "Explore specialist Ayurveda consultations and individual treatments in Montenegro.", website: "https://ayush-ayurveda.vercel.app/", image: "/images/ayush-montenegro-podgorica.webp", imageAlt: "Illustration of the Millennium Bridge over the Morača River in Podgorica" },
  { slug: "programmes", name: "VIVUM Longevity & Wellbeing Programmes", kind: "wellbeing", description: "Explore structured, multi-day wellbeing programmes from VIVUM.", availability: "Tell us your preferred dates and programme interests. Programme details, inclusions and prices will be added once approved. You can arrange your own accommodation." },
] as const;

type Pathway = (typeof wellbeingPathways)[number]["slug"];

type Treatment = {
  name: string;
  description: string;
  purpose: string;
  duration: string;
  price: string;
  location: string;
  consultation: string;
  suitability?: string;
};

type Programme = {
  name: string;
  objective: string;
  audience: string;
  duration: string;
  package: string;
  structure: string;
  included: string;
  excluded: string;
  location: string;
  price: string;
  extras?: string;
};

// Add entries only once the descriptions, availability and prices are approved.
export const treatmentCatalogues: Record<Exclude<Pathway, "programmes">, Treatment[]> = {
  "ayush-london": [],
  "ayush-montenegro": [],
};
export const programmeCatalogue: Programme[] = [];
