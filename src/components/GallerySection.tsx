import { useState } from 'react';
import { Camera } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  type GalleryCategory,
} from '../data/siteData';
import { ResilientImage } from './ResilientImage';

interface GallerySectionProps {
  onRequestReferences: () => void;
}

export function GallerySection({ onRequestReferences }: GallerySectionProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<GalleryCategory>('All');
  const { t } = useLanguage();

  const filteredItems =
    selectedCategory === 'All'
      ? GALLERY_ITEMS
      : selectedCategory === 'Completed Projects'
        ? GALLERY_ITEMS.filter((item) => !item.isRepresentativeShowcase)
        : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <section
      id="gallery"
      className="py-16 lg:py-24 bg-[#F4F6FA] dark:bg-[#12161E] border-b border-slate-200/90 dark:border-[#232936]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-8">
          <p className="text-xs font-semibold tracking-wide text-[#85611D] dark:text-[#E2C275] mb-3">
            {t.gallery.kicker}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#121418] dark:text-[#F4F6FA] text-balance">
            {t.gallery.heading}
          </h2>
          <p className="mt-3 text-base text-[#424854] dark:text-[#C4CBD8] leading-relaxed">
            {t.gallery.subtitle}
          </p>
        </div>

        {/* Category Filters */}
        <div
          role="tablist"
          aria-label="Filter gallery by work category"
          className="flex flex-wrap items-center gap-1.5 p-1.5 bg-slate-200/80 dark:bg-[#1B202B] border border-slate-300/60 dark:border-[#283040] rounded-xl mb-8"
        >
          {GALLERY_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#0A1931] dark:bg-[#1D4ED8] text-white shadow-sm font-semibold'
                    : 'text-[#424854] dark:text-[#C4CBD8] hover:text-[#0A1931] dark:hover:text-white'
                }`}
              >
                {t.gallery.categories[category] || category}
              </button>
            );
          })}
        </div>

        {/* Gallery Grid or Honest Empty State for Completed Projects */}
        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => {
              const title = t.gallery.items[item.id]?.title || item.title;
              const categoryLabel =
                t.gallery.categories[item.category] || item.category;

              return (
                <figure
                  key={item.id}
                  className="bg-white dark:bg-[#161B24] border border-slate-200/90 dark:border-[#252B38] hover:border-[#D4AF63]/60 dark:hover:border-[#D4AF63]/45 shadow-xs hover:shadow-md transition-all duration-200 rounded-xl overflow-hidden flex flex-col"
                >
                  <div className="aspect-[4/3] bg-[#EEF1F6] dark:bg-[#12161E] overflow-hidden">
                    <ResilientImage
                      src={item.imageUrl}
                      alt={item.alt}
                      fallbackTitle={title}
                      className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                    />
                  </div>
                  <figcaption className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-xs font-semibold text-[#85611D] dark:text-[#E2C275]">
                        {categoryLabel}
                      </p>
                      <h3 className="font-display text-base font-bold text-[#121418] dark:text-[#F4F6FA] mt-1">
                        {title}
                      </h3>
                    </div>
                    <p className="mt-3 pt-3 border-t border-slate-200/70 dark:border-[#232936] text-xs text-[#5F6775] dark:text-[#9CA6B8]">
                      {t.gallery.showcaseCaption}
                    </p>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        ) : (
          <div className="bg-white dark:bg-[#161B24] border border-slate-200/90 dark:border-[#252B38] rounded-xl p-8 sm:p-10 text-center max-w-2xl mx-auto shadow-sm">
            <div className="w-11 h-11 rounded-lg bg-[#0A1931] text-[#E2C275] flex items-center justify-center mx-auto mb-4 shadow-xs">
              <Camera className="w-5 h-5" />
            </div>
            <h3 className="font-display text-lg font-bold text-[#121418] dark:text-[#F4F6FA]">
              {t.gallery.emptyTitle}
            </h3>
            <p className="mt-2 text-sm text-[#424854] dark:text-[#C4CBD8] leading-relaxed">
              {t.gallery.emptyDesc}
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={onRequestReferences}
                className="px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-[#1E3A8A] to-[#1D4ED8] hover:from-[#1D4ED8] hover:to-[#2563EB] shadow-sm rounded-lg transition-all cursor-pointer"
              >
                {t.gallery.requestRefs}
              </button>
              <button
                type="button"
                onClick={() => setSelectedCategory('All')}
                className="px-5 py-2.5 text-sm font-medium text-[#121418] dark:text-[#E2E8F0] bg-[#EEF1F6] dark:bg-[#1E2430] hover:bg-slate-200 dark:hover:bg-[#283040] rounded-lg transition-colors cursor-pointer"
              >
                {t.gallery.viewShowcase}
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
