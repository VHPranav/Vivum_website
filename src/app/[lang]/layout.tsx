import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Analytics } from "@/components/Analytics";
import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { DM_Sans } from "next/font/google";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { isLocale, localeLabels, locales } from "@/i18n/config";
import { getContent } from "@/content";
import { reviewMode, siteUrl } from "@/lib/site";
import "../globals.css";


// DM Sans throughout headings, body text and controls.
// latin-ext covers Montenegrin (č, ć, š, ž, đ).
const sans = DM_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans-face",
  display: "swap",
});

const introScript = `document.documentElement.classList.add("js");`;

// Which area page each network photo links to (same order as home.network.items).
const carouselArea = ["/wellbeing", "/wellbeing", "/wellbeing", "/consulting", "/consulting", "/consulting", "/consulting", "/consulting", "/workforce", "/workforce", "/education", "/education"];

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

const googleVerification = process.env.GOOGLE_SITE_VERIFICATION;
const containerId = process.env.GTM_CONTAINER_ID;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "VIVUM Group", template: "%s — VIVUM Group" },
  robots: reviewMode ? { index: false, follow: false } : undefined,
  verification: !reviewMode && googleVerification ? { google: googleVerification } : undefined,
  icons: {
    icon: [{ url: "/brand/favicon.png", type: "image/png", sizes: "64x64" }],
    apple: [{ url: "/brand/apple-touch-icon.png", type: "image/png", sizes: "180x180" }],
  },
};

export const viewport: Viewport = { themeColor: "#fbfaf6" };

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const c = await getContent(lang);

  const catalogueLinks = [
    ...c.catalogue.categories.map((x) => ({ label: x.navLabel, href: x.path })),
    { label: c.text.catalogue.aiSolutions, href: "/consulting/ai-solutions" },
    { label: c.text.catalogue.priceList, href: "/consulting/pricing" },
  ];
  return (
    <html lang={localeLabels[lang].htmlLang} className={`${sans.variable}`} suppressHydrationWarning>
      <head>
        {/* Must run before first paint (next/script defers inline code): marks JS as available so
            split text stays hidden until it animates. React logs a harmless dev-only notice about it. */}
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body>
        <SmoothScroll>
          <Header locale={lang} nav={c.nav} ui={c.ui} divisions={c.divisions} catalogueLabel={c.text.catalogue.categoriesLabel} catalogueLinks={catalogueLinks} />
          <main id="main">{children}</main>
          <Footer
            locale={lang}
            footer={c.footer}
            catalogueLabel={c.text.catalogue.categoriesLabel}
            catalogueLinks={catalogueLinks}
            text={c.text}
            carousel={c.home.network.items.map((it, k) => ({ src: it.src, caption: it.name, href: carouselArea[k] ?? "/" }))}
          />
          <FloatingWhatsApp text={c.text.site} />
          <Analytics containerId={!reviewMode && containerId && /^GTM-[A-Z0-9]+$/.test(containerId) ? containerId : null} text={c.text.site} />
        </SmoothScroll>
      </body>
    </html>
  );
}
