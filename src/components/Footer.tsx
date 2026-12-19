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
type FooterLink = { label: string; href: string };

export function Footer({
  locale,
  footer,
  text,
  carousel,
  services,
  groupLabel,
  groupLinks,
}: {
  locale: Locale;
  footer: Content["footer"];
  text: Content["text"];
  carousel: CarouselItem[];
  /** The four business areas, named exactly as in the menu and on their pages. */
  services: FooterLink[];
  /** The consulting catalogue, grouped under Business Transformation & Executive Advisory as in the menu. */
  groupLabel: string;
  groupLinks: FooterLink[];
}) {
  const L = (href: string) => localePath(locale, href);
  const email = displayEmail("general", text.contactDetails.email);
  return (
    <footer className="bg-[#f1f0ec] text-ink">
      <div className="mx-auto w-full max-w-[1180px] [container-type:inline-size] px-5 md:px-8 pt-16 md:pt-24">
        <div className="text-center">
          <Link
            href={L("/")}
            aria-label={text.site.homeLabel}
            className="mb-6 inline-flex"
          >
            <Wordmark />
          </Link>
          <FillText
            as="p"
            className="mx-auto max-w-[20ch] heading-hero text-[#111]"
          >
            {footer.statement}
          </FillText>
          <Link
            href={L("/contact")}
            className="link-u mt-5 inline-block text-[0.875rem] font-medium text-navy-ink"
          >
            {footer.cta}
          </Link>
        </div>
      </div>

      {/* Full-width image carousel, as in the Tresmares footer. */}
      <div className="mx-auto mt-12 w-full max-w-[1180px] overflow-hidden md:mt-16">
        <FooterCarousel
          items={carousel.map((it) => ({ ...it, href: L(it.href) }))}
        />
      </div>

      {/* Link columns: small bold headings, light links, one list per group (service names match the menu). */}
      <div className="mx-auto w-full max-w-[1180px] px-5 md:px-8">
        <nav
          aria-label={footer.groups[0]?.title ?? "Footer"}
          className="mx-auto mt-12 grid max-w-7xl grid-cols-2 gap-x-8 gap-y-8 md:mt-16 md:grid-cols-3 lg:grid-cols-[repeat(5,auto)] lg:justify-between lg:gap-x-12"
        >
          <Column title={footer.groups[0]?.title ?? ""}>
            {services.map((l) => (
              <FooterLink key={l.href} href={L(l.href)} label={l.label} />
            ))}
          </Column>
          <Column title={groupLabel}>
            {groupLinks.map((l) => (
              <FooterLink key={l.href} href={L(l.href)} label={l.label} />
            ))}
          </Column>
          {footer.groups
            .filter((g) => g !== footer.groups[0])
            .map((g, i, rest) => (
              <Column key={g.title} title={g.title}>
                {g.links.map((l) => (
                  <FooterLink key={l.href} href={L(l.href)} label={l.label} />
                ))}
                {/* The analytics control sits with the legal links. */}
                {i === rest.length - 1 && (
                  <li className="text-ink/60">
                    <AnalyticsPreferencesButton
                      label={text.site.analyticsPreferences}
                    />
                  </li>
                )}
              </Column>
            ))}
          <Column title={text.site.footerContactHeading}>
            <li>
              <a
                href={email ? `mailto:${email}` : L("/contact")}
                className="text-ink/60 transition-colors hover:text-navy"
              >
                {email ?? text.site.contactEmailLabel}
              </a>
            </li>
            <li>
              <a
                href={text.contactDetails.phoneHref}
                className="text-ink/60 transition-colors hover:text-navy"
              >
                {text.contactDetails.phone}
              </a>
            </li>
            {whatsappNumber && (
              <li>
                <a
                  href={`https://wa.me/${whatsappNumber.replace(/\D/g, "")}`}
                  className="inline-flex items-center gap-2 text-ink/60 transition-colors hover:text-navy"
                >
                  <WhatsAppIcon />
                  {text.site.whatsappShort}
                </a>
              </li>
            )}
          </Column>
        </nav>
      </div>

      {/* Bottom row: wordmark, languages, copyright. */}
      <div className="mx-auto w-full max-w-[1180px] px-5 md:px-8">
        <div className="mx-auto mt-12 flex max-w-7xl flex-col gap-4 border-t border-ink/10 py-6 text-xs text-ink/50 md:mt-16 md:flex-row md:items-center md:justify-between">
          <Link
            href={L("/")}
            aria-label={text.site.homeLabel}
            className="inline-flex"
          >
            <Wordmark />
          </Link>
          <p>{text.site.footerLanguages}</p>
          <p>
            © {new Date().getFullYear()} {text.contactDetails.legalName}
          </p>
        </div>
      </div>
    </footer>
  );
}

function Column({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <p className="max-w-[16rem] text-[0.8125rem] font-semibold text-ink">{title}</p>
      <ul className="mt-3.5 space-y-2.5 text-[0.8125rem] leading-snug">
        {children}
      </ul>
    </div>
  );
}

function FooterLink({ href, label }: { href: string; label: string }) {
  return (
    <li>
      <Link
        href={href}
        className="text-ink/60 transition-colors hover:text-navy"
      >
        {label}
      </Link>
    </li>
  );
}
