import { Phone, MessageCircle, MapPin } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { BUSINESS_INFO } from '../data/siteData';

export function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#090B0F] text-[#C4CBD8] border-t border-[#D4AF63]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#232936]">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <p className="font-display text-lg font-bold text-[#F9FAFC] tracking-tight">
              {BUSINESS_INFO.name}
            </p>
            <p className="mt-2 text-sm text-[#9CA6B8] max-w-sm leading-relaxed">
              {t.footer.description}
            </p>
            <p className="mt-3 text-xs font-semibold text-[#E2C275]">
              {t.hero.tagline}
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h4 className="font-display text-sm font-bold text-[#F9FAFC] mb-3">
              {t.footer.navTitle}
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#home" className="hover:text-[#E2C275] transition-colors">
                  {t.nav.home}
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#E2C275] transition-colors">
                  {t.nav.about}
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#E2C275] transition-colors">
                  {t.nav.services}
                </a>
              </li>
              <li>
                <a
                  href="#building-contracts"
                  className="hover:text-[#E2C275] transition-colors"
                >
                  {t.nav.buildingContracts}
                </a>
              </li>
              <li>
                <a
                  href="#core-cutting"
                  className="hover:text-[#E2C275] transition-colors"
                >
                  {t.nav.coreCutting}
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#E2C275] transition-colors">
                  {t.nav.gallery}
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-[#E2C275] transition-colors">
                  {t.nav.reviews}
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#E2C275] transition-colors">
                  {t.nav.contact}
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Summary */}
          <div className="md:col-span-4">
            <h4 className="font-display text-sm font-bold text-[#F9FAFC] mb-3">
              {t.footer.officeTitle}
            </h4>
            <ul className="space-y-3 text-sm text-[#9CA6B8]">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#E2C275] shrink-0 mt-0.5" />
                <span>{t.contact.info.addressValue}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#E2C275] shrink-0" />
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="font-mono tabular-nums text-[#F9FAFC] hover:text-[#E2C275] transition-colors"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <a
                  href={BUSINESS_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F9FAFC] transition-colors"
                >
                  {t.footer.whatsappSupport}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#7D8799]">
          <p>
            &copy; {year} {BUSINESS_INFO.name}. {t.footer.rights}
          </p>
          <p>{t.footer.region}</p>
        </div>
      </div>
    </footer>
  );
}
