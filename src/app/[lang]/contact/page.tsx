import { WhatsAppButton } from "@/components/WhatsAppButton";
import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { notFound } from "next/navigation";
import { isLocale, localePath } from "@/i18n/config";
import { getContent } from "@/content";
import { type RouteId } from "@/lib/site";
import { Frame } from "@/components/home/Frame";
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
        short
        hero={{
          h1: "Contact VIVUM Group",
          lede: c.contactPage.lede,
          primary: { label: c.text.forms.send, href: "#contact" },
        }}
      />

      {/* Form */}
      <Frame id="contact" labelledBy="form-title" innerClassName="text-[#111]">
        <div className="grid lg:grid-cols-12">
          <div className="px-5 py-12 md:px-8 md:py-16 lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <h2 id="form-title" className="heading-hero">
                Send us a message
              </h2>
              <p className="mt-6 max-w-[24rem] text-[0.9375rem] leading-relaxed text-[#666]">
                Three short steps: choose an area, tell us who you are, then
                what you need. Your message goes straight to the right team, and
                we reply in English or Montenegrin.
              </p>
              <WhatsAppButton label={c.text.site.chatOnWhatsapp} className="mt-8" />
            </div>
          </div>
          <div className="service-page min-w-0 border-t border-[#e8e6e3] px-5 py-12 md:px-8 md:py-16 lg:col-span-7 lg:border-t-0 lg:border-l">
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
      </Frame>
    </>
  );
}
