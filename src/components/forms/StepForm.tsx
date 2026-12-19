"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { type Field as FormField, type FormKind } from "@/lib/forms";
import type { RouteId } from "@/lib/site";
import type { Locale } from "@/i18n/config";
import type { Content } from "@/content";
import { EnquiryForm } from "./EnquiryForm";

type Area = { id: string; name: string; description: string };
const ease = [0.22, 1, 0.36, 1] as const;
const OWN_FORM = ["wellbeing", "education", "workforce", "consulting"];

/**
 * Contact page enquiry, in the same one-question-at-a-time style as every other form: the
 * first screen asks which area the enquiry is about, then that area's own questions follow
 * (the shared EnquiryForm). EU projects, marketing, GDPR and general use the general form
 * with the area already chosen, so they reach the right team.
 */
export function StepForm({
  locale,
  areas,
  copy,
  workforceCta,
  text,
  generalArea,
  routes,
  defaultArea,
  fieldsByArea,
}: {
  locale: Locale;
  areas: Area[];
  copy: Content["formCopy"];
  workforceCta: string;
  text: Content["text"]["forms"];
  generalArea: { name: string; description: string };
  routes: Record<RouteId, { team: string }>;
  defaultArea?: string;
  fieldsByArea: Record<FormKind, FormField[]>;
}) {
  const [area, setArea] = useState(defaultArea ?? "");
  const all = [...areas, { id: "general", ...generalArea }];

  if (area) {
    const kind = (OWN_FORM.includes(area) ? area : "general") as FormKind;
    return (
      <EnquiryForm
        key={area}
        kind={kind}
        locale={locale}
        // The area screen already answered "Area of interest", so it is not asked again.
        fields={fieldsByArea[kind].filter((f) => f.name !== "service")}
        fixed={kind === "general" ? { service: area } : undefined}
        copy={copy}
        submitLabel={kind === "workforce" ? workforceCta : text.send}
        routes={routes}
        text={text}
        lead={{ onBack: () => setArea("") }}
      />
    );
  }

  return (
    <div>
      <div className="flex gap-2" aria-hidden>
        <span className="h-1 flex-1 bg-navy" />
        <span className="h-1 flex-[3] bg-ink/10" />
      </div>
      <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease }}>
        <h3 className="mt-8 text-[clamp(1.5rem,1rem+1.6vw,2.25rem)] leading-[1.1] font-medium tracking-[-0.02em] text-navy">{text.talkAbout}</h3>
      </motion.div>
      <div className="mt-8 grid grid-cols-2 gap-2">
        {all.map((a) => (
          <button
            key={a.id}
            type="button"
            onClick={() => setTimeout(() => setArea(a.id), 120)}
            className="flex min-h-[5.5rem] flex-col justify-center gap-1 border border-[#e8e6e3] bg-white px-3.5 py-3 text-left text-navy transition-colors hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy sm:min-h-[6.5rem] sm:px-5 sm:py-4"
          >
            <span className="text-[0.9375rem] leading-snug font-medium md:text-base">{a.name}</span>
            <span className="text-xs leading-snug text-ink/50">{a.description}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
