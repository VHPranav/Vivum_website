// Partners page — after the Tresmares Capital Portfolio page (title + intro + filters → logo grid
// with photo on hover → side panel). No partner is named until VIVUM confirms it for publication:
// each tile is a typed placeholder. Client approval required.

import type { DivisionId } from "./common";

export type Partner = {
  id: string;
  name: string;
  area: DivisionId;
  type: string;
  location: string;
  role: string;
  body: string;
  photo: string;
};

export const partnersPage = {
  title: ["VIVUM", "Partners"] as [string, string],
  lede: "Explore how VIVUM works with specialist organisations across its four divisions.",
  filterLabel: "Filter by",
  filters: { area: "Area", type: "Partner type" },
  all: "All",
  rows: { area: "Area", type: "Partner type", location: "Location", role: "Role" },
  contact: "Ask about this partnership",
  close: "Close",
  placeholder: "Name to be confirmed",
  approval: "partner names, logos, descriptions and permission to publish",
  items: [] as Partner[],
};
