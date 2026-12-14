import type { PathwayDetails } from "@/content/en/wellbeing-pathways";

type Labels = {
  clinicDetailsTitle: string; addressLabel: string; hoursLabel: string; phoneLabel: string; websiteLabel: string;
  mapLabel: string; practitionersTitle: string; treatmentsTitle: string;
};

const price = (value: number | string, currency: "EUR" | "GBP") =>
  typeof value === "number" ? new Intl.NumberFormat("en-GB", { style: "currency", currency, maximumFractionDigits: 0 }).format(value) : value;

/**
 * Verified clinic information. Renders only the fields that have been approved and entered in the
 * CMS, and nothing at all while the entry is empty.
 */
export function ClinicDetails({ details, currency, labels }: { details?: PathwayDetails; currency: "EUR" | "GBP"; labels: Labels }) {
  if (!details) return null;
  const { address, hours, phone, website, mapUrl, practitioners, treatments } = details;
  const facts = [
    address && { label: labels.addressLabel, node: <>{address}{mapUrl && <> · <a className="link-u" href={mapUrl} rel="noopener noreferrer">{labels.mapLabel}</a></>}</> },
    hours?.length && { label: labels.hoursLabel, node: <ul>{hours.map((line) => <li key={line}>{line}</li>)}</ul> },
    phone && { label: labels.phoneLabel, node: <a className="link-u" href={`tel:${phone.replace(/[^+\d]/g, "")}`}>{phone}</a> },
    website && { label: labels.websiteLabel, node: <a className="link-u break-words" href={website} rel="noopener noreferrer">{website.replace(/^https?:\/\//, "").replace(/\/$/, "")}</a> },
  ].filter(Boolean) as { label: string; node: React.ReactNode }[];
  if (!facts.length && !practitioners?.length && !treatments?.length) return null;

  return (
    <section aria-label={labels.clinicDetailsTitle} className="container-page grid gap-10 py-10 text-navy md:grid-cols-2">
      {facts.length > 0 && (
        <div>
          <h2 className="text-2xl font-medium">{labels.clinicDetailsTitle}</h2>
          <dl className="mt-5 space-y-4">
            {facts.map(({ label, node }) => (
              <div key={label}>
                <dt className="font-medium">{label}</dt>
                <dd className="text-navy/80">{node}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}
      {practitioners && practitioners.length > 0 && (
        <div>
          <h2 className="text-2xl font-medium">{labels.practitionersTitle}</h2>
          <ul className="mt-5 space-y-5">
            {practitioners.map((p) => (
              <li key={p.name}>
                <p className="font-medium">{p.name}</p>
                <p className="text-sm text-navy/70">{p.role}</p>
                {p.bio && <p className="mt-2 text-navy/80">{p.bio}</p>}
              </li>
            ))}
          </ul>
        </div>
      )}
      {treatments && treatments.length > 0 && (
        <div className="md:col-span-2">
          <h2 className="text-2xl font-medium">{labels.treatmentsTitle}</h2>
          <ul className="mt-5 grid gap-6 md:grid-cols-2">
            {treatments.map((t) => (
              <li key={t.name} className="border-t border-line pt-4">
                <p className="font-medium">{t.name}</p>
                {t.description && <p className="mt-1 text-navy/80">{t.description}</p>}
                {(t.duration || t.price !== undefined) && (
                  <p className="mt-2 text-sm text-navy/70">{[t.duration, t.price !== undefined && price(t.price, currency)].filter(Boolean).join(" · ")}</p>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
