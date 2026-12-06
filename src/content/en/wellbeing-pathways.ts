export const wellbeingPathways = [
  { slug: "ayush-london", name: "AYUSH London", kind: "ayushLondon", description: "Traditional Ayurveda consultations and individual treatments at the AYUSH clinic in London.", website: "https://ayushuk.com/", image: "/images/ayush-london-hero.webp", mapPosition: { left: "40.5%", top: "56.54%" } },
  { slug: "ayush-montenegro", name: "AYUSH Montenegro", kind: "ayushMontenegro", description: "Explore AYUSH’s traditional Ayurveda consultations and individual treatments in Montenegro.", website: "https://ayush-ayurveda.vercel.app/", image: "/images/ayush-budva-hero.webp", mapPosition: { left: "53.90%", top: "79.70%" } },
  { slug: "programmes", name: "VIVUM Longevity & Wellbeing Programmes", kind: "wellbeing", description: "Explore structured, multi-day wellbeing programmes from VIVUM.", image: "/images/vivum-hero.webp", availability: "Tell us your preferred dates and programme interests. Programme details, inclusions and prices will be added once approved. You can arrange your own accommodation." },
] as const;

export const ayushMontenegroRollout = [
  { title: "Budva launch", description: "Launch AYUSH Montenegro in Budva, initially serving the Western Balkans market." },
  { title: "Expansion to Podgorica", description: "Expand the AYUSH Montenegro offering to Podgorica." },
  { title: "Hotel partnerships and destination programmes", description: "Develop hotel partnerships and destination-based wellbeing programmes in a later phase." },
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

export const programmeFormats = {
  durations: [5, 7, 14, 21, 28],
  categories: ["Essential", "Signature", "Advanced"],
} as const;

export const proposedProgrammeDurations = [7, 14, 21] as const;

// Proposed signature programme prices from VIVUM's 2026 treatment portfolio.
export const proposedProgrammes = [
  { name: "Complete Wellness & Rejuvenation", treatments: "Abhyanga oil massage, foot massage and restorative yoga", prices: [675, 1280, 1850] },
  { name: "Mind Balance & Stress Relief", treatments: "Head and scalp massage, guided meditation and Shirodhara where suitable", prices: [710, 1350, 1950] },
  { name: "Healthy Body & Weight Management", treatments: "Herbal powder massage, gentle movement and nutrition education", prices: [600, 1200, 1750] },
  { name: "Vitality & Rasayana Retreat", treatments: "Abhyanga oil massage, herbal poultice body care and guided breathing", prices: [775, 1480, 2150] },
  { name: "Natural Beauty & Body Care", treatments: "Herbal facial, herbal body application and scalp care", prices: [610, 1150, 1650] },
] satisfies { name: string; treatments: string; prices: [number, number, number] }[];

// Proposed individual treatment menu from VIVUM's 2026 portfolio.
export const proposedBudvaTreatments = [
  { name: "Abhyanga", duration: 60, price: 70 },
  { name: "Shiro Abhyanga", duration: 30, price: 45 },
  { name: "Pada Abhyanga", duration: 30, price: 40 },
  { name: "Shirodhara", duration: 45, price: 85 },
  { name: "Udvarthanam", duration: 50, price: 75 },
  { name: "Patra Pinda Sweda", duration: 60, price: 95 },
  { name: "Pizhichil", duration: 75, price: 125 },
  { name: "Mukhalepam", duration: 45, price: 65 },
  { name: "Ubtan", duration: 45, price: 60 },
  { name: "Gentle Swedana", duration: 20, price: 40 },
  { name: "Individual yoga", duration: 45, price: 45 },
  { name: "Group yoga", duration: 45, price: 20, perPerson: true },
  { name: "Individual meditation", duration: 30, price: 30 },
  { name: "Group meditation", duration: 30, price: 15, perPerson: true },
];
