import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, localePath } from "@/i18n/config";
import { getContent } from "@/content";
import { Frame } from "@/components/home/Frame";

const slugs = ["privacy", "terms", "cookies"] as const;
type Slug = (typeof slugs)[number];
const isSlug = (s: string): s is Slug => (slugs as readonly string[]).includes(s);

export const dynamicParams = false;
export function generateStaticParams() {
  return slugs.map((legal) => ({ legal }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/[legal]">): Promise<Metadata> {
  const { lang, legal } = await params;
  if (!isLocale(lang) || !isSlug(legal)) return {};
  const page = (await getContent(lang)).legalPages[legal];
  return { title: page.title, description: page.body, alternates: { canonical: localePath(lang, `/${legal}`) }, robots: { index: false } };
}

export default async function LegalPage({ params }: PageProps<"/[lang]/[legal]">) {
  const { lang, legal } = await params;
  if (!isLocale(lang) || !isSlug(legal)) notFound();
  const content = await getContent(lang);
  const text = content.text;
  const page = content.legalPages[legal];
  return (
    <div className="service-page bg-white pt-16 md:pt-20">
      <Frame labelledBy="legal-title" innerClassName="text-[#111]">
        <div className="grid gap-6 px-5 py-12 md:grid-cols-2 md:gap-10 md:px-8 md:py-20">
          <div>
            <p className="mb-5 text-sm text-[#666]">{text.legal.legal}</p>
            <h1 id="legal-title" className="heading-hero">{page.title}</h1>
          </div>
          <div className="md:pt-12">
            <p className="max-w-[34rem] text-[0.9375rem] leading-relaxed text-[#444]">{page.body}</p>
            <Link href={localePath(lang, "/contact")} className="link-u mt-6 inline-block text-sm font-medium">{text.legal.contactLink}</Link>
          </div>
        </div>
        <ol className="border-t border-[#e8e6e3]">
          {page.sections.map(({ title, body }) => (
            <li key={title} className="grid gap-3 border-b border-[#e8e6e3] px-5 py-8 md:grid-cols-2 md:gap-10 md:px-8 md:py-10">
              <h2 className="text-xl leading-tight font-medium">{title}</h2>
              <p className="max-w-[40rem] text-[0.9375rem] leading-relaxed text-[#444]">{body}</p>
            </li>
          ))}
        </ol>
      </Frame>
    </div>
  );
}
