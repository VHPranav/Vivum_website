"use client";

import { EnquiryConversion } from "@/components/Analytics";

import Link from "next/link";
import { startTransition, useActionState, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { submitEnquiry } from "@/lib/enquiry";
import { routeFor, type Field, type FormKind, type FormState } from "@/lib/forms";
import type { RouteId } from "@/lib/site";
import { localePath, type Locale } from "@/i18n/config";
import type { Content } from "@/content";
import { Arrow } from "@/components/ui/Kit";
import { SelectField } from "./SelectField";

/** Milliseconds on the visitor's own clock; used for the anti-spam fill-time check. */
const now = () => performance.now();
const msSince = (start: number) => Math.round(now() - start);

type Props = {
  kind: FormKind;
  locale: Locale;
  fields: Field[];
  copy: Content["formCopy"];
  submitLabel: string;
  routes: Record<RouteId, { team: string }>;
  text: Content["text"]["forms"];
  defaultService?: string;
  defaultCategory?: string;
  /** Opening text for the main message field (for example the AI solution the visitor asked about). */
  defaultMessage?: string;
  /** Programme length (days) to preselect, for the wellbeing form. */
  defaultDuration?: string;
};

const initial: FormState = { status: "idle" };

const inputBase =
  "w-full min-w-0 border-0 border-b border-ink/20 bg-transparent px-0 pt-3 pb-3 text-lg leading-snug tracking-[-0.02em] text-navy placeholder:text-ink/25 transition-colors focus:border-navy focus:outline-none md:text-xl";

export function EnquiryForm({ kind, locale, fields, copy, submitLabel, routes, text, defaultService, defaultCategory, defaultMessage, defaultDuration }: Props) {
  const [state, action, pending] = useActionState(submitEnquiry, initial);
  const openedAt = useRef(0);
  const [service, setService] = useState(defaultService ?? "");

  // Anti-spam: remember when the form was first shown (the server rejects instant submissions).
  useEffect(() => {
    openedAt.current = now();
  }, []);

  const errors = state.status === "error" ? state.errors : {};
  const values = state.status === "error" ? state.values : {};
  const routeId = routeFor(kind, { service });
  const route = routes[routeId];

  if (state.status === "success") {
    const r = routes[state.route];
    return (
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="py-4" role="status" aria-live="polite">
        {!state.preview && <EnquiryConversion key={state.reference} division={state.route === "ayushLondon" || state.route === "ayushMontenegro" ? "wellbeing" : state.route} />}
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-navy" aria-hidden>
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.6}>
            <path d="m5 12.5 4.5 4.5L19 7.5" />
          </svg>
        </span>
        <h3 className="mt-5 font-serif text-2xl font-light text-navy md:text-3xl">{state.preview ? text.previewTitle : copy.successTitle}</h3>
        <p className="mt-3 text-muted">{state.preview ? text.previewBody : copy.successBody}</p>
        <p className="mt-4 text-sm text-ink">
          {copy.routedTo}: <strong className="font-medium">{r.team}</strong>
        </p>
        {state.reference && <p className="mt-4 text-sm text-muted">Reference: {state.reference}</p>}
        <dl className="mt-6 text-sm">
          {state.summary.map((s) => (
            <div key={s.label} className="grid gap-1 py-3 sm:grid-cols-3">
              <dt className="text-muted">{s.label}</dt>
              <dd className="break-words text-ink sm:col-span-2">{s.value}</dd>
            </div>
          ))}
        </dl>
        {state.preview && <p className="mt-5 rounded-xl bg-white px-4 py-3 text-xs leading-relaxed text-navy/70">{copy.previewNote}</p>}
      </motion.div>
    );
  }

  const describe = (f: Field) => [f.hint && `${f.name}-hint`, errors[f.name] && `${f.name}-error`].filter(Boolean).join(" ") || undefined;

  return (
    <form
      action={action}
      // Submit manually so React does not auto-reset the form: after a validation error the
      // visitor's selections and consent stay as they were. (`action` remains for no-JS.)
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        data.set("_t", String(msSince(openedAt.current)));
        startTransition(() => action(data));
      }}
      noValidate
      className="relative">
      <input type="hidden" name="_kind" value={kind} />
      <input type="hidden" name="_lang" value={locale} />
      <input type="hidden" name="_t" defaultValue="0" />
      {/* Honeypot: hidden from people, tempting for bots. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <AnimatePresence>
        {state.status === "error" && (
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} role="alert" className="mb-6 text-sm text-red-700">
            {errors._form ?? copy.errorSummary}
          </motion.p>
        )}
      </AnimatePresence>

      <div className="grid gap-x-10 gap-y-9 md:grid-cols-2">
        {fields.map((f) => {
          const err = errors[f.name];
          const fieldTone = err ? "text-red-700" : "";
          const label = (
            <>
              {f.label}
              {f.required ? <span className="text-navy" aria-hidden> *</span> : <span className="font-normal text-muted"> ({copy.optional})</span>}
            </>
          );
          return (
            <div key={f.name} className={f.wide ? "md:col-span-2" : ""}>
              {f.type === "choice" ? (
                <fieldset aria-describedby={describe(f)}>
                  <legend className="mb-3 text-[0.65rem] font-medium tracking-[0.08em] text-ink/45 uppercase">{label}</legend>
                  <div className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
                    {f.options!.map((o) => {
                      const checked = (service || values[f.name]) === o.value;
                      return (
                        <label
                          key={o.value}
                          className={`flex cursor-pointer items-start gap-3 py-3 transition-colors has-[:focus-visible]:bg-white ${
                            checked ? "text-navy" : "text-muted hover:text-navy"
                          }`}
                        >
                          <input
                            type="radio"
                            name={f.name}
                            value={o.value}
                            checked={checked}
                            onChange={() => setService(o.value)}
                            className="mt-1 accent-navy"
                            required={f.required}
                          />
                          <span>
                            <span className="block text-base leading-snug">{o.label}</span>
                            {o.hint && <span className="block text-xs text-muted">{o.hint}</span>}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>
              ) : (
                <>
                  <label htmlFor={`${kind}-${f.name}`} className="mb-1 block text-[0.65rem] font-medium tracking-[0.08em] text-ink/45 uppercase">
                    {label}
                  </label>
                  {f.type === "textarea" ? (
                    <textarea
                      id={`${kind}-${f.name}`}
                      name={f.name}
                      placeholder={text.messagePlaceholder}
                      rows={4}
                      maxLength={f.max}
                      required={f.required}
                      defaultValue={values[f.name] ?? defaultMessage}
                      aria-invalid={!!err}
                      aria-describedby={describe(f)}
                      className={`${inputBase} ${fieldTone} resize-y`}
                    />
                  ) : f.type === "select" ? (
                    <SelectField key={f.name === "category" || f.name === "interest" ? defaultCategory : f.name === "duration" ? defaultDuration : undefined} id={`${kind}-${f.name}`} name={f.name} label={f.label} placeholder={text.selectOption} required={f.required} defaultValue={values[f.name] ?? (f.name === "category" || f.name === "interest" ? defaultCategory : f.name === "duration" ? defaultDuration : undefined) ?? ""} options={f.options ?? []} invalid={!!err} describedBy={describe(f)} />
                  ) : (
                    <input
                      id={`${kind}-${f.name}`}
                      name={f.name}
                      type={f.type === "number" ? "text" : f.type}
                      inputMode={f.type === "number" ? "numeric" : undefined}
                      maxLength={f.max}
                      required={f.required}
                      autoComplete={f.autoComplete}
                      placeholder={f.type === "email" ? "you@example.com" : f.label}
                      defaultValue={values[f.name]}
                      aria-invalid={!!err}
                      aria-describedby={describe(f)}
                      className={`${inputBase} ${fieldTone}`}
                    />
                  )}
                </>
              )}
              {f.hint && (
                <p id={`${f.name}-hint`} className="mt-1.5 text-xs text-muted">
                  {f.hint}
                </p>
              )}
              {err && (
                <p id={`${f.name}-error`} className="mt-1.5 text-xs text-red-700">
                  {err}
                </p>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-7">
        <label className="flex items-start gap-3 text-sm leading-relaxed text-muted">
          <input type="checkbox" name="consent" value="yes" required className="mt-1 h-4 w-4 shrink-0 accent-navy" aria-invalid={!!errors.consent} aria-describedby={errors.consent ? "consent-error" : undefined} />
          <span>
            {copy.consent}{" "}
            <Link href={localePath(locale, "/privacy")} className="text-navy underline underline-offset-2">
              {copy.privacyLink}
            </Link>
            .
          </span>
        </label>
        {errors.consent && (
          <p id="consent-error" className="mt-1.5 ml-7 text-xs text-red-700">
            {errors.consent}
          </p>
        )}
      </div>

      <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted" aria-live="polite">
          {copy.routedTo}: <span className="font-medium text-ink">{route.team}</span>
        </p>
        <button
          type="submit"
          disabled={pending}
          className="group inline-flex min-h-12 items-center justify-center gap-5 rounded-full bg-navy px-7 py-3 text-sm font-medium text-white transition-colors hover:bg-navy/90 disabled:opacity-60"
        >
          {pending ? copy.sending : submitLabel}
          <Arrow />
        </button>
      </div>
    </form>
  );
}
