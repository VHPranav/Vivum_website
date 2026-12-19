/** Server-side integration. Private keys must never use NEXT_PUBLIC_ names. */
type Enquiry = {
  area: string;
  locale: string;
  email: string;
  /** Readable origin, e.g. "International Education" (16 Dec review 3.14). */
  source?: string;
  summary: { label: string; value: string }[];
};

type Field = { label: string; value: string };
/** `reference` is the readable number shown to the visitor and the team; `summary` is the full record that was stored. */
type Delivery = { status: "preview" } | { status: "received"; reference: string; summary: Field[] };

const AREA_CODES: Record<string, string> = {
  general: "GEN", wellbeing: "WEL", education: "EDU", workforce: "WRK", consulting: "CON",
  ayushlondon: "AYL", ayushmontenegro: "AYP", euprojects: "EUP", marketing: "MKT", dataprotection: "GDP",
};
// No 0/O or 1/I/L, so the number can be read out over the phone.
const ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
const TIME_ZONE = "Europe/Podgorica";

/** Readable, unique-enough reference such as VIV-EDU-261219-K7QF (area, date in Montenegro, 4 random characters). */
export function makeReference(area: string, now = new Date()) {
  const code = AREA_CODES[area.toLowerCase()] ?? (area.replace(/[^a-z]/gi, "").slice(0, 3).toUpperCase() || "GEN");
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: TIME_ZONE, year: "2-digit", month: "2-digit", day: "2-digit" }).formatToParts(now);
  const get = (t: string) => parts.find((x) => x.type === t)?.value ?? "00";
  const random = Array.from(crypto.getRandomValues(new Uint8Array(4)), (b) => ALPHABET[b % ALPHABET.length]).join("");
  return `VIV-${code}-${get("year")}${get("month")}${get("day")}-${random}`;
}

/** "19 Dec 2026, 14:32 (Montenegro time)" */
export function formatSubmitted(now = new Date()) {
  const text = new Intl.DateTimeFormat("en-GB", { timeZone: TIME_ZONE, day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", hour12: false }).format(now);
  return `${text} (Montenegro time)`;
}

export async function deliverEnquiry(enquiry: Enquiry, review: boolean): Promise<Delivery> {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    if (review) return { status: "preview" };
    throw new Error("Enquiry storage is not configured");
  }

  const reference = crypto.randomUUID(); // database id and email idempotency key
  const now = new Date();
  const number = makeReference(enquiry.area, now);
  // Reference number and date/time lead the record, so the confirmation, the email and the database row all carry them.
  const summary: Field[] = [
    { label: "Reference number", value: number },
    { label: "Date and time", value: formatSubmitted(now) },
    ...enquiry.summary,
  ];
  const endpoint = `${url.replace(/\/$/, "")}/rest/v1/enquiries`;
  const headers = { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json" };
  const stored = await fetch(endpoint, {
    method: "POST",
    headers: { ...headers, Prefer: "return=minimal" },
    body: JSON.stringify({ id: reference, area: enquiry.area, locale: enquiry.locale, email: enquiry.email, fields: summary, consent_at: new Date().toISOString(), notification_status: "pending" }),
    signal: AbortSignal.timeout(10000),
    cache: "no-store",
  });
  if (!stored.ok) throw new Error("Enquiry storage failed");

  // Storage is the source of truth. An email outage must not lose an accepted enquiry or
  // encourage the visitor to submit it again. Pending/failed notifications remain in the inbox.
  const token = process.env.RESEND_API_KEY;
  const from = process.env.ENQUIRY_FROM_EMAIL;
  // ENQUIRY_TO_ALL sends every form to one shared inbox; without it each area uses its own ENQUIRY_TO_<AREA>.
  const to = process.env.ENQUIRY_TO_ALL?.trim() || process.env[`ENQUIRY_TO_${enquiry.area.toUpperCase()}`];
  if (token && from && to) {
    let notificationStatus = "failed";
    try {
      const email = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json", "Idempotency-Key": `enquiry/${reference}` },
        body: JSON.stringify({
          from,
          to: [to],
          reply_to: enquiry.email,
          // Readable source first; the technical id stays at the bottom for internal look-up only.
          subject: `VIVUM enquiry · ${enquiry.source ?? enquiry.area} · ${number}`,
          text: `${summary.map((f) => `${f.label}: ${f.value}`).join("\n\n")}\n\n—\nInternal id: ${reference}`,
        }),
        signal: AbortSignal.timeout(10000),
        cache: "no-store",
      });
      notificationStatus = email.ok ? "sent" : "failed";
    } catch {
      // The enquiry is already safely stored; the team can follow it up from the inbox.
    }
    try {
      const updated = await fetch(`${endpoint}?id=eq.${reference}`, {
        method: "PATCH", headers, body: JSON.stringify({ notification_status: notificationStatus }), signal: AbortSignal.timeout(10000), cache: "no-store",
      });
      if (!updated.ok) console.error("Enquiry notification status could not be updated", reference);
    } catch {
      console.error("Enquiry notification status could not be updated", reference);
    }
  }
  if (token && from && !review && process.env.ENQUIRY_ACKNOWLEDGEMENTS === "on") {
    try {
      const acknowledgement = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json", "Idempotency-Key": `enquiry-ack/${reference}` },
        body: JSON.stringify({
          from,
          to: [enquiry.email],
          subject: "VIVUM Group received your enquiry",
          text: `Thank you for contacting VIVUM Group. We have received your enquiry${enquiry.source ? ` about ${enquiry.source}` : ""} and will reply by email.\n\nYour reference number is ${number}. Please quote it if you contact us again.`,
        }),
        signal: AbortSignal.timeout(5000),
        cache: "no-store",
      });
      if (!acknowledgement.ok) console.error("Enquiry acknowledgement could not be sent", reference);
    } catch {
      console.error("Enquiry acknowledgement could not be sent", reference);
    }
  }
  return { status: "received", reference: number, summary };
}
