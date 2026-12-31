import { ChevronDown, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PRODUCTS, type ProductSlug } from '../data/productsData';
import { ASSETS, type PageRoute } from '../data/siteData';
import { getActiveFestival } from '../utils/festivals';
import { FestivalBurstOverlay, TopBarCrackers } from './FestivalCrackers';

function StarburstIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={`h-5 w-5 shrink-0 sm:h-6 sm:w-6 ${className}`}
      aria-hidden="true"
    >
      <path
        d="M12 1.5L13.9 8.2L20.5 6L15.8 11.1L22.5 12L15.8 12.9L20.5 18L13.9 15.8L12 22.5L10.1 15.8L3.5 18L8.2 12.9L1.5 12L8.2 11.1L3.5 6L10.1 8.2L12 1.5Z"
        fill="url(#rj-star-grad)"
      />
      <defs>
        <linearGradient id="rj-star-grad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FEF08A" />
          <stop offset="0.5" stopColor="#F59E0B" />
          <stop offset="1" stopColor="#FB7185" />
        </linearGradient>
      </defs>
    </svg>
  );
}

interface NavbarProps {
  currentPage: PageRoute;
  activeProductSlug?: ProductSlug | null;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
  onSelectProduct: (slug: ProductSlug) => void;
}

const NAV_LINKS_BEFORE: Array<{ label: string; page: PageRoute; sectionId?: string }> = [
  { label: 'Home', page: 'home' },
  { label: 'About', page: 'about' },
];

const NAV_LINKS_AFTER: Array<{ label: string; page: PageRoute; sectionId?: string }> = [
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

export function Navbar({
  currentPage,
  activeProductSlug,
  onNavigate,
  onSelectProduct,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [now, setNow] = useState(() => new Date());
  const [burstTrigger, setBurstTrigger] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const { datePart, timePart } = formatDateTime(now);
  const activeFestival = getActiveFestival(now);

  useEffect(() => {
    if (!activeFestival) return;
    const t = window.setTimeout(() => {
      setBurstTrigger((prev) => prev + 1);
    }, 450);
    return () => window.clearTimeout(t);
  }, [activeFestival?.id]);

  const handleLinkClick = (page: PageRoute, sectionId?: string) => {
    setMobileOpen(false);
    setProductsOpen(false);
    setMobileProductsOpen(false);
    onNavigate(page, sectionId);
  };

  const handleProductClick = (slug: ProductSlug) => {
    setMobileOpen(false);
    setProductsOpen(false);
    setMobileProductsOpen(false);
    onSelectProduct(slug);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b-2 border-[#072247]/20 bg-gradient-to-r from-white via-[#EFF6FF] to-[#FFF1F2] shadow-md backdrop-blur-sm">
      {activeFestival && (
        <FestivalBurstOverlay colors={activeFestival.colors} burstTrigger={burstTrigger} />
      )}

      {/* Top date, time & festival bar */}
      <div className="bg-rj-cta-vivid relative overflow-hidden text-white">
        {activeFestival && <TopBarCrackers colors={activeFestival.colors} />}

        <div
          className={`relative z-10 mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 sm:px-6 xl:flex-nowrap xl:gap-x-6 lg:px-8 ${
            activeFestival ? 'min-h-14 py-2.5' : 'min-h-12 py-2'
          }`}
        >
          {/* Left: Enlarged Colorful Company Name */}
          <span className="company-brand-colorful font-display max-w-full text-[15px] font-extrabold leading-tight tracking-tight sm:text-lg md:text-[20px] xl:shrink-0 xl:text-[22px]">
            RisingJet Automation Solutions Pvt. Ltd.
          </span>

          {/* Center: Bold Large Festive Greeting with Shimmer & Crackers */}
          {activeFestival && (
            <div className="order-3 flex w-full items-center justify-center xl:order-2 xl:w-auto xl:flex-1">
              <button
                type="button"
                onClick={() => setBurstTrigger((prev) => prev + 1)}
                title="Click for fireworks burst"
                className="festival-badge-glow group inline-flex cursor-pointer items-center gap-2.5 whitespace-nowrap rounded-full border-2 border-[#FDE047] bg-gradient-to-r from-[#0B1120]/95 via-[#1E1B4B]/95 to-[#4C0519]/95 px-5 py-1.5 transition-transform duration-150 hover:scale-[1.04] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FEF08A] sm:gap-3 sm:px-7 sm:py-2"
              >
                <StarburstIcon className="festival-star-twinkle" />
                <span className="festival-text-shimmer font-display text-base font-extrabold tracking-wide drop-shadow sm:text-lg md:text-[21px]">
                  {activeFestival.greeting}
                </span>
                <StarburstIcon className="festival-star-twinkle [animation-delay:1.1s]" />
              </button>
            </div>
          )}

          {/* Right: Enlarged Bold White Day, Date & Time */}
          <div className="order-2 ml-auto flex max-w-full flex-wrap items-center justify-end gap-x-2 gap-y-0.5 whitespace-nowrap font-display text-sm font-extrabold leading-tight tracking-tight text-white tabular-nums drop-shadow-sm sm:text-base md:text-[17px] xl:order-3 xl:ml-0 xl:shrink-0 xl:flex-nowrap xl:text-[18px] 2xl:text-[20px]">
            <span>{datePart}</span>
            <span className="text-white/75" aria-hidden="true">|</span>
            <span>{timePart}</span>
          </div>
        </div>
      </div>

      <div className="mx-auto flex h-[84px] max-w-[1280px] items-center justify-between gap-6 px-5 sm:h-[96px] sm:px-8 lg:gap-8">
        {/* Zone 1: Highlighted enlarged brand logo */}
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="flex shrink-0 cursor-pointer items-center whitespace-nowrap rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1.5 shadow-sm transition-shadow hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#072247] focus-visible:ring-offset-2"
          aria-label="RisingJet Automation Solutions Home"
        >
          <img
            src={ASSETS.logo}
            alt="RisingJet Automation Solutions Pvt. Ltd."
            className="h-12 w-auto object-contain sm:h-14 md:h-16"
          />
        </button>

        {/* Zone 2: Bold, color-highlighted navigation links with Products dropdown */}
        <nav
          className="hidden items-center gap-1.5 rounded-lg border border-[#BFDBFE] bg-white/90 p-1.5 shadow-xs md:flex lg:gap-2"
          aria-label="Primary Navigation"
        >
          {NAV_LINKS_BEFORE.map((link) => {
            const isActive = !activeProductSlug && !link.sectionId && currentPage === link.page;
            return (
              <button
                key={link.label}
                type="button"
                onClick={() => handleLinkClick(link.page, link.sectionId)}
                className={`relative shrink-0 cursor-pointer whitespace-nowrap rounded-md px-3 py-2 text-[14px] font-bold tracking-tight transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#072247] focus-visible:ring-offset-1 lg:px-3.5 lg:text-[15px] ${
                  isActive
                    ? 'bg-[#072247] text-white shadow-sm ring-1 ring-[#072247]'
                    : 'text-[#072247] hover:bg-[#DBEAFE] hover:text-[#072247]'
                }`}
              >
                {link.label}
                {isActive && (
                  <span
                    className="absolute inset-x-3 bottom-1 h-[2.5px] rounded-full bg-[#F87171]"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}

          {/* Products Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setProductsOpen(true)}
            onMouseLeave={() => setProductsOpen(false)}
          >
            <button
              type="button"
              onClick={() => setProductsOpen((prev) => !prev)}
              aria-expanded={productsOpen}
              className={`relative inline-flex shrink-0 cursor-pointer items-center gap-1 whitespace-nowrap rounded-md px-3 py-2 text-[14px] font-bold tracking-tight transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#072247] focus-visible:ring-offset-1 lg:px-3.5 lg:text-[15px] ${
                activeProductSlug
                  ? 'bg-[#072247] text-white shadow-sm ring-1 ring-[#072247]'
                  : 'text-[#072247] hover:bg-[#DBEAFE] hover:text-[#072247]'
              }`}
            >
              <span>Products</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-150 ${productsOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
              {activeProductSlug && (
                <span
                  className="absolute inset-x-3 bottom-1 h-[2.5px] rounded-full bg-[#F87171]"
                  aria-hidden="true"
                />
              )}
            </button>

            {productsOpen && (
              <div className="absolute left-0 top-full z-50 w-72 pt-2">
                <div className="overflow-hidden rounded-lg border border-[#BFDBFE] bg-white p-1.5 shadow-xl">
                  {PRODUCTS.map((prod) => {
                    const isCurrent = activeProductSlug === prod.slug;
                    return (
                      <button
                        key={prod.slug}
                        type="button"
                        onClick={() => handleProductClick(prod.slug)}
                        className={`flex w-full cursor-pointer flex-col rounded-md px-3 py-2.5 text-left transition-colors ${
                          isCurrent
                            ? 'bg-[#EFF6FF] text-[#072247]'
                            : 'text-[#0F172A] hover:bg-[#EFF6FF]'
                        }`}
                      >
                        <span className="text-sm font-bold text-[#072247]">{prod.navLabel}</span>
                        <span className="text-[11px] font-medium text-[#64748B]">
                          {prod.category}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {NAV_LINKS_AFTER.map((link) => {
            const isActive = !activeProductSlug && !link.sectionId && currentPage === link.page;
            return (
              <button
                key={link.label}
                type="button"
                onClick={() => handleLinkClick(link.page, link.sectionId)}
                className={`relative shrink-0 cursor-pointer whitespace-nowrap rounded-md px-3 py-2 text-[14px] font-bold tracking-tight transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#072247] focus-visible:ring-offset-1 lg:px-3.5 lg:text-[15px] ${
                  isActive
                    ? 'bg-[#072247] text-white shadow-sm ring-1 ring-[#072247]'
                    : 'text-[#072247] hover:bg-[#DBEAFE] hover:text-[#072247]'
                }`}
              >
                {link.label}
                {isActive && (
                  <span
                    className="absolute inset-x-3 bottom-1 h-[2.5px] rounded-full bg-[#F87171]"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single highlighted primary action */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={() => handleLinkClick('contact', 'consultation-form')}
            className="hidden shrink-0 cursor-pointer whitespace-nowrap rounded-md bg-[#D81B22] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-colors duration-150 hover:bg-[#B8141A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D81B22] focus-visible:ring-offset-2 sm:inline-flex"
          >
            Request Consultation
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-md border-2 border-[#072247]/20 bg-white text-[#072247] shadow-xs transition-colors hover:bg-[#DBEAFE] md:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="border-b-2 border-[#072247]/15 bg-gradient-to-b from-white to-[#EFF6FF] px-5 pb-6 pt-3 shadow-lg md:hidden">
          <nav className="flex flex-col gap-1.5" aria-label="Mobile Navigation">
            {NAV_LINKS_BEFORE.map((link) => {
              const isActive = !activeProductSlug && !link.sectionId && currentPage === link.page;
              return (
                <button
                  key={link.label}
                  type="button"
                  onClick={() => handleLinkClick(link.page, link.sectionId)}
                  className={`flex h-12 w-full cursor-pointer items-center justify-between rounded-md px-4 text-left text-base font-bold transition-colors ${
                    isActive
                      ? 'bg-[#072247] text-white shadow-sm'
                      : 'text-[#072247] hover:bg-[#DBEAFE]'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && <span className="h-2 w-2 rounded-full bg-[#F87171]" aria-hidden="true" />}
                </button>
              );
            })}

            {/* Mobile Products Accordion */}
            <div>
              <button
                type="button"
                onClick={() => setMobileProductsOpen((prev) => !prev)}
                className={`flex h-12 w-full cursor-pointer items-center justify-between rounded-md px-4 text-left text-base font-bold transition-colors ${
                  activeProductSlug
                    ? 'bg-[#072247] text-white shadow-sm'
                    : 'text-[#072247] hover:bg-[#DBEAFE]'
                }`}
              >
                <span>Products</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${mobileProductsOpen ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </button>
              {mobileProductsOpen && (
                <div className="mt-1 ml-3 flex flex-col gap-1 border-l-2 border-[#BFDBFE] pl-3">
                  {PRODUCTS.map((prod) => (
                    <button
                      key={prod.slug}
                      type="button"
                      onClick={() => handleProductClick(prod.slug)}
                      className={`cursor-pointer rounded-md px-3 py-2 text-left text-sm font-semibold ${
                        activeProductSlug === prod.slug
                          ? 'bg-[#DBEAFE] text-[#072247]'
                          : 'text-[#334155] hover:bg-[#EFF6FF]'
                      }`}
                    >
                      {prod.navLabel}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {NAV_LINKS_AFTER.map((link) => {
              const isActive = !activeProductSlug && !link.sectionId && currentPage === link.page;
              return (
                <button
                  key={link.label}
                  type="button"
                  onClick={() => handleLinkClick(link.page, link.sectionId)}
                  className={`flex h-12 w-full cursor-pointer items-center justify-between rounded-md px-4 text-left text-base font-bold transition-colors ${
                    isActive
                      ? 'bg-[#072247] text-white shadow-sm'
                      : 'text-[#072247] hover:bg-[#DBEAFE]'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && <span className="h-2 w-2 rounded-full bg-[#F87171]" aria-hidden="true" />}
                </button>
              );
            })}
          </nav>
          <button
            type="button"
            onClick={() => handleLinkClick('contact', 'consultation-form')}
            className="mt-4 flex h-11 w-full cursor-pointer items-center justify-center rounded-md bg-[#D81B22] px-5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#B8141A]"
          >
            Request Technical Consultation
          </button>
        </div>
      )}
    </header>
  );
}
