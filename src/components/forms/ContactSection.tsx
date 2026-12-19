import { WhatsAppButton } from "@/components/WhatsAppButton";
import { localePath, type Locale } from "@/i18n/config";
import Link from "next/link";
import type { Content } from "@/content";
import { displayEmail, whatsappNumber, type RouteId } from "@/lib/site";
import { formFields, type FormKind } from "@/lib/forms";
import { Marquee } from "@/components/motion/Bits";
import { SplitLines } from "@/components/motion/Text";
import { EnquiryForm } from "./EnquiryForm";

const directRoutes: RouteId[] = ["wellbeing", "consulting", "workforce", "education", "general"];

/**
 * Contact block: optional giant marquee (Prime Exits), then the heading and direct routes on the
 * left and the routed enquiry form on the right. `kind` picks the tailored form for an area.
 */
export function ContactSection({
  c,
  locale,
  head,
  kind = "general",
  submitLabel,
  defaultService,
  defaultCategory,
  defaultMessage,
  defaultDuration,
  marquee,
  as = "h2",
  medium = false,
}: {
  c: Content;
  locale: Locale;
  head: { label: string; title: string; lede: string };
  kind?: FormKind;
  submitLabel?: string;
  defaultService?: string;
  defaultCategory?: string;
  defaultMessage?: string;
  defaultDuration?: string;
  marquee?: string;
  as?: "h1" | "h2";
  /** Medium-weight heading, as on the homepage. */
  medium?: boolean;
}) {
  const id = kind === "general" ? "contact" : "enquiry";
  const titleId = `${id}-title`;
  return (
    <section aria-labelledby={titleId} className="pb-24 md:pb-36">
      {marquee ? (
        <Marquee text={marquee} className="display-xl border-y border-line py-6 whitespace-nowrap text-navy md:py-10" />
      ) : (
        <div className="pt-24 md:pt-36" />
      )}
      {/* The anchor target is the content block, not the section: the section starts with a tall blank spacer. */}
      <div id={id} className={`container-page grid scroll-mt-[5.5rem] gap-12 lg:grid-cols-12 lg:gap-16 ${marquee ? "pt-16 md:pt-24" : ""}`}>
        <div className="lg:col-span-4">
          <p className="label flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-navy" aria-hidden />
            {head.label}
          </p>
          <SplitLines as={as} id={titleId} tabIndex={-1} className={`${as === "h1" ? "display-l" : medium ? "heading-hero" : "display-m"} mt-5 ${medium && as !== "h1" ? "text-[#111]" : "text-navy"} ${medium && as === "h1" ? "!font-medium" : ""}`}>
            {head.title}
          </SplitLines>
          <p className="mt-5 text-base leading-relaxed text-muted">{head.lede}</p>

          {kind === "general" && (
            <>
              <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3 text-sm font-medium text-navy">
                <Link href={localePath(locale, "/workforce#enquiry")} className="link-u">{c.extras.workforceCta}</Link>
                <Link href={localePath(locale, "/education#enquiry")} className="link-u">{c.text.contact.studyLink}</Link>
              </div>
              <WhatsAppButton label={c.text.site.chatOnWhatsapp} className="mt-6" />
              <dl className="mt-10 divide-y divide-line border-y border-line text-sm">
                {directRoutes.map((rid) => {
                  const email = displayEmail(rid, c.text.contactDetails.email);
                  if (!email) return null; // no placeholder rows: a route appears once its address is verified
                  return (
                    <div key={rid} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3">
                      <dt className="text-ink">{c.text.contactDetails.routes[rid].team}</dt>
                      <dd className="text-muted">
                        <a className="link-u wrap-anywhere" href={`mailto:${email}`}>{email}</a>
                      </dd>
                    </div>
                  );
                })}
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 py-3">
                  <dt className="text-ink">{c.text.contact.phoneLabel}</dt>
                  <dd><a className="link-u" href={c.text.contactDetails.phoneHref}>{c.text.contactDetails.phone}</a></dd>
                </div>
                {whatsappNumber && (
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3">
                    <dt className="text-ink">{c.text.contact.whatsappLabel}</dt>
                    <dd className="text-muted"><a href={`https://wa.me/${whatsappNumber.slice(1)}`}>{whatsappNumber}</a></dd>
                  </div>
                )}
              </dl>

            </>
          )}
        </div>
        <div className="min-w-0 lg:col-span-6 lg:col-start-6">
          <EnquiryForm
            kind={kind}
            locale={locale}
            fields={formFields(kind, c)}
            copy={c.formCopy}
            submitLabel={submitLabel ?? "Send enquiry"}
            routes={c.text.contactDetails.routes}
            text={c.text.forms}
            defaultService={defaultService}
            defaultCategory={defaultCategory}
            defaultMessage={defaultMessage}
            defaultDuration={defaultDuration}
          />
        </div>
      </div>
    </section>
  );
}
