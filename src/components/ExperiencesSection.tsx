import React from 'react';
import { IMMERSIVE_EXPERIENCES } from '../data/travelData';
import { ExperienceItem } from '../types/travel';

interface ExperiencesSectionProps {
  selectedExperienceIds: string[];
  onToggleExperience: (experience: ExperienceItem) => void;
}

export const ExperiencesSection: React.FC<ExperiencesSectionProps> = ({
  selectedExperienceIds,
  onToggleExperience,
}) => {
  return (
    <section
      id="experiences"
      className="w-full py-space-xl bg-surface-container relative overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-margin md:px-margin-tablet lg:px-margin-desktop">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 font-label-sm text-label-sm tracking-widest uppercase text-secondary font-bold mb-3">
            Pure Sri Lankan Moments
          </div>
          <h2 className="font-headline-lg text-headline-lg text-primary tracking-tight [text-wrap:balance]">
            Immersive Experiences Designed for All Senses
          </h2>
          <p className="mt-4 font-body-md text-body-md text-on-surface-variant">
            Beyond traditional sightseeing: wake up to temple chants, track leopards at first light,
            and master Ceylon spice craftsmanship. Click any moment to add it to your custom trip.
          </p>
        </div>

        {/* 8 Sensory Experience Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {IMMERSIVE_EXPERIENCES.map((exp) => {
            const isSelected = selectedExperienceIds.includes(exp.id);
            return (
              <button
                key={exp.id}
                type="button"
                onClick={() => onToggleExperience(exp)}
                className={`p-6 rounded-2xl shadow-sm hover:shadow-md transition-all group flex flex-col text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-secondary ${
                  isSelected
                    ? 'bg-surface-container-lowest ring-2 ring-secondary'
                    : 'bg-surface-container-lowest'
                }`}
              >
                <div className="flex items-start justify-between w-full mb-5">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform ${exp.iconBgClass}`}
                  >
                    {exp.icon}
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 font-label-sm text-label-sm font-bold px-2.5 py-1 rounded-full transition-colors ${
                      isSelected
                        ? 'bg-secondary-container text-on-secondary-container'
                        : 'bg-surface-container-low text-on-surface-variant group-hover:text-secondary'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[14px]">
                      {isSelected ? 'check' : 'add'}
                    </span>
                    <span>{isSelected ? 'Added' : 'Add'}</span>
                  </span>
                </div>

                <h3 className="font-headline-sm text-headline-sm text-primary mb-2">{exp.title}</h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant flex-1">
                  {exp.description}
                </p>
                <span className="mt-4 font-label-sm text-label-sm uppercase tracking-wider text-secondary font-bold">
                  {exp.locations}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
