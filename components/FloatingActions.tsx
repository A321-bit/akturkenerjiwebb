"use client";

import { usePagePath } from "@/lib/use-page-path";
import { whatsappLink, SITE_URL, type SiteSettings } from "@/lib/data";
import { MessageCircle, Phone } from "lucide-react";
import { trackEvent } from "@/lib/track";
import { trackGa4WhatsappClick, trackGa4CallClick } from "@/lib/ga4";
import LiveChat from "./LiveChat";

export default function FloatingActions({ settings }: { settings: SiteSettings }) {
  const pathname = usePagePath();
  if (pathname.startsWith("/admin") || pathname.startsWith("/teklif/")) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-row items-center gap-2 sm:bottom-7 sm:right-7 sm:flex-col sm:items-end sm:gap-3">
      <LiveChat whatsappNumber={settings.contact.whatsappNumber} pathname={pathname} />
      <a
        href={settings.contact.phoneHref}
        aria-label="Hemen ara"
        onClick={() => {
          trackEvent("click", pathname, "call_button");
          trackGa4CallClick();
        }}
        className="flex items-center gap-2 rounded-full bg-ink p-3.5 text-paper sm:px-5 shadow-[0_10px_32px_rgba(0,0,0,0.35)] ring-2 ring-sun/40 transition-transform hover:scale-105"
      >
        <Phone size={20} fill="currentColor" className="text-sun" />
        <span className="hidden text-[14px] font-semibold whitespace-nowrap sm:inline">Hemen Ara</span>
      </a>
      <a
        href={whatsappLink(
          settings.contact.whatsappNumber,
          `Merhaba, Aktürk Enerji'den güneş enerjisi sistemleri hakkında bilgi almak istiyorum.\n\nSayfa: ${SITE_URL}${pathname}`
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp'tan yazın"
        onClick={() => {
          trackEvent("click", pathname, "whatsapp_button");
          trackGa4WhatsappClick();
        }}
        className="flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3.5 text-white shadow-[0_10px_32px_rgba(0,0,0,0.35)] ring-2 ring-white/40 transition-transform hover:scale-105"
      >
        <MessageCircle size={20} fill="white" className="text-[#25D366]" />
        <span className="text-[14px] font-semibold whitespace-nowrap">WhatsApp<span className="hidden sm:inline">&apos;tan Yazın</span></span>
      </a>
    </div>
  );
}
