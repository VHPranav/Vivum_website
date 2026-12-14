export const wellbeingOverview = "Explore Ayurveda consultations and treatments through AYUSH in Podgorica and London, or enquire about VIVUM’s multi-day wellbeing programmes in Podgorica. Accommodation is arranged separately.";
export const appointmentRequest = "Request an appointment";
export const appointmentAvailability = "Share your preferred dates. The team will confirm availability.";

/**
 * Optional, verified clinic information. Every field is hidden until VIVUM approves it; the page
 * shows only what is filled in. Prices are numbers and use EUR for Podgorica and the programmes
 * and GBP for London (see currencyFor), or a text such as "On request".
 */
export type PathwayDetails = {
  address?: string;
  hours?: string[];
  phone?: string;
  website?: string;
  mapUrl?: string;
  practitioners?: { name: string; role: string; bio?: string }[];
  treatments?: { name: string; description?: string; duration?: string; price?: number | string }[];
};

export const currencyFor = (kind: string): "EUR" | "GBP" => (kind === "ayushLondon" ? "GBP" : "EUR");

export const wellbeingPathways = [
  {
    slug: "ayush-podgorica",
    name: "AYUSH Podgorica",
    kind: "ayushMontenegro",
    description: "Explore Ayurveda consultations and treatments through AYUSH in Podgorica.",
    image: "/images/ayush-montenegro-podgorica.webp",
    mapPosition: { left: "54.23%", top: "79.30%" },
  },
  {
    slug: "ayush-london",
    name: "AYUSH London",
    kind: "ayushLondon",
    description: "Explore Ayurveda consultations and treatments through AYUSH in London.",
    image: "/images/ayush-london-hero.webp",
    mapPosition: { left: "40.50%", top: "56.54%" },
  },
  {
    slug: "programmes",
    name: "VIVUM Longevity & Wellbeing Programmes",
    kind: "wellbeing",
    description: "Explore VIVUM’s multi-day wellbeing programmes in Podgorica.",
    image: "/images/vivum-hero.webp",
  },
] as const;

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

// Add entries when VIVUM approves the programme descriptions, availability and prices.
export const programmeCatalogue: Programme[] = [];
