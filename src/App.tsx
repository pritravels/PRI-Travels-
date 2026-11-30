import { useEffect, useMemo, useState } from 'react';
import { CustomTripSection } from './components/CustomTripSection';
import { DestinationsSection } from './components/DestinationsSection';
import { ExperiencesSection } from './components/ExperiencesSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import {
  DestinationModal,
  GuideReaderModal,
  SavedTripsDrawer,
  TourItineraryModal,
  TripPlannerModal,
} from './components/Modals';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ToursSection } from './components/ToursSection';
import { TravelGuidesSection } from './components/TravelGuidesSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { TOUR_PACKAGES } from './data/travelData';
import {
  CurrencyCode,
  Destination,
  ExperienceItem,
  SearchFilters,
  SubmittedInquiry,
  TourCategory,
  TourPackage,
  TravelGuideArticle,
} from './types/travel';

const STORAGE_KEYS = {
  savedTours: 'pri_travels_saved_tours',
  savedExperiences: 'pri_travels_saved_experiences',
  inquiries: 'pri_travels_inquiries',
  currency: 'pri_travels_currency',
};

const GUEST_LABEL_MAP: Record<string, string> = {
  couple: '2 Adults (Private SUV)',
  solo: 'Solo Traveler (Chauffeur)',
  family: 'Family (Luxury Van, 4+)',
  group: 'Private Party (6-12 Pax)',
};

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [currency, setCurrency] = useState<CurrencyCode>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.currency);
      if (saved === 'USD' || saved === 'LKR' || saved === 'EUR') return saved;
    } catch {
      // ignore storage access issues
    }
    return 'USD';
  });

  // Hero floating search console state
  const [searchFilters, setSearchFilters] = useState<SearchFilters>({
    region: 'all',
    when: 'Flexible (2026)',
    guests: 'couple',
    experience: 'bespoke',
  });
  const [searchApplied, setSearchApplied] = useState(false);

  // Tour category filter state
  const [activeCategory, setActiveCategory] = useState<TourCategory>('All Expeditions');

  // Custom trip configurator state
  const [customDays, setCustomDays] = useState<number>(10);
  const [selectedRhythms, setSelectedRhythms] = useState<string[]>(['scenic']);

  // Saved items & submitted inquiries
  const [savedTourIds, setSavedTourIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.savedTours);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });
  const [selectedExperienceIds, setSelectedExperienceIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.savedExperiences);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });
  const [inquiries, setInquiries] = useState<SubmittedInquiry[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.inquiries);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  // Modals & Drawers
  const [activeTour, setActiveTour] = useState<TourPackage | null>(null);
  const [activeDestination, setActiveDestination] = useState<Destination | null>(null);
  const [activeGuide, setActiveGuide] = useState<TravelGuideArticle | null>(null);
  const [plannerOpen, setPlannerOpen] = useState(false);
  const [plannerPrefillTour, setPlannerPrefillTour] = useState<TourPackage | null>(null);
  const [plannerPrefillNote, setPlannerPrefillNote] = useState('');
  const [savedDrawerOpen, setSavedDrawerOpen] = useState(false);

  // Persist preferences locally
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.currency, currency);
      localStorage.setItem(STORAGE_KEYS.savedTours, JSON.stringify(savedTourIds));
      localStorage.setItem(STORAGE_KEYS.savedExperiences, JSON.stringify(selectedExperienceIds));
      localStorage.setItem(STORAGE_KEYS.inquiries, JSON.stringify(inquiries));
    } catch {
      // ignore storage errors
    }
  }, [currency, savedTourIds, selectedExperienceIds, inquiries]);

  // Track active section while scrolling
  useEffect(() => {
    const sectionIds = [
      'home',
      'about-us',
      'destinations',
      'tours',
      'experiences',
      'travel-guide',
      'contact',
    ];
    const onScroll = () => {
      const scrollPos = window.scrollY + 140;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navigateToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const filteredTours = useMemo(() => {
    return TOUR_PACKAGES.filter((tour) => {
      const categoryMatch =
        activeCategory === 'All Expeditions' || tour.categories.includes(activeCategory);
      if (!searchApplied) return categoryMatch;

      const regionMatch =
        searchFilters.region === 'all' || tour.regions.includes(searchFilters.region);
      const expMatch =
        searchFilters.experience === 'bespoke' ||
        tour.experiences.includes(searchFilters.experience);
      return categoryMatch && regionMatch && expMatch;
    });
  }, [activeCategory, searchApplied, searchFilters]);

  const handleFindJourneys = () => {
    setSearchApplied(true);
    setActiveCategory('All Expeditions');
    navigateToSection('tours');
  };

  const handleClearSearch = () => {
    setSearchApplied(false);
    setSearchFilters({
      region: 'all',
      when: 'Flexible (2026)',
      guests: 'couple',
      experience: 'bespoke',
    });
    setActiveCategory('All Expeditions');
  };

  const handleToggleSaveTour = (tourId: string) => {
    setSavedTourIds((prev) =>
      prev.includes(tourId) ? prev.filter((id) => id !== tourId) : [...prev, tourId]
    );
  };

  const handleToggleExperience = (exp: ExperienceItem) => {
    setSelectedExperienceIds((prev) =>
      prev.includes(exp.id) ? prev.filter((id) => id !== exp.id) : [...prev, exp.id]
    );
  };

  const handleToggleRhythm = (rhythmId: string) => {
    setSelectedRhythms((prev) =>
      prev.includes(rhythmId)
        ? prev.length > 1
          ? prev.filter((id) => id !== rhythmId)
          : prev
        : [...prev, rhythmId]
    );
  };

  const openBlankPlanner = (note = '') => {
    setPlannerPrefillTour(null);
    setPlannerPrefillNote(note);
    setPlannerOpen(true);
  };

  const handleCustomizeTour = (tour: TourPackage, guestCount: number) => {
    setActiveTour(null);
    setPlannerPrefillTour(tour);
    setPlannerPrefillNote(`Interested in "${tour.title}" for ${guestCount} guest(s).`);
    setPlannerOpen(true);
  };

  const handlePlanDestination = (destination: Destination) => {
    setActiveDestination(null);
    openBlankPlanner(`Please include ${destination.name} in our bespoke Sri Lanka itinerary.`);
  };

  const handlePlanFromGuide = (guideTitle: string) => {
    setActiveGuide(null);
    openBlankPlanner(`Inspired by travel guide: ${guideTitle}`);
  };

  const handleSubmitInquiry = (record: SubmittedInquiry) => {
    setInquiries((prev) => [record, ...prev]);
  };

  const shortlistCount = savedTourIds.length + selectedExperienceIds.length;

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Header
        activeSection={activeSection}
        currency={currency}
        onCurrencyChange={setCurrency}
        onNavigate={navigateToSection}
        onOpenTripPlanner={() => openBlankPlanner()}
        onOpenSavedDrawer={() => setSavedDrawerOpen(true)}
        savedCount={shortlistCount}
      />

      <main className="w-full pt-20 bg-surface flex-1">
        <div className="flex flex-col w-full text-on-surface">
          <HeroSection
            filters={searchFilters}
            onFiltersChange={setSearchFilters}
            onFindJourneys={handleFindJourneys}
            onExploreTours={() => navigateToSection('tours')}
            onPlanMyTrip={() => navigateToSection('custom-trip')}
          />

          <WhyChooseSection />

          <DestinationsSection onSelectDestination={setActiveDestination} />

          <ToursSection
            tours={filteredTours}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            currency={currency}
            searchActive={searchApplied}
            searchFilters={searchFilters}
            onClearSearch={handleClearSearch}
            onSelectTour={setActiveTour}
            savedTourIds={savedTourIds}
            onToggleSaveTour={handleToggleSaveTour}
          />

          <ExperiencesSection
            selectedExperienceIds={selectedExperienceIds}
            onToggleExperience={handleToggleExperience}
          />

          <HowItWorksSection />

          <CustomTripSection
            days={customDays}
            onDaysChange={setCustomDays}
            selectedRhythms={selectedRhythms}
            onToggleRhythm={handleToggleRhythm}
            currency={currency}
            selectedExperiencesCount={selectedExperienceIds.length}
            onBuildMyTrip={() => openBlankPlanner()}
          />

          <TestimonialsSection />

          <TravelGuidesSection onSelectGuide={setActiveGuide} />

          <FinalCtaSection
            onExploreAllTours={() => navigateToSection('tours')}
            onOpenTripPlanner={() => openBlankPlanner()}
          />
        </div>
      </main>

      <Footer
        onNavigate={navigateToSection}
        onOpenTripPlanner={() => openBlankPlanner()}
        onSelectFeaturedTour={() => setActiveTour(TOUR_PACKAGES[0])}
      />

      {/* Interactive Modals & Shortlist Drawer */}
      <TourItineraryModal
        tour={activeTour}
        currency={currency}
        isSaved={activeTour ? savedTourIds.includes(activeTour.id) : false}
        onToggleSave={handleToggleSaveTour}
        onClose={() => setActiveTour(null)}
        onCustomizeTour={handleCustomizeTour}
      />

      <DestinationModal
        destination={activeDestination}
        currency={currency}
        onClose={() => setActiveDestination(null)}
        onOpenTour={(tour) => {
          setActiveDestination(null);
          setActiveTour(tour);
        }}
        onPlanDestination={handlePlanDestination}
      />

      <GuideReaderModal
        article={activeGuide}
        onClose={() => setActiveGuide(null)}
        onPlanTripFromGuide={handlePlanFromGuide}
      />

      <TripPlannerModal
        isOpen={plannerOpen}
        onClose={() => setPlannerOpen(false)}
        initialDays={customDays}
        initialRhythms={selectedRhythms}
        initialGuests={GUEST_LABEL_MAP[searchFilters.guests] || '2 Adults (Private SUV)'}
        initialWhen={searchFilters.when}
        selectedExperienceIds={selectedExperienceIds}
        prefilledTour={plannerPrefillTour}
        prefilledNote={plannerPrefillNote}
        currency={currency}
        onSubmitInquiry={handleSubmitInquiry}
      />

      <SavedTripsDrawer
        isOpen={savedDrawerOpen}
        onClose={() => setSavedDrawerOpen(false)}
        savedTourIds={savedTourIds}
        selectedExperienceIds={selectedExperienceIds}
        inquiries={inquiries}
        currency={currency}
        onOpenTour={(tour) => setActiveTour(tour)}
        onRemoveSavedTour={handleToggleSaveTour}
        onRemoveExperience={(expId) =>
          setSelectedExperienceIds((prev) => prev.filter((id) => id !== expId))
        }
        onOpenTripPlanner={() => openBlankPlanner()}
      />
    </div>
  );
}
