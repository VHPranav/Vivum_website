import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, localePath } from "@/i18n/config";
import { getContent } from "@/content";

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
    <section className="container-page pt-36 pb-24 text-navy md:pt-48 md:pb-32">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-x-10">
        <div className="lg:col-span-5">
          <p className="label flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-green" aria-hidden />
            {text.legal.legal}
          </p>
          <h1 className="mt-6 text-[clamp(2.75rem,1rem+6vw,6.5rem)] leading-[0.92] font-normal tracking-[-0.045em] text-balance">{page.title}</h1>
          <p className="mt-8 max-w-[28rem] text-[1.0625rem] leading-relaxed text-navy/80">{page.body}</p>
          <Link href={localePath(lang, "/contact")} className="link-u mt-8 inline-block text-sm font-medium">{text.legal.contactLink}</Link>
        </div>
        <ol className="border-t border-navy lg:col-span-6 lg:col-start-7">
          {page.sections.map(({ title, body }, i) => (
            <li key={title} className="grid gap-2 border-b border-line py-6 md:grid-cols-[3rem_minmax(0,1fr)] md:gap-x-4">
              <span className="text-[0.675rem] font-medium text-navy/50 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
              <section>
                <h2 className="text-[1.125rem] leading-tight font-medium tracking-[-0.01em]">{title}</h2>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-navy/80">{body}</p>
              </section>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
