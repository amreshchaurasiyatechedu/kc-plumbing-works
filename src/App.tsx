import { useEffect, useState } from 'react';
import { LanguageProvider } from './context/LanguageContext';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { BuildingContractsSection } from './components/BuildingContractsSection';
import { CoreCuttingSection } from './components/CoreCuttingSection';
import { WorkflowSection } from './components/WorkflowSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { ReviewsSection } from './components/ReviewsSection';
import { FaqSection } from './components/FaqSection';
import { GallerySection } from './components/GallerySection';
import { ServiceAreasMapSection } from './components/ServiceAreasMapSection';
import {
  ContactEnquirySection,
  type EnquiryTab,
} from './components/ContactEnquirySection';
import { FloatingActions } from './components/FloatingActions';
import { Footer } from './components/Footer';

export default function App() {
  const [enquiryTab, setEnquiryTab] = useState<EnquiryTab>('general');
  const [preselectedService, setPreselectedService] = useState<string>(
    'All Types of Plumbing Work'
  );
  const [enquiryOrigin, setEnquiryOrigin] = useState<string>(
    'Direct Contact Section'
  );
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    const onQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => {
      window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
    };
  }, []);

  const scrollToContact = (
    tab: EnquiryTab,
    serviceTitle?: string,
    originLabel?: string
  ) => {
    setEnquiryTab(tab);
    if (serviceTitle) {
      setPreselectedService(serviceTitle);
    }
    if (originLabel) {
      setEnquiryOrigin(originLabel);
    }
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <ThemeProvider>
      <LanguageProvider>
        <div className="min-h-screen flex flex-col bg-[#F9FAFC] dark:bg-[#0C0E13] text-[#121418] dark:text-[#F4F6FA] transition-colors duration-200">
          {mapsQuotaExceeded && (
            <div className="bg-amber-50 dark:bg-amber-950/90 border-b border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-100 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
              <span>
                Google Maps Platform quota reached. If you are the app owner, visit{' '}
                <a
                  href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline font-semibold text-amber-950 dark:text-amber-200 hover:text-amber-800 dark:hover:text-white"
                >
                  maps developer site
                </a>{' '}
                for instructions to update your account.
              </span>
            </div>
          )}

          <Navbar
            onQuoteClick={() =>
              scrollToContact('general', undefined, 'Navbar Quote Button')
            }
          />

          <main className="flex-1">
            <Hero
              onGetQuotation={() =>
                scrollToContact('general', undefined, 'Hero Quotation CTA')
              }
            />
            <AboutSection />
            <ServicesSection
              onEnquireService={(serviceTitle, target) =>
                scrollToContact(
                  target,
                  serviceTitle,
                  `Service Card: ${serviceTitle}`
                )
              }
            />
            <BuildingContractsSection
              onProjectQuote={() =>
                scrollToContact(
                  'project',
                  undefined,
                  'Building Contracts Section'
                )
              }
            />
            <CoreCuttingSection
              onEnquireCoreCutting={() =>
                scrollToContact(
                  'general',
                  'Core Cutting Services',
                  'Core Cutting Special Section'
                )
              }
            />
            <WorkflowSection
              onStartConsultation={() =>
                scrollToContact('general', undefined, 'Our Workflow Section')
              }
            />
            <WhyChooseSection />
            <ReviewsSection />
            <FaqSection
              onContactClick={() =>
                scrollToContact('general', undefined, 'FAQ Section')
              }
            />
            <GallerySection
              onRequestReferences={() =>
                scrollToContact(
                  'project',
                  'Complete Building Plumbing Contracts',
                  'Gallery Project References'
                )
              }
            />
            <ServiceAreasMapSection />
            <ContactEnquirySection
              activeTab={enquiryTab}
              onTabChange={setEnquiryTab}
              preselectedService={preselectedService}
              enquiryOrigin={enquiryOrigin}
            />
          </main>

          <Footer />
          <FloatingActions />
        </div>
      </LanguageProvider>
    </ThemeProvider>
  );
}
