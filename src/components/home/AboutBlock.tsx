import Link from "next/link";
import { localePath, type Locale } from "@/i18n/config";
import { Frame } from "./Frame";

/** About VIVUM: heading, then two columns of text, in the framed column below the four areas. */
export function AboutBlock({
  id = "about",
  locale,
  label,
  statement,
  body,
  link,
}: {
  id?: string;
  locale: Locale;
  label: string;
  statement: string;
  body: string;
  link: { label: string; href: string };
}) {
  return (
    <Frame id={id} labelledBy={`${id}-title`}>
      <div className="px-5 py-14 md:px-8 md:py-20">
        <h2 id={`${id}-title`} className="heading-hero text-[#111]">
          {label}
        </h2>
        <div className="mt-10 grid gap-8 text-[1.0625rem] leading-[1.5] text-[#666] md:mt-14 md:grid-cols-2 md:gap-12">
          <p>{statement}</p>
          <div>
            <p>{body}</p>
            <Link href={localePath(locale, link.href)} className="link-u mt-6 inline-block text-[0.875rem] font-medium text-[#111]">
              {link.label}
            </Link>
          </div>
        </div>
      </div>
    </Frame>
  );
}
