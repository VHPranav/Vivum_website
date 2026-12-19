"use server";

import { getContent } from "@/content";
import { isLocale } from "@/i18n/config";
import { formFields, formKinds, routeFor, type FormKind, type FormState } from "./forms";
import { reviewMode } from "./site";
import { deliverEnquiry } from "./enquiry-delivery";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Server-side validation for every enquiry form.
 * Stores accepted enquiries before sending notifications. Unconfigured review builds explicitly
 * preview the request; launch builds return an error instead of claiming it was received.
 */
export async function submitEnquiry(_prev: FormState, formData: FormData): Promise<FormState> {
  const kind = String(formData.get("_kind")) as FormKind;
  const lang = String(formData.get("_lang"));
  if (!(formKinds as readonly string[]).includes(kind) || !isLocale(lang)) {
    return { status: "error", errors: { _form: "Something went wrong. Please reload the page and try again." }, values: {} };
  }
  const c = await getContent(lang);
  const fields = formFields(kind, c);

  const values: Record<string, string> = {};
  const errors: Record<string, string> = {};

  for (const field of fields) {
    const raw = String(formData.get(field.name) ?? "").trim();
    values[field.name] = raw.slice(0, field.max);
    if (field.required && !raw) {
      errors[field.name] = `${field.label}: ${c.formCopy.required.toLowerCase()}.`;
      continue;
    }
    if (!raw) continue;
    if (raw.length > field.max) errors[field.name] = `${field.label}: please keep it under ${field.max} characters.`;
    if (field.type === "email" && !EMAIL.test(raw)) errors[field.name] = c.text.forms.errors.email;
    if (field.type === "number" && !/^[1-9]\d{0,4}$/.test(raw)) errors[field.name] = `${field.label}: please enter a whole number between 1 and 99,999.`;
    if (field.type === "date") {
      const date = new Date(raw);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(raw) || !Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== raw) {
        errors[field.name] = c.text.forms.errors.date;
      }
    }
    if (field.options && !field.options.some((o) => o.value === raw)) errors[field.name] = `${field.label}: please choose an option.`;
  }

  if (formData.get("consent") !== "yes") errors.consent = c.text.forms.errors.consent;

  // Spam protection: hidden honeypot field and a minimum fill time.
  // `_t` is how long the form was open, in milliseconds, measured in the visitor's own browser at
  // submit. (Comparing a browser timestamp with the server clock rejected visitors whose device
  // clock was ahead, and a re-rendered hidden field kept resetting to 0.)
  const openedForMs = Number(formData.get("_t"));
  const tooFast = !Number.isFinite(openedForMs) || openedForMs < 2500;
  if (String(formData.get("website") ?? "") !== "" || tooFast) {
    errors._form = "We could not accept this submission. Please wait a moment and try again.";
  }

  if (Object.keys(errors).length) return { status: "error", errors, values };

  const route = routeFor(kind, values);
  // 16 Dec review 3.14: a readable source label leads the success message, email and database row.
  const source = c.text.contactDetails.routes[route]?.team ?? route;
  const page = String(formData.get("_page") ?? "").slice(0, 200);
  const summary = [
    { label: c.text.forms.submittedFrom, value: source },
    ...(page.startsWith("/") ? [{ label: c.text.forms.page, value: page }] : []),
    ...fields
      .filter((f) => values[f.name])
      .map((f) => ({ label: f.label, value: f.options?.find((o) => o.value === values[f.name])?.label ?? values[f.name] })),
  ];

  try {
    const result = await deliverEnquiry({ area: route, locale: lang, email: values.email, source, summary }, reviewMode);
    return result.status === "received"
      ? { status: "success", route, summary: result.summary, preview: false, reference: result.reference }
      : { status: "success", route, summary, preview: true };
  } catch {
    return { status: "error", errors: { _form: "We could not receive your enquiry. Your details have not been submitted. Please try again or use a confirmed contact option." }, values };
  }
}
