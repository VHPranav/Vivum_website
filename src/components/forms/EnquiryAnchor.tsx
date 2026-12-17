"use client";

import { useLenis } from "@/components/SmoothScroll";
import { scrollToHash } from "@/lib/scroll-to-hash";

export function EnquiryAnchor({ className, children, target = "enquiry" }: { className: string; children: React.ReactNode; target?: "enquiry" | "contact" }) {
  const lenis = useLenis();
  const hash = `#${target}`;
  return (
    <a
      href={hash}
      className={className}
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        const heading = document.getElementById(`${target}-title`);
        if (!heading) return;

        event.preventDefault();
        event.nativeEvent.stopImmediatePropagation();
        if (window.location.hash !== hash) window.history.pushState(null, "", hash);
        heading.focus({ preventScroll: true });
        scrollToHash(target, lenis);
      }}
    >
      {children}
    </a>
  );
}
