"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionConfig } from "motion/react";
import { scrollToHash } from "@/lib/scroll-to-hash";

gsap.registerPlugin(ScrollTrigger);

const LenisContext = createContext<Lenis | null>(null);
export const useLenis = () => useContext(LenisContext);

/** Lenis smooth scrolling, driven by GSAP's ticker so ScrollTrigger stays in sync. */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const pathname = usePathname();

  // Fresh page entries open at the top, while explicit fragment links keep their target.
  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    if (!window.location.hash) window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const instance = new Lenis({
      autoRaf: false,
      lerp: 0.08,
      smoothWheel: true,
      // Phones: smooth touch scrolling too, not only the wheel.
      syncTouch: true,
      syncTouchLerp: 0.08,
      touchInertiaExponent: 1.7,
      gestureOrientation: "vertical",
    });

    // Hold scrolling while the first-visit intro plays.
    const resume = () => instance.start();
    if (document.documentElement.dataset.intro) instance.stop();
    window.addEventListener("vivum:intro-done", resume);

    instance.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => instance.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- expose the instance once it exists
    setLenis(instance);

    return () => {
      window.removeEventListener("vivum:intro-done", resume);
      gsap.ticker.remove(tick);
      instance.destroy();
      setLenis(null);
    };
  }, []);

  // In-page links (#section), direct #hash URLs, refresh and Back/Forward all land with the section's
  // heading fully below the sticky header. Plain navigation to a new page still opens at the top.
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element | null)?.closest?.("a[href]");
      if (!link || link.hasAttribute("download") || (link.getAttribute("target") ?? "_self") !== "_self") return;
      const url = new URL((link as HTMLAnchorElement).href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname !== window.location.pathname || url.search !== window.location.search || !url.hash || url.hash === "#") return;
      if (!document.getElementById(decodeURIComponent(url.hash.slice(1)))) return;
      event.preventDefault();
      if (window.location.hash !== url.hash) window.history.pushState(null, "", url.hash);
      scrollToHash(url.hash.slice(1), lenis);
    };
    const onHash = () => {
      if (window.location.hash.length > 1) scrollToHash(window.location.hash.slice(1), lenis, { immediate: true });
    };
    // Arriving on a URL that already has a hash (refresh, shared link, ?interest=x#enquiry).
    onHash();
    const settle = () => { ScrollTrigger.refresh(); onHash(); };
    if (document.readyState === "complete") settle();
    else window.addEventListener("load", settle, { once: true });

    document.addEventListener("click", onClick);
    window.addEventListener("hashchange", onHash);
    window.addEventListener("popstate", onHash);
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("hashchange", onHash);
      window.removeEventListener("popstate", onHash);
      window.removeEventListener("load", settle);
    };
  }, [lenis]);

  // On every route change, jump (not glide) to the top — Lenis keeps its own position.
  useEffect(() => {
    if (window.location.hash) return; // in-page anchor links keep their target
    lenis?.scrollTo(0, { immediate: true, force: true });
    window.scrollTo(0, 0);
    ScrollTrigger.refresh();
  }, [pathname, lenis]);

  return (
    <LenisContext.Provider value={lenis}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LenisContext.Provider>
  );
}
