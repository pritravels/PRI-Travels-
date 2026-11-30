import React from 'react';
import { TESTIMONIALS } from '../data/travelData';
import { SafeImage } from './SafeImage';

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="w-full py-space-xl bg-surface">
      <div className="max-w-[1440px] mx-auto px-margin md:px-margin-tablet lg:px-margin-desktop">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <div className="inline-flex items-center gap-2 font-label-sm text-label-sm tracking-widest uppercase text-secondary font-bold mb-3">
              Unfiltered Traveler Voices
            </div>
            <h2 className="font-headline-lg text-headline-lg text-primary tracking-tight [text-wrap:balance]">
              Memories Made in Ceylon
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex text-on-tertiary-container" aria-hidden="true">
              {[1, 2, 3, 4, 5].map((n) => (
                <span
                  key={n}
                  className="material-symbols-outlined material-symbols-filled text-[20px]"
                >
                  star
                </span>
              ))}
            </div>
            <span className="font-headline-sm text-headline-sm text-primary font-bold tabular-nums">
              4.95 / 5.0
            </span>
            <span className="text-body-sm text-on-surface-variant font-medium tabular-nums">
              (280+ Verified Reviews)
            </span>
          </div>
        </div>

        {/* 3 Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((review) => (
            <div
              key={review.id}
              className="bg-surface-container-lowest p-8 rounded-2xl shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex text-on-tertiary-container mb-4" aria-label="5 out of 5 stars">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <span
                      key={n}
                      className="material-symbols-outlined material-symbols-filled text-[18px]"
                    >
                      star
                    </span>
                  ))}
                </div>
                <p className="font-body-md text-body-md text-on-surface leading-relaxed mb-6 italic">
                  {review.quote}
                </p>
              </div>

              <div className="flex items-center gap-4 pt-4 border-t border-surface-container">
                {review.avatarUrl ? (
                  <SafeImage
                    src={review.avatarUrl}
                    alt={`${review.author} headshot`}
                    fallbackLabel={review.author.slice(0, 2)}
                    className="w-12 h-12 rounded-full object-cover shrink-0"
                  />
                ) : (
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg shrink-0 ${
                      review.initialsTone === 'tertiary'
                        ? 'bg-tertiary-fixed text-on-tertiary-fixed'
                        : 'bg-secondary-container text-on-secondary-container'
                    }`}
                  >
                    {review.initials}
                  </div>
                )}
                <div>
                  <h4 className="font-label-lg text-label-lg text-primary font-bold">
                    {review.author}
                  </h4>
                  <span className="text-body-sm text-on-surface-variant">
                    {review.origin} · {review.tripName}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
