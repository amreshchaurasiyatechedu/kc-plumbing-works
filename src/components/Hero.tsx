import { Phone, MessageCircle, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { BUSINESS_INFO, HERO_MEDIA } from '../data/siteData';
import { ResilientImage } from './ResilientImage';

interface HeroProps {
  onGetQuotation: () => void;
}

export function Hero({ onGetQuotation }: HeroProps) {
  const { t } = useLanguage();

  return (
    <section
      id="home"
      className="relative bg-[#0A1931] dark:bg-[#071122] text-[#F9FAFC] border-b border-[#182E54] overflow-hidden"
    >
      {/* Subtle Architectural Royal & Champagne Ambient Depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(37,99,235,0.22),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(212,175,99,0.10),transparent_52%)]"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-14 lg:pt-16 lg:pb-18">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Content Column */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <p className="text-xs sm:text-sm font-semibold text-[#E2C275] tracking-wide mb-4">
              {t.hero.kicker}
            </p>

            <h1
              className="font-display font-extrabold tracking-tight text-[#F9FAFC] leading-[1.12] text-balance"
              style={{ fontSize: 'clamp(2.15rem, 3.65vw, 3.4rem)' }}
            >
              {t.hero.heading}
            </h1>

            <p className="mt-5 text-base sm:text-lg text-[#C9D2E3] leading-relaxed max-w-xl">
              {t.hero.subtitle}
            </p>

            {/* Primary CTA & Direct Contact Links */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onGetQuotation}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-bold text-[#0A1931] bg-gradient-to-r from-[#E6C77E] via-[#D4AF63] to-[#C29B4B] hover:from-[#EED394] hover:to-[#D4AF63] rounded-lg shadow-lg shadow-[#D4AF63]/20 transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A1931] focus-visible:ring-[#E2C275]"
              >
                <span>{t.hero.getQuotation}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#1D4ED8] hover:bg-[#2563EB] border border-[#3B82F6]/40 rounded-lg shadow-md shadow-[#1D4ED8]/25 transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA]"
              >
                <Phone className="w-4 h-4 text-[#E2C275]" />
                <span>{t.hero.callNow}</span>
              </a>

              <a
                href={BUSINESS_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm sm:text-base font-medium text-white bg-white/10 hover:bg-white/15 border border-[#D4AF63]/35 rounded-lg transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2C275]"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" />
                <span>{t.hero.whatsappUs}</span>
              </a>
            </div>

            <p className="mt-6 text-xs sm:text-sm text-[#9FB0CB]">
              {t.hero.tagline}{' '}
              <span className="mx-1.5 text-[#D4AF63]/60" aria-hidden="true">
                ·
              </span>{' '}
              <span className="font-mono tabular-nums text-[#E2C275] font-medium">
                {BUSINESS_INFO.phoneDisplay}
              </span>
            </p>
          </motion.div>

          {/* Right Media Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex"
          >
            <div className="relative w-full aspect-[16/10] lg:aspect-auto lg:h-full min-h-[290px] rounded-xl overflow-hidden border border-[#D4AF63]/30 bg-[#060F20] shadow-2xl shadow-black/45">
              <ResilientImage
                src={HERO_MEDIA.imageUrl}
                alt={HERO_MEDIA.alt}
                loading="eager"
                fallbackTitle="KC PLUMBING WORKS — Plumbing & Civil Engineering"
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#060F20]/90 via-[#0A1931]/25 to-transparent"
              />
              <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-[#E2C275]">
                    {t.hero.mediaCaptionSub}
                  </p>
                  <p className="text-sm sm:text-base font-semibold text-[#F9FAFC] mt-0.5">
                    {t.hero.mediaCaptionTitle}
                  </p>
                </div>
                <span className="hidden sm:inline-block font-mono text-xs tabular-nums text-[#EAD296] whitespace-nowrap">
                  {t.hero.hoursTag}
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width Trust Highlights Strip below Hero Split */}
        <div className="mt-12 pt-8 border-t border-[#D4AF63]/20 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {t.hero.trustHighlights.map((item) => (
            <div key={item.label} className="flex flex-col">
              <span
                className={`text-lg sm:text-xl font-bold ${
                  item.mono
                    ? 'font-mono tabular-nums text-[#E2C275]'
                    : 'font-display text-[#F9FAFC]'
                }`}
              >
                {item.value}
              </span>
              <span className="mt-1 text-xs sm:text-sm text-[#B7C3D7]">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
