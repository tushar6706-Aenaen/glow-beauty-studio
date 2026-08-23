import { Phone, MessageCircle, CalendarCheck } from "lucide-react";
import Link from "next/link";
import { buildTelUrl, buildWhatsAppUrl } from "@/lib/whatsapp";

/**
 * Persistent bottom action bar shown only on mobile/tablet. Most local
 * salon searches convert on a phone, so Call / WhatsApp / Book stay one
 * thumb-reach away no matter where on the page the visitor is.
 */
export function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-sand bg-porcelain/95 backdrop-blur md:hidden">
      <a
        href={buildTelUrl()}
        className="flex flex-col items-center justify-center gap-1 border-r border-sand py-2.5 text-espresso"
      >
        <Phone className="size-4" aria-hidden />
        <span className="text-[11px] tracking-wide">Call</span>
      </a>
      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-col items-center justify-center gap-1 border-r border-sand py-2.5 text-espresso"
      >
        <MessageCircle className="size-4" aria-hidden />
        <span className="text-[11px] tracking-wide">WhatsApp</span>
      </a>
      <Link
        href="/booking"
        className="flex flex-col items-center justify-center gap-1 bg-espresso py-2.5 text-porcelain"
      >
        <CalendarCheck className="size-4" aria-hidden />
        <span className="text-[11px] tracking-wide">Book</span>
      </Link>
    </div>
  );
}
