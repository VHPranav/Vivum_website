import { WhatsAppButton } from "@/components/WhatsAppButton";
import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { notFound } from "next/navigation";
import { isLocale, localePath } from "@/i18n/config";
import { getContent } from "@/content";
import { type RouteId } from "@/lib/site";
import { SplitLines } from "@/components/motion/Text";
import { StepForm } from "@/components/forms/StepForm";
import { catalogueRoutes, formFields, formKinds, type FormKind, type Field } from "@/lib/forms";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/contact">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const { contactPage } = await getContent(lang);
  return {
    title: { absolute: contactPage.title },
    description: contactPage.lede,
    alternates: { canonical: localePath(lang, "/contact") },
  };
}

const areaRoutes: RouteId[] = [
  "wellbeing",
  "consulting",
  "workforce",
  "education",
];

// Homepage-style hero (photo, clouds, giant headline), then the routed enquiry form.
export default async function ContactPage({
  params,
  searchParams,
}: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const c = await getContent(lang);
  const sp = await searchParams;
  const area =
    typeof sp.area === "string" && areaRoutes.includes(sp.area as RouteId)
      ? sp.area
      : typeof sp.area === "string" && sp.area in catalogueRoutes
        ? sp.area
        : undefined;

  return (
    <>
      {/* Hero: same staging as the homepage (photo, drifting clouds, giant headline) */}
      <Hero
        locale={lang}
        image="/images/ayush-montenegro-podgorica.webp"
        ui={c.ui}
        wash
        hero={{
          h1: "Contact VIVUM Group",
          lede: c.contactPage.lede,
          primary: { label: c.text.forms.send, href: "#contact" },
        }}
      />

      {/* Form */}
      <section
        id="contact"
        aria-labelledby="form-title"
        className="scroll-mt-20 bg-white px-5 py-[10vw] md:px-6 md:py-[7vw]"
      >
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <SplitLines
                as="h2"
                id="form-title"
                className="max-w-[12ch] text-[clamp(2.5rem,1rem+3.6vw,4.75rem)] leading-[0.95] font-medium tracking-[-0.03em] text-navy"
              >
                Send us a message
              </SplitLines>
              <p className="mt-6 max-w-[22rem] text-[1.05rem] leading-[1.35] text-ink/80">
                Three short steps: choose an area, tell us who you are, then
                what you need. Your message goes straight to the right team, and
                we reply in English or Montenegrin.
              </p>
              <WhatsAppButton label={c.text.site.chatOnWhatsapp} className="mt-8" />
            </div>
          </div>
          <div className="min-w-0 lg:col-span-6 lg:col-start-6">
            <StepForm
              locale={lang}
              areas={[
                ...c.divisions.map((d) => ({ id: d.id, name: d.name, description: d.description })),
                { id: "eu-projects", name: c.text.contact.euOption, description: c.text.contact.euDescription },
                { id: "marketing", name: c.text.contact.marketingOption, description: c.text.contact.marketingDescription },
                { id: "gdpr", name: c.text.contact.gdprOption, description: c.text.contact.gdprDescription },
              ]}
              copy={c.formCopy}
              workforceCta={c.extras.workforceCta}
              text={c.text.forms}
              generalArea={{ name: c.text.contact.generalOption, description: c.text.contact.generalDescription }}
              routes={c.text.contactDetails.routes}
              defaultArea={area}
              fieldsByArea={Object.fromEntries(formKinds.map((kind) => [kind, formFields(kind, c)])) as Record<FormKind, Field[]>}
            />
          </div>
        </div>
      </section>
    </>
  );
}
