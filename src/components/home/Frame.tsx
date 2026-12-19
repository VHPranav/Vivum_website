import type { ReactNode } from "react";

/**
 * Narrow, framed column used by the homepage sections below the opening: the section's top rule runs
 * the full width of the page, while the content sits in a ~1180px column with thin vertical rules
 * on both sides (the "framed grid" look of the design reference).
 */
export function Frame({
  id,
  labelledBy,
  className = "",
  innerClassName = "",
  children,
}: {
  id?: string;
  labelledBy?: string;
  className?: string;
  innerClassName?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`scroll-mt-20 border-b border-[#e8e6e3] bg-white ${className}`}>
      <div className={`mx-auto w-full max-w-[1180px] [container-type:inline-size] ${innerClassName}`}>{children}</div>
    </section>
  );
}

/** Section header row: heading on the left, short supporting paragraph on the right. */
export function FrameHead({ id, title, body }: { id: string; title: ReactNode; body?: ReactNode }) {
  return (
    <div className="grid gap-6 px-5 py-12 md:grid-cols-2 md:gap-10 md:px-8 md:py-16">
      <h2 id={id} className="heading-hero text-[#111]">
        {title}
      </h2>
      {body && <p className="max-w-[34rem] text-[0.9375rem] leading-relaxed text-[#111] md:pt-1">{body}</p>}
    </div>
  );
}
