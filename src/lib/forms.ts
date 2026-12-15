// Form definitions shared by the client form and the server-side validator, so both enforce
// the same fields. One tailored form per area (Sandra, 12 Nov) plus a general form with an area
// selector. No health data or identity documents are collected.

import type { Content } from "@/content";
import type { RouteId } from "./site";

export type FieldType = "text" | "email" | "tel" | "textarea" | "select" | "choice" | "number" | "date";

export type Field = {
  name: string;
  label: string;
  type: FieldType;
  required: boolean;
  options?: { value: string; label: string; hint?: string }[];
  autoComplete?: string;
  hint?: string;
  max: number;
  /** Layout: span both columns on wide screens. */
  wide?: boolean;
};

export const formKinds = ["general", "wellbeing", "consulting", "workforce", "education", "ayushLondon", "ayushMontenegro"] as const;
export type FormKind = (typeof formKinds)[number];

const opts = (list: string[]) => list.map((s) => ({ value: s, label: s }));

export function formFields(kind: FormKind, c: Content): Field[] {
  const f = c.formCopy;
  const t = c.text.forms;
  const name: Field = { name: "name", label: f.name, type: "text", required: true, autoComplete: "name", max: 120 };
  const email: Field = { name: "email", label: f.email, type: "email", required: true, autoComplete: "email", max: 200 };
  const phone: Field = { name: "phone", label: f.phone, type: "tel", required: false, autoComplete: "tel", max: 40 };
  const country: Field = { name: "country", label: f.country, type: "text", required: false, autoComplete: "country-name", max: 80 };
  const message = (required: boolean, hint?: string): Field => ({ name: "message", label: f.message, type: "textarea", required, max: 2000, wide: true, hint });

  switch (kind) {
    case "general":
      return [
        {
          name: "service",
          label: t.areaOfInterest,
          type: "choice",
          required: true,
          max: 20,
          wide: true,
          options: [
            ...c.divisions.filter((d) => d.id !== "workforce" && d.id !== "education").map((d) => ({ value: d.id, label: d.name })),
            { value: "eu-projects", label: c.text.contact.euOption },
            { value: "marketing", label: c.text.contact.marketingOption },
            { value: "gdpr", label: c.text.contact.gdprOption },
            { value: "general", label: c.text.contact.generalOption },
          ],
        },
        name,
        email,
        phone,
        country,
        message(true),
      ];
    case "wellbeing":
    case "ayushLondon":
    case "ayushMontenegro":
      return [
        name,
        email,
        phone,
        country,
        { name: "interest", label: t.wellbeing.interest, type: "select", required: true, max: 80, options: opts(kind === "wellbeing" ? [...t.wellbeing.interestWellbeing, ...c.wellness.programmes.map((p) => p.name)] : t.wellbeing.interestClinic) },
        ...(kind === "wellbeing" ? [{ name: "duration", label: t.wellbeing.duration, type: "select" as const, required: false, max: 40, options: c.wellness.durations.map((d) => ({ value: `${d.days}`, label: `${d.days} ${d.days === 1 ? "day" : "days"}` })) }] : []),
        { name: "dates", label: t.wellbeing.dates, type: "text", required: false, max: 120, hint: t.wellbeing.datesHint },
        message(false, t.wellbeing.messageHint),
      ];
    case "consulting": {
      const k = c.consulting.form.fields;
      return [
        name,
        email,
        { name: "organisation", label: k.organisation, type: "text", required: true, autoComplete: "organization", max: 160 },
        { name: "role", label: k.role, type: "text", required: false, autoComplete: "organization-title", max: 120 },
        { name: "size", label: k.size, type: "select", required: true, max: 120, options: opts(k.sizes) },
        {
          name: "category",
          label: k.category,
          type: "select",
          required: true,
          max: 120,
          options: [...c.extras.consultingOfferOptions, ...c.consulting.services.categories.map((s) => ({ value: s.id, label: s.name })), { value: "unsure", label: t.notSureYet }],
        },
        { name: "challenge", label: k.challenge, type: "textarea", required: true, max: 2000, hint: k.challengeHint, wide: true },
        { name: "timing", label: k.timing, type: "select", required: false, max: 80, options: opts(k.timings) },
        phone,
      ];
    }
    case "workforce":
      return [
        { name: "company", label: t.workforce.company, type: "text", required: true, autoComplete: "organization", max: 160 },
        name,
        email,
        phone,
        { name: "industry", label: t.workforce.industry, type: "text", required: false, max: 120 },
        { name: "roles", label: t.workforce.roles, type: "text", required: true, max: 300, hint: t.workforce.rolesHint },
        { name: "headcount", label: t.workforce.headcount, type: "number", required: true, max: 6 },
        { name: "location", label: t.workforce.location, type: "text", required: true, max: 120 },
        { name: "startDate", label: t.workforce.startDate, type: "date", required: true, max: 10, hint: t.workforce.startDateHint },
        { name: "qualifications", label: t.workforce.qualifications, type: "text", required: false, max: 300 },
        { name: "duration", label: t.workforce.duration, type: "text", required: false, max: 120 },
        { name: "conditions", label: t.workforce.conditions, type: "textarea", required: false, max: 1000, wide: true, hint: t.workforce.conditionsHint },
      ];
    case "education":
      return [
        name,
        email,
        phone,
        { ...country, label: t.education.country, required: true },
        { name: "level", label: t.education.level, type: "select", required: true, max: 80, options: opts(t.education.levels) },
        { name: "programme", label: t.education.programme, type: "text", required: false, max: 160 },
        { name: "intake", label: t.education.intake, type: "text", required: false, max: 80, hint: t.education.intakeHint },
        { name: "background", label: t.education.background, type: "text", required: false, max: 300, hint: t.education.backgroundHint },
        { name: "support", label: t.education.support, type: "select", required: false, max: 100, options: opts(t.education.supports) },
        message(false, t.education.messageHint),
      ];
  }
}

/** "Area of interest" values added by the Service Catalogue, and the team each one goes to. */
export const catalogueRoutes: Record<string, RouteId> = { "eu-projects": "euProjects", marketing: "marketing", gdpr: "dataProtection" };

/** Which team receives the enquiry. */
export function routeFor(kind: FormKind, values: Record<string, string>): RouteId {
  if (kind !== "general") return kind;
  const s = values.service;
  if (s === "wellbeing" || s === "consulting") return s;
  return catalogueRoutes[s] ?? "general";
}

export type FormState =
  | { status: "idle" }
  | { status: "error"; errors: Record<string, string>; values: Record<string, string> }
  | { status: "success"; route: RouteId; summary: { label: string; value: string }[]; preview: boolean; reference?: string };
