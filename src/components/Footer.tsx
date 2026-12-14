import { WhatsAppIcon } from "./FloatingWhatsApp";
import Link from "next/link";
import { localePath, type Locale } from "@/i18n/config";
import type { Content } from "@/content";
import { displayEmail, whatsappNumber } from "@/lib/site";
import { FillText } from "./motion/Text";
import { FooterCarousel, type CarouselItem } from "./FooterCarousel";
import { Wordmark } from "./Wordmark";
import { AnalyticsPreferencesButton } from "./AnalyticsPreferencesButton";

/**
 * Footer as on Tresmares: a pale, almost full-height closing panel — centred statement that fills
 * in as you scroll, a "Contact us" link, a row of square images (here: the four areas), small
 * square contact icons, and a thin bottom bar with legal links and the copyright line.
 */
export function Footer({ locale, footer, text, carousel, catalogueLabel, catalogueLinks }: { locale: Locale; footer: Content["footer"]; text: Content["text"]; carousel: CarouselItem[]; catalogueLabel: string; catalogueLinks: { label: string; href: string }[] }) {
  const L = (href: string) => localePath(locale, href);
  const email = displayEmail("general", text.contactDetails.email);
  return (
    <footer className="bg-[#f1f0ec] text-ink">
      <div className="container-page pt-28 md:pt-40">
        <div className="text-center">
          <Link href={L("/")} aria-label={text.site.homeLabel} className="mb-10 inline-flex">
            <Wordmark />
          </Link>
          <FillText as="p" className="mx-auto max-w-[20ch] font-serif text-[clamp(2rem,1rem+2.9vw,3.6rem)] leading-[1.05] font-light tracking-[-0.02em] text-navy">
            {footer.statement}
          </FillText>
          <Link href={L("/contact")} className="link-u mt-8 inline-block text-[0.875rem] font-medium text-navy-ink">
            {footer.cta}
          </Link>
        </div>

      </div>

      {/* Full-width image carousel, as in the Tresmares footer. */}
      <div className="mt-20 md:mt-28">
        <FooterCarousel items={carousel.map((it) => ({ ...it, href: L(it.href) }))} />
      </div>

      <div className="container-page">
        <div className="mt-16 flex justify-center gap-4 md:mt-24">
          <a href={email ? `mailto:${email}` : L("/contact")} aria-label={`${text.site.contactEmailLabel}${email ? ` ${email}` : ""}`} className="flex h-10 w-10 items-center justify-center border border-ink/15 text-ink transition-colors hover:border-navy hover:text-navy">
            <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={1.2} aria-hidden>
              <rect x="1.5" y="3" width="13" height="10" />
              <path d="m2 3.5 6 5 6-5" />
            </svg>
          </a>
          <a href={text.contactDetails.phoneHref} className="link-u self-center text-sm">{text.contactDetails.phone}</a>
          {whatsappNumber && (
            <a href={`https://wa.me/${whatsappNumber.replace(/\D/g, "")}`} aria-label={text.site.whatsappShort} className="flex h-10 w-10 items-center justify-center border border-ink/15 text-ink hover:border-navy hover:text-navy">
              <WhatsAppIcon />
            </a>
          )}
        </div>
      </div>

      <nav aria-label={`${catalogueLabel}, footer`} className="container-page mt-16 flex flex-wrap items-center gap-x-8 gap-y-2 text-sm md:mt-24">
        <p className="label">{catalogueLabel}</p>
        {catalogueLinks.map((l) => (
          <Link key={l.href} href={L(l.href)} className="link-u text-ink hover:text-navy">{l.label}</Link>
        ))}
      </nav>

      <div className="mt-12 border-t border-ink/10 md:mt-16">
        <div className="container-page flex flex-col gap-4 py-6 text-xs text-ink/70 md:flex-row md:items-center md:justify-between">
          <ul className="flex flex-wrap gap-x-8 gap-y-2">
            {footer.groups.flatMap((g) => (g.title === "Our services" ? [] : g.links)).map((l) => (
              <li key={l.href}>
                <Link href={L(l.href)} className="hover:text-navy">
                  {l.label}
                </Link>
              </li>
            ))}
            <li><AnalyticsPreferencesButton label={text.site.analyticsPreferences} /></li>
          </ul>
          <p className="text-ink/45">
            © {new Date().getFullYear()} {text.contactDetails.legalName} · {text.site.footerLanguages}
          </p>
        </div>
      </div>
    </footer>
  );
}
