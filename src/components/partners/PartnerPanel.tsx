"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useIsPresent, useReducedMotion } from "motion/react";
import { useEffect, useLayoutEffect, useRef } from "react";
import { useLenis } from "@/components/SmoothScroll";
import { Arrow } from "@/components/ui/Kit";
import type { Content } from "@/content";
import type { Partner } from "@/content/en/partners";
import { localePath, type Locale } from "@/i18n/config";

type Props = {
  partner: Partner;
  opener: HTMLButtonElement;
  areaName: string;
  copy: Content["partnersPage"];
  locale: Locale;
  onDismiss: () => void;
};

export function PartnerPanel({ partner, opener, areaName, copy, locale, onDismiss }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const lastAction = useRef<HTMLAnchorElement>(null);
  const lenis = useLenis();
  const reducedMotion = useReducedMotion();
  const isPresent = useIsPresent();

  useLayoutEffect(() => {
    const element = dialog.current!;
    element.showModal();
    close.current?.focus({ preventScroll: true });

    return () => {
      element.close();
      if (opener.isConnected) opener.focus({ preventScroll: true });
    };
  }, [opener]);

  useEffect(() => {
    if (!lenis || lenis.isStopped) return;
    lenis.stop();
    return () => lenis.start();
  }, [lenis]);

  return (
    <motion.dialog
      ref={dialog}
      aria-modal="true"
      aria-labelledby="partner-name"
      aria-describedby="partner-summary"
      data-partner-panel
      data-closing={!isPresent ? "" : undefined}
      data-lenis-prevent
      initial={{ x: reducedMotion ? 0 : "100%" }}
      animate={{ x: 0 }}
      exit={{ x: reducedMotion ? 0 : "100%" }}
      transition={{ duration: reducedMotion ? 0 : 0.34, ease: [0.22, 1, 0.36, 1] }}
      onCancel={(event) => {
        event.preventDefault();
        onDismiss();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onDismiss();
      }}
      onKeyDown={(event) => {
        if (event.key !== "Tab") return;
        if (event.shiftKey && document.activeElement === close.current) {
          event.preventDefault();
          lastAction.current?.focus();
        } else if (!event.shiftKey && document.activeElement === lastAction.current) {
          event.preventDefault();
          close.current?.focus();
        }
      }}
      className="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-white p-0 text-ink md:w-[80vw]"
    >
      <button
        ref={close}
        type="button"
        aria-label={copy.close}
        onClick={onDismiss}
        className="fixed top-6 right-6 z-10 grid size-[30px] cursor-pointer place-items-center border border-[#e5e5e5] bg-white text-ink transition-colors duration-[400ms] ease-[var(--ease-calm)] hover:bg-ink hover:text-white motion-reduce:transition-none"
      >
        <svg aria-hidden="true" viewBox="0 0 10 10" className="size-[10px]" fill="none" stroke="currentColor" strokeWidth="1.2">
          <path d="m1 1 8 8m0-8-8 8" />
        </svg>
      </button>

      <div role="region" aria-labelledby="partner-name" tabIndex={0} className="h-full overflow-y-auto overscroll-contain focus-visible:outline-ink focus-visible:-outline-offset-2">
        <div className="px-5 pt-20 pb-24 sm:px-9 md:pt-9 md:pb-36">
          <h2 id="partner-name" className="max-w-[16ch] text-[clamp(2.5rem,1rem+4.4vw,4.5rem)] leading-[0.95] font-medium tracking-[-0.04em] wrap-anywhere md:max-w-[70%]">
            {partner.name}
          </h2>
        </div>

        <div className="grid gap-12 px-5 pb-16 sm:px-9 md:grid-cols-[30%_minmax(0,1fr)] md:pb-24">
          <div>
            {partner.logo && (
              <div aria-hidden="true" className="relative mb-8 h-14 w-36 md:h-16 md:w-40">
                <Image src={partner.logo} alt="" fill sizes="160px" className="object-contain object-left" />
              </div>
            )}
            <dl className="space-y-5">
              {[
                [copy.rows.area, areaName],
                [copy.rows.type, partner.type],
                [copy.rows.location, partner.location || copy.panel.factPending],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt className="text-[0.675rem] leading-tight font-bold tracking-[0.02em] uppercase">{label}</dt>
                  <dd className="mt-1 text-[0.8125rem] leading-snug text-muted">{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <p id="partner-summary" className="max-w-[24ch] text-[clamp(1.5rem,1rem+1.4vw,2.25rem)] leading-[1.05] font-medium tracking-[-0.03em]">{partner.summary}</p>
            <div className="mt-9 border-t border-ink/35">
              {[
                [copy.panel.vivumRole, partner.vivumRole],
                [copy.panel.partnerRole.replace("{partner}", partner.name), partner.partnerRole],
              ].map(([label, text]) => (
                <div key={label} className="grid gap-3 border-b border-line py-6 md:grid-cols-[13.5rem_minmax(0,1fr)] md:gap-6">
                  <h3 className="text-[0.9rem] leading-tight font-bold tracking-[0.02em] uppercase">{label}</h3>
                  <p className="max-w-[34ch] text-[1.5rem] leading-[1.15] font-medium tracking-[-0.02em]">{text}</p>
                </div>
              ))}
              <div className="grid gap-3 py-6 md:grid-cols-[13.5rem_minmax(0,1fr)] md:gap-6">
                <span aria-hidden="true" className="hidden md:block" />
                <div className="flex flex-col items-start gap-3 text-sm">
                  {partner.website ? (
                    <a href={partner.website} className="link-u inline-flex items-center gap-2">
                      {copy.panel.visit.replace("{partner}", partner.name)}
                      <Arrow />
                    </a>
                  ) : (
                    <p className="text-muted">{copy.panel.websitePending}</p>
                  )}
                  <Link ref={lastAction} href={localePath(locale, `/contact?area=${partner.area}`)} className="link-u inline-flex items-center gap-2">
                    {copy.contact}
                    <Arrow />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.dialog>
  );
}
