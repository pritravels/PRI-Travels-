import React from 'react';
import { BRAND_IMAGES } from '../data/travelData';
import { SafeImage } from './SafeImage';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onOpenTripPlanner: () => void;
  onSelectFeaturedTour: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onOpenTripPlanner,
  onSelectFeaturedTour,
}) => {
  return (
    <footer className="w-full bg-primary text-surface-bright pt-space-xl pb-space-lg border-t border-primary-container/60">
      <div className="max-w-[1440px] mx-auto px-margin md:px-margin-tablet lg:px-margin-desktop">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-space-lg pb-space-lg">
          {/* Brand Column */}
          <div className="lg:col-span-4 flex flex-col gap-space-md">
            <div className="flex items-center gap-space-sm">
              <SafeImage
                src={BRAND_IMAGES.logo}
                alt="PRI Travels Logo"
                fallbackLabel="PRI"
                className="h-8 w-auto object-contain brightness-0 invert"
              />
              <span className="font-headline-sm text-headline-sm text-surface-container-lowest font-medium tracking-tight">
                PRI Travels
              </span>
            </div>
            <p className="font-display-hero-mobile text-headline-md-mobile text-primary-fixed-dim italic leading-tight">
              Discover Sri Lanka, Your Way.
            </p>
            <p className="font-body-sm text-body-sm text-surface-container-high max-w-sm">
              Handcrafted luxury expeditions, colonial tea bungalow retreats, and private coastal
              sanctuaries curated for discerning global travelers.
            </p>
            <div className="flex items-center gap-space-xs pt-space-xs">
              <a
                aria-label="Instagram"
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-primary-container flex items-center justify-center text-primary-fixed hover:bg-secondary hover:text-on-secondary transition-colors"
              >
                <span className="material-symbols-outlined text-[18px]">photo_camera</span>
              </a>
              <a
                aria-label="YouTube"
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-primary-container flex items-center justify-center text-primary-fixed hover:bg-secondary hover:text-on-secondary transition-colors"
              >
                <span className="material-symbols-outlined text-[18px]">smart_display</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 flex flex-col gap-space-sm">
            <h2 className="font-label-sm text-label-sm uppercase tracking-wider text-primary-fixed">
              Quick Links
            </h2>
            <ul className="flex flex-col gap-2 font-body-sm text-body-sm text-surface-container-highest">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="hover:text-primary-fixed-dim transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('destinations')}
                  className="hover:text-primary-fixed-dim transition-colors cursor-pointer"
                >
                  Destinations
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('tours')}
                  className="hover:text-primary-fixed-dim transition-colors cursor-pointer"
                >
                  Tours
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('experiences')}
                  className="hover:text-primary-fixed-dim transition-colors cursor-pointer"
                >
                  Experiences
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about-us')}
                  className="hover:text-primary-fixed-dim transition-colors cursor-pointer"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="hover:text-primary-fixed-dim transition-colors cursor-pointer"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Travel Links */}
          <div className="lg:col-span-3 flex flex-col gap-space-sm">
            <h2 className="font-label-sm text-label-sm uppercase tracking-wider text-primary-fixed">
              Travel
            </h2>
            <ul className="flex flex-col gap-2 font-body-sm text-body-sm text-surface-container-highest">
              <li>
                <button
                  type="button"
                  onClick={onSelectFeaturedTour}
                  className="hover:text-primary-fixed-dim transition-colors cursor-pointer"
                >
                  Sri Lanka Highlights
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenTripPlanner}
                  className="hover:text-primary-fixed-dim transition-colors cursor-pointer"
                >
                  Custom Trips
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about-us')}
                  className="hover:text-primary-fixed-dim transition-colors cursor-pointer"
                >
                  Private Chauffeur &amp; Transfers
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('destinations')}
                  className="hover:text-primary-fixed-dim transition-colors cursor-pointer"
                >
                  Luxury Stays
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('travel-guide')}
                  className="hover:text-primary-fixed-dim transition-colors cursor-pointer"
                >
                  Travel Guide
                </button>
              </li>
            </ul>
          </div>

          {/* Contact & Concierge */}
          <div className="lg:col-span-3 flex flex-col gap-space-sm">
            <h2 className="font-label-sm text-label-sm uppercase tracking-wider text-primary-fixed">
              Contact &amp; Concierge
            </h2>
            <div className="flex flex-col gap-2.5 font-body-sm text-body-sm text-surface-container-highest">
              <div className="flex items-start gap-2">
                <span className="material-symbols-outlined text-[18px] text-primary-fixed-dim">
                  support_agent
                </span>
                <div>
                  <span className="block font-semibold text-surface-container-lowest">
                    24/7 WhatsApp Concierge
                  </span>
                  <a
                    href="https://wa.me/94743802818"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary-fixed-dim transition-colors tabular-nums"
                  >
                    +94 743802818
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px] text-primary-fixed-dim">
                  call
                </span>
                <span className="tabular-nums">+94 11 234 5678</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px] text-primary-fixed-dim">
                  mail
                </span>
                <a
                  href="mailto:pritravels@gmail.com"
                  className="hover:text-primary-fixed-dim transition-colors"
                >
                  pritravels@gmail.com
                </a>
              </div>
              <div className="flex items-start gap-2 pt-1">
                <span className="material-symbols-outlined text-[18px] text-primary-fixed-dim">
                  location_on
                </span>
                <span>Ambalangoda, Galle, Sri Lanka.</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Licensing */}
        <div className="pt-space-md border-t border-primary-container/60 flex flex-col md:flex-row items-center justify-between gap-space-md">
          <div className="flex flex-wrap items-center gap-space-sm text-xs text-primary-fixed-dim font-label-sm">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-container">
              <span className="material-symbols-outlined text-[15px]">verified</span>
              SLTDA Licensed Agent (No. TA/2026/041)
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-container">
              <span className="material-symbols-outlined text-[15px]">shield</span>
              Safe Travels Stamp Certified
            </span>
          </div>
          <p className="font-body-sm text-body-sm text-surface-container-high text-center md:text-right">
            © 2026 PRI Travels (Pvt) Ltd. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
