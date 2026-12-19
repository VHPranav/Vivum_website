import Link from "next/link";
import { localePath, type Locale } from "@/i18n/config";
import type { Content } from "@/content";
import type { DivisionId } from "@/content/en/common";
import { Arrow } from "@/components/ui/Kit";
import { Media, type Tone } from "@/components/ui/Media";
import { Frame, FrameHead } from "./Frame";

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
    <Frame id="services" labelledBy="services-title">
      <FrameHead id="services-title" title={label} body={lede} />
      <ul className="grid border-t border-[#e8e6e3] sm:grid-cols-2 sm:border-x xl:grid-cols-4">
        {divisions.map((d) => (
          <li key={d.id} className="flex border-[#e8e6e3] max-sm:pb-8 max-xl:border-b sm:even:border-l xl:border-b-0 xl:border-l xl:first:border-l-0">
            <Link
              href={localePath(locale, d.href)}
              className="group flex w-full flex-col text-[#111] transition-colors duration-300 hover:bg-neutral-50 focus-visible:bg-neutral-50 focus-visible:outline-none"
            >
              <div className="relative h-[10rem] w-full shrink-0 overflow-hidden sm:h-[12rem]">
                <Media
                  need={d.imageNeed}
                  photo={d.photo}
                  tone={areaTone[d.id]}
                  sizes="(min-width: 1180px) 295px, (min-width: 640px) 50vw, 100vw"
                  labelClass="top-4 left-4 hidden"
                  className="h-full w-full transition-transform duration-[400ms] ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:scale-[1.04] group-focus-visible:scale-[1.04]"
                />
              </div>
              <div className="flex flex-1 flex-col px-5 pt-6 pb-7 sm:pt-8 md:px-6 max-sm:pb-0">
                <h3 className="text-[1.375rem] leading-tight font-medium tracking-[-0.015em] sm:text-[1rem] sm:tracking-normal sm:leading-snug">{d.name}</h3>
                <p className="mt-3 max-w-[34ch] text-[0.9375rem] leading-relaxed text-[#333] sm:mt-2 sm:text-sm sm:text-[#666] max-sm:max-w-none">{d.description}</p>
                <p className="mt-5 border-t border-[#e8e6e3] pt-4 text-[0.9375rem] leading-relaxed text-[#333] sm:mt-3 sm:border-t-0 sm:pt-0 sm:text-sm sm:text-[#666]">
                  <span className="block text-xs font-medium tracking-wide text-[#666] uppercase sm:inline sm:text-sm sm:tracking-normal sm:text-[#111] sm:normal-case">{audience}<span className="hidden sm:inline">:</span></span> {d.audience}
                </p>
                <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-medium text-[#111] max-sm:text-white max-sm:mt-6 max-sm:min-h-12 max-sm:w-fit max-sm:gap-4 max-sm:rounded-full max-sm:bg-black max-sm:px-6 max-sm:py-0 max-sm:text-[0.9375rem]">
                  {d.cardCta}
                  <Arrow className="h-2 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </Frame>
  );
}
