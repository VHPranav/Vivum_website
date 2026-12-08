import type { DivisionId } from "./common";

export type Partner = {
  id: string;
  name: string;
  area: DivisionId;
  type: string;
  location?: string;
  role: string;
  summary: string;
  vivumRole: string;
  partnerRole: string;
  website?: string;
  logo?: string;
  photo?: string;
};

export const outRiftMediaPartner: Partner = {
  id: "outrift-media",
  name: "OutRift Media",
  area: "consulting",
  type: "Technology",
  location: "UAE",
  role: "Technology delivery",
  summary: "OutRift Media is VIVUM’s technology delivery partner.",
  vivumRole: "VIVUM helps clients define business requirements and oversee implementation.",
  partnerRole: "OutRift develops and implements the agreed digital solutions.",
  website: "https://www.outriftmedia.com/about",
  logo: "/images/partners/outrift-logo.png",
};

export const partnersPage = {
  title: ["VIVUM", "Partners"] as [string, string],
  lede: "Explore how VIVUM works with specialist organisations across its four divisions.",
  filterLabel: "Filter by",
  filters: { area: "Area", type: "Partner type" },
  all: "All",
  rows: { area: "Area", type: "Partner type", location: "Location", role: "Role" },
  contact: "Ask about this partnership",
  panel: {
    vivumRole: "VIVUM’s role",
    partnerRole: "{partner}’s role",
    visit: "Visit {partner} website",
    websitePending: "Website to be confirmed",
    factPending: "TBC – VIVUM input",
  },
  close: "Close",
  approval: "partner names, logos, descriptions and permission to publish",
  items: [
    {
      id: "university-mediteran",
      name: "University Mediteran",
      area: "education",
      type: "Academic",
      location: "Podgorica, Montenegro",
      role: "International education",
      summary: "University Mediteran in Podgorica is VIVUM’s academic partner for international education.",
      vivumRole: "VIVUM helps prospective students explore study options, understand entry requirements and prepare their applications.",
      partnerRole: "The university manages formal applications and makes admission decisions.",
      website: "https://unimediteran.net/?lang=en",
      logo: "/images/partners/unimediteran-logo-full.png",
    },
    {
      id: "kinster",
      name: "Kinster",
      area: "workforce",
      type: "Recruitment",
      location: "India and the UAE",
      role: "International recruitment",
      summary: "Kinster is VIVUM’s recruitment partner for employers seeking international talent.",
      vivumRole: "VIVUM introduces employers to Kinster and facilitates business communication.",
      partnerRole: "Kinster contracts directly with employers and delivers the recruitment services agreed with them.",
      website: "https://kinster.ae/",
      logo: "/images/partners/kinster-logo.svg",
    },
    outRiftMediaPartner,
  ] satisfies Partner[],
};
