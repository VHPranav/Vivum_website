"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Search } from "./Search";
import type { SearchEntry } from "@/lib/search-index";
import { localeLabels, localePath, locales, plannedLocales, switchLocalePath, type Locale } from "@/i18n/config";
import type { Content } from "@/content";
import { useLenis } from "./SmoothScroll";
import { Wordmark } from "./Wordmark";
import { Arrow } from "./ui/Kit";
import { AreaSymbol } from "./AreaSymbol";

/** A catalogue entry in the menu: categories carry their segment (used only to style them apart from the extras, AI Solutions and Pricing; never shown). */
type CatalogueLink = { label: string; href: string; n?: string };
type Props = { locale: Locale; nav: Content["nav"]; ui: Content["ui"]; divisions: Content["divisions"]; catalogueLabel: string; catalogueLinks: CatalogueLink[]; searchIndex: SearchEntry[]; searchText: Content["text"]["search"] };
const ease = [0.22, 1, 0.36, 1] as const;

export function Header({ locale, nav, ui, divisions, catalogueLabel, catalogueLinks, searchIndex, searchText }: Props) {
  const pathname = usePathname();
  const lenis = useLenis();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState(false);
  const closeTimer = useRef<number | null>(null);
  const openedAt = useRef(0);
  const L = (href: string) => localePath(locale, href);

  // Solid after a little scroll; slides away while scrolling down, returns when scrolling up.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      // Only flip on a clear movement, so the tiny trailing deltas of smooth scrolling don't reset it.
      if (y < 240 || y < last - 4) setHidden(false);
      else if (y > last + 4) setHidden(true);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on navigation (adjusting state during render, per React guidance).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
    setMega(false);
  }

  useEffect(() => {
    if (open) lenis?.stop();
    else lenis?.start();
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open, lenis]);

  useEffect(() => {
    if (!open && !mega) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      // Hand focus back to the control that opened the menu, so keyboard users keep their place.
      const opener = document.querySelector<HTMLElement>(open ? '[aria-controls="mobile-menu"]' : '[aria-controls="services-menu"]');
      setOpen(false);
      setMega(false);
      opener?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, mega]);

  const openMega = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    if (!mega) openedAt.current = Date.now();
    setMega(true);
  };
  // A click right after hover-open should keep the menu open, not toggle it shut.
  const toggleMega = () => {
    if (Date.now() - openedAt.current < 500) return;
    setMega((v) => !v);
  };
  const closeMegaSoon = () => {
    closeTimer.current = window.setTimeout(() => setMega(false), 160);
  };
  const closeMenus = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    setMega(false);
    setOpen(false);
  };

  const isActive = (href: string) => (href === "/" ? pathname === L("/") : pathname.startsWith(L(href)));
  const servicesActive = divisions.some((d) => isActive(d.href));
  const solid = scrolled || open || mega;

  const linkCls = (active: boolean) =>
    `relative py-1 text-[0.9rem] font-medium tracking-[-0.006em] text-[#111] transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-current after:transition-transform after:duration-500 after:ease-[var(--ease-calm)] hover:text-black hover:after:scale-x-100 ${active ? "text-black after:scale-x-100" : "after:scale-x-0"}`;

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-navy focus:px-4 focus:py-2 focus:text-white">
        {ui.skipToContent}
      </a>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color,box-shadow] duration-500 ease-[var(--ease-calm)] ${
          hidden && !open && !mega ? "-translate-y-full" : "translate-y-0"
        } ${solid ? "bg-white" : "bg-white/0"} border-b ${solid ? "border-[#e8e6e3]" : "border-transparent"}`}
        onMouseLeave={closeMegaSoon}
      >
        <div className="relative mx-auto flex h-[4.5rem] w-full max-w-[1180px] items-center justify-between px-5 md:px-8">
          <Link href={L("/")} aria-label={ui.homeLabel} className="relative z-10 flex items-center">
            <Wordmark />
          </Link>

          <nav aria-label={ui.mainNavLabel} className="absolute inset-y-0 left-1/2 hidden -translate-x-1/2 items-center lg:flex">
            <ul className="flex items-center gap-8">
              <li>
                <Link href={L(nav.home.href)} aria-current={isActive("/") ? "page" : undefined} className={linkCls(isActive("/"))}>
                  {nav.home.label}
                </Link>
              </li>
              <li>
                <Link href={L(nav.about.href)} aria-current={isActive(nav.about.href) ? "page" : undefined} className={linkCls(isActive(nav.about.href))}>
                  {nav.about.label}
                </Link>
              </li>
              <li onMouseEnter={openMega}>
                <button
                  type="button"
                  aria-expanded={mega}
                  aria-controls="services-menu"
                  onClick={toggleMega}
                  className={`${linkCls(servicesActive || mega)} inline-flex items-center gap-1.5`}
                >
                  {nav.services.label}
                  <svg viewBox="0 0 10 6" aria-hidden className={`h-1.5 w-2.5 transition-transform duration-300 ${mega ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth={1.4}>
                    <path d="m1 1 4 4 4-4" />
                  </svg>
                </button>
              </li>
              <li>
                <Link href={L(nav.partners.href)} aria-current={isActive(nav.partners.href) ? "page" : undefined} className={linkCls(isActive(nav.partners.href))}>
                  {nav.partners.label}
                </Link>
              </li>
              <li>
                <Link href={L(nav.contact.href)} aria-current={isActive(nav.contact.href) ? "page" : undefined} className={linkCls(isActive(nav.contact.href))}>
                  {nav.contact.label}
                </Link>
              </li>
            </ul>
          </nav>

          <div className="flex items-center gap-1 sm:gap-3">
            <div className="flex items-center text-[#111]">
              <Search locale={locale} index={searchIndex} text={searchText} />
            </div>
            <LanguageSwitch locale={locale} pathname={pathname} ui={ui} className="hidden items-center px-3 text-[#111] xl:flex" />
            <Link
              href={L("/contact")}
              className="group hidden min-h-10 items-center justify-center gap-2.5 rounded-full bg-black px-5 text-[0.825rem] font-medium text-white transition-colors hover:bg-[#333] sm:inline-flex"
            >
              {ui.contactCta}
              <Arrow />
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="relative z-10 flex h-10 w-10 items-center justify-center text-[#111] lg:hidden"
            >
              <span className="sr-only">{open ? ui.close : ui.menu}</span>
              <span aria-hidden className="relative block h-3 w-5">
                <span className={`absolute left-0 h-px w-5 bg-current transition-transform duration-300 ${open ? "top-1.5 rotate-45" : "top-0"}`} />
                <span className={`absolute left-0 h-px w-5 bg-current transition-transform duration-300 ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
              </span>
            </button>
          </div>
        </div>

        {/* Services mega menu — every area with its audience paths (Sphere-style routing). */}
        <AnimatePresence>
          {mega && (
            <motion.div
              id="services-menu"
              onMouseEnter={openMega}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease }}
              className="absolute inset-x-0 top-full hidden border-b border-[#e8e6e3] bg-white lg:block"
            >
              <div className="mx-auto w-full max-w-[1180px]">
              <div className="grid grid-cols-4 border-t border-[#e8e6e3]">
                {divisions.map((d, i) => (
                  <motion.div key={d.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 * i, duration: 0.5, ease }} className="border-l border-[#e8e6e3] last:border-r">
                    <Link href={L(d.href)} onClick={closeMenus} className="group relative flex h-[14rem] flex-col items-center justify-center overflow-hidden bg-white px-6 text-center">
                      {d.photo && <Image
                        src={d.photo.src}
                        alt=""
                        fill
                        sizes="25vw"
                        className="scale-105 object-cover opacity-0 transition-[opacity,transform] duration-700 ease-[var(--ease-calm)] group-hover:scale-100 group-hover:opacity-100"
                      />}
                      <span aria-hidden className="absolute inset-0 bg-black/45 opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
                      <AreaSymbol id={d.id} className="relative h-[3.25rem] w-[3.25rem] text-[#111] transition-colors duration-500 group-hover:text-white" />
                      <span className="relative mt-5 max-w-[16rem] text-[1.0625rem] leading-snug font-medium text-[#111] transition-colors duration-500 group-hover:text-white">{d.name}</span>
                    </Link>
                  </motion.div>
                ))}
              </div>
              <div className="border-x border-t border-[#e8e6e3] px-5 py-5 md:px-8">
                <p className="text-sm text-[#666]">{catalogueLabel}</p>
              </div>
              <ul className="grid grid-cols-[repeat(3,minmax(0,1.3fr))_repeat(2,minmax(0,1fr))] border-t border-[#e8e6e3]">
                {catalogueLinks.map((l, i) => (
                  <motion.li key={l.href} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 + 0.04 * i, duration: 0.45, ease }} className="border-l border-[#e8e6e3] last:border-r">
                    <Link
                      href={L(l.href)}
                      onClick={closeMenus}
                      className={`group/cat flex h-full min-h-[5.5rem] flex-col justify-between gap-4 p-4 transition-colors duration-300 ${
                        l.n ? "bg-white text-[#111] hover:bg-neutral-50" : "bg-black text-white hover:bg-[#333]"
                      }`}
                    >
                      <span className="flex items-start justify-end gap-3">
                        <Arrow className="h-3 w-4 shrink-0 transition-transform duration-300 group-hover/cat:translate-x-1" />
                      </span>
                      <span className="text-[0.9375rem] leading-snug font-medium">{l.label}</span>
                    </Link>
                  </motion.li>
                ))}
              </ul>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
      <AnimatePresence>
        {mega && (
          <motion.div
            aria-hidden
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-40 hidden bg-black/45 lg:block"
            onMouseEnter={closeMegaSoon}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease }}
            className="fixed inset-0 z-40 overflow-y-auto bg-white pt-24 pb-10 lg:hidden"
            data-lenis-prevent
          >
            <nav aria-label={ui.mobileNavLabel} className="container-page">
              <div className="mb-6">
                <Search locale={locale} index={searchIndex} text={searchText} variant="menu" onNavigate={closeMenus} />
              </div>
              <ul>
                {[nav.home, nav.about].map((item, i) => (
                  <MobileItem key={item.href} i={i} href={L(item.href)} label={item.label} active={isActive(item.href)} onSelect={closeMenus} />
                ))}
              </ul>
              <p className="mt-8 text-sm text-[#666]">{nav.services.label}</p>
              <ul className="mt-3 grid border-t border-l border-[#e8e6e3] sm:grid-cols-2">
                {divisions.map((d, i) => (
                  <motion.li key={d.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12 + 0.05 * i, duration: 0.5, ease }}>
                    <Link href={L(d.href)} onClick={closeMenus} className="block border-r border-b border-[#e8e6e3] bg-white px-4 py-4">
                      <span className="block text-lg leading-snug font-medium text-[#111]">{d.name}</span>
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <p className="mt-6 text-sm text-[#666]">{catalogueLabel}</p>
              <ul className="mt-3 grid border-t border-l border-[#e8e6e3] sm:grid-cols-2">
                {catalogueLinks.map((l, i) => (
                  <motion.li key={l.href} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + 0.04 * i, duration: 0.5, ease }}>
                    <Link href={L(l.href)} onClick={closeMenus} className={`flex h-full items-center justify-between gap-3 border-r border-b border-[#e8e6e3] px-4 py-4 ${l.n ? "bg-white text-[#111]" : "bg-black text-white"}`}>
                      <span>
                        <span className="block text-base leading-snug font-medium">{l.label}</span>
                      </span>
                      <Arrow className="h-3 w-4 shrink-0" />
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <ul className="mt-6">
                {[nav.partners, nav.contact].map((item, i) => (
                  <MobileItem key={item.href} i={i + 4} href={L(item.href)} label={item.label} active={isActive(item.href)} onSelect={closeMenus} />
                ))}
              </ul>
              <Link href={L("/contact")} onClick={closeMenus} className="mt-6 flex min-h-12 items-center justify-between gap-3 rounded-full bg-black px-6 text-[0.9375rem] font-medium text-white">
                {ui.contactCta}
                <Arrow className="h-3 w-4 shrink-0" />
              </Link>
              <LanguageSwitch locale={locale} pathname={pathname} ui={ui} onSelect={closeMenus} className="mt-8 flex border-t border-[#e8e6e3] pt-5" />
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function MobileItem({ i, href, label, active, onSelect }: { i: number; href: string; label: string; active: boolean; onSelect: () => void }) {
  return (
    <motion.li initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 * i, duration: 0.5, ease }} className="border-b border-[#e8e6e3]">
      <Link href={href} onClick={onSelect} aria-current={active ? "page" : undefined} className={`flex items-center justify-between py-4 text-[1.75rem] font-medium tracking-[-0.02em] ${active ? "text-black" : "text-[#111]"}`}>
        {label}
        {active && <span className="h-1.5 w-1.5 rounded-full bg-black" aria-hidden />}
      </Link>
    </motion.li>
  );
}

function LanguageSwitch({ locale, pathname, ui, className, onSelect }: {
  locale: Locale;
  pathname: string;
  ui: Content["ui"];
  className: string;
  onSelect?: () => void;
}) {
  return (
    <div role="group" aria-label={ui.languageLabel} className={`items-center gap-4 text-xs uppercase ${className}`}>
      {locales.map((language) => {
        const { name, short, htmlLang } = localeLabels[language];
        return language === locale ? (
          <span key={language} aria-current="true" aria-label={name} lang={htmlLang}>{short}</span>
        ) : (
          <Link key={language} href={switchLocalePath(language, pathname)} hrefLang={htmlLang} lang={htmlLang} aria-label={name} onClick={onSelect} className="link-u">
            {short}
          </Link>
        );
      })}
      {plannedLocales.filter((language) => !locales.some((enabled) => enabled === String(language))).map((language) => (
        <span key={language} title={ui.languageSoon} aria-disabled="true" className="text-muted">
          {localeLabels[language].short}
          <span className="sr-only"> ({ui.languageSoon})</span>
        </span>
      ))}
    </div>
  );
}
