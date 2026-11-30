import React, { useState } from 'react';
import { BRAND_IMAGES } from '../data/travelData';
import { CurrencyCode } from '../types/travel';
import { SafeImage } from './SafeImage';

interface HeaderProps {
  activeSection: string;
  currency: CurrencyCode;
  onCurrencyChange: (currency: CurrencyCode) => void;
  onNavigate: (sectionId: string) => void;
  onOpenTripPlanner: () => void;
  onOpenSavedDrawer: () => void;
  savedCount: number;
}

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'destinations', label: 'Destinations' },
  { id: 'tours', label: 'Tours' },
  { id: 'experiences', label: 'Experiences' },
  { id: 'about-us', label: 'About Us' },
  { id: 'travel-guide', label: 'Travel Guide' },
  { id: 'contact', label: 'Contact' },
];

export const Header: React.FC<HeaderProps> = ({
  activeSection,
  currency,
  onCurrencyChange,
  onNavigate,
  onOpenTripPlanner,
  onOpenSavedDrawer,
  savedCount,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (id: string) => {
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-surface/90 backdrop-blur-xl shadow-[0_1px_8px_rgba(13,59,46,0.04)]">
      <div className="h-20 max-w-[1440px] mx-auto px-margin md:px-margin-tablet lg:px-margin-desktop flex items-center justify-between gap-space-md">
        {/* Brand */}
        <div className="flex items-center gap-space-sm shrink-0">
          <SafeImage
            src={BRAND_IMAGES.logo}
            alt="PRI Travels Logo"
            className="h-8 w-auto object-contain"
            fallbackLabel="PRI"
            loading="eager"
          />
          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            className="flex flex-col text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-secondary rounded-lg"
          >
            <span className="font-headline-sm text-headline-sm text-primary tracking-tight font-semibold whitespace-nowrap">
              PRI Travels
            </span>
            <span className="font-label-sm text-label-sm tracking-widest uppercase text-secondary whitespace-nowrap">
              Ceylon Sanctuary
            </span>
          </button>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden xl:flex items-center gap-space-xs" aria-label="Main navigation">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleLinkClick(link.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`px-space-sm py-space-xs font-label-lg text-label-lg transition-colors rounded-full whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-secondary ${
                  isActive
                    ? 'bg-secondary-container text-on-secondary-container font-semibold'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-space-sm shrink-0">
          <a
            href="https://wa.me/94743802818"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-space-xs px-space-sm py-1.5 rounded-full bg-surface-container text-secondary font-label-md text-label-md hover:bg-secondary-container hover:text-on-secondary-container transition-all whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-[18px]">chat</span>
            <span>WhatsApp</span>
          </a>

          <div className="relative inline-flex items-center bg-surface-container rounded-full px-2.5 py-1.5">
            <label htmlFor="currency-select" className="sr-only">
              Select Currency
            </label>
            <select
              id="currency-select"
              value={currency}
              onChange={(e) => onCurrencyChange(e.target.value as CurrencyCode)}
              className="appearance-none bg-transparent font-label-sm text-label-sm text-on-surface-variant focus:outline-none cursor-pointer pr-4 font-semibold"
            >
              <option value="USD">USD</option>
              <option value="LKR">LKR</option>
              <option value="EUR">EUR</option>
            </select>
            <span className="material-symbols-outlined text-sm text-on-surface-variant pointer-events-none -ml-3.5">
              expand_more
            </span>
          </div>

          <button
            type="button"
            onClick={onOpenTripPlanner}
            className="hidden sm:inline-flex items-center justify-center px-space-md py-2.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-lg text-label-lg font-bold shadow-[0_8px_24px_-4px_rgba(224,135,38,0.25)] hover:bg-tertiary-fixed-dim transition-all whitespace-nowrap shrink-0 cursor-pointer"
          >
            Plan Your Trip
          </button>

          <button
            type="button"
            onClick={onOpenSavedDrawer}
            aria-label="Open saved journeys and trip inquiries"
            className="relative flex items-center pl-1 cursor-pointer group focus-visible:outline-2 focus-visible:outline-secondary rounded-full"
            title="Saved Journeys & Inquiries"
          >
            <SafeImage
              src={BRAND_IMAGES.profileAvatar}
              alt="Traveler Profile"
              className="w-8 h-8 rounded-full object-cover ring-2 ring-surface-container-high group-hover:ring-secondary transition-all"
              fallbackLabel="PT"
              loading="eager"
            />
            {savedCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-secondary text-on-secondary text-[10px] font-bold flex items-center justify-center tabular-nums shadow-sm">
                {savedCount}
              </span>
            )}
          </button>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            className="xl:hidden w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-primary hover:bg-secondary-container transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[22px]">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-surface-container-lowest border-t border-surface-container shadow-lg px-margin md:px-margin-tablet py-4">
          <div className="flex flex-col gap-1.5">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleLinkClick(link.id)}
                  className={`w-full text-left px-4 py-2.5 rounded-xl font-label-lg text-label-lg transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-secondary-container text-on-secondary-container font-semibold'
                      : 'text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
            <div className="pt-2 mt-2 border-t border-surface-container flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenTripPlanner();
                }}
                className="flex-1 py-2.5 px-4 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-lg text-label-lg font-bold text-center cursor-pointer"
              >
                Plan Your Trip
              </button>
              <a
                href="https://wa.me/94743802818"
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-4 rounded-full bg-surface-container text-secondary font-label-md text-label-md font-semibold inline-flex items-center gap-1.5"
              >
                <span className="material-symbols-outlined text-[18px]">chat</span>
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
