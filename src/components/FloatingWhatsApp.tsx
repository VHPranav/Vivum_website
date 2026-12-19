import Image from "next/image";
import { whatsappNumber } from "@/lib/site";
import { orbButton, orbLabel } from "./orb-style";

/**
 * Floating WhatsApp orb, bottom right, shown once VIVUM's number is set.
 * Each widens on hover or keyboard focus to show its label.
 */
export function FloatingOrbs({ text }: { text: { chatOnWhatsapp: string; chatWithVivum: string } }) {
  if (!whatsappNumber) return null;
  return (
    <div className="pointer-events-none fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 flex flex-col items-end gap-3 sm:right-[max(1.5rem,env(safe-area-inset-right))] sm:bottom-[max(1.5rem,env(safe-area-inset-bottom))]">
        <a href={`https://wa.me/${whatsappNumber.slice(1)}`} aria-label={text.chatWithVivum} title={text.chatWithVivum} className={`group ${orbButton}`}>
          <span aria-hidden className={orbLabel}>{text.chatOnWhatsapp}</span>
          <span aria-hidden className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#25d366]">
            <Image src="/brand/whatsapp-white.svg" alt="" width={24} height={24} className="h-6 w-6" unoptimized />
          </span>
        </a>
    </div>
  );
}

export function WhatsAppIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return <Image src="/brand/whatsapp.svg" alt="" width={24} height={24} className={className} unoptimized />;
}
