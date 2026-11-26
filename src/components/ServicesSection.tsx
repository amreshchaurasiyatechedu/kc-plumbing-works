import { useState } from 'react';
import {
  Wrench,
  Building2,
  Home,
  Briefcase,
  Bath,
  Droplets,
  ArrowDownToLine,
  Container,
  GitCommitHorizontal,
  ShieldAlert,
  Waves,
  Settings,
  HardHat,
  RefreshCw,
  Hammer,
  Disc,
  Layers,
  SquareDot,
  Construction,
  Route,
  PaintBucket,
  ArrowUpRight,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  PLUMBING_SERVICES,
  CIVIL_SERVICES,
  type ServiceItem,
} from '../data/siteData';
import { ResilientImage } from './ResilientImage';

interface ServicesSectionProps {
  onEnquireService: (serviceTitle: string, target: 'general' | 'project') => void;
}

type ServiceFilter = 'all' | 'plumbing' | 'civil';

const ICON_MAP: Record<ServiceItem['iconName'], typeof Wrench> = {
  Wrench,
  Building2,
  Home,
  Briefcase,
  Bath,
  Droplets,
  ArrowDownToLine,
  Container,
  GitCommitHorizontal,
  ShieldAlert,
  Waves,
  Settings,
  HardHat,
  RefreshCw,
  Hammer,
  Disc,
  Layers,
  SquareDot,
  Construction,
  Route,
  PaintBucket,
};

function ServiceCard({
  service,
  title,
  description,
  keySpecialtyLabel,
  enquireLabel,
  onEnquire,
}: {
  service: ServiceItem;
  title: string;
  description: string;
  keySpecialtyLabel: string;
  enquireLabel: string;
  onEnquire: () => void;
}) {
  const Icon = ICON_MAP[service.iconName] || Wrench;
  const isHighlighted = Boolean(service.featured);

  return (
    <div
      className={`group flex flex-col justify-between rounded-xl p-5 sm:p-6 transition-all duration-200 border hover:-translate-y-0.5 ${
        isHighlighted
          ? 'bg-gradient-to-br from-[#FFFDF7] to-[#F7F1E1]/90 dark:from-[#171B26] dark:to-[#1E1A11] border-[#D4AF63]/65 dark:border-[#D4AF63]/45 hover:border-[#B68B3A] dark:hover:border-[#E2C275] shadow-sm hover:shadow-md'
          : 'bg-white dark:bg-[#161B24] border-slate-200/90 dark:border-[#252B38] hover:border-[#1D4ED8]/50 dark:hover:border-[#3B82F6]/60 shadow-xs hover:shadow-md'
      }`}
    >
      <div>
        <div className="flex items-start justify-between gap-3 mb-4">
          <div
            className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 transition-colors duration-150 ${
              isHighlighted
                ? 'bg-[#0A1931] text-[#E2C275] shadow-xs'
                : 'bg-[#EEF1F6] dark:bg-[#1E2430] text-[#0A1931] dark:text-[#60A5FA] group-hover:bg-[#1D4ED8] group-hover:text-white'
            }`}
          >
            <Icon className="w-5 h-5" strokeWidth={1.75} />
          </div>
          {isHighlighted && (
            <span className="text-xs font-semibold text-[#85611D] dark:text-[#E2C275]">
              {keySpecialtyLabel}
            </span>
          )}
        </div>

        <h4 className="font-display text-base sm:text-lg font-bold text-[#121418] dark:text-[#F4F6FA] leading-snug">
          {title}
        </h4>
        <p className="mt-2 text-sm text-[#424854] dark:text-[#C4CBD8] leading-relaxed">
          {description}
        </p>
      </div>

      <div className="mt-5 pt-4 border-t border-slate-200/80 dark:border-[#232936]">
        <button
          type="button"
          onClick={onEnquire}
          className={`inline-flex items-center gap-1.5 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 rounded ${
            isHighlighted
              ? 'text-[#0A1931] dark:text-[#E2C275] hover:text-[#1D4ED8] dark:hover:text-[#F3DA9A] focus-visible:ring-[#D4AF63]'
              : 'text-[#1D4ED8] dark:text-[#60A5FA] hover:text-[#0A1931] dark:hover:text-[#93C5FD] focus-visible:ring-[#1D4ED8]'
          }`}
        >
          <span>{enquireLabel}</span>
          <ArrowUpRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>
      </div>
    </div>
  );
}

export function ServicesSection({ onEnquireService }: ServicesSectionProps) {
  const [activeTab, setActiveTab] = useState<ServiceFilter>('all');
  const { t } = useLanguage();

  const showPlumbing = activeTab === 'all' || activeTab === 'plumbing';
  const showCivil = activeTab === 'all' || activeTab === 'civil';

  return (
    <section
      id="services"
      className="py-16 lg:py-24 bg-[#F4F6FA] dark:bg-[#12161E] border-b border-slate-200/90 dark:border-[#232936]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#85611D] dark:text-[#E2C275] mb-3">
              {t.services.kicker}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#121418] dark:text-[#F4F6FA] text-balance">
              {t.services.heading}
            </h2>
            <p className="mt-3 text-base text-[#424854] dark:text-[#C4CBD8] leading-relaxed">
              {t.services.subtitle}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter service categories"
            className="inline-flex items-center gap-1 p-1 bg-slate-200/80 dark:bg-[#1B202B] border border-slate-300/60 dark:border-[#283040] rounded-lg self-start lg:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'all'}
              onClick={() => setActiveTab('all')}
              className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'all'
                  ? 'bg-[#0A1931] dark:bg-[#1D4ED8] text-white shadow-sm'
                  : 'text-[#424854] dark:text-[#C4CBD8] hover:text-[#0A1931] dark:hover:text-white'
              }`}
            >
              {t.services.tabAll}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'plumbing'}
              onClick={() => setActiveTab('plumbing')}
              className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'plumbing'
                  ? 'bg-[#0A1931] dark:bg-[#1D4ED8] text-white shadow-sm'
                  : 'text-[#424854] dark:text-[#C4CBD8] hover:text-[#0A1931] dark:hover:text-white'
              }`}
            >
              {t.services.tabPlumbing}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'civil'}
              onClick={() => setActiveTab('civil')}
              className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'civil'
                  ? 'bg-[#0A1931] dark:bg-[#1D4ED8] text-white shadow-sm'
                  : 'text-[#424854] dark:text-[#C4CBD8] hover:text-[#0A1931] dark:hover:text-white'
              }`}
            >
              {t.services.tabCivil}
            </button>
          </div>
        </div>

        {/* Category A: Plumbing Services */}
        {showPlumbing && (
          <div className="mb-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center mb-8 bg-white dark:bg-[#161B24] border border-slate-200/90 dark:border-[#252B38] rounded-xl p-6 shadow-sm">
              <div className="lg:col-span-8">
                <p className="text-xs font-semibold text-[#1D4ED8] dark:text-[#E2C275] mb-1.5">
                  {t.services.plumbingKicker}
                </p>
                <h3 className="font-display text-2xl font-bold text-[#0A1931] dark:text-[#F4F6FA]">
                  {t.services.plumbingHeading}
                </h3>
                <p className="mt-2 text-sm sm:text-base text-[#424854] dark:text-[#C4CBD8] max-w-2xl">
                  {t.services.plumbingDesc}
                </p>
              </div>
              <div className="lg:col-span-4 aspect-[16/9] rounded-lg overflow-hidden border border-slate-200 dark:border-[#252B38]">
                <ResilientImage
                  src="/src/assets/images/residential_bath_plumbing_1795703962499.jpg"
                  alt="Residential bathroom and kitchen concealed plumbing installation"
                  fallbackTitle={t.services.plumbingHeading}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {PLUMBING_SERVICES.map((service) => {
                const localized = t.services.items[service.id];
                return (
                  <ServiceCard
                    key={service.id}
                    service={service}
                    title={localized?.title || service.title}
                    description={localized?.description || service.description}
                    keySpecialtyLabel={t.services.keySpecialty}
                    enquireLabel={t.services.enquireNow}
                    onEnquire={() =>
                      onEnquireService(service.title, service.enquiryTarget)
                    }
                  />
                );
              })}
            </div>
          </div>
        )}

        {/* Category B: Civil & Construction Services */}
        {showCivil && (
          <div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center mb-8 bg-white dark:bg-[#161B24] border border-slate-200/90 dark:border-[#252B38] rounded-xl p-6 shadow-sm">
              <div className="lg:col-span-8">
                <p className="text-xs font-semibold text-[#85611D] dark:text-[#E2C275] mb-1.5">
                  {t.services.civilKicker}
                </p>
                <h3 className="font-display text-2xl font-bold text-[#0A1931] dark:text-[#F4F6FA]">
                  {t.services.civilHeading}
                </h3>
                <p className="mt-2 text-sm sm:text-base text-[#424854] dark:text-[#C4CBD8] max-w-2xl">
                  {t.services.civilDesc}
                </p>
              </div>
              <div className="lg:col-span-4 aspect-[16/9] rounded-lg overflow-hidden border border-slate-200 dark:border-[#252B38]">
                <ResilientImage
                  src="/src/assets/images/civil_pipeline_trench_1795703963855.jpg"
                  alt="Civil contracting trench and underground pipeline installation support"
                  fallbackTitle={t.services.civilHeading}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {CIVIL_SERVICES.map((service) => {
                const localized = t.services.items[service.id];
                return (
                  <ServiceCard
                    key={service.id}
                    service={service}
                    title={localized?.title || service.title}
                    description={localized?.description || service.description}
                    keySpecialtyLabel={t.services.keySpecialty}
                    enquireLabel={t.services.enquireNow}
                    onEnquire={() =>
                      onEnquireService(service.title, service.enquiryTarget)
                    }
                  />
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
