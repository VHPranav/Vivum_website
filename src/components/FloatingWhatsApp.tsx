import Image from "next/image";
import { reviewMode, whatsappNumber } from "@/lib/site";

const buttonClass = "fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 inline-flex h-12 w-12 items-center justify-end overflow-hidden rounded-full pr-[5px] hover:w-48 focus-visible:w-48 motion-safe:transition-[width,transform] motion-safe:duration-300 border border-navy/10 bg-white shadow-[0_6px_20px_rgba(11,29,58,0.18)] sm:right-[max(1.5rem,env(safe-area-inset-right))] sm:bottom-[max(1.5rem,env(safe-area-inset-bottom))]";
const iconClass = "grid h-9 w-9 shrink-0 place-items-center rounded-full";

export function FloatingWhatsApp({ text }: { text: { chatOnWhatsapp: string; chatWithVivum: string; whatsappPendingLabel: string } }) {
  if (!whatsappNumber && !reviewMode) return null;

  const label = (
    <span aria-hidden className="min-w-0 flex-1 overflow-hidden whitespace-nowrap text-center text-sm font-medium text-navy opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 motion-safe:transition-opacity">
      {text.chatOnWhatsapp}
    </span>
  );

  const mark = (
    <span aria-hidden className={`${iconClass} bg-white`}>
      <WhatsAppIcon className="h-6 w-6" />
    </span>
  );

  if (!whatsappNumber) {
    return (
      <span className={`group ${buttonClass}`} role="img" aria-label={text.whatsappPendingLabel} title={text.whatsappPendingLabel}>
        {label}
        {mark}
      </span>
    );
  }

  return (
    <a href={`https://wa.me/${whatsappNumber.slice(1)}`} aria-label={text.chatWithVivum} title={text.chatWithVivum} className={`group ${buttonClass} motion-safe:hover:-translate-y-0.5`}>
      {label}
      {mark}
    </a>
  );
}

export function WhatsAppIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return <Image src="/brand/whatsapp.svg" alt="" width={24} height={24} className={className} unoptimized />;
}
