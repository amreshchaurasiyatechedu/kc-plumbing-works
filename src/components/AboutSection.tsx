import { Check } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export function AboutSection() {
  const { t } = useLanguage();

  return (
    <section
      id="about"
      className="py-16 lg:py-24 bg-white dark:bg-[#0C0E13] border-b border-slate-200/90 dark:border-[#232936]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Narrative Column */}
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-wide text-[#85611D] dark:text-[#E2C275] mb-3">
              {t.about.kicker}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#121418] dark:text-[#F4F6FA] text-balance">
              {t.about.heading}
            </h2>

            <div className="mt-6 space-y-4 text-base text-[#424854] dark:text-[#C4CBD8] leading-relaxed max-w-2xl">
              <p>{t.about.p1}</p>
              <p>{t.about.p2}</p>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-200/90 dark:border-[#232936] flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#424854] dark:text-[#C4CBD8]">
              <span className="font-semibold text-[#0A1931] dark:text-[#E2C275]">
                {t.about.tagline}
              </span>
              <span className="text-[#D4AF63]" aria-hidden="true">
                ·
              </span>
              <span>{t.about.location}</span>
            </div>
          </div>

          {/* Highlights Grid */}
          <div className="lg:col-span-5">
            <div className="bg-[#F9FAFC] dark:bg-[#141820] border border-slate-200/90 dark:border-[#252B38] rounded-xl p-6 sm:p-8 shadow-sm">
              <h3 className="font-display text-lg font-bold text-[#0A1931] dark:text-[#F4F6FA] mb-5">
                {t.about.howWeWork}
              </h3>
              <ul className="divide-y divide-slate-200/90 dark:divide-[#232936]">
                {t.about.highlights.map((highlight, idx) => (
                  <li
                    key={highlight}
                    className="py-3.5 first:pt-0 last:pb-0 flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs font-semibold tabular-nums text-[#85611D] dark:text-[#E2C275]">
                        0{idx + 1}
                      </span>
                      <span className="text-sm sm:text-base font-medium text-[#1D222B] dark:text-[#E2E8F0]">
                        {highlight}
                      </span>
                    </div>
                    <Check className="w-4 h-4 text-[#1D4ED8] dark:text-[#60A5FA] shrink-0" />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
