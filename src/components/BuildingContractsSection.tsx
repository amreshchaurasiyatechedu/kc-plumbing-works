import { ArrowRight, Building2, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { BUILDING_CONTRACT_MEDIA } from '../data/siteData';
import { ResilientImage } from './ResilientImage';

interface BuildingContractsSectionProps {
  onProjectQuote: () => void;
}

export function BuildingContractsSection({
  onProjectQuote,
}: BuildingContractsSectionProps) {
  const { t } = useLanguage();

  return (
    <section
      id="building-contracts"
      className="relative py-16 lg:py-24 bg-[#0A1931] dark:bg-[#071122] text-[#F9FAFC] border-b border-[#182E54] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(29,78,216,0.18),transparent_60%),radial-gradient(ellipse_at_top_left,rgba(212,175,99,0.08),transparent_50%)]"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Visual Column */}
          <div className="lg:col-span-5 flex">
            <div className="relative w-full aspect-[4/3] lg:aspect-auto lg:h-full min-h-[320px] rounded-xl overflow-hidden border border-[#D4AF63]/30 bg-[#060F20] shadow-2xl shadow-black/40">
              <ResilientImage
                src={BUILDING_CONTRACT_MEDIA.imageUrl}
                alt={BUILDING_CONTRACT_MEDIA.alt}
                fallbackTitle={t.buildingContracts.heading}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#060F20]/90 via-[#0A1931]/20 to-transparent"
              />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="text-xs font-semibold text-[#E2C275]">
                  {t.buildingContracts.mediaLabel}
                </p>
                <p className="text-base font-semibold text-[#F9FAFC] mt-1">
                  {t.buildingContracts.mediaSub}
                </p>
              </div>
            </div>
          </div>

          {/* Right Contract Details Column */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#E2C275] mb-3">
              <Building2 className="w-4 h-4" />
              <span>{t.buildingContracts.kicker}</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F9FAFC] text-balance">
              {t.buildingContracts.heading}
            </h2>

            <p className="mt-4 text-base text-[#C9D2E3] leading-relaxed max-w-2xl">
              {t.buildingContracts.description}
            </p>

            {/* Project Categories + Scope Highlights */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-white/[0.04] backdrop-blur-sm border border-[#D4AF63]/20 hover:border-[#D4AF63]/40 transition-colors rounded-xl p-5">
                <h3 className="font-display text-sm font-bold text-[#EAD296] mb-3">
                  {t.buildingContracts.categoriesTitle}
                </h3>
                <ul className="space-y-2.5">
                  {t.buildingContracts.categories.map((category) => (
                    <li
                      key={category}
                      className="flex items-center gap-2.5 text-sm text-[#E2E8F0]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#E2C275] shrink-0" />
                      <span>{category}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white/[0.04] backdrop-blur-sm border border-[#D4AF63]/20 hover:border-[#D4AF63]/40 transition-colors rounded-xl p-5">
                <h3 className="font-display text-sm font-bold text-[#EAD296] mb-3">
                  {t.buildingContracts.scopeTitle}
                </h3>
                <ul className="space-y-2.5">
                  {t.buildingContracts.scope.map((scope) => (
                    <li
                      key={scope}
                      className="flex items-center gap-2.5 text-sm text-[#E2E8F0]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#60A5FA] shrink-0" />
                      <span>{scope}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={onProjectQuote}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-bold text-[#0A1931] bg-gradient-to-r from-[#E6C77E] via-[#D4AF63] to-[#C29B4B] hover:from-[#EED394] hover:to-[#D4AF63] rounded-lg shadow-lg shadow-[#D4AF63]/20 transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A1931] focus-visible:ring-[#E2C275]"
              >
                <span>{t.buildingContracts.cta}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
