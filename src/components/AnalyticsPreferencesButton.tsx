"use client";

import { openAnalyticsPreferences } from "./Analytics";

/** The "Analytics preferences" control the Cookies notice points to. */
export function AnalyticsPreferencesButton({ label }: { label: string }) {
  return (
    <button type="button" onClick={openAnalyticsPreferences} className="hover:text-navy">
      {label}
    </button>
  );
}
