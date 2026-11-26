import {
  Star,
  Award,
  Wrench,
  BadgeIndianRupee,
  Building,
  Building2,
  Clock,
  ThumbsUp,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const REASON_ICONS = [
  Star,
  Award,
  Wrench,
  BadgeIndianRupee,
  Building,
  Building2,
  Clock,
  ThumbsUp,
];

export function WhyChooseSection() {
  const { t } = useLanguage();

  return (
    <section
      id="why-choose"
      className="py-16 lg:py-24 bg-white dark:bg-[#0C0E13] border-b border-slate-200/90 dark:border-[#232936]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold tracking-wide text-[#85611D] dark:text-[#E2C275] mb-3">
            {t.whyChoose.kicker}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#121418] dark:text-[#F4F6FA] text-balance">
            {t.whyChoose.heading}
          </h2>
          <p className="mt-3 text-base text-[#424854] dark:text-[#C4CBD8] leading-relaxed">
            {t.whyChoose.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {t.whyChoose.items.map((item, idx) => {
            const Icon = REASON_ICONS[idx] || Star;
            return (
              <div
                key={idx}
                className="group bg-[#F9FAFC] dark:bg-[#141820] border border-slate-200/90 dark:border-[#252B38] hover:border-[#D4AF63]/65 dark:hover:border-[#D4AF63]/50 shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 rounded-xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-lg bg-[#0A1931] dark:bg-[#1B2230] text-[#E2C275] flex items-center justify-center mb-4 shadow-xs group-hover:bg-[#1D4ED8] group-hover:text-white transition-colors duration-150">
                    <Icon className="w-5 h-5" strokeWidth={1.75} />
                  </div>
                  <h3 className="font-display text-base font-bold text-[#121418] dark:text-[#F4F6FA]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#424854] dark:text-[#C4CBD8] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
