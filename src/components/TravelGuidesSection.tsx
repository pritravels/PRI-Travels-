import React, { useState } from 'react';
import { TRAVEL_GUIDES } from '../data/travelData';
import { TravelGuideArticle } from '../types/travel';
import { SafeImage } from './SafeImage';

interface TravelGuidesSectionProps {
  onSelectGuide: (article: TravelGuideArticle) => void;
}

export const TravelGuidesSection: React.FC<TravelGuidesSectionProps> = ({ onSelectGuide }) => {
  const [selectedTopic, setSelectedTopic] = useState<string>('All');
  const [showTopicBar, setShowTopicBar] = useState(false);

  const topics = ['All', ...Array.from(new Set(TRAVEL_GUIDES.map((g) => g.category)))];
  const visibleGuides =
    selectedTopic === 'All'
      ? TRAVEL_GUIDES
      : TRAVEL_GUIDES.filter((g) => g.category === selectedTopic);

  return (
    <section id="travel-guide" className="w-full py-space-xl bg-surface-container-low">
      <div className="max-w-[1440px] mx-auto px-margin md:px-margin-tablet lg:px-margin-desktop">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 font-label-sm text-label-sm tracking-widest uppercase text-secondary font-bold mb-3">
              Ceylon Travel Journal
            </div>
            <h2 className="font-headline-lg text-headline-lg text-primary tracking-tight [text-wrap:balance]">
              Curated Insights &amp; Travel Guides
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setShowTopicBar((prev) => !prev)}
            className="inline-flex items-center gap-1 font-label-lg text-label-lg text-secondary font-bold hover:text-primary transition-colors cursor-pointer self-start md:self-auto"
          >
            <span>{showTopicBar ? 'Hide Topic Filter' : 'Browse All Editorial Articles'}</span>
            <span className="material-symbols-outlined text-[18px]">
              {showTopicBar ? 'expand_less' : 'arrow_forward'}
            </span>
          </button>
        </div>

        {/* Optional Topic Filter Bar */}
        {showTopicBar && (
          <div className="flex flex-wrap items-center gap-2 mb-8">
            {topics.map((topic) => (
              <button
                key={topic}
                type="button"
                onClick={() => setSelectedTopic(topic)}
                className={`px-4 py-2 rounded-full font-label-md text-label-md font-semibold transition-all cursor-pointer ${
                  selectedTopic === topic
                    ? 'bg-secondary-container text-on-secondary-container'
                    : 'bg-surface-container-lowest text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {topic}
              </button>
            ))}
          </div>
        )}

        {/* 6 Guide Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {visibleGuides.map((guide) => (
            <article
              key={guide.id}
              className="bg-surface-container-lowest rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all group flex flex-col"
            >
              <button
                type="button"
                onClick={() => onSelectGuide(guide)}
                className="flex flex-col flex-1 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-secondary"
              >
                <div className="h-48 w-full overflow-hidden relative">
                  <SafeImage
                    src={guide.imageUrl}
                    alt={guide.imageAlt}
                    fallbackLabel={guide.category}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <span className="absolute top-4 left-4 px-2.5 py-1 rounded-full bg-surface-container-lowest/90 backdrop-blur-md text-primary font-label-sm text-label-sm font-bold">
                    {guide.category}
                  </span>
                </div>

                <div className="p-6 flex flex-col flex-1 justify-between w-full">
                  <div>
                    <div className="flex items-center gap-2 font-body-sm text-body-sm text-on-surface-variant mb-2">
                      <span>{guide.date}</span>
                      <span aria-hidden="true">·</span>
                      <span>{guide.readTime}</span>
                    </div>
                    <h3 className="font-headline-sm text-headline-sm text-primary mb-2 group-hover:text-secondary transition-colors">
                      {guide.title}
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-2 mb-4">
                      {guide.excerpt}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 font-label-sm text-label-sm text-secondary font-bold">
                    <span>Read Guide</span>
                    <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                  </span>
                </div>
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
