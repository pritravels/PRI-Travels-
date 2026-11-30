import React from 'react';
import { formatPrice } from '../data/travelData';
import { CurrencyCode, SearchFilters, TourCategory, TourPackage } from '../types/travel';
import { SafeImage } from './SafeImage';

interface ToursSectionProps {
  tours: TourPackage[];
  activeCategory: TourCategory;
  onCategoryChange: (cat: TourCategory) => void;
  currency: CurrencyCode;
  searchActive: boolean;
  searchFilters: SearchFilters;
  onClearSearch: () => void;
  onSelectTour: (tour: TourPackage) => void;
  savedTourIds: string[];
  onToggleSaveTour: (tourId: string) => void;
}

const CATEGORIES: TourCategory[] = [
  'All Expeditions',
  'Heritage & Culture',
  'Wildlife Safari',
  'Scenic Highlands',
];

function getBadgeStyle(variant: TourPackage['badgeVariant']): string {
  switch (variant) {
    case 'secondary':
      return 'bg-secondary text-on-secondary';
    case 'tertiary':
      return 'bg-tertiary-container text-surface-bright';
    case 'primary-dark':
      return 'bg-primary-container text-primary-fixed-dim';
    default:
      return 'bg-surface-container-highest text-on-surface';
  }
}

export const ToursSection: React.FC<ToursSectionProps> = ({
  tours,
  activeCategory,
  onCategoryChange,
  currency,
  searchActive,
  searchFilters,
  onClearSearch,
  onSelectTour,
  savedTourIds,
  onToggleSaveTour,
}) => {
  return (
    <section id="tours" className="w-full py-space-xl bg-surface">
      <div className="max-w-[1440px] mx-auto px-margin md:px-margin-tablet lg:px-margin-desktop">
        {/* Section Header with Filter Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 font-label-sm text-label-sm tracking-widest uppercase text-secondary font-bold mb-3">
              Curated Signature Expeditions
            </div>
            <h2 className="font-headline-lg text-headline-lg text-primary tracking-tight [text-wrap:balance]">
              Handcrafted Island Itineraries
            </h2>
          </div>

          {/* Interactive Filter Controls */}
          <div className="flex flex-wrap items-center gap-2" id="tour-filters" role="tablist">
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onCategoryChange(category)}
                  className={`px-4 py-2 rounded-full font-label-md text-label-md font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-secondary-container text-on-secondary-container'
                      : 'bg-surface-container-low text-on-surface-variant hover:text-on-surface hover:bg-surface-container'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Search Console Banner */}
        {searchActive && (
          <div className="mb-8 px-5 py-3.5 rounded-2xl bg-secondary-container/50 border border-secondary/15 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-sm text-primary">
              <span className="material-symbols-outlined text-secondary text-[20px]">
                filter_list
              </span>
              <span>
                Showing <strong className="tabular-nums">{tours.length}</strong> curated{' '}
                {tours.length === 1 ? 'journey' : 'journeys'} matching{' '}
                <span className="font-semibold">
                  {searchFilters.region === 'all' ? 'All Sri Lanka' : searchFilters.region}
                </span>{' '}
                · <span className="font-semibold">{searchFilters.experience}</span> ·{' '}
                <span className="text-on-surface-variant">{searchFilters.when}</span>
              </span>
            </div>
            <button
              type="button"
              onClick={onClearSearch}
              className="px-3.5 py-1.5 rounded-full bg-surface-container-lowest text-primary font-label-md text-label-md font-semibold hover:bg-surface-container transition-colors cursor-pointer"
            >
              Reset Search
            </button>
          </div>
        )}

        {/* Tour Cards Grid */}
        {tours.length === 0 ? (
          <div className="bg-surface-container-low rounded-2xl p-12 text-center">
            <span className="material-symbols-outlined text-4xl text-secondary mb-3">
              explore_off
            </span>
            <h3 className="font-headline-sm text-headline-sm text-primary mb-2">
              No preset route matches every filter
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-md mx-auto mb-6">
              Our travel architects regularly combine regions and bespoke rhythms into private
              itineraries tailored from scratch.
            </p>
            <button
              type="button"
              onClick={onClearSearch}
              className="px-6 py-3 rounded-full bg-primary text-surface-bright font-label-md text-label-md font-bold hover:bg-primary-container transition-colors cursor-pointer"
            >
              Show All Signature Itineraries
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {tours.map((tour) => {
              const isSaved = savedTourIds.includes(tour.id);
              return (
                <div
                  key={tour.id}
                  className="bg-surface-container-lowest rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group"
                >
                  <div className="relative h-60 w-full overflow-hidden">
                    <SafeImage
                      src={tour.imageUrl}
                      alt={tour.imageAlt}
                      fallbackLabel={tour.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <span
                      className={`absolute top-4 left-4 px-3 py-1 rounded-full font-label-sm text-label-sm font-bold shadow-sm ${getBadgeStyle(
                        tour.badgeVariant
                      )}`}
                    >
                      {tour.badge}
                    </span>

                    <button
                      type="button"
                      onClick={() => onToggleSaveTour(tour.id)}
                      aria-label={isSaved ? `Remove ${tour.title} from saved` : `Save ${tour.title}`}
                      className={`absolute top-4 right-4 w-9 h-9 rounded-full backdrop-blur-md flex items-center justify-center transition-all cursor-pointer ${
                        isSaved
                          ? 'bg-tertiary-fixed text-on-tertiary-fixed shadow-md'
                          : 'bg-surface-container-lowest/85 text-primary hover:bg-surface-container-lowest'
                      }`}
                    >
                      <span
                        className={`material-symbols-outlined text-[18px] ${
                          isSaved ? 'material-symbols-filled' : ''
                        }`}
                      >
                        bookmark
                      </span>
                    </button>

                    <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-surface-container-lowest/90 backdrop-blur-md text-primary font-label-sm text-label-sm font-bold flex items-center gap-1 tabular-nums">
                      <span className="material-symbols-outlined text-[15px]">schedule</span>
                      <span>{tour.durationLabel}</span>
                    </div>
                  </div>

                  <div className="p-6 flex flex-col flex-1 justify-between">
                    <div>
                      <div className="flex items-center gap-1 text-on-tertiary-container font-label-sm text-label-sm mb-2 tabular-nums">
                        <span className="material-symbols-outlined material-symbols-filled text-[16px] text-on-tertiary-container">
                          star
                        </span>
                        <span className="font-bold text-on-surface">{tour.rating.toFixed(2)}</span>
                        <span className="text-on-surface-variant">({tour.reviewsCount} reviews)</span>
                      </div>

                      <h3 className="font-headline-sm text-headline-sm text-primary mb-2 group-hover:text-secondary transition-colors">
                        {tour.title}
                      </h3>

                      <p className="font-body-sm text-body-sm text-on-surface-variant mb-4">
                        {tour.routeSummary}
                      </p>

                      <div className="space-y-1.5 py-3 bg-surface-container-low rounded-xl px-3 font-body-sm text-body-sm text-on-surface mb-4">
                        {tour.highlights.map((item) => (
                          <div key={item} className="flex items-center gap-2">
                            <span className="material-symbols-outlined text-secondary text-[16px]">
                              check_circle
                            </span>
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <div className="flex items-baseline justify-between mb-4">
                        <div>
                          <span className="text-label-sm font-label-sm uppercase tracking-wider text-on-surface-variant">
                            From
                          </span>
                          <span className="font-headline-md text-headline-md text-primary font-semibold block leading-tight tabular-nums">
                            {formatPrice(tour.priceUsd, currency)}
                          </span>
                        </div>
                        <span className="text-body-sm text-on-surface-variant font-medium">
                          / person
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => onSelectTour(tour)}
                        className="w-full py-3 rounded-full bg-primary hover:bg-primary-container text-surface-bright font-label-md text-label-md font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <span>View Full Itinerary</span>
                        <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
