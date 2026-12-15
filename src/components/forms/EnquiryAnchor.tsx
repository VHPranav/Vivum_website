"use client";

import { useLenis } from "@/components/SmoothScroll";
import { scrollToHash } from "@/lib/scroll-to-hash";

export function EnquiryAnchor({ className, children }: { className: string; children: React.ReactNode }) {
  const lenis = useLenis();
  return (
    <a
      href="#enquiry"
      className={className}
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        const heading = document.getElementById("enquiry-title");
        if (!heading) return;

        event.preventDefault();
        event.nativeEvent.stopImmediatePropagation();
        if (window.location.hash !== "#enquiry") window.history.pushState(null, "", "#enquiry");
        heading.focus({ preventScroll: true });
        scrollToHash("enquiry", lenis);
      }}
    >
      {children}
    </a>
  );
}
