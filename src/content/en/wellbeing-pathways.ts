export const wellbeingPathways = [
  { slug: "ayush-london", name: "AYUSH London", kind: "ayushLondon", description: "Explore specialist Ayurveda consultations and individual treatments in London.", website: "https://ayushuk.com/", image: "/images/ayush-london-hero.webp", mapPosition: { left: "40.5%", top: "56.54%" } },
  { slug: "ayush-montenegro", name: "AYUSH Montenegro", kind: "ayushMontenegro", description: "Explore specialist Ayurveda consultations and individual treatments in Montenegro.", website: "https://ayush-ayurveda.vercel.app/", image: "/images/ayush-budva-hero.webp", mapPosition: { left: "53.90%", top: "79.70%" } },
  { slug: "programmes", name: "VIVUM Longevity & Wellbeing Programmes", kind: "wellbeing", description: "Explore structured, multi-day wellbeing programmes from VIVUM.", image: "/images/vivum-hero.webp", availability: "Tell us your preferred dates and programme interests. Programme details, inclusions and prices will be added once approved. You can arrange your own accommodation." },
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
