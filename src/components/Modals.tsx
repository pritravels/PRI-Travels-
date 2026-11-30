import React, { useEffect, useState } from 'react';
import {
  formatPrice,
  IMMERSIVE_EXPERIENCES,
  RHYTHM_OPTIONS,
  TOUR_PACKAGES,
} from '../data/travelData';
import {
  CurrencyCode,
  Destination,
  SubmittedInquiry,
  TourPackage,
  TravelGuideArticle,
} from '../types/travel';
import { SafeImage } from './SafeImage';

function useEscapeKey(onClose: () => void, enabled: boolean) {
  useEffect(() => {
    if (!enabled) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose, enabled]);
}

/* ============================================================================
   1. TOUR ITINERARY MODAL
   ============================================================================ */
interface TourItineraryModalProps {
  tour: TourPackage | null;
  currency: CurrencyCode;
  isSaved: boolean;
  onToggleSave: (tourId: string) => void;
  onClose: () => void;
  onCustomizeTour: (tour: TourPackage, guestCount: number) => void;
}

export const TourItineraryModal: React.FC<TourItineraryModalProps> = ({
  tour,
  currency,
  isSaved,
  onToggleSave,
  onClose,
  onCustomizeTour,
}) => {
  const [guestCount, setGuestCount] = useState(2);
  useEscapeKey(onClose, Boolean(tour));

  if (!tour) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-primary/60 backdrop-blur-sm flex items-center justify-center p-4 md:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="tour-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-surface-container-lowest rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Hero Image */}
        <div className="relative h-64 md:h-72 w-full overflow-hidden rounded-t-3xl">
          <SafeImage
            src={tour.imageUrl}
            alt={tour.imageAlt}
            fallbackLabel={tour.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/35 to-transparent" />

          <button
            type="button"
            onClick={onClose}
            aria-label="Close itinerary modal"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-surface-container-lowest/90 text-primary flex items-center justify-center hover:bg-surface-container-lowest transition-colors cursor-pointer shadow-md"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>

          <div className="absolute bottom-6 left-6 right-6 text-surface-bright">
            <div className="flex flex-wrap items-center gap-2 text-xs font-label-sm uppercase tracking-wider text-primary-fixed-dim mb-2">
              <span>{tour.badge}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{tour.durationLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{tour.rating.toFixed(2)} ★</span>
            </div>
            <h2 id="tour-modal-title" className="font-headline-lg text-headline-md md:text-headline-lg">
              {tour.title}
            </h2>
            <p className="text-sm text-surface-container-high mt-1">{tour.routeSummary}</p>
          </div>
        </div>

        <div className="p-6 md:p-8 space-y-8">
          {/* Overview & Inclusions */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <div className="md:col-span-7 space-y-4">
              <h3 className="font-headline-sm text-headline-sm text-primary">Journey Overview</h3>
              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                {tour.overview}
              </p>

              <div className="pt-2">
                <h4 className="font-label-sm text-label-sm uppercase tracking-wider text-secondary font-bold mb-3">
                  What Is Included
                </h4>
                <ul className="space-y-2">
                  {tour.inclusions.map((inc) => (
                    <li
                      key={inc}
                      className="flex items-start gap-2.5 font-body-sm text-body-sm text-on-surface"
                    >
                      <span className="material-symbols-outlined text-secondary text-[18px] shrink-0">
                        check_circle
                      </span>
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Pricing Estimator Card */}
            <div className="md:col-span-5 bg-surface-container-low rounded-2xl p-5 flex flex-col justify-between">
              <div className="space-y-4">
                <div>
                  <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant font-bold block">
                    Private Journey Rate
                  </span>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="font-headline-md text-headline-md text-primary font-semibold tabular-nums">
                      {formatPrice(tour.priceUsd, currency)}
                    </span>
                    <span className="text-sm text-on-surface-variant">/ person</span>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="modal-guests"
                    className="block font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant font-bold mb-1.5"
                  >
                    Travellers
                  </label>
                  <select
                    id="modal-guests"
                    value={guestCount}
                    onChange={(e) => setGuestCount(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-lowest border border-outline-variant/40 font-label-md text-label-md text-on-surface font-semibold focus:outline-none focus:border-secondary cursor-pointer"
                  >
                    <option value={1}>1 Solo Traveler</option>
                    <option value={2}>2 Adults (Private SUV)</option>
                    <option value={4}>4 Guests (Luxury Van)</option>
                    <option value={6}>6 Guests (Private Group)</option>
                  </select>
                </div>

                <div className="pt-3 border-t border-surface-container flex items-center justify-between">
                  <span className="text-sm font-medium text-on-surface-variant">
                    Estimated Total ({guestCount} {guestCount === 1 ? 'guest' : 'guests'})
                  </span>
                  <span className="font-headline-sm text-headline-sm text-primary font-bold tabular-nums">
                    {formatPrice(tour.priceUsd * guestCount, currency)}
                  </span>
                </div>
              </div>

              <div className="mt-5 space-y-2.5">
                <button
                  type="button"
                  onClick={() => onCustomizeTour(tour, guestCount)}
                  className="w-full py-3 px-4 rounded-full bg-tertiary-fixed hover:bg-tertiary-fixed-dim text-on-tertiary-fixed font-label-lg text-label-lg font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <span>Customize &amp; Request Proposal</span>
                  <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </button>

                <button
                  type="button"
                  onClick={() => onToggleSave(tour.id)}
                  className="w-full py-2.5 px-4 rounded-full bg-surface-container-lowest hover:bg-surface-container text-primary font-label-md text-label-md font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <span
                    className={`material-symbols-outlined text-[18px] ${
                      isSaved ? 'material-symbols-filled text-secondary' : ''
                    }`}
                  >
                    bookmark
                  </span>
                  <span>{isSaved ? 'Saved in Shortlist' : 'Save to Shortlist'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Day-by-day timeline */}
          <div>
            <h3 className="font-headline-sm text-headline-sm text-primary mb-4">
              Day-by-Day Route ({tour.days} Days)
            </h3>
            <div className="space-y-4">
              {tour.itinerary.map((day) => (
                <div
                  key={day.day}
                  className="bg-surface-container-low rounded-2xl p-5 flex flex-col md:flex-row md:items-start gap-4"
                >
                  <div className="w-16 shrink-0">
                    <span className="inline-block font-headline-sm text-headline-sm text-secondary font-bold tabular-nums">
                      Day {String(day.day).padStart(2, '0')}
                    </span>
                  </div>
                  <div className="flex-1 space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="font-headline-sm text-lg text-primary font-semibold">
                        {day.title}
                      </h4>
                      <span className="text-xs font-label-sm font-semibold text-on-surface-variant">
                        {day.location}
                      </span>
                    </div>
                    <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                      {day.description}
                    </p>
                    <div className="pt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-secondary font-semibold">
                      <span>Stay: {day.stay}</span>
                      <span aria-hidden="true">·</span>
                      <span>{day.highlights.join(' · ')}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   2. DESTINATION MODAL
   ============================================================================ */
interface DestinationModalProps {
  destination: Destination | null;
  currency: CurrencyCode;
  onClose: () => void;
  onOpenTour: (tour: TourPackage) => void;
  onPlanDestination: (destination: Destination) => void;
}

export const DestinationModal: React.FC<DestinationModalProps> = ({
  destination,
  currency,
  onClose,
  onOpenTour,
  onPlanDestination,
}) => {
  useEscapeKey(onClose, Boolean(destination));

  if (!destination) return null;

  const matchingTours = TOUR_PACKAGES.filter((t) =>
    destination.relatedTourIds.includes(t.id)
  );

  return (
    <div
      className="fixed inset-0 z-50 bg-primary/60 backdrop-blur-sm flex items-center justify-center p-4 md:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="destination-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-surface-container-lowest rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-64 w-full overflow-hidden rounded-t-3xl">
          <SafeImage
            src={destination.imageUrl}
            alt={destination.imageAlt}
            fallbackLabel={destination.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/35 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close destination details"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-surface-container-lowest/90 text-primary flex items-center justify-center hover:bg-surface-container-lowest transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
          <div className="absolute bottom-6 left-6 right-6 text-surface-bright">
            <span className="font-label-sm text-label-sm uppercase tracking-wider text-tertiary-fixed-dim font-bold">
              {destination.kicker} · {destination.elevationOrCoast}
            </span>
            <h2 id="destination-modal-title" className="font-headline-lg text-headline-md md:text-headline-lg mt-1">
              {destination.name}
            </h2>
          </div>
        </div>

        <div className="p-6 md:p-8 space-y-6">
          <p className="font-body-md text-body-md text-on-surface leading-relaxed">
            {destination.fullDescription}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-surface-container-low rounded-2xl p-5">
            <div>
              <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant font-bold block">
                Best Time to Visit
              </span>
              <span className="font-body-md text-primary font-semibold mt-0.5 block">
                {destination.bestSeason}
              </span>
            </div>
            <div>
              <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant font-bold block">
                Vetted Luxury Stay
              </span>
              <span className="font-body-md text-primary font-semibold mt-0.5 block">
                {destination.recommendedStay}
              </span>
            </div>
          </div>

          <div>
            <h3 className="font-headline-sm text-headline-sm text-primary mb-3">
              Signature Experiences Here
            </h3>
            <ul className="space-y-2">
              {destination.signatureExperiences.map((exp) => (
                <li key={exp} className="flex items-start gap-2.5 text-sm text-on-surface">
                  <span className="material-symbols-outlined text-secondary text-[18px]">
                    explore
                  </span>
                  <span>{exp}</span>
                </li>
              ))}
            </ul>
          </div>

          {matchingTours.length > 0 && (
            <div>
              <h3 className="font-headline-sm text-headline-sm text-primary mb-3">
                Itineraries Featuring {destination.name.split('&')[0].trim()}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {matchingTours.map((tour) => (
                  <button
                    key={tour.id}
                    type="button"
                    onClick={() => onOpenTour(tour)}
                    className="p-4 rounded-2xl bg-surface-container-low hover:bg-surface-container text-left transition-colors cursor-pointer flex items-center justify-between gap-3"
                  >
                    <div>
                      <h4 className="font-label-lg text-primary font-bold">{tour.title}</h4>
                      <span className="text-xs text-on-surface-variant tabular-nums">
                        {tour.durationLabel} · From {formatPrice(tour.priceUsd, currency)}
                      </span>
                    </div>
                    <span className="material-symbols-outlined text-secondary text-[20px]">
                      arrow_forward
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="pt-2 flex flex-wrap items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-full bg-surface-container text-on-surface font-label-md font-semibold hover:bg-surface-container-high transition-colors cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => onPlanDestination(destination)}
              className="px-6 py-2.5 rounded-full bg-tertiary-fixed hover:bg-tertiary-fixed-dim text-on-tertiary-fixed font-label-lg font-bold transition-colors cursor-pointer"
            >
              Include in Custom Trip
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   3. TRAVEL GUIDE READER MODAL
   ============================================================================ */
interface GuideReaderModalProps {
  article: TravelGuideArticle | null;
  onClose: () => void;
  onPlanTripFromGuide: (articleTitle: string) => void;
}

export const GuideReaderModal: React.FC<GuideReaderModalProps> = ({
  article,
  onClose,
  onPlanTripFromGuide,
}) => {
  useEscapeKey(onClose, Boolean(article));

  if (!article) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-primary/60 backdrop-blur-sm flex items-center justify-center p-4 md:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="guide-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-surface-container-lowest rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-60 w-full overflow-hidden rounded-t-3xl">
          <SafeImage
            src={article.imageUrl}
            alt={article.imageAlt}
            fallbackLabel={article.category}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/35 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close guide reader"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-surface-container-lowest/90 text-primary flex items-center justify-center hover:bg-surface-container-lowest transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
          <div className="absolute bottom-6 left-6 right-6 text-surface-bright">
            <div className="flex items-center gap-2 text-xs font-label-sm uppercase tracking-wider text-primary-fixed-dim mb-2">
              <span>{article.category}</span>
              <span aria-hidden="true">·</span>
              <span>{article.date}</span>
              <span aria-hidden="true">·</span>
              <span>{article.readTime}</span>
            </div>
            <h2 id="guide-modal-title" className="font-headline-lg text-headline-md">
              {article.title}
            </h2>
          </div>
        </div>

        <div className="p-6 md:p-8 space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-surface-container">
            <div>
              <span className="font-label-lg text-primary font-bold block">{article.author}</span>
              <span className="text-xs text-on-surface-variant">{article.authorRole}</span>
            </div>
          </div>

          <div className="space-y-6">
            {article.sections.map((section) => (
              <div key={section.heading} className="space-y-2">
                <h3 className="font-headline-sm text-headline-sm text-primary">
                  {section.heading}
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                  {section.body}
                </p>
              </div>
            ))}
          </div>

          <div className="bg-surface-container-low rounded-2xl p-5">
            <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary font-bold block mb-1">
              Designer Note
            </span>
            <p className="font-body-sm text-body-sm text-on-surface leading-relaxed">
              {article.proTip}
            </p>
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-full bg-surface-container text-on-surface font-label-md font-semibold hover:bg-surface-container-high transition-colors cursor-pointer"
            >
              Back to Guides
            </button>
            <button
              type="button"
              onClick={() => onPlanTripFromGuide(article.title)}
              className="px-6 py-2.5 rounded-full bg-primary hover:bg-primary-container text-surface-bright font-label-lg font-bold transition-colors cursor-pointer"
            >
              Plan a Route Inspired by This Guide
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   4. BESPOKE TRIP PLANNER & CONCIERGE INQUIRY MODAL
   ============================================================================ */
interface TripPlannerModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialDays: number;
  initialRhythms: string[];
  initialGuests: string;
  initialWhen: string;
  selectedExperienceIds: string[];
  prefilledTour?: TourPackage | null;
  prefilledNote?: string;
  currency: CurrencyCode;
  onSubmitInquiry: (inquiry: SubmittedInquiry) => void;
}

export const TripPlannerModal: React.FC<TripPlannerModalProps> = ({
  isOpen,
  onClose,
  initialDays,
  initialRhythms,
  initialGuests,
  initialWhen,
  selectedExperienceIds,
  prefilledTour,
  prefilledNote,
  currency,
  onSubmitInquiry,
}) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [travelDates, setTravelDates] = useState(initialWhen || 'Flexible (2026)');
  const [guests, setGuests] = useState(initialGuests || '2 Adults (Private SUV)');
  const [days, setDays] = useState(initialDays);
  const [rhythms, setRhythms] = useState<string[]>(initialRhythms);
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedRecord, setSubmittedRecord] = useState<SubmittedInquiry | null>(null);

  useEscapeKey(onClose, isOpen);

  useEffect(() => {
    if (isOpen) {
      setDays(prefilledTour ? prefilledTour.days : initialDays);
      setRhythms(initialRhythms);
      setTravelDates(initialWhen || 'Flexible (2026)');
      setGuests(initialGuests || '2 Adults (Private SUV)');
      setNotes(prefilledNote || '');
      setErrorMsg('');
      setSubmittedRecord(null);
    }
  }, [isOpen, initialDays, initialRhythms, initialGuests, initialWhen, prefilledTour, prefilledNote]);

  if (!isOpen) return null;

  const estimatedPerPersonUsd = prefilledTour
    ? prefilledTour.priceUsd
    : days * (rhythms.includes('safari') ? 215 : 185);

  const selectedExperiences = IMMERSIVE_EXPERIENCES.filter((e) =>
    selectedExperienceIds.includes(e.id)
  );

  const toggleRhythm = (id: string) => {
    setRhythms((prev) =>
      prev.includes(id) ? (prev.length > 1 ? prev.filter((r) => r !== id) : prev) : [...prev, id]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const trimmedWhatsapp = whatsapp.trim();

    if (trimmedName.length < 2) {
      setErrorMsg('Please enter your full name so our travel architect knows who to address.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg('Please enter a valid email address for your day-by-day proposal.');
      return;
    }
    if (trimmedWhatsapp && trimmedWhatsapp.replace(/[^0-9+]/g, '').length < 7) {
      setErrorMsg('Please enter a valid phone or WhatsApp number (or leave blank).');
      return;
    }

    const record: SubmittedInquiry = {
      id: `PRI-${Math.floor(100000 + Math.random() * 900000)}`,
      createdAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      fullName: trimmedName,
      email: trimmedEmail,
      whatsapp: trimmedWhatsapp || 'Email preferred',
      travelDates,
      guests,
      days,
      rhythms,
      tourTitle: prefilledTour?.title,
      notes: notes.trim(),
      estimatedTotalUsd: estimatedPerPersonUsd,
    };

    setErrorMsg('');
    setSubmittedRecord(record);
    onSubmitInquiry(record);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-primary/60 backdrop-blur-sm flex items-center justify-center p-4 md:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="planner-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-surface-container-lowest rounded-3xl max-w-2xl w-full max-h-[92vh] overflow-y-auto shadow-2xl p-6 md:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-surface-container">
          <div>
            <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary font-bold">
              Colombo &amp; Galle Travel Designers
            </span>
            <h2 id="planner-modal-title" className="font-headline-md text-headline-md text-primary mt-1">
              {submittedRecord
                ? 'Proposal Request Confirmed'
                : prefilledTour
                ? `Customize: ${prefilledTour.title}`
                : 'Design Your Bespoke Ceylon Escape'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close trip planner"
            className="w-10 h-10 rounded-full bg-surface-container text-primary flex items-center justify-center hover:bg-surface-container-high transition-colors cursor-pointer shrink-0"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {submittedRecord ? (
          <div className="py-6 space-y-6">
            <div className="bg-secondary-container/40 rounded-2xl p-6 flex items-start gap-4">
              <span className="w-12 h-12 rounded-full bg-secondary text-on-secondary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-2xl">check_circle</span>
              </span>
              <div>
                <h3 className="font-headline-sm text-headline-sm text-primary">
                  Ayubowan, {submittedRecord.fullName}!
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-1 leading-relaxed">
                  Reference <strong className="text-primary tabular-nums">{submittedRecord.id}</strong>{' '}
                  has been assigned to a senior Sri Lanka journey architect. Expect your tailored
                  day-by-day itinerary and boutique villa options at{' '}
                  <strong className="text-primary">{submittedRecord.email}</strong> within 24 hours.
                </p>
              </div>
            </div>

            <div className="bg-surface-container-low rounded-2xl p-5 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Trip Length</span>
                <span className="font-semibold text-primary tabular-nums">
                  {submittedRecord.days} Days
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Travel Dates</span>
                <span className="font-semibold text-primary">{submittedRecord.travelDates}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Party &amp; Vehicle</span>
                <span className="font-semibold text-primary">{submittedRecord.guests}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Estimated Rate</span>
                <span className="font-semibold text-secondary tabular-nums">
                  From {formatPrice(submittedRecord.estimatedTotalUsd, currency)} / guest
                </span>
              </div>
            </div>

            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-3 rounded-full bg-primary text-surface-bright font-label-lg font-bold hover:bg-primary-container transition-colors cursor-pointer"
              >
                Return to PRI Travels
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="pt-6 space-y-5" noValidate>
            {/* Duration & Estimated Quote */}
            <div className="bg-surface-container-low rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex-1">
                <label
                  htmlFor="planner-days"
                  className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant font-bold block mb-1.5"
                >
                  Journey Length: <span className="text-primary tabular-nums">{days} Days</span>
                </label>
                <input
                  id="planner-days"
                  type="range"
                  min={4}
                  max={21}
                  value={days}
                  onChange={(e) => setDays(Number(e.target.value))}
                  className="w-full accent-secondary cursor-pointer"
                />
              </div>
              <div className="sm:text-right">
                <span className="text-xs text-on-surface-variant block">Indicative Estimate</span>
                <span className="font-headline-sm text-headline-sm text-primary font-bold tabular-nums">
                  {formatPrice(estimatedPerPersonUsd, currency)}
                </span>
                <span className="text-xs text-on-surface-variant"> / guest</span>
              </div>
            </div>

            {/* Preferred Rhythm */}
            <div>
              <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant font-bold block mb-2">
                Preferred Rhythm
              </span>
              <div className="grid grid-cols-2 gap-2">
                {RHYTHM_OPTIONS.map((opt) => {
                  const active = rhythms.includes(opt.id);
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => toggleRhythm(opt.id)}
                      className={`px-3 py-2 rounded-xl text-left font-label-md font-semibold transition-colors cursor-pointer ${
                        active
                          ? 'bg-secondary-container text-on-secondary-container'
                          : 'bg-surface-container-low text-on-surface hover:bg-surface-container'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Selected Experiences Summary */}
            {selectedExperiences.length > 0 && (
              <div className="bg-surface-container-low rounded-2xl p-4">
                <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary font-bold block mb-1">
                  Included Sensory Moments ({selectedExperiences.length})
                </span>
                <p className="text-sm text-on-surface">
                  {selectedExperiences.map((e) => `${e.icon} ${e.title}`).join(' · ')}
                </p>
              </div>
            )}

            {/* Contact & Dates Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="planner-name"
                  className="block font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant font-bold mb-1.5"
                >
                  Full Name *
                </label>
                <input
                  id="planner-name"
                  type="text"
                  required
                  placeholder="Elena Rostova"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/40 text-sm text-on-surface focus:outline-none focus:border-secondary"
                />
              </div>

              <div>
                <label
                  htmlFor="planner-email"
                  className="block font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant font-bold mb-1.5"
                >
                  Email Address *
                </label>
                <input
                  id="planner-email"
                  type="email"
                  required
                  placeholder="you@domain.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/40 text-sm text-on-surface focus:outline-none focus:border-secondary"
                />
              </div>

              <div>
                <label
                  htmlFor="planner-whatsapp"
                  className="block font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant font-bold mb-1.5"
                >
                  WhatsApp / Phone (Optional)
                </label>
                <input
                  id="planner-whatsapp"
                  type="tel"
                  placeholder="+41 79 123 4567"
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/40 text-sm text-on-surface focus:outline-none focus:border-secondary"
                />
              </div>

              <div>
                <label
                  htmlFor="planner-dates"
                  className="block font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant font-bold mb-1.5"
                >
                  Preferred Travel Window
                </label>
                <input
                  id="planner-dates"
                  type="text"
                  value={travelDates}
                  onChange={(e) => setTravelDates(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/40 text-sm text-on-surface focus:outline-none focus:border-secondary"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="planner-guests"
                className="block font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant font-bold mb-1.5"
              >
                Travellers &amp; Vehicle Preference
              </label>
              <select
                id="planner-guests"
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/40 text-sm text-on-surface focus:outline-none focus:border-secondary cursor-pointer"
              >
                <option value="2 Adults (Private SUV)">2 Adults (Private SUV)</option>
                <option value="Solo Traveler (Chauffeur)">Solo Traveler (Chauffeur)</option>
                <option value="Family (Luxury Van, 4+)">Family (Luxury Van, 4+)</option>
                <option value="Private Party (6-12 Pax)">Private Party (6-12 Pax)</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="planner-notes"
                className="block font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant font-bold mb-1.5"
              >
                Special Requests or Must-See Places
              </label>
              <textarea
                id="planner-notes"
                rows={3}
                placeholder="Tell us about tea bungalows, honeymoon celebrations, dietary preferences, or wildlife wishes..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/40 text-sm text-on-surface focus:outline-none focus:border-secondary"
              />
            </div>

            {errorMsg && (
              <div
                role="alert"
                className="px-4 py-3 rounded-xl bg-error-container text-on-error-container text-sm font-medium flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-[18px]">error</span>
                <span>{errorMsg}</span>
              </div>
            )}

            <div className="pt-2 flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-3 rounded-full bg-surface-container text-on-surface font-label-md font-semibold hover:bg-surface-container-high transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-7 py-3 rounded-full bg-tertiary-fixed hover:bg-tertiary-fixed-dim text-on-tertiary-fixed font-label-lg font-bold flex items-center gap-2 shadow-md transition-colors cursor-pointer"
              >
                <span>Submit Bespoke Request</span>
                <span className="material-symbols-outlined text-[18px]">send</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

/* ============================================================================
   5. SAVED JOURNEYS & INQUIRIES DRAWER
   ============================================================================ */
interface SavedTripsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  savedTourIds: string[];
  selectedExperienceIds: string[];
  inquiries: SubmittedInquiry[];
  currency: CurrencyCode;
  onOpenTour: (tour: TourPackage) => void;
  onRemoveSavedTour: (tourId: string) => void;
  onRemoveExperience: (expId: string) => void;
  onOpenTripPlanner: () => void;
}

export const SavedTripsDrawer: React.FC<SavedTripsDrawerProps> = ({
  isOpen,
  onClose,
  savedTourIds,
  selectedExperienceIds,
  inquiries,
  currency,
  onOpenTour,
  onRemoveSavedTour,
  onRemoveExperience,
  onOpenTripPlanner,
}) => {
  useEscapeKey(onClose, isOpen);

  if (!isOpen) return null;

  const savedTours = TOUR_PACKAGES.filter((t) => savedTourIds.includes(t.id));
  const savedExperiences = IMMERSIVE_EXPERIENCES.filter((e) =>
    selectedExperienceIds.includes(e.id)
  );

  return (
    <div
      className="fixed inset-0 z-50 bg-primary/50 backdrop-blur-sm flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Your Ceylon Shortlist and Inquiries"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-surface-container-lowest h-full overflow-y-auto shadow-2xl p-6 flex flex-col justify-between"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-surface-container">
            <div>
              <h2 className="font-headline-md text-headline-sm text-primary">
                Your Ceylon Shortlist
              </h2>
              <p className="text-xs text-on-surface-variant">
                Saved itineraries, sensory moments &amp; proposals
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close shortlist drawer"
              className="w-9 h-9 rounded-full bg-surface-container text-primary flex items-center justify-center hover:bg-surface-container-high cursor-pointer"
            >
              <span className="material-symbols-outlined text-[20px]">close</span>
            </button>
          </div>

          {/* Saved Tours */}
          <div>
            <h3 className="font-label-sm text-label-sm uppercase tracking-wider text-secondary font-bold mb-3">
              Saved Itineraries ({savedTours.length})
            </h3>
            {savedTours.length === 0 ? (
              <p className="text-sm text-on-surface-variant bg-surface-container-low rounded-xl p-4">
                Bookmark any signature tour card to compare routes and pricing here.
              </p>
            ) : (
              <div className="space-y-3">
                {savedTours.map((tour) => (
                  <div
                    key={tour.id}
                    className="bg-surface-container-low rounded-xl p-3.5 flex items-center justify-between gap-3"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenTour(tour);
                      }}
                      className="text-left flex-1 cursor-pointer"
                    >
                      <span className="font-label-lg text-primary font-bold block">
                        {tour.title}
                      </span>
                      <span className="text-xs text-on-surface-variant tabular-nums">
                        {tour.durationLabel} · From {formatPrice(tour.priceUsd, currency)}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemoveSavedTour(tour.id)}
                      aria-label={`Remove ${tour.title}`}
                      className="text-on-surface-variant hover:text-error p-1 cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[18px]">delete</span>
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Selected Experiences */}
          <div>
            <h3 className="font-label-sm text-label-sm uppercase tracking-wider text-secondary font-bold mb-3">
              Custom Trip Moments ({savedExperiences.length})
            </h3>
            {savedExperiences.length === 0 ? (
              <p className="text-sm text-on-surface-variant bg-surface-container-low rounded-xl p-4">
                Click any sensory experience card to include it in your custom trip brief.
              </p>
            ) : (
              <div className="space-y-2">
                {savedExperiences.map((exp) => (
                  <div
                    key={exp.id}
                    className="bg-surface-container-low rounded-xl px-3.5 py-2.5 flex items-center justify-between gap-2 text-sm"
                  >
                    <span>
                      {exp.icon} <strong className="text-primary">{exp.title}</strong>
                    </span>
                    <button
                      type="button"
                      onClick={() => onRemoveExperience(exp.id)}
                      aria-label={`Remove ${exp.title}`}
                      className="text-on-surface-variant hover:text-error p-1 cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[16px]">close</span>
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Submitted Proposals */}
          {inquiries.length > 0 && (
            <div>
              <h3 className="font-label-sm text-label-sm uppercase tracking-wider text-secondary font-bold mb-3">
                Recent Proposal Requests ({inquiries.length})
              </h3>
              <div className="space-y-3">
                {inquiries.map((inq) => (
                  <div key={inq.id} className="bg-secondary-container/35 rounded-xl p-3.5 text-sm">
                    <div className="flex items-center justify-between font-bold text-primary">
                      <span className="tabular-nums">{inq.id}</span>
                      <span className="text-xs text-secondary">{inq.createdAt}</span>
                    </div>
                    <p className="text-on-surface mt-1">
                      {inq.tourTitle || `${inq.days}-Day Custom Sri Lanka Trip`}
                    </p>
                    <span className="text-xs text-on-surface-variant">
                      {inq.travelDates} · {inq.guests}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="pt-6 mt-6 border-t border-surface-container">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenTripPlanner();
            }}
            className="w-full py-3.5 rounded-full bg-tertiary-fixed hover:bg-tertiary-fixed-dim text-on-tertiary-fixed font-label-lg font-bold transition-colors cursor-pointer"
          >
            Request Bespoke Proposal
          </button>
        </div>
      </div>
    </div>
  );
};
