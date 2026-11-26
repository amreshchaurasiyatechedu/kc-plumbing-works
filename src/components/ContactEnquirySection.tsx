import { useEffect, useState, type FormEvent } from 'react';
import {
  Phone,
  MessageCircle,
  Navigation,
  MapPin,
  Clock,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ExternalLink,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  BUSINESS_INFO,
  CIVIL_SERVICES,
  PLUMBING_SERVICES,
  PROJECT_SERVICE_OPTIONS,
} from '../data/siteData';
import {
  buildGeneralEnquiryWhatsAppUrl,
  buildProjectEnquiryWhatsAppUrl,
  triggerWhatsAppChat,
} from '../utils/whatsappHelper';

export type EnquiryTab = 'general' | 'project';

interface ContactEnquirySectionProps {
  activeTab: EnquiryTab;
  onTabChange: (tab: EnquiryTab) => void;
  preselectedService: string;
  enquiryOrigin?: string;
}

interface SubmissionSuccess {
  referenceId: string;
  message: string;
  whatsappUrl: string;
  originLabel: string;
}

const ALL_SERVICES = [...PLUMBING_SERVICES, ...CIVIL_SERVICES];
const ALL_SERVICE_TITLES = ALL_SERVICES.map((s) => s.title);

const PROJECT_TYPES = [
  'Residential Building',
  'Commercial Building',
  'Apartment Building',
  'Multi-Storey Building',
  'Bungalow / Villa',
  'Other Building Project',
];

function validatePhone(value: string): boolean {
  const digits = value.replace(/[\s\-()+]/g, '');
  return /^\d{10,13}$/.test(digits);
}

export function ContactEnquirySection({
  activeTab,
  onTabChange,
  preselectedService,
  enquiryOrigin,
}: ContactEnquirySectionProps) {
  const { t } = useLanguage();

  const [autoOpenWhatsApp, setAutoOpenWhatsApp] = useState(true);

  // General Service Enquiry State
  const [customerName, setCustomerName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [serviceRequired, setServiceRequired] = useState(
    preselectedService || ALL_SERVICE_TITLES[0]
  );
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [generalLoading, setGeneralLoading] = useState(false);
  const [generalError, setGeneralError] = useState('');
  const [generalSuccess, setGeneralSuccess] = useState<SubmissionSuccess | null>(
    null
  );

  // Building & Civil Project Enquiry State
  const [contactName, setContactName] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  const [projectLocation, setProjectLocation] = useState('');
  const [projectType, setProjectType] = useState(PROJECT_TYPES[0]);
  const [numberOfFloors, setNumberOfFloors] = useState('');
  const [requiredServices, setRequiredServices] = useState<string[]>([
    PROJECT_SERVICE_OPTIONS[0],
  ]);
  const [constructionStage, setConstructionStage] = useState<
    'New Construction' | 'Renovation'
  >('New Construction');
  const [projectDescription, setProjectDescription] = useState('');
  const [projectLoading, setProjectLoading] = useState(false);
  const [projectError, setProjectError] = useState('');
  const [projectSuccess, setProjectSuccess] = useState<SubmissionSuccess | null>(
    null
  );

  useEffect(() => {
    if (preselectedService && ALL_SERVICE_TITLES.includes(preselectedService)) {
      setServiceRequired(preselectedService);
      setGeneralSuccess(null);
    }
  }, [preselectedService]);

  const toggleProjectService = (service: string) => {
    setRequiredServices((prev) =>
      prev.includes(service)
        ? prev.filter((item) => item !== service)
        : [...prev, service]
    );
  };

  const handleGeneralSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setGeneralError('');
    setGeneralSuccess(null);

    if (customerName.trim().length < 2) {
      setGeneralError(t.contact.general.errName);
      return;
    }
    if (!validatePhone(mobileNumber)) {
      setGeneralError(t.contact.general.errPhone);
      return;
    }
    if (location.trim().length < 2) {
      setGeneralError(t.contact.general.errLocation);
      return;
    }
    if (description.trim().length < 5) {
      setGeneralError(t.contact.general.errDesc);
      return;
    }

    setGeneralLoading(true);
    try {
      const response = await fetch('/api/enquiries/general', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: customerName.trim(),
          mobileNumber: mobileNumber.trim(),
          serviceRequired,
          location: location.trim(),
          description: description.trim(),
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        setGeneralError(data?.error || t.contact.general.errNetwork);
        return;
      }

      const originLabel = enquiryOrigin || 'General Service Enquiry Form';
      const whatsappUrl = buildGeneralEnquiryWhatsAppUrl({
        referenceId: data.referenceId,
        customerName: customerName.trim(),
        mobileNumber: mobileNumber.trim(),
        serviceRequired,
        location: location.trim(),
        description: description.trim(),
        originSection: originLabel,
      });

      setGeneralSuccess({
        referenceId: data.referenceId,
        message: data.message,
        whatsappUrl,
        originLabel,
      });

      if (autoOpenWhatsApp) {
        triggerWhatsAppChat(whatsappUrl);
      }

      setCustomerName('');
      setMobileNumber('');
      setLocation('');
      setDescription('');
    } catch {
      setGeneralError(t.contact.general.errNetwork);
    } finally {
      setGeneralLoading(false);
    }
  };

  const handleProjectSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setProjectError('');
    setProjectSuccess(null);

    if (contactName.trim().length < 2) {
      setProjectError(t.contact.project.errName);
      return;
    }
    if (!validatePhone(contactNumber)) {
      setProjectError(t.contact.project.errPhone);
      return;
    }
    if (projectLocation.trim().length < 2) {
      setProjectError(t.contact.project.errLocation);
      return;
    }
    if (!numberOfFloors.trim()) {
      setProjectError(t.contact.project.errFloors);
      return;
    }
    if (requiredServices.length === 0) {
      setProjectError(t.contact.project.errServices);
      return;
    }
    if (projectDescription.trim().length < 5) {
      setProjectError(t.contact.project.errDesc);
      return;
    }

    setProjectLoading(true);
    try {
      const response = await fetch('/api/enquiries/project', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contactName: contactName.trim(),
          contactNumber: contactNumber.trim(),
          projectLocation: projectLocation.trim(),
          projectType,
          numberOfFloors: numberOfFloors.trim(),
          requiredServices,
          constructionStage,
          projectDescription: projectDescription.trim(),
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        setProjectError(data?.error || t.contact.project.errNetwork);
        return;
      }

      const originLabel = enquiryOrigin || 'Building & Civil Project Form';
      const whatsappUrl = buildProjectEnquiryWhatsAppUrl({
        referenceId: data.referenceId,
        contactName: contactName.trim(),
        contactNumber: contactNumber.trim(),
        projectLocation: projectLocation.trim(),
        projectType,
        numberOfFloors: numberOfFloors.trim(),
        constructionStage,
        requiredServices,
        projectDescription: projectDescription.trim(),
        originSection: originLabel,
      });

      setProjectSuccess({
        referenceId: data.referenceId,
        message: data.message,
        whatsappUrl,
        originLabel,
      });

      if (autoOpenWhatsApp) {
        triggerWhatsAppChat(whatsappUrl);
      }

      setContactName('');
      setContactNumber('');
      setProjectLocation('');
      setNumberOfFloors('');
      setProjectDescription('');
    } catch {
      setProjectError(t.contact.project.errNetwork);
    } finally {
      setProjectLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-16 lg:py-24 bg-[#F4F6FA] dark:bg-[#12161E] border-b border-slate-200/90 dark:border-[#232936]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold tracking-wide text-[#85611D] dark:text-[#E2C275] mb-3">
            {t.contact.kicker}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#121418] dark:text-[#F4F6FA] text-balance">
            {t.contact.heading}
          </h2>
          <p className="mt-3 text-base text-[#424854] dark:text-[#C4CBD8] leading-relaxed">
            {t.contact.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Forms Column */}
          <div className="lg:col-span-7 bg-white dark:bg-[#161B24] border border-slate-200/90 dark:border-[#252B38] rounded-xl p-6 sm:p-8 shadow-sm">
            {/* Enquiry Form Switcher */}
            <div
              role="tablist"
              aria-label="Select enquiry form"
              className="grid grid-cols-1 sm:grid-cols-2 gap-2 p-1.5 bg-[#EEF1F6] dark:bg-[#10141C] border border-slate-200/80 dark:border-[#232936] rounded-xl mb-7"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'general'}
                onClick={() => onTabChange('general')}
                className={`px-4 py-2.5 text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                  activeTab === 'general'
                    ? 'bg-[#0A1931] dark:bg-[#1D4ED8] text-white shadow-sm'
                    : 'text-[#424854] dark:text-[#9CA6B8] hover:text-[#0A1931] dark:hover:text-white'
                }`}
              >
                {t.contact.tabGeneral}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'project'}
                onClick={() => onTabChange('project')}
                className={`px-4 py-2.5 text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                  activeTab === 'project'
                    ? 'bg-[#0A1931] dark:bg-[#1D4ED8] text-white shadow-sm'
                    : 'text-[#424854] dark:text-[#9CA6B8] hover:text-[#0A1931] dark:hover:text-white'
                }`}
              >
                {t.contact.tabProject}
              </button>
            </div>

            {activeTab === 'general' ? (
              <form onSubmit={handleGeneralSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="general-name"
                      className="block text-sm font-semibold text-[#1D222B] dark:text-[#E2E8F0] mb-1.5"
                    >
                      {t.contact.general.nameLabel}
                    </label>
                    <input
                      id="general-name"
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder={t.contact.general.namePlaceholder}
                      className="w-full px-3.5 py-2.5 text-sm text-[#121418] dark:text-[#F4F6FA] bg-[#F9FAFC] dark:bg-[#10141C] border border-slate-300 dark:border-[#2D3545] rounded-lg placeholder:text-slate-400 dark:placeholder:text-[#6B768A] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] dark:focus:ring-[#D4AF63] focus:border-[#1D4ED8] dark:focus:border-[#D4AF63]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="general-mobile"
                      className="block text-sm font-semibold text-[#1D222B] dark:text-[#E2E8F0] mb-1.5"
                    >
                      {t.contact.general.mobileLabel}
                    </label>
                    <input
                      id="general-mobile"
                      type="tel"
                      required
                      value={mobileNumber}
                      onChange={(e) => setMobileNumber(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums text-[#121418] dark:text-[#F4F6FA] bg-[#F9FAFC] dark:bg-[#10141C] border border-slate-300 dark:border-[#2D3545] rounded-lg placeholder:text-slate-400 dark:placeholder:text-[#6B768A] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] dark:focus:ring-[#D4AF63] focus:border-[#1D4ED8] dark:focus:border-[#D4AF63]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="general-service"
                      className="block text-sm font-semibold text-[#1D222B] dark:text-[#E2E8F0] mb-1.5"
                    >
                      {t.contact.general.serviceLabel}
                    </label>
                    <select
                      id="general-service"
                      value={serviceRequired}
                      onChange={(e) => setServiceRequired(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm text-[#121418] dark:text-[#F4F6FA] bg-[#F9FAFC] dark:bg-[#10141C] border border-slate-300 dark:border-[#2D3545] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] dark:focus:ring-[#D4AF63] focus:border-[#1D4ED8] dark:focus:border-[#D4AF63]"
                    >
                      {ALL_SERVICES.map((service) => (
                        <option key={service.id} value={service.title}>
                          {t.services.items[service.id]?.title || service.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="general-location"
                      className="block text-sm font-semibold text-[#1D222B] dark:text-[#E2E8F0] mb-1.5"
                    >
                      {t.contact.general.locationLabel}
                    </label>
                    <input
                      id="general-location"
                      type="text"
                      required
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder={t.contact.general.locationPlaceholder}
                      className="w-full px-3.5 py-2.5 text-sm text-[#121418] dark:text-[#F4F6FA] bg-[#F9FAFC] dark:bg-[#10141C] border border-slate-300 dark:border-[#2D3545] rounded-lg placeholder:text-slate-400 dark:placeholder:text-[#6B768A] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] dark:focus:ring-[#D4AF63] focus:border-[#1D4ED8] dark:focus:border-[#D4AF63]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="general-description"
                    className="block text-sm font-semibold text-[#1D222B] dark:text-[#E2E8F0] mb-1.5"
                  >
                    {t.contact.general.descLabel}
                  </label>
                  <textarea
                    id="general-description"
                    rows={4}
                    required
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder={t.contact.general.descPlaceholder}
                    className="w-full px-3.5 py-2.5 text-sm text-[#121418] dark:text-[#F4F6FA] bg-[#F9FAFC] dark:bg-[#10141C] border border-slate-300 dark:border-[#2D3545] rounded-lg placeholder:text-slate-400 dark:placeholder:text-[#6B768A] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] dark:focus:ring-[#D4AF63] focus:border-[#1D4ED8] dark:focus:border-[#D4AF63]"
                  />
                </div>

                {/* Direct WhatsApp Helper Toggle */}
                <label className="flex items-start gap-2.5 p-3.5 rounded-lg bg-[#F9FAFC] dark:bg-[#10141C] border border-slate-200/90 dark:border-[#252B38] text-xs sm:text-sm text-[#424854] dark:text-[#C4CBD8] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={autoOpenWhatsApp}
                    onChange={(e) => setAutoOpenWhatsApp(e.target.checked)}
                    className="w-4 h-4 mt-0.5 accent-[#1D4ED8] dark:accent-[#D4AF63] rounded shrink-0"
                  />
                  <span>{t.contact.autoOpenWhatsApp}</span>
                </label>

                {generalError && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 p-3.5 rounded-lg bg-red-50 dark:bg-red-950/60 border border-red-200 dark:border-red-800 text-sm text-red-800 dark:text-red-200"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{generalError}</span>
                  </div>
                )}

                {generalSuccess && (
                  <div
                    role="status"
                    className="p-4 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-sm text-emerald-950 dark:text-emerald-100 space-y-3"
                  >
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-5 h-5 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold">{generalSuccess.message}</p>
                        <p className="text-xs text-emerald-800 dark:text-emerald-300 mt-1">
                          {t.contact.whatsappReadyNote}{' '}
                          <span className="font-mono font-semibold tabular-nums">
                            {generalSuccess.referenceId}
                          </span>{' '}
                          ({generalSuccess.originLabel})
                        </p>
                      </div>
                    </div>
                    <a
                      href={generalSuccess.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-600 rounded-lg transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>{t.contact.openWhatsAppNow}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={generalLoading}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-sm sm:text-base font-semibold text-white bg-gradient-to-r from-[#1E3A8A] to-[#1D4ED8] hover:from-[#1D4ED8] hover:to-[#2563EB] disabled:opacity-60 shadow-sm shadow-[#1D4ED8]/20 rounded-lg transition-all cursor-pointer"
                >
                  {generalLoading && <Loader2 className="w-4 h-4 animate-spin" />}
                  <span>
                    {generalLoading
                      ? t.contact.general.submitting
                      : t.contact.general.submit}
                  </span>
                </button>
              </form>
            ) : (
              <form onSubmit={handleProjectSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="project-name"
                      className="block text-sm font-semibold text-[#1D222B] dark:text-[#E2E8F0] mb-1.5"
                    >
                      {t.contact.project.nameLabel}
                    </label>
                    <input
                      id="project-name"
                      type="text"
                      required
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder={t.contact.project.namePlaceholder}
                      className="w-full px-3.5 py-2.5 text-sm text-[#121418] dark:text-[#F4F6FA] bg-[#F9FAFC] dark:bg-[#10141C] border border-slate-300 dark:border-[#2D3545] rounded-lg placeholder:text-slate-400 dark:placeholder:text-[#6B768A] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] dark:focus:ring-[#D4AF63] focus:border-[#1D4ED8] dark:focus:border-[#D4AF63]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="project-contact"
                      className="block text-sm font-semibold text-[#1D222B] dark:text-[#E2E8F0] mb-1.5"
                    >
                      {t.contact.project.contactLabel}
                    </label>
                    <input
                      id="project-contact"
                      type="tel"
                      required
                      value={contactNumber}
                      onChange={(e) => setContactNumber(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums text-[#121418] dark:text-[#F4F6FA] bg-[#F9FAFC] dark:bg-[#10141C] border border-slate-300 dark:border-[#2D3545] rounded-lg placeholder:text-slate-400 dark:placeholder:text-[#6B768A] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] dark:focus:ring-[#D4AF63] focus:border-[#1D4ED8] dark:focus:border-[#D4AF63]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div className="sm:col-span-1">
                    <label
                      htmlFor="project-location"
                      className="block text-sm font-semibold text-[#1D222B] dark:text-[#E2E8F0] mb-1.5"
                    >
                      {t.contact.project.locationLabel}
                    </label>
                    <input
                      id="project-location"
                      type="text"
                      required
                      value={projectLocation}
                      onChange={(e) => setProjectLocation(e.target.value)}
                      placeholder={t.contact.project.locationPlaceholder}
                      className="w-full px-3.5 py-2.5 text-sm text-[#121418] dark:text-[#F4F6FA] bg-[#F9FAFC] dark:bg-[#10141C] border border-slate-300 dark:border-[#2D3545] rounded-lg placeholder:text-slate-400 dark:placeholder:text-[#6B768A] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] dark:focus:ring-[#D4AF63] focus:border-[#1D4ED8] dark:focus:border-[#D4AF63]"
                    />
                  </div>

                  <div className="sm:col-span-1">
                    <label
                      htmlFor="project-type"
                      className="block text-sm font-semibold text-[#1D222B] dark:text-[#E2E8F0] mb-1.5"
                    >
                      {t.contact.project.typeLabel}
                    </label>
                    <select
                      id="project-type"
                      value={projectType}
                      onChange={(e) => setProjectType(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm text-[#121418] dark:text-[#F4F6FA] bg-[#F9FAFC] dark:bg-[#10141C] border border-slate-300 dark:border-[#2D3545] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] dark:focus:ring-[#D4AF63] focus:border-[#1D4ED8] dark:focus:border-[#D4AF63]"
                    >
                      {PROJECT_TYPES.map((type, idx) => (
                        <option key={type} value={type}>
                          {t.contact.project.projectTypes[idx] || type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-1">
                    <label
                      htmlFor="project-floors"
                      className="block text-sm font-semibold text-[#1D222B] dark:text-[#E2E8F0] mb-1.5"
                    >
                      {t.contact.project.floorsLabel}
                    </label>
                    <input
                      id="project-floors"
                      type="text"
                      required
                      value={numberOfFloors}
                      onChange={(e) => setNumberOfFloors(e.target.value)}
                      placeholder={t.contact.project.floorsPlaceholder}
                      className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums text-[#121418] dark:text-[#F4F6FA] bg-[#F9FAFC] dark:bg-[#10141C] border border-slate-300 dark:border-[#2D3545] rounded-lg placeholder:text-slate-400 dark:placeholder:text-[#6B768A] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] dark:focus:ring-[#D4AF63] focus:border-[#1D4ED8] dark:focus:border-[#D4AF63]"
                    />
                  </div>
                </div>

                {/* New Construction or Renovation */}
                <div>
                  <span className="block text-sm font-semibold text-[#1D222B] dark:text-[#E2E8F0] mb-2">
                    {t.contact.project.stageLabel}
                  </span>
                  <div className="inline-flex gap-2 p-1 bg-[#EEF1F6] dark:bg-[#10141C] border border-slate-200/80 dark:border-[#232936] rounded-lg">
                    {(
                      [
                        { value: 'New Construction', label: t.contact.project.stageNew },
                        { value: 'Renovation', label: t.contact.project.stageRenovation },
                      ] as const
                    ).map((stage) => (
                      <button
                        key={stage.value}
                        type="button"
                        onClick={() => setConstructionStage(stage.value)}
                        className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors cursor-pointer ${
                          constructionStage === stage.value
                            ? 'bg-[#0A1931] dark:bg-[#1D4ED8] text-white shadow-xs'
                            : 'text-[#424854] dark:text-[#9CA6B8] hover:text-[#0A1931] dark:hover:text-white'
                        }`}
                      >
                        {stage.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Required Services Checkboxes */}
                <div>
                  <span className="block text-sm font-semibold text-[#1D222B] dark:text-[#E2E8F0] mb-2">
                    {t.contact.project.servicesLabel}
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {PROJECT_SERVICE_OPTIONS.map((service, idx) => {
                      const checked = requiredServices.includes(service);
                      const label =
                        t.contact.project.serviceOptions[idx] || service;
                      return (
                        <label
                          key={service}
                          className={`flex items-center gap-2.5 p-2.5 rounded-lg border text-sm cursor-pointer transition-colors ${
                            checked
                              ? 'bg-[#FBF7EC] dark:bg-[#1E1A11] border-[#D4AF63]/75 dark:border-[#D4AF63]/55 text-[#0A1931] dark:text-[#F4F6FA] font-medium'
                              : 'bg-[#F9FAFC] dark:bg-[#10141C] border-slate-200 dark:border-[#252B38] text-[#424854] dark:text-[#C4CBD8] hover:bg-slate-100 dark:hover:bg-[#181E29]'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleProjectService(service)}
                            className="w-4 h-4 accent-[#1D4ED8] dark:accent-[#D4AF63] rounded"
                          />
                          <span>{label}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="project-description"
                    className="block text-sm font-semibold text-[#1D222B] dark:text-[#E2E8F0] mb-1.5"
                  >
                    {t.contact.project.descLabel}
                  </label>
                  <textarea
                    id="project-description"
                    rows={4}
                    required
                    value={projectDescription}
                    onChange={(e) => setProjectDescription(e.target.value)}
                    placeholder={t.contact.project.descPlaceholder}
                    className="w-full px-3.5 py-2.5 text-sm text-[#121418] dark:text-[#F4F6FA] bg-[#F9FAFC] dark:bg-[#10141C] border border-slate-300 dark:border-[#2D3545] rounded-lg placeholder:text-slate-400 dark:placeholder:text-[#6B768A] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] dark:focus:ring-[#D4AF63] focus:border-[#1D4ED8] dark:focus:border-[#D4AF63]"
                  />
                </div>

                {/* Direct WhatsApp Helper Toggle */}
                <label className="flex items-start gap-2.5 p-3.5 rounded-lg bg-[#F9FAFC] dark:bg-[#10141C] border border-slate-200/90 dark:border-[#252B38] text-xs sm:text-sm text-[#424854] dark:text-[#C4CBD8] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={autoOpenWhatsApp}
                    onChange={(e) => setAutoOpenWhatsApp(e.target.checked)}
                    className="w-4 h-4 mt-0.5 accent-[#1D4ED8] dark:accent-[#D4AF63] rounded shrink-0"
                  />
                  <span>{t.contact.autoOpenWhatsApp}</span>
                </label>

                {projectError && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 p-3.5 rounded-lg bg-red-50 dark:bg-red-950/60 border border-red-200 dark:border-red-800 text-sm text-red-800 dark:text-red-200"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{projectError}</span>
                  </div>
                )}

                {projectSuccess && (
                  <div
                    role="status"
                    className="p-4 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-sm text-emerald-950 dark:text-emerald-100 space-y-3"
                  >
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-5 h-5 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold">{projectSuccess.message}</p>
                        <p className="text-xs text-emerald-800 dark:text-emerald-300 mt-1">
                          {t.contact.whatsappReadyNote}{' '}
                          <span className="font-mono font-semibold tabular-nums">
                            {projectSuccess.referenceId}
                          </span>{' '}
                          ({projectSuccess.originLabel})
                        </p>
                      </div>
                    </div>
                    <a
                      href={projectSuccess.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-600 rounded-lg transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>{t.contact.openWhatsAppNow}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={projectLoading}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-sm sm:text-base font-semibold text-white bg-gradient-to-r from-[#1E3A8A] to-[#1D4ED8] hover:from-[#1D4ED8] hover:to-[#2563EB] disabled:opacity-60 shadow-sm shadow-[#1D4ED8]/20 rounded-lg transition-all cursor-pointer"
                >
                  {projectLoading && <Loader2 className="w-4 h-4 animate-spin" />}
                  <span>
                    {projectLoading
                      ? t.contact.project.submitting
                      : t.contact.project.submit}
                  </span>
                </button>
              </form>
            )}
          </div>

          {/* Right Contact Information Column */}
          <aside className="lg:col-span-5 space-y-6">
            <div className="bg-gradient-to-br from-[#0A1931] via-[#0D203F] to-[#122952] dark:from-[#0E131D] dark:to-[#151D2B] text-[#F9FAFC] rounded-xl p-6 sm:p-8 border border-[#D4AF63]/30 shadow-xl">
              <p className="text-xs font-semibold text-[#E2C275] mb-2">
                {t.contact.info.kicker}
              </p>
              <h3 className="font-display text-2xl font-bold text-[#F9FAFC]">
                {BUSINESS_INFO.name}
              </h3>
              <p className="mt-1.5 text-sm text-[#C9D2E3]">
                {t.contact.info.description}
              </p>

              <dl className="mt-7 space-y-5 border-t border-[#D4AF63]/20 pt-6">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#E2C275] shrink-0 mt-0.5" />
                  <div>
                    <dt className="text-xs font-semibold text-[#9FB0CB]">
                      {t.contact.info.addressLabel}
                    </dt>
                    <dd className="text-sm sm:text-base text-[#F9FAFC] mt-0.5 leading-relaxed">
                      {t.contact.info.addressValue}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-[#E2C275] shrink-0 mt-0.5" />
                  <div>
                    <dt className="text-xs font-semibold text-[#9FB0CB]">
                      {t.contact.info.phoneLabel}
                    </dt>
                    <dd className="mt-0.5">
                      <a
                        href={BUSINESS_INFO.phoneHref}
                        className="font-mono text-lg font-semibold tabular-nums text-[#F9FAFC] hover:text-[#E2C275] transition-colors"
                      >
                        {BUSINESS_INFO.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="w-5 h-5 text-[#E2C275] shrink-0 mt-0.5" />
                  <div>
                    <dt className="text-xs font-semibold text-[#9FB0CB]">
                      {t.contact.info.hoursLabel}
                    </dt>
                    <dd className="text-sm sm:text-base font-semibold text-[#F9FAFC] mt-0.5">
                      {t.contact.info.hoursValue}
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3 gap-3">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-bold text-[#0A1931] bg-gradient-to-r from-[#E6C77E] to-[#D4AF63] hover:from-[#EED394] hover:to-[#DFBF78] rounded-lg transition-all whitespace-nowrap shadow-sm"
                >
                  <Phone className="w-4 h-4" />
                  <span>{t.contact.info.callNow}</span>
                </a>

                <a
                  href={BUSINESS_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-600 rounded-lg transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{t.contact.info.whatsapp}</span>
                </a>

                <a
                  href={BUSINESS_INFO.googleDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#2563EB] rounded-lg transition-colors whitespace-nowrap"
                >
                  <Navigation className="w-4 h-4" />
                  <span>{t.contact.info.directions}</span>
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
