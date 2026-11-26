import { useState } from 'react';
import { Globe, Menu, Moon, Sun, X } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { BUSINESS_INFO } from '../data/siteData';

interface NavbarProps {
  onQuoteClick: () => void;
}

export function Navbar({ onQuoteClick }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { lang, setLang, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const { scrollYProgress } = useScroll();
  const prefersReducedMotion = useReducedMotion();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 320,
    damping: 36,
    restDelta: 0.001,
  });
  const scaleX = prefersReducedMotion ? scrollYProgress : smoothProgress;

  const navLinks = [
    { label: t.nav.home, href: '#home' },
    { label: t.nav.about, href: '#about' },
    { label: t.nav.services, href: '#services' },
    { label: t.nav.buildingContracts, href: '#building-contracts' },
    { label: t.nav.coreCutting, href: '#core-cutting' },
    { label: t.nav.gallery, href: '#gallery' },
    { label: t.nav.reviews, href: '#reviews' },
    { label: t.nav.contact, href: '#contact' },
  ];

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F9FAFC]/95 dark:bg-[#0C0E13]/95 backdrop-blur-md border-b border-slate-200/80 dark:border-[#232936] shadow-xs">
      {/* Scroll-linked page reading progress indicator */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-[3px] bg-slate-200/70 dark:bg-[#1B202B] overflow-hidden pointer-events-none"
      >
        <motion.div
          className="h-full bg-gradient-to-r from-[#1D4ED8] via-[#2563EB] to-[#D4AF63] origin-left"
          style={{ scaleX }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3 lg:gap-5">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#home"
          className="font-display text-sm sm:text-base xl:text-lg font-bold tracking-tight text-[#0A1931] dark:text-[#F4F6FA] hover:text-[#1D4ED8] dark:hover:text-[#E2C275] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] dark:focus-visible:ring-[#D4AF63] rounded"
        >
          {BUSINESS_INFO.name}
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-3 xl:gap-4.5 text-xs xl:text-[13px] font-medium text-[#424854] dark:text-[#C4CBD8]"
        >
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#1D4ED8] dark:hover:text-[#E2C275] transition-colors duration-150 border-b-2 border-transparent hover:border-[#D4AF63] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] dark:focus-visible:ring-[#D4AF63] rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language Switcher + Dark Mode Toggle + Primary Action + Mobile Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <div
            role="group"
            aria-label="Select language"
            className="inline-flex items-center p-0.5 bg-[#EEF1F6] dark:bg-[#161B24] border border-slate-200/90 dark:border-[#252B38] rounded-lg shrink-0"
          >
            <button
              type="button"
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
              className={`px-2 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'en'
                  ? 'bg-[#0A1931] dark:bg-[#1D4ED8] text-white shadow-xs'
                  : 'text-[#424854] dark:text-[#9CA6B8] hover:text-[#0A1931] dark:hover:text-white'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang('mr')}
              aria-pressed={lang === 'mr'}
              className={`px-2 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'mr'
                  ? 'bg-[#0A1931] dark:bg-[#1D4ED8] text-white shadow-xs'
                  : 'text-[#424854] dark:text-[#9CA6B8] hover:text-[#0A1931] dark:hover:text-white'
              }`}
            >
              मराठी
            </button>
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? t.nav.switchToLight : t.nav.switchToDark}
            title={theme === 'dark' ? t.nav.switchToLight : t.nav.switchToDark}
            aria-pressed={theme === 'dark'}
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200/90 dark:border-[#252B38] bg-[#EEF1F6] dark:bg-[#161B24] text-[#0A1931] dark:text-[#E2C275] hover:bg-slate-200/80 dark:hover:bg-[#1F2633] transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] dark:focus-visible:ring-[#D4AF63]"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-[#E2C275]" />
            ) : (
              <Moon className="w-4 h-4 text-[#0A1931]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onQuoteClick();
            }}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs xl:text-sm font-semibold text-white bg-gradient-to-r from-[#1E3A8A] to-[#1D4ED8] hover:from-[#1D4ED8] hover:to-[#2563EB] shadow-sm shadow-[#1D4ED8]/20 rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1D4ED8] dark:focus-visible:ring-offset-[#0C0E13]"
          >
            {t.nav.getQuote}
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200/90 dark:border-[#252B38] text-[#0A1931] dark:text-[#F4F6FA] hover:bg-[#EEF1F6] dark:hover:bg-[#161B24] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 dark:border-[#232936] bg-[#F9FAFC] dark:bg-[#0C0E13]">
          <nav
            aria-label="Mobile Navigation"
            className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1"
          >
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleLinkClick}
                className="px-3 py-2.5 text-sm font-medium text-[#2A303B] dark:text-[#E2E8F0] hover:text-[#1D4ED8] dark:hover:text-[#E2C275] hover:bg-white dark:hover:bg-[#141820] rounded-lg transition-colors"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-3 mt-2 border-t border-slate-200/80 dark:border-[#232936] flex items-center justify-between gap-3">
              <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#424854] dark:text-[#C4CBD8]">
                <Globe className="w-4 h-4 text-[#1D4ED8] dark:text-[#E2C275]" />
                <span>{lang === 'en' ? 'English' : 'मराठी'}</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onQuoteClick();
                }}
                className="flex-1 py-2.5 px-4 text-sm font-semibold text-white bg-gradient-to-r from-[#1E3A8A] to-[#1D4ED8] hover:from-[#1D4ED8] hover:to-[#2563EB] rounded-lg transition-all cursor-pointer"
              >
                {t.nav.getQuote}
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
