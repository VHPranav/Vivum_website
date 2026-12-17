import Link from "next/link";
import { localePath, type Locale } from "@/i18n/config";
import type { Content } from "@/content";
import type { DivisionId } from "@/content/en/common";
import { Arrow } from "@/components/ui/Kit";
import { Media, type Tone } from "@/components/ui/Media";
import { Rise } from "@/components/motion/Rise";

export const areaTone: Record<DivisionId, Tone> = {
  wellbeing: "green",
  consulting: "navy",
  workforce: "azure",
  education: "gold",
};

/**
 * The four business areas side by side, directly under the opening (Sandra, 16 Dec: first-time
 * visitors must see what VIVUM offers and where to go). Edge-to-edge panels with no gaps, image on top and text below:
 * each says what the area offers, whom it is for and gives one clear action. On hover the image
 * zooms, the text panel turns navy and the other panels dim. No decorative numbering: the heading carries the count.
 */
export function AreaCards({
  locale,
  divisions,
  label,
  lede,
  audience,
}: {
  locale: Locale;
  divisions: Content["divisions"];
  label: string;
  lede: string;
  audience: string;
}) {
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="scroll-mt-20 pt-20 md:pt-28"
    >
      <div className="container-page mb-10 md:mb-14">
        <div className="max-w-3xl">
          <h2 id="services-title" className="heading-section !font-medium text-navy">
            {label}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted md:text-lg">
            {lede}
          </p>
        </div>
      </div>
      <Rise
        as="ul"
        className="group/list grid w-full border-t border-line sm:grid-cols-2 xl:grid-cols-4"
      >
        {divisions.map((d) => (
          <li
            key={d.id}
            data-rise
            className="flex border-line transition-opacity duration-500 sm:even:border-l xl:border-l xl:first:border-l-0 xl:group-hover/list:opacity-70 xl:hover:!opacity-100 xl:group-focus-within/list:opacity-70 xl:focus-within:!opacity-100"
          >
            <Link
              href={localePath(locale, d.href)}
              className="group flex w-full flex-col bg-paper text-navy transition-colors duration-500 hover:bg-navy focus-visible:bg-navy focus-visible:outline-none"
            >
              {/* Compact image on top so the whole card fits in one screen. */}
              <div className="relative h-[14rem] overflow-hidden sm:h-[16rem] xl:h-[min(36vh,19rem)]">
                <Media
                  need={d.imageNeed}
                  photo={d.photo}
                  tone={areaTone[d.id]}
                  sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw"
                  labelClass="top-5 left-5 hidden sm:block"
                  className="h-full w-full transition-transform duration-[1.6s] ease-[var(--ease-calm)] group-hover:scale-[1.07] group-focus-visible:scale-[1.07]"
                />
              </div>
              {/* Text below the image; the panel turns navy on hover. */}
              <div className="flex flex-1 flex-col border-b border-line p-6 md:p-7">
                <h3 className="font-serif text-[1.5rem] leading-[1.15] font-medium transition-colors duration-500 group-hover:text-white group-focus-visible:text-white md:text-[1.5rem]">
                  {d.name}
                </h3>
                <p className="mt-3 max-w-[40ch] text-[0.9375rem] leading-relaxed text-ink/80 transition-colors duration-500 group-hover:text-white/85 group-focus-visible:text-white/85">
                  {d.description}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted transition-colors duration-500 group-hover:text-white/70 group-focus-visible:text-white/70">
                  <span className="font-medium text-navy transition-colors duration-500 group-hover:text-white group-focus-visible:text-white">
                    {audience}:
                  </span>{" "}
                  {d.audience}
                </p>
                <span className="mt-auto pt-5">
                  <span className="inline-flex min-h-12 items-center gap-3 bg-navy px-5 text-[0.9375rem] font-medium text-white transition-colors duration-500 group-hover:bg-white group-hover:text-navy group-focus-visible:bg-white group-focus-visible:text-navy">
                    {d.cardCta}
                    <Arrow className="h-2 w-4 transition-transform duration-500 group-hover:translate-x-1.5" />
                  </span>
                </span>
              </div>
            </Link>
          </li>
        ))}
      </Rise>
    </section>
  );
}
