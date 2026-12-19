import Image from "next/image";
import { Arrow } from "@/components/ui/Kit";
import { Frame, FrameHead } from "@/components/home/Frame";
import type { Content } from "@/content";

const line = "border-[#e8e6e3]";

/** "What is Ayurveda?": heading and intro on top, then the photo beside the first-consultation steps. */
export function AyurvedaIntroduction({ content }: { content: Content }) {
  const t = content.text.ayurveda;
  return (
    <Frame id="about-ayurveda" labelledBy="about-ayurveda-title" innerClassName="text-[#111]">
      <FrameHead id="about-ayurveda-title" title={t.title} body={t.intro} />
      <div className={`grid border-t lg:grid-cols-2 ${line}`}>
        <div className="relative aspect-[16/10] bg-[#f4f4f4] lg:aspect-auto lg:min-h-[26rem]">
          <Image src="/images/ayurveda-introduction.webp" alt={t.imageAlt} fill sizes="(min-width: 1180px) 590px, 100vw" quality={90} className="object-cover" />
        </div>

        <div className={`flex flex-col ${line} max-lg:border-t lg:border-l`}>
          <h3 className="px-5 pt-8 pb-5 text-xl font-medium md:px-8 md:pt-10">{t.firstTitle}</h3>
          <ol className={`border-t ${line}`}>
            {t.firstItems.map((item, i) => (
              <li key={item} className={`grid grid-cols-[2rem_1fr] gap-3 border-b px-5 py-5 text-[0.9375rem] leading-snug md:px-8 ${line}`}>
                <span aria-hidden className="text-sm text-[#666] tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <span>{item}</span>
              </li>
            ))}
          </ol>
          <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 px-5 py-8 text-sm font-medium md:px-8">
            <a href="#pathways" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-black px-6 py-2 text-white transition-colors hover:bg-[#333]">
              {t.clinicsLink} <Arrow className="h-4 w-4 shrink-0" />
            </a>
            <a href={t.overviewHref} className="link-u">
              {t.overviewLink}
            </a>
          </div>
        </div>
      </div>
    </Frame>
  );
}
