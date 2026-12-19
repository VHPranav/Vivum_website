import type { PathwayDetails } from "@/content/en/wellbeing-pathways";
import { Frame } from "@/components/home/Frame";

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
    <Frame labelledBy="clinic-details" innerClassName="text-[#111]">
    <h2 id="clinic-details" className="sr-only">{labels.clinicDetailsTitle}</h2>
    <div className="grid gap-10 px-5 py-12 md:grid-cols-2 md:px-8 md:py-16">
      {facts.length > 0 && (
        <div>
          <h3 className="text-2xl font-medium">{labels.clinicDetailsTitle}</h3>
          <dl className="mt-5 space-y-4">
            {facts.map(({ label, node }) => (
              <div key={label}>
                <dt className="font-medium">{label}</dt>
                <dd className="text-[#444]">{node}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}
      {practitioners && practitioners.length > 0 && (
        <div>
          <h3 className="text-2xl font-medium">{labels.practitionersTitle}</h3>
          <ul className="mt-5 space-y-5">
            {practitioners.map((p) => (
              <li key={p.name}>
                <p className="font-medium">{p.name}</p>
                <p className="text-sm text-[#666]">{p.role}</p>
                {p.bio && <p className="mt-2 text-[#444]">{p.bio}</p>}
              </li>
            ))}
          </ul>
        </div>
      )}
      {treatments && treatments.length > 0 && (
        <div className="md:col-span-2">
          <h3 className="text-2xl font-medium">{labels.treatmentsTitle}</h3>
          <ul className="mt-5 grid gap-6 md:grid-cols-2">
            {treatments.map((t) => (
              <li key={t.name} className="border-t border-[#e8e6e3] pt-4">
                <p className="font-medium">{t.name}</p>
                {t.description && <p className="mt-1 text-[#444]">{t.description}</p>}
                {(t.duration || t.price !== undefined) && (
                  <p className="mt-2 text-sm text-[#666]">{[t.duration, t.price !== undefined && price(t.price, currency)].filter(Boolean).join(" · ")}</p>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
    </Frame>
  );
}
