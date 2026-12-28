import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { ASSETS, type PageRoute } from '../data/siteData';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

const NAV_LINKS: Array<{ label: string; page: PageRoute; sectionId?: string }> = [
  { label: 'Home', page: 'home' },
  { label: 'About', page: 'about' },
  { label: 'Services', page: 'services' },
  { label: 'Field Proof', page: 'home', sectionId: 'field-proof' },
  { label: 'Contact', page: 'contact' },
];

function formatDateTime(date: Date) {
  const datePart = date.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
  const timePart = date.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  });
  return { datePart, timePart };
}

export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const { datePart, timePart } = formatDateTime(now);

  const handleLinkClick = (page: PageRoute, sectionId?: string) => {
    setMobileOpen(false);
    onNavigate(page, sectionId);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#E2E8F0] bg-white/95 backdrop-blur-sm">
      {/* Top date & time bar */}
      <div className="bg-rj-cta-vivid text-white">
        <div className="mx-auto flex h-8 max-w-[1280px] items-center justify-between gap-4 px-5 text-xs sm:px-8">
          <span className="hidden font-medium text-slate-300 sm:inline">
            RisingJet Automation Solutions Pvt. Ltd.
          </span>
          <div className="ml-auto flex items-center gap-3 font-mono tabular-nums text-[11px] sm:text-xs">
            <span className="text-slate-200">{datePart}</span>
            <span className="text-slate-400" aria-hidden="true">|</span>
            <span className="font-medium text-white">{timePart}</span>
          </div>
        </div>
      </div>

      <div className="mx-auto flex h-[80px] max-w-[1280px] items-center justify-between gap-8 px-5 sm:h-[92px] sm:px-8">
        {/* Zone 1: Single enlarged brand element */}
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="flex shrink-0 cursor-pointer items-center whitespace-nowrap py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#072247] focus-visible:ring-offset-2"
          aria-label="RisingJet Automation Solutions Home"
        >
          <img
            src={ASSETS.logo}
            alt="RisingJet Automation Solutions Pvt. Ltd."
            className="h-12 w-auto object-contain sm:h-14 md:h-16"
          />
        </button>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary Navigation">
          {NAV_LINKS.map((link) => {
            const isActive = !link.sectionId && currentPage === link.page;
            return (
              <button
                key={link.label}
                type="button"
                onClick={() => handleLinkClick(link.page, link.sectionId)}
                className={`relative shrink-0 cursor-pointer whitespace-nowrap py-1 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#072247] focus-visible:ring-offset-2 ${
                  isActive ? 'text-[#072247]' : 'text-[#475569] hover:text-[#072247]'
                }`}
              >
                {link.label}
                {isActive && (
                  <span
                    className="absolute inset-x-0 -bottom-[2px] h-[2px] bg-[#D81B22]"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={() => handleLinkClick('contact', 'consultation-form')}
            className="hidden shrink-0 cursor-pointer whitespace-nowrap rounded-md bg-[#072247] px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#10325E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#072247] focus-visible:ring-offset-2 sm:inline-flex"
          >
            Request Consultation
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-md border border-[#E2E8F0] text-[#072247] transition-colors hover:bg-[#F1F5F9] md:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="border-b border-[#E2E8F0] bg-white px-5 pb-6 pt-3 shadow-lg md:hidden">
          <nav className="flex flex-col divide-y divide-[#F1F5F9]" aria-label="Mobile Navigation">
            {NAV_LINKS.map((link) => {
              const isActive = !link.sectionId && currentPage === link.page;
              return (
                <button
                  key={link.label}
                  type="button"
                  onClick={() => handleLinkClick(link.page, link.sectionId)}
                  className={`flex h-12 w-full cursor-pointer items-center justify-between text-left text-base font-medium transition-colors ${
                    isActive ? 'text-[#D81B22]' : 'text-[#0F172A] hover:text-[#072247]'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && <span className="h-1.5 w-1.5 rounded-full bg-[#D81B22]" aria-hidden="true" />}
                </button>
              );
            })}
          </nav>
          <button
            type="button"
            onClick={() => handleLinkClick('contact', 'consultation-form')}
            className="mt-4 flex h-11 w-full cursor-pointer items-center justify-center rounded-md bg-[#072247] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#10325E]"
          >
            Request Technical Consultation
          </button>
        </div>
      )}
    </header>
  );
}
