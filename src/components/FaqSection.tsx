import { useState } from 'react';
import { ChevronDown, Phone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { BUSINESS_INFO } from '../data/siteData';

interface FaqSectionProps {
  onContactClick: () => void;
}

export function FaqSection({ onContactClick }: FaqSectionProps) {
  const { t } = useLanguage();
  const [openId, setOpenId] = useState<string | null>(
    t.faq.items[0]?.id ?? null
  );

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="py-16 lg:py-24 bg-white dark:bg-[#0C0E13] border-b border-slate-200/90 dark:border-[#232936]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Heading & Direct Support Column */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wide text-[#85611D] dark:text-[#E2C275] mb-3">
              {t.faq.kicker}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#121418] dark:text-[#F4F6FA] text-balance">
              {t.faq.heading}
            </h2>
            <p className="mt-4 text-base text-[#424854] dark:text-[#C4CBD8] leading-relaxed max-w-md">
              {t.faq.subtitle}
            </p>

            <div className="mt-8 p-6 rounded-xl bg-[#0A1931] dark:bg-[#141820] text-[#F9FAFC] border border-[#1E3A6E]/60 dark:border-[#D4AF63]/30 shadow-md">
              <p className="font-display text-base font-bold text-[#F9FAFC]">
                {t.faq.immediateTitle}
              </p>
              <p className="mt-1.5 text-sm text-[#C9D2E3] leading-relaxed">
                {t.faq.immediateDesc}
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-bold text-[#0A1931] bg-gradient-to-r from-[#E6C77E] to-[#D4AF63] hover:from-[#EED394] hover:to-[#DFBF78] rounded-lg transition-all whitespace-nowrap shadow-sm"
                >
                  <Phone className="w-4 h-4" />
                  <span className="font-mono tabular-nums">
                    {BUSINESS_INFO.phoneDisplay}
                  </span>
                </a>
                <button
                  type="button"
                  onClick={onContactClick}
                  className="px-4 py-2.5 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#2563EB] border border-[#3B82F6]/40 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                >
                  {t.faq.sendEnquiry}
                </button>
              </div>
            </div>
          </div>

          {/* Right Accordion Column */}
          <div className="lg:col-span-7 space-y-3">
            {t.faq.items.map((item, idx) => {
              const isOpen = openId === item.id;
              const panelId = `faq-panel-${item.id}`;
              const buttonId = `faq-button-${item.id}`;

              return (
                <div
                  key={item.id}
                  className={`rounded-xl border transition-all duration-150 ${
                    isOpen
                      ? 'bg-white dark:bg-[#161B24] border-[#D4AF63]/75 dark:border-[#D4AF63]/55 shadow-sm'
                      : 'bg-[#F9FAFC] dark:bg-[#12161E] border-slate-200/90 dark:border-[#252B38] hover:border-slate-300 dark:hover:border-[#353E50]'
                  }`}
                >
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(item.id)}
                      className="w-full flex items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] dark:focus-visible:ring-[#D4AF63] rounded-xl"
                    >
                      <div className="flex items-baseline gap-3 min-w-0">
                        <span className="font-mono text-xs font-semibold tabular-nums text-[#85611D] dark:text-[#E2C275] shrink-0">
                          0{idx + 1}
                        </span>
                        <span className="font-display text-base sm:text-lg font-bold text-[#121418] dark:text-[#F4F6FA] leading-snug">
                          {item.question}
                        </span>
                      </div>
                      <ChevronDown
                        className={`w-5 h-5 text-slate-500 dark:text-[#9CA6B8] shrink-0 transition-transform duration-150 ${
                          isOpen ? 'rotate-180 text-[#1D4ED8] dark:text-[#E2C275]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>

                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className="px-5 pb-5 sm:px-6 sm:pb-6 pt-0"
                    >
                      <div className="pt-3 border-t border-slate-200/70 dark:border-[#232936] pl-7">
                        <p className="text-xs font-semibold text-[#1D4ED8] dark:text-[#60A5FA] mb-1.5">
                          {item.topic}
                        </p>
                        <p className="text-sm sm:text-base text-[#424854] dark:text-[#C4CBD8] leading-relaxed">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
