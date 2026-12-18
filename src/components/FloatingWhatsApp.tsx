import Image from "next/image";
import { whatsappNumber } from "@/lib/site";
import type { Locale } from "@/i18n/config";
import type { SearchEntry } from "@/lib/search-index";
import type { Content } from "@/content";
import { Orb } from "./Orb";
import { Search } from "./Search";
import { orbButton, orbLabel } from "./orb-style";

/**
 * Two floating orbs, bottom right: WhatsApp (once VIVUM's number is set) and site search.
 * Each widens on hover or keyboard focus to show its label.
 */
export function FloatingOrbs({ text, locale, searchIndex, searchText }: { text: { chatOnWhatsapp: string; chatWithVivum: string }; locale: Locale; searchIndex: SearchEntry[]; searchText: Content["text"]["search"] }) {
  return (
    <div className="pointer-events-none fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 flex flex-col items-end gap-3 sm:right-[max(1.5rem,env(safe-area-inset-right))] sm:bottom-[max(1.5rem,env(safe-area-inset-bottom))]">
      {whatsappNumber && (
        <a href={`https://wa.me/${whatsappNumber.slice(1)}`} aria-label={text.chatWithVivum} title={text.chatWithVivum} className={`group ${orbButton}`}>
          <span aria-hidden className={orbLabel}>{text.chatOnWhatsapp}</span>
          <span aria-hidden className="relative grid h-11 w-11 shrink-0 place-items-center">
            <Orb size={40} color="#1f9d55" />
            <WhatsAppIcon className="absolute h-4 w-4" />
          </span>
        </a>
      )}
      <Search locale={locale} index={searchIndex} text={searchText} variant="orb" />
    </div>
  );
}

export function WhatsAppIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return <Image src="/brand/whatsapp.svg" alt="" width={24} height={24} className={className} unoptimized />;
}
