"use client";

import Link from "next/link";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { Locale } from "@/i18n/config";
import { localePath } from "@/i18n/config";
import type { SearchEntry } from "@/lib/search-index";
import type { Content } from "@/content";
import { Orb } from "./Orb";
import { orbLabel } from "./orb-style";

type Text = Content["text"]["search"];

const fold = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

/** Every query word must appear; title hits rank first, then description, then hidden keywords. */
function find(index: SearchEntry[], query: string) {
  const words = fold(query).split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  const phrase = words.join(" ");
  return index
    .map((e) => {
      const t = fold(e.title), d = fold(e.description), k = fold(e.keywords);
      const all = `${t} ${d} ${k} ${fold(e.section)}`;
      if (!words.every((w) => all.includes(w))) return null;
      let score = 0;
      if (t.includes(phrase)) score += 20;
      if (t.startsWith(words[0])) score += 5;
      for (const w of words) score += t.includes(w) ? 4 : d.includes(w) ? 2 : 1;
      return { e, score };
    })
    .filter((x): x is { e: SearchEntry; score: number } => x !== null)
    .sort((a, b) => b.score - a.score)
    .slice(0, 12)
    .map((x) => x.e);
}

function Glass({ className = "h-[18px] w-[18px]" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round">
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4.5 4.5" />
    </svg>
  );
}

/** Search button plus a full-screen search panel (16 Dec review 1.5). `variant="menu"` is the mobile-menu row. */
type Props = { locale: Locale; index: SearchEntry[]; text: Text; variant?: "header" | "menu" | "orb"; onNavigate?: () => void };

export function Search(props: Props) {
  return props.variant === "orb" ? <OrbSearch locale={props.locale} index={props.index} text={props.text} /> : <SearchPanel {...props} />;
}

function SearchPanel({ locale, index, text, variant = "header", onNavigate }: Props) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const results = useMemo(() => find(index, query), [index, query]);

  useEffect(() => {
    if (!open) return;
    const back = trigger.current;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = window.setTimeout(() => input.current?.focus(), 30);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.clearTimeout(t);
      window.removeEventListener("keydown", onKey);
      back?.focus();
    };
  }, [open]);

  // Ctrl/Cmd + K opens search from anywhere (header instance only, so it is registered once).
  useEffect(() => {
    if (variant === "menu") return;
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [variant]);

  const close = () => {
    setOpen(false);
    setQuery("");
    onNavigate?.();
  };

  return (
    <>
      {variant === "header" ? (
        <button ref={trigger} type="button" onClick={() => setOpen(true)} aria-haspopup="dialog" className="inline-flex h-10 items-center gap-2 px-2 text-[0.8125rem] font-medium text-current transition-opacity hover:opacity-70">
          <Glass />
          <span>{text.open}</span>
        </button>
      ) : (
        <button ref={trigger} type="button" onClick={() => setOpen(true)} aria-haspopup="dialog" className="flex w-full items-center gap-3 border border-ink/15 bg-white px-4 py-3.5 text-left text-[0.9375rem] text-ink/60">
          <Glass />
          <span>{text.placeholder}</span>
        </button>
      )}

      {open &&
        createPortal(
          <div role="dialog" aria-modal="true" aria-labelledby={titleId} className="fixed inset-0 z-[200] flex flex-col bg-paper/98 backdrop-blur-sm" data-lenis-prevent>
            <div className="container-page flex w-full max-w-3xl flex-1 flex-col overflow-hidden pt-6 md:pt-14">
              <div className="flex items-center justify-between">
                <h2 id={titleId} className="text-[0.75rem] font-medium tracking-[0.02em] text-ink/60 uppercase">{text.title}</h2>
                <button type="button" onClick={() => setOpen(false)} className="inline-flex h-10 items-center gap-2 text-sm font-medium text-ink hover:opacity-70" aria-label={text.close}>
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.6}>
                    <path d="M6 6l12 12M18 6 6 18" />
                  </svg>
                </button>
              </div>
              <label className="mt-6 flex items-center gap-3 border-b-2 border-navy pb-3 text-navy">
                <Glass className="h-6 w-6 shrink-0" />
                <span className="sr-only">{text.title}</span>
                <input
                  ref={input}
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={text.placeholder}
                  autoComplete="off"
                  className="w-full bg-transparent text-[clamp(1.375rem,1rem+1.5vw,2.25rem)] font-medium tracking-[-0.02em] text-ink outline-none placeholder:text-ink/30"
                />
              </label>
              <div className="mt-6 flex-1 overflow-y-auto pb-10" aria-live="polite">
                {!query.trim() ? (
                  <p className="text-[0.9375rem] text-ink/60">{text.hint}</p>
                ) : results.length === 0 ? (
                  <p className="max-w-lg text-[0.9375rem] text-ink/70">{text.noResults}</p>
                ) : (
                  <>
                    <p className="text-[0.75rem] text-ink/50">
                      {results.length} {text.results}
                    </p>
                    <ul className="mt-3 border-t border-line">
                      {results.map((r) => (
                        <li key={`${r.href}|${r.title}`} className="border-b border-line">
                          <Link href={localePath(locale, r.href)} onClick={close} className="group block py-4 transition-colors hover:bg-cream/60 focus-visible:bg-cream/60 md:px-3">
                            <span className="block text-[0.6875rem] tracking-[0.02em] text-ink/50 uppercase">{r.section}</span>
                            <span className="mt-1 flex items-center gap-2 text-[1.125rem] font-medium text-ink">
                              {r.title}
                              <svg aria-hidden="true" viewBox="0 0 14 14" className="size-3 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth={1.3}>
                                <path d="M1 7h12m-4.5-4.5L13 7l-4.5 4.5" />
                              </svg>
                            </span>
                            {r.description && <span className="mt-1 block text-[0.875rem] leading-snug text-ink/70">{r.description}</span>}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}

/**
 * The floating orb: click (or Ctrl/Cmd + K) and it stretches into a search box in place,
 * with results opening just above it. No separate page or overlay.
 */
function OrbSearch({ locale, index, text }: { locale: Locale; index: SearchEntry[]; text: Text }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const box = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const listId = useId();
  const results = useMemo(() => find(index, query), [index, query]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(true);
      }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!open) return;
    const t = window.setTimeout(() => input.current?.focus(), 60);
    const onDown = (e: PointerEvent) => {
      if (box.current && !box.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => {
      window.clearTimeout(t);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  const done = () => {
    setOpen(false);
    setQuery("");
  };
  const showPanel = open && query.trim().length > 0;

  return (
    <div ref={box} className="pointer-events-auto relative">
      {showPanel && (
        <div id={listId} className="absolute right-0 bottom-full mb-3 max-h-[min(60vh,32rem)] w-[min(26rem,calc(100vw-2rem))] overflow-y-auto border border-navy/10 bg-white shadow-[0_12px_40px_rgba(11,29,58,0.18)]" data-lenis-prevent aria-live="polite">
          {results.length === 0 ? (
            <p className="p-4 text-[0.875rem] text-ink/70">{text.noResults}</p>
          ) : (
            <ul>
              {results.map((r) => (
                <li key={`${r.href}|${r.title}`} className="border-b border-line last:border-b-0">
                  <Link href={localePath(locale, r.href)} onClick={done} className="group block px-4 py-3 transition-colors hover:bg-cream/70 focus-visible:bg-cream/70">
                    <span className="block text-[0.625rem] tracking-[0.02em] text-ink/50 uppercase">{r.section}</span>
                    <span className="mt-0.5 flex items-center gap-2 text-[0.9375rem] font-medium text-ink">
                      {r.title}
                      <svg aria-hidden="true" viewBox="0 0 14 14" className="size-3 shrink-0 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth={1.3}>
                        <path d="M1 7h12m-4.5-4.5L13 7l-4.5 4.5" />
                      </svg>
                    </span>
                    {r.description && <span className="mt-0.5 block text-[0.8125rem] leading-snug text-ink/65">{r.description}</span>}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
      {open && !query.trim() && (
        <p className="absolute right-0 bottom-full mb-3 w-[min(26rem,calc(100vw-2rem))] border border-navy/10 bg-white px-4 py-3 text-[0.8125rem] text-ink/60 shadow-[0_12px_40px_rgba(11,29,58,0.12)]">{text.hint}</p>
      )}

      <div
        className={`flex h-14 items-center justify-end overflow-hidden rounded-full border border-navy/10 bg-white pr-[5px] shadow-[0_6px_20px_rgba(11,29,58,0.18)] motion-safe:transition-[width] motion-safe:duration-300 ${open ? "w-[min(26rem,calc(100vw-2rem))]" : "group w-14 hover:w-40"}`}
      >
        {open ? (
          <label className="flex min-w-0 flex-1 items-center pl-5">
            <span className="sr-only">{text.title}</span>
            <input
              ref={input}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={text.placeholder}
              autoComplete="off"
              aria-controls={listId}
              className="w-full bg-transparent text-[0.9375rem] text-ink outline-none placeholder:text-ink/40"
            />
          </label>
        ) : (
          <span aria-hidden className={orbLabel}>{text.open}</span>
        )}
        <button
          type="button"
          onClick={() => (open ? (query ? setQuery("") : setOpen(false)) : setOpen(true))}
          aria-label={open ? text.close : text.open}
          aria-expanded={open}
          title={open ? text.close : text.open}
          className="relative grid h-11 w-11 shrink-0 place-items-center rounded-full"
        >
          <Orb size={40} />
          {open ? (
            <svg aria-hidden="true" viewBox="0 0 24 24" className="absolute h-3.5 w-3.5 text-navy" fill="none" stroke="currentColor" strokeWidth={2}>
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          ) : (
            <Glass className="absolute h-3.5 w-3.5 text-navy" />
          )}
        </button>
      </div>
    </div>
  );
}
