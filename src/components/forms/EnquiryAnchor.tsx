"use client";

export function EnquiryAnchor({ className, children }: { className: string; children: React.ReactNode }) {
  return (
    <a
      href="#enquiry"
      className={className}
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        const heading = document.getElementById("enquiry-title");
        if (!heading) return;

        event.preventDefault();
        event.stopPropagation();
        if (window.location.hash !== "#enquiry") window.history.pushState(null, "", "#enquiry");
        heading.focus({ preventScroll: true });
        heading.scrollIntoView({ behavior: "instant" });
      }}
    >
      {children}
    </a>
  );
}
