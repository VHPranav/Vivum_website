import "./globals.css";
import type { Metadata } from "next";
import Link from "next/link";
import { DM_Sans } from "next/font/google";
import { Wordmark } from "@/components/Wordmark";
import { getContent } from "@/content";
import { defaultLocale } from "@/i18n/config";

const sans = DM_Sans({ subsets: ["latin", "latin-ext"], weight: ["300", "400", "500", "600", "700"], variable: "--font-sans-face", display: "swap" });

export const metadata: Metadata = {
  title: "Page not found — VIVUM Group",
  description: "The page you are looking for does not exist.",
  robots: { index: false },
};

/** Branded 404 for every URL the site does not serve. Renders its own document (no site layout). */
export default async function GlobalNotFound() {
  const c = await getContent(defaultLocale);
  return (
    <html lang="en" className={sans.variable}>
      <body className="service-page bg-white text-[#111]">
        <header className="border-b border-[#e8e6e3]">
          <div className="mx-auto flex w-full max-w-[1180px] items-center justify-between px-5 py-4 md:px-8">
            <Link href="/" aria-label="VIVUM Group, home"><Wordmark /></Link>
            <Link href="/contact" className="link-u text-sm font-medium">{c.ui.contactCta}</Link>
          </div>
        </header>
        <main className="border-b border-[#e8e6e3]">
          <div className="mx-auto w-full max-w-[1180px] [container-type:inline-size]">
            <div className="mx-auto max-w-[44rem] px-5 py-24 text-center md:px-8 md:py-36">
              <p className="mb-5 text-sm text-[#666]">404</p>
              <h1 className="heading-hero">This page could not be found.</h1>
              <p className="mx-auto mt-6 max-w-[32rem] text-base leading-relaxed text-[#444]">
                The link may be out of date or the page may have moved. Start from the homepage or choose one of our areas.
              </p>
              <Link href="/" className="mt-8 inline-flex min-h-12 items-center rounded-full bg-black px-7 text-base font-medium text-white transition-colors hover:bg-[#333]">Back to the homepage</Link>
            </div>
            <ul className="grid border-t border-[#e8e6e3] sm:grid-cols-2 lg:grid-cols-4">
              {c.divisions.map((d) => (
                <li key={d.href} className="border-b border-[#e8e6e3] sm:border-l lg:border-b-0 lg:[&:last-child]:border-r">
                  <Link href={d.href} className="flex min-h-[6rem] items-center px-5 py-6 text-base font-medium transition-colors hover:bg-neutral-50 md:px-8">{d.name}</Link>
                </li>
              ))}
            </ul>
          </div>
        </main>
      </body>
    </html>
  );
}
