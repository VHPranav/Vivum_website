"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Script from "next/script";
import { usePathname } from "next/navigation";

const preferenceKey = "vivum-analytics";
type Consent = "granted" | "denied";
type AnalyticsWindow = Window & { dataLayer?: unknown[] };

function setAnalyticsConsent(command: "default" | "update", value: Consent) {
  const analytics = window as AnalyticsWindow;
  function gtag() {
    // eslint-disable-next-line prefer-rest-params -- Google consent commands use the gtag arguments object.
    analytics.dataLayer?.push(arguments);
  }
  (gtag as (...args: unknown[]) => void)("consent", command, {
    analytics_storage: value,
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
}

function analyticsEvent(event: string, fields: Record<string, string> = {}) {
  const analytics = window as AnalyticsWindow;
  analytics.dataLayer?.push({ event, ...fields });
}

function subscribeToPreference(callback: () => void) {
  window.addEventListener("vivum-analytics-preference", callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener("vivum-analytics-preference", callback);
    window.removeEventListener("storage", callback);
  };
}

function readPreference() {
  try {
    const stored = localStorage.getItem(preferenceKey);
    return stored === "granted" || stored === "denied" ? stored : null;
  } catch {
    return null;
  }
}

export function EnquiryConversion({ division }: { division: string }) {
  const reported = useRef(false);
  useEffect(() => {
    if (!reported.current && readPreference() === "granted") {
      reported.current = true;
      analyticsEvent("vivum_enquiry_received", { division });
    }
  }, [division]);
  return null;
}

export function Analytics({ containerId, text }: { containerId: string; text: { analyticsPrompt: string; analyticsDecline: string; analyticsAllow: string; analyticsPreferences: string } }) {
  const pathname = usePathname();
  const consent = useSyncExternalStore(subscribeToPreference, readPreference, () => "loading" as const);
  const [showPreferences, setShowPreferences] = useState(false);

  useEffect(() => {
    if (consent !== "granted") return;
    const analytics = window as AnalyticsWindow;
    if (!analytics.dataLayer) {
      analytics.dataLayer = [];
      setAnalyticsConsent("default", "granted");
      analytics.dataLayer.push({ event: "gtm.js", "gtm.start": Date.now() });
    }
    const section = pathname.split("/")[1];
    const division = ["wellbeing", "consulting", "workforce", "education"].includes(section) ? section : "general";
    analyticsEvent("vivum_page_view", { page_path: pathname, division });
    const onClick = (event: MouseEvent) => {
      if (readPreference() !== "granted" || !(event.target instanceof Element)) return;
      if (event.target.closest('a[href^="https://wa.me/"]')) analyticsEvent("vivum_whatsapp_click", { division });
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [consent, pathname]);

  function save(value: Consent) {
    try {
      localStorage.setItem(preferenceKey, value);
    } catch {
      return;
    }
    window.dispatchEvent(new Event("vivum-analytics-preference"));
    if (value === "denied" && consent === "granted") {
      setAnalyticsConsent("update", "denied");
      window.location.reload();
      return;
    }
    setShowPreferences(false);
  }

  if (consent === "loading") return null;

  return (
    <>
      {consent === "granted" && <Script src={`https://www.googletagmanager.com/gtm.js?id=${containerId}`} strategy="lazyOnload" />}
      {consent === null || showPreferences ? (
        <section aria-label="Analytics preferences" className="border-t border-line bg-paper px-5 py-5 text-sm text-ink md:px-10">
          <p>{text.analyticsPrompt}</p>
          <div className="mt-3 flex flex-wrap gap-3">
            <button type="button" onClick={() => save("denied")} className="border border-navy px-4 py-2 text-navy">{text.analyticsDecline}</button>
            <button type="button" onClick={() => save("granted")} className="bg-navy px-4 py-2 text-white">{text.analyticsAllow}</button>
          </div>
        </section>
      ) : (
        <button type="button" onClick={() => setShowPreferences(true)} className="mx-5 my-4 text-sm text-navy underline md:mx-10">{text.analyticsPreferences}</button>
      )}
    </>
  );
}
