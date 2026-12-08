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

const action = "group inline-flex min-h-12 min-w-0 items-center justify-between gap-3 rounded-full px-5 py-2.5 text-left text-sm leading-snug font-medium transition-colors duration-300 focus-visible:rounded-full focus-visible:outline-ink motion-reduce:transition-none";
const primary = "bg-ink text-white hover:bg-navy-ink active:bg-navy-deep";
const secondary = "border border-ink/25 text-ink hover:border-ink hover:bg-paper active:bg-ink/10";

export function PartnerPanel({ partner, opener, areaName, copy, locale, onDismiss }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const lastAction = useRef<HTMLAnchorElement>(null);
  const lenis = useLenis();
  const reducedMotion = useReducedMotion();
  const isPresent = useIsPresent();
  const initials = partner.name.split(/\s+/).slice(0, 2).map((word) => word[0]).join("");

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
      className="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-white text-ink shadow-2xl shadow-ink/20 md:inset-y-5 md:my-auto md:h-fit md:max-h-[calc(100dvh-2.5rem)] md:w-[min(51rem,calc(100%-3rem))] md:rounded-l-2xl"
    >
      <div className="grid h-full min-h-0 grid-rows-[auto_minmax(0,1fr)_auto] md:max-h-[calc(100dvh-2.5rem)]">
        <header className="flex items-center justify-between gap-4 border-b border-line bg-white px-5 pt-[max(0.625rem,env(safe-area-inset-top))] pb-2.5 sm:px-8 md:px-10">
          <span className="label">{copy.title[1]}</span>
          <button
            ref={close}
            type="button"
            onClick={onDismiss}
            className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-navy/30 px-4 text-sm font-medium text-navy transition-colors hover:border-navy hover:bg-navy hover:text-white active:bg-navy-deep motion-reduce:transition-none"
          >
            {copy.close}
            <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="m4 4 8 8m0-8-8 8" />
            </svg>
          </button>
        </header>

        <div role="region" aria-labelledby="partner-name" tabIndex={0} className="min-h-0 overflow-y-auto overscroll-contain focus-visible:outline-ink focus-visible:-outline-offset-2">
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-3 border-b border-line px-5 py-6 sm:gap-x-7 sm:px-8 sm:py-9 md:px-10 md:py-10">
            <div className="min-w-0">
              <h2 id="partner-name" className="display-m wrap-anywhere">{partner.name}</h2>
            </div>
            <div aria-hidden="true" className="relative row-span-2 grid size-16 place-items-center overflow-hidden rounded-xl border border-line bg-paper text-2xl font-light tracking-tight text-ink sm:size-24 sm:text-4xl">
              {partner.logo ? <Image src={partner.logo} alt="" fill sizes="96px" className="object-contain p-2" /> : initials}
            </div>
            <p id="partner-summary" className="col-span-2 max-w-[42rem] text-base leading-snug text-muted sm:col-span-1 sm:text-lg">
              {partner.summary}
            </p>
          </div>

          <div className="grid gap-6 px-5 py-6 sm:px-8 sm:py-8 md:grid-cols-[minmax(0,1fr)_minmax(0,0.66fr)] md:gap-8 md:px-10 md:py-9">
            <div className="divide-y divide-line">
              <section className="pb-4">
                <h3 className="text-base font-semibold text-ink">{copy.panel.vivumRole}</h3>
                <p className="mt-1.5 leading-relaxed">{partner.vivumRole}</p>
              </section>
              <section className="pt-4">
                <h3 className="text-base font-semibold text-ink">{copy.panel.partnerRole.replace("{partner}", partner.name)}</h3>
                <p className="mt-1.5 leading-relaxed">{partner.partnerRole}</p>
              </section>
            </div>
            <dl className="grid grid-cols-2 content-start gap-x-4 gap-y-3 self-start border-t border-line pt-4 md:border-t-0 md:border-l md:pt-0 md:pl-6">
              <div className="col-span-2 border-b border-line pb-3">
                <dt className="label">{copy.rows.area}</dt>
                <dd className="mt-1 leading-snug font-medium">{areaName}</dd>
              </div>
              <div>
                <dt className="label">{copy.rows.type}</dt>
                <dd className="mt-1 text-sm leading-snug font-medium">{partner.type}</dd>
              </div>
              <div>
                <dt className="label">{copy.rows.location}</dt>
                <dd className="mt-1 text-sm leading-snug font-medium">{partner.location || copy.panel.factPending}</dd>
              </div>
            </dl>
          </div>
        </div>

        <footer className="grid gap-2.5 border-t border-line bg-white px-5 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:flex sm:flex-wrap sm:px-8 sm:py-5 md:px-10">
          {partner.website ? (
            <a href={partner.website} className={`${action} ${primary}`}>
              {copy.panel.visit.replace("{partner}", partner.name)}
              <Arrow className="motion-reduce:transition-none motion-reduce:group-hover:translate-x-0" />
            </a>
          ) : (
            <p className="self-center text-sm text-muted">{copy.panel.websitePending}</p>
          )}
          <Link ref={lastAction} href={localePath(locale, `/contact?area=${partner.area}`)} className={`${action} ${partner.website ? secondary : primary}`}>
            {copy.contact}
            <Arrow className="motion-reduce:transition-none motion-reduce:group-hover:translate-x-0" />
          </Link>
        </footer>
      </div>
    </motion.dialog>
  );
}
