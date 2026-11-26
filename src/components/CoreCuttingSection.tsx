import { ArrowRight, Check, Disc } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { CORE_CUTTING_MEDIA } from '../data/siteData';
import { ResilientImage } from './ResilientImage';

interface CoreCuttingSectionProps {
  onEnquireCoreCutting: () => void;
}

export function CoreCuttingSection({
  onEnquireCoreCutting,
}: CoreCuttingSectionProps) {
  const { t } = useLanguage();

  return (
    <section
      id="core-cutting"
      className="py-16 lg:py-24 bg-white dark:bg-[#0C0E13] border-b border-slate-200/90 dark:border-[#232936]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Content Column */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#85611D] dark:text-[#E2C275] mb-3">
              <Disc className="w-4 h-4" />
              <span>{t.coreCutting.kicker}</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#121418] dark:text-[#F4F6FA] text-balance">
              {t.coreCutting.heading}
            </h2>

            <p className="mt-4 text-base text-[#424854] dark:text-[#C4CBD8] leading-relaxed max-w-xl">
              {t.coreCutting.description}
            </p>

            <ul className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {t.coreCutting.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 p-3.5 rounded-lg bg-[#F9FAFC] dark:bg-[#141820] border border-slate-200/90 dark:border-[#252B38] hover:border-[#D4AF63]/60 transition-colors"
                >
                  <Check className="w-4 h-4 text-[#85611D] dark:text-[#E2C275] shrink-0 mt-0.5" />
                  <span className="text-sm font-medium text-[#1D222B] dark:text-[#E2E8F0]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <button
                type="button"
                onClick={onEnquireCoreCutting}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-gradient-to-r from-[#1E3A8A] to-[#1D4ED8] hover:from-[#1D4ED8] hover:to-[#2563EB] rounded-lg shadow-sm shadow-[#1D4ED8]/20 transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1D4ED8] dark:focus-visible:ring-offset-[#0C0E13]"
              >
                <span>{t.coreCutting.cta}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Media Column */}
          <div className="lg:col-span-6 flex">
            <div className="relative w-full aspect-[4/3] lg:aspect-auto lg:h-full min-h-[300px] rounded-xl overflow-hidden border border-slate-200 dark:border-[#252B38] bg-[#0A1931] shadow-md">
              <ResilientImage
                src={CORE_CUTTING_MEDIA.imageUrl}
                alt={CORE_CUTTING_MEDIA.alt}
                fallbackTitle={t.coreCutting.heading}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#060F20]/85 via-transparent to-transparent"
              />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="text-xs font-semibold text-[#E2C275]">
                  {t.coreCutting.mediaSub}
                </p>
                <p className="text-base font-semibold text-[#F9FAFC] mt-0.5">
                  {t.coreCutting.mediaTitle}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
