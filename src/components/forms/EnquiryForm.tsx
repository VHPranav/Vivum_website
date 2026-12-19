"use client";

import { EnquiryConversion } from "@/components/Analytics";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { startTransition, useActionState, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { submitEnquiry } from "@/lib/enquiry";
import { routeFor, type Field, type FormKind, type FormState } from "@/lib/forms";
import type { RouteId } from "@/lib/site";
import { localePath, type Locale } from "@/i18n/config";
import type { Content } from "@/content";
import { Arrow } from "@/components/ui/Kit";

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
  /** When an earlier screen (the Contact page's area choice) comes first: counts it, and Back on the first question returns to it. */
  lead?: { onBack: () => void };
  /** Answers settled before the form (posted as hidden fields and shown nowhere else). */
  fixed?: Record<string, string>;
};

type Step = { title: string; fields: Field[]; choice?: Field; last?: boolean };

const initial: FormState = { status: "idle" };
const ease = [0.22, 1, 0.36, 1] as const;
const CONTACT = ["name", "email", "phone"];

const inputBase =
  "w-full min-w-0 border-0 border-b border-ink/20 bg-transparent px-0 pt-3 pb-3 text-lg leading-snug tracking-[-0.02em] text-navy placeholder:text-ink/30 transition-colors focus:border-navy focus:outline-none md:text-xl";
const primary =
  "group inline-flex min-h-12 items-center justify-center gap-4 bg-navy px-7 py-3 text-sm font-medium text-white transition-colors hover:bg-navy-ink disabled:opacity-60";

/**
 * One question at a time (16 Dec review, item 1.4): each choice is a screen of large tiles,
 * free-text fields are grouped, and contact details plus consent come last. Answers are kept
 * in this tab's session storage, so a refresh or the Back button does not lose them; a service
 * or programme passed in the link always wins over a saved answer.
 */
export function EnquiryForm({ kind, locale, fields, copy, submitLabel, routes, text, defaultService, defaultCategory, defaultMessage, defaultDuration, lead, fixed }: Props) {
  const [state, action, pending] = useActionState(submitEnquiry, initial);
  const openedAt = useRef(0);
  const top = useRef<HTMLDivElement>(null);
  const handledError = useRef<FormState | null>(null);

  const preset = useMemo(() => {
    const v: Record<string, string> = {};
    for (const f of fields) {
      if (f.name === "service" && defaultService) v.service = defaultService;
      if ((f.name === "category" || f.name === "interest") && defaultCategory) v[f.name] = defaultCategory;
      if (f.name === "duration" && f.type === "select" && defaultDuration) v.duration = defaultDuration;
      if (f.type === "textarea" && defaultMessage && !v.message && (f.name === "message" || f.name === "challenge")) v[f.name] = defaultMessage;
    }
    return v;
  }, [fields, defaultService, defaultCategory, defaultDuration, defaultMessage]);

  const steps = useMemo<Step[]>(() => {
    const choices = fields.filter((f) => f.type === "select" || f.type === "choice");
    // Name and email lead the details screens (both required), then the other short questions.
    const contact = fields.filter((f) => CONTACT.includes(f.name));
    const details = [...contact, ...fields.filter((f) => !choices.includes(f) && f.type !== "textarea" && !CONTACT.includes(f.name))];
    const notes = fields.filter((f) => f.type === "textarea");
    // Up to five per screen, split evenly so no screen is left with a single field.
    const per = Math.ceil(details.length / Math.max(1, Math.ceil(details.length / 5)));
    const groups = Array.from({ length: Math.ceil(details.length / per) }, (_, i) => ({ title: i === 0 ? text.aboutYou : text.moreDetails, fields: details.slice(i * per, i * per + per) }));
    const out: Step[] = [...choices.map((f) => ({ title: f.label, fields: [f], choice: f })), ...groups, ...notes.map((f) => ({ title: f.label, fields: [f] }))];
    // The final screen carries consent and the send button.
    out[out.length - 1] = { ...out[out.length - 1], last: true };
    return out;
  }, [fields, text.moreDetails, text.aboutYou]);

  // One draft per page and form, so a wellbeing draft does not leak into a clinic page.
  const pathname = usePathname();
  const draftKey = `vivum-enquiry:${pathname}:${kind}`;
  const [values, setValues] = useState<Record<string, string>>(preset);
  const [consent, setConsent] = useState(false);
  const [restored, setRestored] = useState(false);
  // Open on the first question the link did not already answer.
  const [step, setStep] = useState(() => {
    const i = steps.findIndex((s) => !(s.choice && preset[s.choice.name]));
    return i < 0 ? 0 : i;
  });
  const [local, setLocal] = useState<Record<string, string>>({});

  // Anti-spam clock, and restore a saved draft (link presets win).
  const ready = useRef(false);
  useEffect(() => {
    openedAt.current = now();
    if (ready.current) return;
    ready.current = true;
    try {
      const saved = JSON.parse(sessionStorage.getItem(draftKey) ?? "null") as { values: Record<string, string>; step: number } | null;
      if (saved && Object.keys(saved.values).some((k) => saved.values[k])) {
        setValues((v) => ({ ...saved.values, ...preset, ...Object.fromEntries(Object.entries(v).filter(([, x]) => x)) }));
        setStep(Math.min(saved.step, steps.length - 1));
        setRestored(true);
      }
    } catch {}
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (state.status === "success") return sessionStorage.removeItem(draftKey);
    if (!ready.current) return;
    try {
      sessionStorage.setItem(draftKey, JSON.stringify({ values, step }));
    } catch {}
  }, [values, step, state.status, draftKey]);

  const serverErrors = state.status === "error" ? state.errors : {};
  const errors = { ...serverErrors, ...local };

  // After a server-side error, go back to the first screen holding one.
  useEffect(() => {
    if (state.status !== "error" || handledError.current === state) return;
    handledError.current = state;
    const i = steps.findIndex((s) => s.fields.some((f) => state.errors[f.name]) || (s.last && state.errors.consent));
    if (i >= 0) setStep(i);
  }, [state, steps]);

  const routeId = routeFor(kind, { service: fixed?.service ?? values.service ?? "" });
  const route = routes[routeId];
  const current = steps[step];

  const set = (name: string, value: string) => {
    setValues((v) => ({ ...v, [name]: value }));
    setLocal((e) => Object.fromEntries(Object.entries(e).filter(([k]) => k !== name)));
  };

  const check = (s: Step) => {
    const next: Record<string, string> = {};
    for (const f of s.fields) {
      const v = (values[f.name] ?? "").trim();
      if (f.required && !v) next[f.name] = text.fieldRequired;
      else if (v && f.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) next[f.name] = text.emailInvalid;
    }
    if (s.last && !consent) next.consent = copy.required;
    setLocal(next);
    return Object.keys(next).length === 0;
  };

  // Questions the link already answered are passed over going forward (Back still reaches them).
  const after = (i: number) => {
    let n = i + 1;
    while (n < steps.length - 1 && steps[n].choice && preset[steps[n].choice!.name]) n++;
    return Math.min(n, steps.length - 1);
  };

  const go = (to: number) => {
    if (to > step && !check(current)) return;
    setLocal({});
    setStep(to);
    // Keep the question in view on small screens.
    const el = top.current;
    if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ block: "start" });
  };

  if (state.status === "success") {
    const r = routes[state.route];
    return (
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="py-4" role="status" aria-live="polite">
        {!state.preview && <EnquiryConversion key={state.reference} division={state.route === "ayushLondon" || state.route === "ayushMontenegro" ? "wellbeing" : state.route} />}
        <span className="flex h-11 w-11 items-center justify-center bg-navy text-white" aria-hidden>
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.6}>
            <path d="m5 12.5 4.5 4.5L19 7.5" />
          </svg>
        </span>
        <h3 className="mt-5 text-[clamp(1.75rem,1rem+2vw,2.75rem)] leading-tight font-medium tracking-[-0.03em] text-navy">{state.preview ? text.previewTitle : copy.successTitle}</h3>
        <p className="mt-3 text-muted">{state.preview ? text.previewBody : copy.successBody}</p>
        <p className="mt-4 text-sm text-ink">
          {copy.routedTo}: <strong className="font-medium">{r.team}</strong>
        </p>
        {state.reference && (
          <p className="mt-5 inline-block border border-[#e8e6e3] bg-white px-4 py-3 text-sm text-ink">
            Your reference number <strong className="ml-2 font-mono text-base font-medium tracking-wide select-all">{state.reference}</strong>
          </p>
        )}
        <dl className="mt-6 text-sm">
          {state.summary.map((s) => (
            <div key={s.label} className="grid gap-1 py-3 sm:grid-cols-3">
              <dt className="text-muted">{s.label}</dt>
              <dd className="break-words text-ink sm:col-span-2">{s.value}</dd>
            </div>
          ))}
        </dl>
        {state.preview && <p className="mt-5 bg-white px-4 py-3 text-xs leading-relaxed text-navy/70">{copy.previewNote}</p>}
      </motion.div>
    );
  }

  const fieldError = (name: string) =>
    errors[name] ? (
      <p id={`${kind}-${name}-error`} className="mt-2 text-xs text-red-700">
        {errors[name]}
      </p>
    ) : null;

  const label = (f: Field) => (
    <>
      {f.label}
      {f.required ? <span aria-hidden> *</span> : <span className="font-normal text-ink/40"> ({copy.optional})</span>}
    </>
  );

  const input = (f: Field) => {
    const common = {
      id: `${kind}-${f.name}`,
      name: f.name,
      value: values[f.name] ?? "",
      maxLength: f.max,
      required: f.required,
      "aria-invalid": !!errors[f.name],
      "aria-describedby": [f.hint && `${kind}-${f.name}-hint`, errors[f.name] && `${kind}-${f.name}-error`].filter(Boolean).join(" ") || undefined,
    };
    return f.type === "textarea" ? (
      <textarea {...common} rows={5} placeholder={f.hint ?? text.messagePlaceholder} onChange={(e) => set(f.name, e.target.value)} className={`${inputBase} resize-y`} />
    ) : (
      <input
        {...common}
        type={f.type === "number" ? "text" : f.type}
        inputMode={f.type === "number" ? "numeric" : undefined}
        autoComplete={f.autoComplete}
        placeholder={f.type === "email" ? "you@example.com" : f.type === "tel" ? "+382 …" : f.label}
        onChange={(e) => set(f.name, e.target.value)}
        className={inputBase}
      />
    );
  };

  return (
    <form
      action={action}
      // Submit manually so React does not reset the form; `action` remains for no-JS.
      onSubmit={(e) => {
        e.preventDefault();
        if (!current.last) return go(after(step));
        if (!check(current)) return;
        const data = new FormData(e.currentTarget);
        data.set("_t", String(msSince(openedAt.current)));
        startTransition(() => action(data));
      }}
      noValidate
      className="relative"
    >
      <input type="hidden" name="_kind" value={kind} />
      <input type="hidden" name="_lang" value={locale} />
      <input type="hidden" name="_page" value={pathname} />
      <input type="hidden" name="_t" defaultValue="0" />
      {/* Honeypot: hidden from people, tempting for bots. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      {Object.entries(fixed ?? {}).map(([k, v]) => (
        <input key={k} type="hidden" name={k} value={v} />
      ))}
      {/* Choice answers are posted from hidden inputs; free-text inputs post themselves. */}
      {steps.flatMap((s) => (s.choice ? [<input key={s.choice.name} type="hidden" name={s.choice.name} value={values[s.choice.name] ?? ""} />] : []))}

      <div ref={top} className="scroll-mt-28">
        {/* What the visitor chose before arriving (service, programme, length) stays visible. */}
        {steps.some((s) => s.choice && preset[s.choice.name]) && (
          <p className="mb-6 flex flex-wrap items-center gap-2 text-[0.8125rem] text-ink/60">
            {text.yourSelection}
            {steps.map((s, i) => {
              const o = s.choice && s.choice.options?.find((x) => x.value === values[s.choice!.name]);
              return o && preset[s.choice!.name] ? (
                <button key={i} type="button" onClick={() => setStep(i)} className="bg-navy px-3 py-1.5 text-xs font-medium text-white hover:bg-navy-ink">
                  {o.label}
                </button>
              ) : null;
            })}
          </p>
        )}
        {/* Progress */}
        <div className="flex gap-2" aria-hidden>
          {lead && <span className="h-1 flex-1 bg-navy" />}
          {steps.map((s, i) => (
            <span key={i} className={`h-1 flex-1 transition-colors duration-500 ${i <= step ? "bg-navy" : "bg-ink/10"}`} />
          ))}
        </div>
        <p className="mt-6 text-[0.8125rem] text-ink/50" aria-live="polite">
          {text.questionOf.replace("{n}", String(step + 1 + (lead ? 1 : 0))).replace("{total}", String(steps.length + (lead ? 1 : 0)))}
        </p>
        {restored && step > 0 && <p className="mt-1 text-xs text-ink/40">{text.restored}</p>}
        {state.status === "error" && (serverErrors._form ?? "") && (
          <p role="alert" className="mt-4 text-sm text-red-700">
            {serverErrors._form}
          </p>
        )}
      </div>

      {steps.map((s, i) => (
        <div key={i} hidden={i !== step}>
          <AnimatePresence mode="wait">
            {i === step && (
              <motion.div key={i} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease }}>
                <h3 className="mt-2 text-[clamp(1.75rem,1rem+2.2vw,3rem)] leading-[1.05] font-medium tracking-[-0.035em] text-navy">
                  {s.choice ? label(s.choice) : s.title}
                </h3>
                {s.choice?.hint && <p className="mt-2 text-sm text-muted">{s.choice.hint}</p>}
              </motion.div>
            )}
          </AnimatePresence>

          {s.choice ? (
            <fieldset className="mt-8" aria-describedby={errors[s.choice.name] ? `${kind}-${s.choice.name}-error` : undefined}>
              <legend className="sr-only">{s.choice.label}</legend>
              {/* Long lists get three shorter columns so they fit the screen; short lists keep two tall ones. */}
              <div className={`grid gap-2 ${(s.choice.options?.length ?? 0) > 6 ? "grid-cols-2 lg:grid-cols-3" : "grid-cols-2"}`}>
                {s.choice.options!.map((o) => {
                  const on = values[s.choice!.name] === o.value;
                  return (
                    <button
                      key={o.value}
                      type="button"
                      aria-pressed={on}
                      onClick={() => {
                        set(s.choice!.name, o.value);
                        setLocal({});
                        // Move on by itself, as in the reference, after a short beat.
                        setTimeout(() => setStep((cur) => (cur === i ? after(i) : cur)), 260);
                      }}
                      className={`flex min-h-[4.5rem] items-center justify-between gap-2 px-3.5 py-3 text-[0.875rem] ${(s.choice!.options?.length ?? 0) > 6 ? "sm:min-h-[5rem] sm:px-5 sm:py-4" : "sm:min-h-[7rem] sm:px-6 sm:py-6"} text-left leading-snug font-medium sm:text-[0.9375rem] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy md:text-base ${
                        on ? "border border-black bg-black text-white" : "border border-[#e8e6e3] bg-white text-[#111] hover:bg-neutral-50"
                      }`}
                    >
                      <span>
                        {o.label}
                        {o.hint && <span className={`mt-1 block text-xs font-normal ${on ? "text-white/70" : "text-ink/50"}`}>{o.hint}</span>}
                      </span>
                      {on && <span aria-hidden>✓</span>}
                    </button>
                  );
                })}
              </div>
              {fieldError(s.choice.name)}
            </fieldset>
          ) : (
            <div className={`mt-8 grid gap-x-10 gap-y-8 ${s.fields.length > 1 ? "md:grid-cols-2" : ""}`}>
              {s.fields.map((f) => (
                <div key={f.name} className={f.type === "textarea" || f.wide ? "md:col-span-2" : ""}>
                  {s.fields.length > 1 || f.type !== "textarea" ? (
                    <label htmlFor={`${kind}-${f.name}`} className="block text-[0.8125rem] font-medium text-ink/60">
                      {label(f)}
                    </label>
                  ) : (
                    <p className="text-[0.8125rem] text-ink/50">{f.required ? copy.required : copy.optional}</p>
                  )}
                  {input(f)}
                  {f.hint && f.type !== "textarea" && (
                    <p id={`${kind}-${f.name}-hint`} className="mt-1.5 text-xs text-muted">
                      {f.hint}
                    </p>
                  )}
                  {fieldError(f.name)}
                </div>
              ))}
            </div>
          )}

          {s.last && (
            <div className="mt-8">
              <label className="flex items-start gap-3 text-sm leading-relaxed text-muted">
                <input type="checkbox" name="consent" value="yes" checked={consent} onChange={(e) => setConsent(e.target.checked)} required className="mt-1 h-4 w-4 shrink-0 accent-navy" aria-invalid={!!errors.consent} aria-describedby={errors.consent ? `${kind}-consent-error` : undefined} />
                <span>
                  {copy.consent}{" "}
                  <Link href={localePath(locale, "/privacy")} className="text-navy underline underline-offset-2">
                    {copy.privacyLink}
                  </Link>
                  .
                </span>
              </label>
              {fieldError("consent")}
            </div>
          )}

          <div className="mt-10 flex flex-wrap items-center justify-between gap-5">
            {step > 0 || lead ? (
              <button type="button" onClick={() => (step > 0 ? go(step - 1) : lead!.onBack())} className="link-u text-sm text-ink">
                {text.back}
              </button>
            ) : (
              <span />
            )}
            <div className="flex flex-wrap items-center gap-5">
              {s.last && (
                <p className="text-xs text-muted" aria-live="polite">
                  {copy.routedTo}: <span className="font-medium text-ink">{route.team}</span>
                </p>
              )}
              {s.last ? (
                <button type="submit" disabled={pending} className={primary}>
                  {pending ? copy.sending : submitLabel}
                  <Arrow className="transition-transform group-hover:translate-x-1" />
                </button>
              ) : (
                <button type="button" onClick={() => go(after(step))} className={primary}>
                  {s.choice && !s.choice.required && !values[s.choice.name] ? text.skip : text.continue}
                  <Arrow className="transition-transform group-hover:translate-x-1" />
                </button>
              )}
            </div>
          </div>
        </div>
      ))}
    </form>
  );
}
