import {
  PhoneCall,
  ClipboardCheck,
  Wrench,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface WorkflowSectionProps {
  onStartConsultation: () => void;
}

const STEP_ICONS = [PhoneCall, ClipboardCheck, Wrench, CheckCircle2];

export function WorkflowSection({ onStartConsultation }: WorkflowSectionProps) {
  const { t } = useLanguage();

  return (
    <section
      id="workflow"
      className="py-16 lg:py-24 bg-[#F4F6FA] dark:bg-[#12161E] border-b border-slate-200/90 dark:border-[#232936]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#85611D] dark:text-[#E2C275] mb-3">
              {t.workflow.kicker}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#121418] dark:text-[#F4F6FA] text-balance">
              {t.workflow.heading}
            </h2>
            <p className="mt-3 text-base text-[#424854] dark:text-[#C4CBD8] leading-relaxed">
              {t.workflow.subtitle}
            </p>
          </div>
        </div>

        {/* Visual Step-by-Step Timeline Grid */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-11 left-[12%] right-[12%] h-px bg-gradient-to-r from-[#1D4ED8]/35 via-[#D4AF63]/70 to-[#1D4ED8]/35 z-0"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
            {t.workflow.steps.map((step, index) => {
              const Icon = STEP_ICONS[index] || CheckCircle2;
              return (
                <div
                  key={step.stepNumber}
                  className="bg-white dark:bg-[#161B24] border border-slate-200/90 dark:border-[#252B38] hover:border-[#D4AF63]/65 dark:hover:border-[#D4AF63]/50 shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 rounded-xl p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <div className="w-11 h-11 rounded-lg bg-[#0A1931] dark:bg-[#1D4ED8] text-[#E2C275] dark:text-white flex items-center justify-center shrink-0 shadow-xs">
                        <Icon className="w-5 h-5" strokeWidth={1.75} />
                      </div>
                      <span className="font-mono text-sm font-bold tabular-nums text-[#85611D] dark:text-[#E2C275]">
                        {step.stepNumber}
                      </span>
                    </div>

                    <p className="text-xs font-semibold text-[#1D4ED8] dark:text-[#60A5FA] mb-1">
                      {step.subtitle}
                    </p>
                    <h3 className="font-display text-lg font-bold text-[#121418] dark:text-[#F4F6FA] leading-snug">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#424854] dark:text-[#C4CBD8] leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-200/80 dark:border-[#232936] text-xs font-semibold text-[#0A1931] dark:text-[#EAD296]">
                    {step.outcome}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Action Bar */}
        <div className="mt-10 bg-white dark:bg-[#161B24] border border-slate-200/90 dark:border-[#252B38] rounded-xl p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm sm:text-base font-medium text-[#121418] dark:text-[#F4F6FA]">
            {t.workflow.ctaText}
          </p>
          <button
            type="button"
            onClick={onStartConsultation}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-[#1E3A8A] to-[#1D4ED8] hover:from-[#1D4ED8] hover:to-[#2563EB] shadow-sm shadow-[#1D4ED8]/20 rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] dark:focus-visible:ring-[#D4AF63]"
          >
            <span>{t.workflow.ctaButton}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
