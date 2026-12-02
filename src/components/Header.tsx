import React, { useEffect, useRef, useState } from 'react';
import { ViewState } from '../types';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  currentView: ViewState;
  onNavigateHome: () => void;
  onTriggerUpload: () => void;
  onOpenHelpModal?: () => void;
}

const GUIDE_LINKS: { label: string; href: string; view: ViewState; subtitle: string }[] = [
  {
    label: 'Transparent PNG Guide',
    href: '/how-to-make-a-background-transparent',
    view: 'transparent-png-guide',
    subtitle: '32-bit RGBA alpha transparency',
  },
  {
    label: 'White Product Photo Guide',
    href: '/white-background-for-product-photos',
    view: 'white-background-guide',
    subtitle: 'Pure #FFFFFF product cutouts',
  },
  {
    label: 'Solid Color Background Guide',
    href: '/change-photo-background-color',
    view: 'change-color-guide',
    subtitle: '17 color presets & custom HEX',
  },
];

export const Header: React.FC<HeaderProps> = ({
  currentView,
  onNavigateHome,
  onTriggerUpload,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [guidesDropdownOpen, setGuidesDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  const isGuideActive =
    currentView === 'transparent-png-guide' ||
    currentView === 'white-background-guide' ||
    currentView === 'change-color-guide';

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setGuidesDropdownOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setGuidesDropdownOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleUploadCta = () => {
    if (currentView === 'home') {
      const heroEl = document.getElementById('hero');
      if (heroEl) {
        heroEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      onTriggerUpload();
    } else {
      if (typeof window !== 'undefined' && window.history) {
        window.history.pushState({}, '', '/');
      }
      onNavigateHome();
      setTimeout(() => {
        const heroEl = document.getElementById('hero');
        if (heroEl) {
          heroEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        onTriggerUpload();
      }, 80);
    }
  };

  return (
    <>
      <header className="bg-white border-b border-[#E5E7EB] sticky top-0 z-40 h-16">
        <div className="flex justify-between items-center w-full px-4 sm:px-6 md:px-12 max-w-7xl mx-auto h-16">
          {/* 1. Left — Brand Identity (uses <span> inside BrandLogo, never <h1>) */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigateHome();
            }}
            aria-label="CutColor Home"
            className="flex items-center text-left shrink-0 whitespace-nowrap focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#4F46E5] rounded-xl cursor-pointer"
          >
            <BrandLogo size={36} />
          </a>

          {/* 2. Center — Clean Navigation Links (Exactly 4 top-level items on desktop) */}
          <nav
            aria-label="Main Navigation"
            className="hidden md:flex items-center gap-7 text-[14px] whitespace-nowrap"
          >
            {/* Item 1: Home */}
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigateHome();
              }}
              aria-current={currentView === 'home' ? 'page' : undefined}
              className={`font-medium transition-colors hover:text-[#4F46E5] whitespace-nowrap cursor-pointer ${
                currentView === 'home' ? 'text-[#4F46E5] font-semibold' : 'text-[#6B7280]'
              }`}
            >
              Home
            </a>

            {/* Item 2: Guides (Accessible Dropdown) */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setGuidesDropdownOpen(true)}
              onMouseLeave={() => setGuidesDropdownOpen(false)}
            >
              <button
                type="button"
                aria-haspopup="true"
                aria-expanded={guidesDropdownOpen}
                onClick={() => setGuidesDropdownOpen((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 font-medium transition-colors hover:text-[#4F46E5] whitespace-nowrap focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#4F46E5] rounded-md py-1 cursor-pointer ${
                  isGuideActive ? 'text-[#4F46E5] font-semibold' : 'text-[#6B7280]'
                }`}
              >
                <span>Guides</span>
                <svg
                  aria-hidden="true"
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={`transition-transform duration-150 ${
                    guidesDropdownOpen ? 'rotate-180' : ''
                  }`}
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>

              <div
                className={`absolute left-0 top-full pt-2 w-68 z-50 transition-all duration-150 ${
                  guidesDropdownOpen
                    ? 'visible opacity-100 translate-y-0 pointer-events-auto'
                    : 'invisible opacity-0 -translate-y-1 pointer-events-none'
                }`}
              >
                <div
                  role="menu"
                  aria-label="SEO Guides"
                  className="bg-white rounded-xl border border-[#E5E7EB] shadow-lg p-2 space-y-1"
                >
                  {GUIDE_LINKS.map((guide) => {
                    const active = currentView === guide.view;
                    return (
                      <a
                        key={guide.href}
                        href={guide.href}
                        role="menuitem"
                        aria-current={active ? 'page' : undefined}
                        onClick={() => setGuidesDropdownOpen(false)}
                        className={`block px-3 py-2 rounded-lg transition-colors ${
                          active
                            ? 'bg-indigo-50 text-[#4F46E5]'
                            : 'text-[#111827] hover:bg-[#F9FAFB]'
                        }`}
                      >
                        <div className="text-[13px] font-semibold leading-snug">
                          {guide.label}
                        </div>
                        <div className="text-[11px] text-[#6B7280] mt-0.5">
                          {guide.subtitle}
                        </div>
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Item 3: How It Works */}
            <a
              href="/how-it-works"
              aria-current={currentView === 'how-it-works' ? 'page' : undefined}
              className={`hover:text-[#4F46E5] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                currentView === 'how-it-works' ? 'text-[#4F46E5] font-semibold' : 'text-[#6B7280]'
              }`}
            >
              How It Works
            </a>

            {/* Item 4: Contact */}
            <a
              href="/contact"
              aria-current={currentView === 'contact' ? 'page' : undefined}
              className={`hover:text-[#4F46E5] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                currentView === 'contact' ? 'text-[#4F46E5] font-semibold' : 'text-[#6B7280]'
              }`}
            >
              Contact
            </a>
          </nav>

          {/* 3. Right — Primary CTA Button & Mobile Menu Toggle */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={handleUploadCta}
              className="bg-[#4F46E5] hover:bg-[#4338CA] active:bg-[#3730A3] text-white text-[13px] sm:text-[14px] px-3.5 sm:px-4 py-2 rounded-xl font-medium shadow-xs transition-all flex items-center gap-2 whitespace-nowrap focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#4F46E5] cursor-pointer"
            >
              <svg
                aria-hidden="true"
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="shrink-0"
              >
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="17 8 12 3 7 8" />
                <line x1="12" x2="12" y1="3" y2="15" />
              </svg>
              <span className="hidden sm:inline">Upload Image</span>
              <span className="sm:hidden text-[12px]">Upload</span>
            </button>

            {/* Mobile Hamburger Menu Button */}
            <button
              type="button"
              aria-label="Open menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden w-9 h-9 rounded-lg flex items-center justify-center text-[#6B7280] hover:text-[#111827] hover:bg-[#F3F4F6] focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#4F46E5] cursor-pointer"
            >
              <svg
                aria-hidden="true"
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="4" x2="20" y1="6" y2="6" />
                <line x1="4" x2="20" y1="12" y2="12" />
                <line x1="4" x2="20" y1="18" y2="18" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation Overlay */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-50 flex md:hidden"
        >
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative bg-white w-4/5 max-w-[320px] h-full p-6 shadow-xl flex flex-col justify-between z-10 overflow-y-auto">
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-[#E5E7EB]">
                <BrandLogo size={32} />
                <button
                  type="button"
                  aria-label="Close menu"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1.5 rounded-lg hover:bg-[#F3F4F6] text-[#6B7280] focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#4F46E5] cursor-pointer"
                >
                  <svg
                    aria-hidden="true"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M18 6 6 18" />
                    <path d="m6 6 12 12" />
                  </svg>
                </button>
              </div>

              <nav aria-label="Mobile Navigation" className="flex flex-col space-y-2 font-medium text-[14px]">
                <a
                  href="/"
                  aria-current={currentView === 'home' ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    setMobileMenuOpen(false);
                    onNavigateHome();
                  }}
                  className={`text-left py-2 px-2.5 rounded-lg hover:bg-indigo-50 ${
                    currentView === 'home' ? 'text-[#4F46E5] font-semibold bg-indigo-50/60' : 'text-[#4B5563]'
                  }`}
                >
                  Home
                </a>

                <div className="py-1.5">
                  <span className="text-[11px] font-semibold text-[#9CA3AF] uppercase tracking-wider px-2.5 block mb-1.5">
                    Guides
                  </span>
                  <div className="space-y-1">
                    {GUIDE_LINKS.map((guide) => {
                      const active = currentView === guide.view;
                      return (
                        <a
                          key={guide.href}
                          href={guide.href}
                          aria-current={active ? 'page' : undefined}
                          onClick={() => setMobileMenuOpen(false)}
                          className={`block py-2 px-2.5 rounded-lg hover:bg-[#F3F4F6] text-[13px] ${
                            active ? 'text-[#4F46E5] font-semibold bg-indigo-50/60' : 'text-[#4B5563]'
                          }`}
                        >
                          {guide.label}
                        </a>
                      );
                    })}
                  </div>
                </div>

                <a
                  href="/how-it-works"
                  aria-current={currentView === 'how-it-works' ? 'page' : undefined}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-left py-2 px-2.5 rounded-lg hover:bg-[#F3F4F6] transition-colors ${
                    currentView === 'how-it-works'
                      ? 'text-[#4F46E5] font-semibold bg-indigo-50/60'
                      : 'text-[#4B5563]'
                  }`}
                >
                  How It Works
                </a>

                <a
                  href="/contact"
                  aria-current={currentView === 'contact' ? 'page' : undefined}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-left py-2 px-2.5 rounded-lg hover:bg-[#F3F4F6] transition-colors ${
                    currentView === 'contact'
                      ? 'text-[#4F46E5] font-semibold bg-indigo-50/60'
                      : 'text-[#4B5563]'
                  }`}
                >
                  Contact
                </a>
              </nav>
            </div>

            <div className="pt-6 border-t border-[#E5E7EB] space-y-3">
              <div className="flex items-center gap-2 text-[#6B7280] text-[12px]">
                <svg
                  aria-hidden="true"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#10B981"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="shrink-0"
                >
                  <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                </svg>
                <span>Private in-browser processing</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleUploadCta();
                }}
                className="w-full bg-[#4F46E5] hover:bg-[#4338CA] text-white font-semibold py-2.5 rounded-xl shadow-xs text-center flex items-center justify-center gap-2 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#4F46E5] cursor-pointer"
              >
                <svg
                  aria-hidden="true"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="17 8 12 3 7 8" />
                  <line x1="12" x2="12" y1="3" y2="15" />
                </svg>
                <span>Upload Image</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

