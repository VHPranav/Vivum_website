import { whatsappNumber } from "@/lib/site";
import { WhatsAppIcon } from "./FloatingWhatsApp";

/** Visible "Chat on WhatsApp" button (16 Dec review 3.13). Renders nothing until the business number is set. */
export function WhatsAppButton({ label, className = "" }: { label: string; className?: string }) {
  if (!whatsappNumber) return null;
  return (
    <a
      href={`https://wa.me/${whatsappNumber.slice(1)}`}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex min-h-12 items-center gap-2.5 border border-navy/15 bg-white px-5 text-[0.875rem] font-medium text-navy transition-colors hover:border-navy/40 ${className}`}
    >
      <WhatsAppIcon className="h-5 w-5" />
      {label}
    </a>
  );
}
