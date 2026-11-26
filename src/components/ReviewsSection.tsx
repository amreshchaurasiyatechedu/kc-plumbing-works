import { ExternalLink, Quote, Star } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { BUSINESS_INFO, GOOGLE_REVIEWS } from '../data/siteData';

export function ReviewsSection() {
  const { t } = useLanguage();

  return (
    <section
      id="reviews"
      className="py-16 lg:py-24 bg-[#F4F6FA] dark:bg-[#12161E] border-b border-slate-200/90 dark:border-[#232936]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#85611D] dark:text-[#E2C275] mb-3">
              {t.reviews.kicker}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#121418] dark:text-[#F4F6FA] text-balance">
              {t.reviews.heading}
            </h2>
            <p className="mt-2 text-base text-[#424854] dark:text-[#C4CBD8]">
              {t.reviews.subtitle}
            </p>
          </div>

          {/* Supplied Google Rating Summary */}
          <div className="flex flex-wrap items-center gap-6 bg-white dark:bg-[#161B24] border border-[#D4AF63]/45 dark:border-[#D4AF63]/35 rounded-xl px-5 py-4 shadow-sm">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-2xl font-bold tabular-nums text-[#0A1931] dark:text-[#F4F6FA]">
                  {BUSINESS_INFO.googleRating}/5
                </span>
                <div
                  className="flex items-center gap-0.5 text-[#D4AF63]"
                  aria-label="5 out of 5 stars"
                >
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-[#D4AF63] text-[#D4AF63]"
                    />
                  ))}
                </div>
              </div>
              <p className="text-xs text-[#5F6775] dark:text-[#9CA6B8] mt-0.5 font-mono tabular-nums">
                {t.reviews.totalReviewsLabel}: {BUSINESS_INFO.totalReviews}
              </p>
            </div>

            <a
              href={BUSINESS_INFO.googleMapsSearchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-[#1E3A8A] to-[#1D4ED8] hover:from-[#1D4ED8] hover:to-[#2563EB] shadow-sm shadow-[#1D4ED8]/20 rounded-lg transition-all whitespace-nowrap shrink-0"
            >
              <span>{t.reviews.viewAllBtn}</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Supplied Customer Testimonials (kept verbatim per supplied business data) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {GOOGLE_REVIEWS.map((review) => (
            <article
              key={review.id}
              className="bg-white dark:bg-[#161B24] border border-slate-200/90 dark:border-[#252B38] hover:border-[#D4AF63]/60 dark:hover:border-[#D4AF63]/45 shadow-xs hover:shadow-md transition-all duration-200 rounded-xl p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div
                    className="flex items-center gap-1"
                    aria-label={`${review.rating} stars`}
                  >
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="w-4 h-4 fill-[#D4AF63] text-[#D4AF63]"
                      />
                    ))}
                  </div>
                  <Quote className="w-4 h-4 text-[#D4AF63]/60" />
                </div>

                <blockquote className="text-base text-[#1D222B] dark:text-[#F4F6FA] leading-relaxed font-medium">
                  &ldquo;{review.text}&rdquo;
                </blockquote>
              </div>

              <footer className="mt-6 pt-4 border-t border-slate-200/80 dark:border-[#232936] flex items-center justify-between text-xs">
                <span className="font-semibold text-[#0A1931] dark:text-[#F4F6FA] text-sm">
                  {review.author}
                </span>
                <span className="text-[#85611D] dark:text-[#E2C275] font-medium">
                  {t.reviews.googleReviewLabel}
                </span>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
