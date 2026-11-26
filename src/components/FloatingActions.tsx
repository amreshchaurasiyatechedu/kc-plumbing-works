import { MessageCircle, Phone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { BUSINESS_INFO } from '../data/siteData';

export function FloatingActions() {
  const { t } = useLanguage();

  return (
    <div
      aria-label="Quick Contact Actions"
      className="fixed bottom-4 right-4 z-40 flex flex-col gap-2.5"
    >
      <a
        href={BUSINESS_INFO.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.floating.whatsappAria}
        title={t.floating.whatsappAria}
        className="w-12 h-12 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg border border-emerald-400/30 flex items-center justify-center transition-transform duration-150 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 dark:ring-offset-[#0C0E13] focus-visible:ring-emerald-600"
      >
        <MessageCircle className="w-5 h-5" />
      </a>
      <a
        href={BUSINESS_INFO.phoneHref}
        aria-label={t.floating.callAria}
        title={`${t.contact.info.callNow} ${BUSINESS_INFO.phoneDisplay}`}
        className="w-12 h-12 rounded-full bg-gradient-to-br from-[#1D4ED8] to-[#0A1931] hover:from-[#2563EB] hover:to-[#11274C] text-[#E2C275] shadow-lg border border-[#D4AF63]/45 flex items-center justify-center transition-transform duration-150 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 dark:ring-offset-[#0C0E13] focus-visible:ring-[#D4AF63]"
      >
        <Phone className="w-5 h-5" />
      </a>
    </div>
  );
}
