import { ArrowRight, Check, Play } from 'lucide-react';
import { useState } from 'react';
import { CentralizedMrpSection } from '../components/CentralizedMrpSection';
import { WhatsAppIcon } from '../components/FloatingContact';
import { PlantGallerySection } from '../components/PlantGallerySection';
import { SafeImage, VideoCard } from '../components/SafeMedia';
import {
  ClientIndustriesSection,
  TrustStatsBar,
} from '../components/TrustAndIndustriesSection';
import { PRODUCTS, type ProductSlug } from '../data/productsData';
import {
  AI_MONITORED_ITEMS,
  ASSETS,
  COMPANY_INFO,
  CONTROLLER_INTEGRATIONS,
  CONTROLLER_VIEWS,
  HARDWARE_SHOWCASE,
  PRINT_SAMPLES,
  VIDEO_GALLERY,
  WHAT_WE_DO,
  WHY_RISINGJET,
  type MediaAsset,
  type PageRoute,
} from '../data/siteData';
import { trackWhatsAppClick } from '../utils/analytics';

interface HomePageProps {
  onNavigate: (page: PageRoute, sectionId?: string, challenge?: string) => void;
  onSelectVideo: (asset: MediaAsset) => void;
  onSelectProduct: (slug: ProductSlug) => void;
}

const AI_DEMOS = [
  {
    id: 'ai-mrp-interlock',
    label: 'Print Verification & Interlock',
    caption: 'Camera 662BC1 P2 · Tracks total bags, printed bags, and unprinted bags to trip the belt or raise an alarm.',
    src: ASSETS.videoAiMrpInterlock,
  },
  {
    id: 'ai-counter-attached',
    label: 'Attached Bag Counting',
    caption: 'Camera 01 · Separates and counts touching or overlapping bags moving rapidly onto truck loading conveyors.',
    src: ASSETS.videoAiCounterAttached,
  },
  {
    id: 'ai-counter-dust',
    label: 'Heavy Dust Counting',
    caption: 'Camera 694LM1 · Reliably detects and counts every passing cement bag even through dense airborne dust clouds.',
    src: ASSETS.videoAiCounterDust,
  },
];

const PROTECTION_FLOW = [
  { step: '01', label: 'Detect Bag / Product' },
  { step: '02', label: 'Trigger Printing' },
  { step: '03', label: 'Verify Printing' },
  { step: '04', label: 'Detect Non-Printing' },
  { step: '05', label: 'Generate Alarm' },
  { step: '06', label: 'Trip / Stop Belt' },
];

const AI_FLOW = ['Detect', 'Count', 'Identify', 'Verify', 'Alert'];

const ENGINEERING_PROCESS = [
  'Understand',
  'Design',
  'Integrate',
  'Install',
  'Commission',
  'Support',
];

export function HomePage({ onNavigate, onSelectVideo, onSelectProduct }: HomePageProps) {
  const [activeControllerIdx, setActiveControllerIdx] = useState(0);
  const [activeAiDemoIdx, setActiveAiDemoIdx] = useState(0);
  const [videoFilter, setVideoFilter] = useState<'all' | 'printing' | 'ai-vision' | 'adhesion'>('all');

  const activeController = CONTROLLER_VIEWS[activeControllerIdx];
  const activeAiDemo = AI_DEMOS[activeAiDemoIdx];
  const primaryPhone = COMPANY_INFO.phones[0];
  const heroWaHref = `https://wa.me/${primaryPhone.href.replace(/\D/g, '')}?text=${encodeURIComponent(
    'Hello RisingJet Automation Solutions, please share quotation and details for your industrial bag printing and AI bag counting machines.',
  )}`;

  const filteredVideos =
    videoFilter === 'all'
      ? VIDEO_GALLERY
      : VIDEO_GALLERY.filter((video) => video.category === videoFilter);

  const heroVideoAsset = VIDEO_GALLERY.find((v) => v.id === 'paper-bag-printing-1') || VIDEO_GALLERY[0];

  return (
    <div className="bg-rj-hero-vivid text-[#0F172A]">
      {/* 1. CLEANER BUYER-FOCUSED HERO SECTION */}
      <section className="bg-rj-hero-vivid border-b border-blue-200/60">
        <div className="mx-auto max-w-[1280px] px-5 pb-12 pt-10 sm:px-8 lg:pb-14 lg:pt-14">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Copy Column — clear & procurement friendly */}
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-xs font-bold uppercase tracking-wide text-[#D81B22]">
                Made in India · Cement, Fertilizer &amp; Chemical Plants
              </p>

              <h1 className="mt-3 text-[clamp(2.1rem,3.8vw,3.3rem)] font-bold leading-[1.08] tracking-tight text-[#072247]">
                Industrial Bag Printing &amp; AI Counting Machines
              </h1>

              <p className="mt-4 max-w-[54ch] text-base leading-relaxed text-[#334155]">
                Stop unprinted bags and cut ink lock-in. Reliable MRP &amp; batch printers, accurate AI bag counters, and open-platform inks engineered and serviced in India.
              </p>

              {/* Prominent WhatsApp & Get Quote CTAs */}
              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href={heroWaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackWhatsAppClick({
                      phone_number: primaryPhone.number,
                      department: primaryPhone.department,
                      location: 'hero_cta',
                    })
                  }
                  className="inline-flex items-center gap-2 rounded-md bg-[#16A34A] px-6 py-3.5 text-sm font-bold text-white shadow-md transition-colors hover:bg-[#15803D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A] focus-visible:ring-offset-2"
                >
                  <WhatsAppIcon className="h-4.5 w-4.5" />
                  <span>WhatsApp Us</span>
                </a>

                <button
                  type="button"
                  onClick={() => onNavigate('contact', 'consultation-form')}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-[#072247] px-6 py-3.5 text-sm font-bold text-white shadow-md transition-colors hover:bg-[#10325E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#072247] focus-visible:ring-offset-2"
                >
                  <span>Get Quote / Plant Consultation</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-bold text-[#072247]">
                <button
                  type="button"
                  onClick={() => {
                    const el = document.getElementById('field-proof');
                    el?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="cursor-pointer underline-offset-4 hover:text-[#D81B22] hover:underline"
                >
                  Watch Live Plant Trials ↓
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const el = document.getElementById('centralized-mrp');
                    el?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="cursor-pointer underline-offset-4 hover:text-[#D81B22] hover:underline"
                >
                  Open Live MRP Simulator ↓
                </button>
              </div>
            </div>

            {/* Right Dominant Media: Live Trial Video + Real Machine Image Slot */}
            <div className="grid grid-cols-1 gap-4 lg:col-span-6">
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-[#CBD5E1] bg-[#04152D] shadow-md">
                <video
                  src={ASSETS.videoPaperBags1}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="h-full w-full object-cover"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#04152D]/85 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 sm:p-5">
                  <div>
                    <p className="text-[11px] font-semibold text-[#FDE047]">
                      Live Plant Trial · Shree Cement (Magna Solid Concrete)
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-white sm:text-base">
                      Print. Verify. Count. Protect.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectVideo(heroVideoAsset)}
                    className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-md bg-white px-3 py-1.5 text-xs font-bold text-[#072247] transition-colors hover:bg-slate-100"
                  >
                    <Play className="h-3.5 w-3.5 fill-[#072247]" aria-hidden="true" />
                    <span>Expand</span>
                  </button>
                </div>
              </div>

              {/* Real Machine Image Slot paired cleanly below video */}
              <div className="flex flex-col items-stretch gap-3 rounded-xl border border-[#CBD5E1] bg-white p-3 shadow-sm sm:flex-row sm:items-center">
                <div className="aspect-[16/10] w-full shrink-0 overflow-hidden rounded-lg border border-[#E2E8F0] bg-white p-1 sm:w-44">
                  <img
                    src={ASSETS.controllerStudio}
                    alt="RisingJet RJA/DOD/PRO stainless steel industrial bag printing controller"
                    className="h-full w-full object-contain"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between gap-2 px-1">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wide text-[#D81B22]">
                      Featured Machine · RJA/DOD/PRO
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-[#072247]">
                      Dual-Head Stainless Steel MRP Controller &amp; Interlock
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                    <button
                      type="button"
                      onClick={() => onSelectProduct('mrp-belt-interlock-controller')}
                      className="cursor-pointer text-xs font-bold text-[#072247] underline-offset-2 hover:text-[#D81B22] hover:underline"
                    >
                      View Machine Specs →
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const el = document.getElementById('plant-gallery');
                        el?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="cursor-pointer text-xs font-semibold text-[#475569] hover:text-[#072247]"
                    >
                      See All Photos
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Compact Trust & Stats Bar */}
          <TrustStatsBar />

          {/* Direct Links to 5 Dedicated SEO Product Pages */}
          <div className="mt-8 rounded-xl border border-blue-200/90 bg-white/85 p-4 shadow-xs sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-extrabold uppercase tracking-wide text-[#072247]">
                Explore Flagship Products
              </p>
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="cursor-pointer text-xs font-bold text-[#D81B22] hover:underline"
              >
                All 14 Services →
              </button>
            </div>
            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
              {PRODUCTS.map((prod) => (
                <button
                  key={prod.slug}
                  type="button"
                  onClick={() => onSelectProduct(prod.slug)}
                  className="group flex cursor-pointer items-center justify-between gap-2 rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-left transition-all hover:border-[#072247] hover:bg-[#EFF6FF]"
                >
                  <span className="text-xs font-bold leading-snug text-[#072247] group-hover:text-[#D81B22]">
                    {prod.shortTitle}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#64748B] group-hover:text-[#D81B22]" aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. CORE TECHNOLOGY — ONE CONTROLLER */}
      <section className="bg-rj-band-sky border-b border-indigo-200/60 py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-wide text-[#D81B22]">Our Core Technology</p>
            <h2 className="mt-2.5 text-[clamp(1.75rem,3vw,2.5rem)] font-bold tracking-tight text-[#072247]">
              One Controller. Complete Printing Protection.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#475569]">
              RisingJet has developed an integrated MRP &amp; Batch Printing Controller that brings production-critical functions together in a single stainless steel control platform—reducing the need for multiple separate devices to detect failures and protect your line.
            </p>
          </div>

          {/* 6-step protection sequence */}
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {PROTECTION_FLOW.map((item, idx) => (
              <div
                key={item.step}
                className="relative flex flex-col justify-between rounded-md border border-[#E2E8F0] bg-white p-4"
              >
                <span className="font-mono text-xs font-medium tabular-nums text-[#D81B22]">
                  {item.step}
                </span>
                <p className="mt-3 text-sm font-semibold leading-snug text-[#072247]">
                  {item.label}
                </p>
                {idx < PROTECTION_FLOW.length - 1 && (
                  <span
                    className="mt-2 hidden text-xs text-[#94A3B8] lg:block"
                    aria-hidden="true"
                  >
                    → Next
                  </span>
                )}
              </div>
            ))}
          </div>

          {/* Hardware Interactive Viewer + Capabilities */}
          <div className="mt-12 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
            {/* Controller photo tabs */}
            <div className="flex flex-col overflow-hidden rounded-lg border border-[#E2E8F0] bg-white lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2 border-b border-indigo-200 bg-gradient-to-r from-[#EFF6FF] via-[#FFF1F2] to-[#FEFCE8] p-3">
                {CONTROLLER_VIEWS.map((view, idx) => {
                  const colorStyles = [
                    {
                      active: 'bg-[#072247] text-white border-[#072247] shadow-md ring-2 ring-[#072247]/25',
                      inactive: 'bg-[#DBEAFE] text-[#072247] border-[#93C5FD] hover:bg-[#BFDBFE]',
                    },
                    {
                      active: 'bg-[#D81B22] text-white border-[#D81B22] shadow-md ring-2 ring-[#D81B22]/25',
                      inactive: 'bg-[#FFE4E6] text-[#9F1239] border-[#FDA4AF] hover:bg-[#FECDD3]',
                    },
                    {
                      active: 'bg-[#0F766E] text-white border-[#0F766E] shadow-md ring-2 ring-[#0F766E]/25',
                      inactive: 'bg-[#CCFBF1] text-[#115E59] border-[#5EEAD4] hover:bg-[#99F6E4]',
                    },
                    {
                      active: 'bg-[#C2410C] text-white border-[#C2410C] shadow-md ring-2 ring-[#C2410C]/25',
                      inactive: 'bg-[#FFEDD5] text-[#9A3412] border-[#FDBA74] hover:bg-[#FED7AA]',
                    },
                  ];
                  const style = colorStyles[idx % colorStyles.length];
                  return (
                    <button
                      key={view.id}
                      type="button"
                      onClick={() => setActiveControllerIdx(idx)}
                      className={`cursor-pointer whitespace-nowrap rounded-md border px-4 py-2.5 text-sm font-bold tracking-tight transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#072247] ${
                        idx === activeControllerIdx ? style.active : style.inactive
                      }`}
                    >
                      {view.label}
                    </button>
                  );
                })}
              </div>

              <SafeImage
                src={activeController.src}
                alt={activeController.alt}
                containerClassName="aspect-[16/10] w-full bg-white p-3"
                className="h-full w-full object-contain"
              />

              <div className="p-6">
                <p className="font-mono text-xs font-bold text-[#D81B22]">
                  {activeController.specs.join(' · ')}
                </p>
                <h3 className="mt-2 text-xl font-bold text-[#072247]">
                  {activeController.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                  {activeController.description}
                </p>
              </div>
            </div>

            {/* Integration List + Trip Callout */}
            <div className="flex flex-col justify-between gap-6 lg:col-span-5">
              <div className="rounded-lg border border-[#E2E8F0] bg-white p-6 sm:p-7">
                <h3 className="text-lg font-semibold text-[#072247]">
                  Our Controller Can Integrate
                </h3>
                <ul className="mt-5 space-y-2.5">
                  {CONTROLLER_INTEGRATIONS.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#334155]">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#D81B22]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-rj-cta-vivid rounded-lg p-6 text-white shadow-sm sm:p-7">
                <h3 className="text-lg font-semibold text-white">
                  If Printing Stops — Production Doesn&apos;t Continue Blindly.
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-200">
                  Where configured, if a printing failure occurs because of a controller, print head, ink, sensor, communication or related issue, the system generates an alarm and initiates a belt stop/trip to prevent non-printed bags from continuing down the line.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. AI CAMERA-BASED BAG COUNTING (DARK CONTRAST BAND) */}
      <section className="bg-rj-band-navy py-20 text-white lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wide text-[#F87171]">
                AI Camera-Based Bag Counting
              </p>
              <h2 className="mt-2.5 text-[clamp(1.75rem,3vw,2.5rem)] font-bold tracking-tight text-white">
                More Than Counting. Intelligent Print Verification.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                Unlike conventional counters that simply count passing bags, RisingJet&apos;s machine vision system detects, counts, and verifies printed versus non-printed bags across production lines and truck loading conveyors.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-300">
              {AI_FLOW.map((step, i) => (
                <span key={step} className="inline-flex items-center gap-2">
                  <span className="font-semibold text-white">{step}</span>
                  {i < AI_FLOW.length - 1 && <span aria-hidden="true">→</span>}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
            {/* Video switcher player */}
            <div className="flex flex-col overflow-hidden rounded-lg border border-white/15 bg-[#072247] lg:col-span-8">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 bg-[#04152D]/60 p-3.5">
                <div className="flex flex-wrap items-center gap-2">
                  {AI_DEMOS.map((demo, idx) => {
                    const aiStyles = [
                      {
                        active: 'bg-[#E11D48] text-white border-[#FB7185] shadow-md ring-2 ring-[#E11D48]/40',
                        inactive: 'bg-[#881337]/70 text-[#FFE4E6] border-[#FB7185]/60 hover:bg-[#9F1239]',
                      },
                      {
                        active: 'bg-[#0284C7] text-white border-[#38BDF8] shadow-md ring-2 ring-[#0284C7]/40',
                        inactive: 'bg-[#0C4A6E]/75 text-[#E0F2FE] border-[#38BDF8]/60 hover:bg-[#075985]',
                      },
                      {
                        active: 'bg-[#D97706] text-white border-[#FBBF24] shadow-md ring-2 ring-[#D97706]/40',
                        inactive: 'bg-[#78350F]/75 text-[#FEF3C7] border-[#FBBF24]/60 hover:bg-[#92400E]',
                      },
                    ];
                    const style = aiStyles[idx % aiStyles.length];
                    return (
                      <button
                        key={demo.id}
                        type="button"
                        onClick={() => setActiveAiDemoIdx(idx)}
                        className={`cursor-pointer whitespace-nowrap rounded-md border px-4 py-2.5 text-sm font-bold tracking-tight transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                          idx === activeAiDemoIdx ? style.active : style.inactive
                        }`}
                      >
                        {demo.label}
                      </button>
                    );
                  })}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const match = VIDEO_GALLERY.find((v) => v.id === activeAiDemo.id);
                    if (match) onSelectVideo(match);
                  }}
                  className="cursor-pointer whitespace-nowrap px-2 text-xs font-bold text-[#93C5FD] underline-offset-4 hover:text-white hover:underline"
                >
                  Open Fullscreen
                </button>
              </div>

              <div className="relative aspect-video w-full bg-black">
                <video
                  key={activeAiDemo.src}
                  src={activeAiDemo.src}
                  controls
                  playsInline
                  muted
                  loop
                  autoPlay
                  className="h-full w-full object-contain"
                />
              </div>

              <div className="px-5 py-4">
                <p className="text-sm text-slate-200">{activeAiDemo.caption}</p>
              </div>
            </div>

            {/* Monitoring capabilities */}
            <div className="flex flex-col justify-between rounded-lg border border-white/15 bg-[#072247] p-6 sm:p-8 lg:col-span-4">
              <div>
                <h3 className="text-lg font-semibold text-white">Real-Time Line Monitoring</h3>
                <p className="mt-2 text-sm text-slate-300">
                  Creates an added layer of production monitoring and printing assurance across:
                </p>
                <ul className="mt-6 divide-y divide-white/10">
                  {AI_MONITORED_ITEMS.map((item, idx) => (
                    <li key={item} className="flex items-center gap-3 py-3 text-sm text-slate-100">
                      <span className="font-mono text-xs tabular-nums text-[#F87171]">
                        0{idx + 1}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="mt-8 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-white px-4 py-2.5 text-sm font-semibold text-[#072247] transition-colors hover:bg-slate-100"
              >
                <span>Explore AI Vision Services</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3B. CENTRALIZED MRP & SYSTEM INTEGRATION */}
      <CentralizedMrpSection onNavigate={onNavigate} />

      {/* 4. BUILT IN INDIA & OPEN BY DESIGN */}
      <section className="bg-rj-band-warm border-b border-orange-200/60 py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Made in India */}
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold tracking-wide text-[#D81B22]">
                Built in India. Designed for Industry.
              </p>
              <h2 className="mt-2.5 text-[clamp(1.6rem,2.6vw,2.15rem)] font-bold tracking-tight text-[#072247]">
                A New Alternative to Imported Industrial Printing Systems
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#475569]">
                RisingJet develops Indian alternatives to industrial printing and automation equipment traditionally procured from overseas markets. Our objective is to manufacture machines, controllers, and critical spare parts in India—giving industries greater control over uptime, maintenance, and long-term operating costs.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-[#E2E8F0] pt-6">
                {['Indian Technology', 'Indian Manufacturing', 'Indian Spares', 'Indian Technical Support'].map(
                  (pillar, i) => (
                    <div key={pillar}>
                      <span className="font-mono text-xs text-[#64748B]">0{i + 1}</span>
                      <p className="mt-1 text-base font-semibold text-[#072247]">{pillar}</p>
                    </div>
                  ),
                )}
              </div>
            </div>

            {/* Open by Design */}
            <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-7 sm:p-9 lg:col-span-6">
              <p className="text-xs font-semibold tracking-wide text-[#D81B22]">Open by Design</p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#072247]">
                Technology Without Unnecessary Vendor Lock-In
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                Our open and flexible architecture, subject to technical compatibility, lets customers use suitable third-party inks (DOD ink, solvent, CIJ ink, makeup &amp; cleaner) rather than restricting operations to one proprietary ink source.
              </p>

              <div className="mt-6">
                <p className="text-xs font-semibold text-[#072247]">
                  Your Machine. Your Choice. Evaluate Inks Based On:
                </p>
                <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2.5 sm:grid-cols-3">
                  {['Performance', 'Quality', 'Availability', 'Cost', 'Local Sourcing', 'Application Fit'].map(
                    (factor) => (
                      <div key={factor} className="flex items-center gap-2 text-sm text-[#334155]">
                        <Check className="h-3.5 w-3.5 shrink-0 text-[#072247]" aria-hidden="true" />
                        <span>{factor}</span>
                      </div>
                    ),
                  )}
                </div>
              </div>

              <p className="mt-6 border-t border-[#E2E8F0] pt-4 text-xs leading-relaxed text-[#64748B]">
                Ink compatibility depends on the specific print-head technology, ink chemistry, and application. RisingJet evaluates and configures systems for technically suitable inks.
              </p>
            </div>
          </div>

          {/* Hardware & Consumables Photo Grid */}
          <div className="mt-16">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <h3 className="text-2xl font-bold tracking-tight text-[#072247]">
                  Controller, Print Heads, Consumables &amp; Spare Parts
                </h3>
                <p className="mt-1.5 text-sm text-[#475569]">
                  RisingJet studio product catalog engineered for dusty, high-speed bagging environments.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('contact', 'consultation-form')}
                className="cursor-pointer self-start whitespace-nowrap text-sm font-semibold text-[#072247] underline-offset-4 hover:text-[#D81B22] hover:underline sm:self-auto"
              >
                Request Ink &amp; Spares Pricing →
              </button>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              {HARDWARE_SHOWCASE.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col overflow-hidden rounded-lg border border-[#E2E8F0] bg-white shadow-xs"
                >
                  <SafeImage
                    src={item.image}
                    alt={item.alt}
                    containerClassName="aspect-[16/10] w-full border-b border-[#F1F5F9] bg-white p-3"
                    className="h-full w-full object-contain"
                    rotationClass={item.rotationClass}
                  />
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <p className="text-xs font-semibold text-[#D81B22]">
                      {item.category}
                    </p>
                    <h4 className="mt-1 text-lg font-semibold leading-snug text-[#072247]">
                      {item.title}
                    </h4>
                    <p className="mt-1.5 font-mono text-xs text-[#64748B]">{item.meta}</p>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                      {item.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. REAL PRINT SAMPLES GALLERY */}
      <section className="bg-rj-band-teal border-b border-teal-200/60 py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#D81B22]">Print Quality Proof</p>
            <h2 className="mt-2 text-[clamp(1.65rem,2.8vw,2.25rem)] font-bold tracking-tight text-[#072247]">
              Actual Bag Printing Results on Moving Lines
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#475569]">
              Unedited field photographs capturing dot-matrix clarity, contrast, and registration across cement HDPE/PP woven bags in active packing plants.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PRINT_SAMPLES.map((sample) => (
              <figure
                key={sample.id}
                className="flex flex-col overflow-hidden rounded-lg border border-[#E2E8F0] bg-white"
              >
                <SafeImage
                  src={sample.image}
                  alt={sample.alt}
                  containerClassName="aspect-[4/3] w-full bg-[#E2E8F0]"
                  className="h-full w-full object-cover"
                  rotationClass={sample.rotationClass}
                />
                <figcaption className="flex flex-1 flex-col p-4">
                  <p className="text-sm font-semibold text-[#072247]">{sample.title}</p>
                  <p className="mt-1 font-mono text-xs text-[#64748B]">{sample.subtitle}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 5B. PLANT INSTALLATIONS & HARDWARE GALLERY */}
      <PlantGallerySection onSelectVideo={onSelectVideo} />

      {/* 6. LIVE FIELD VIDEOS GALLERY */}
      <section id="field-proof" className="bg-rj-band-indigo scroll-mt-36 border-b-2 border-indigo-300/70 py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-bold tracking-wide text-[#D81B22]">Live Plant Recordings</p>
              <h2 className="mt-2 text-[clamp(1.75rem,3vw,2.4rem)] font-bold tracking-tight text-[#072247]">
                Field Demonstrations &amp; Validation Videos
              </h2>
              <p className="mt-3 text-[15px] font-medium leading-relaxed text-[#334155]">
                Inspect actual high-speed bag printing trials, AI bag counting on attached bags, MRP interlock checks, and cloth-rubbing ink adhesion tests.
              </p>
            </div>

            {/* Bold Color-Highlighted Filter Bar */}
            <div className="flex flex-wrap items-center gap-2 rounded-lg border border-indigo-200 bg-white/90 p-2 shadow-sm">
              {[
                {
                  key: 'all',
                  label: 'All Videos (8)',
                  active: 'bg-[#072247] text-white border-[#072247] shadow-md ring-2 ring-[#072247]/25',
                  inactive: 'bg-[#DBEAFE] text-[#072247] border-[#93C5FD] hover:bg-[#BFDBFE]',
                },
                {
                  key: 'printing',
                  label: 'Bag Printing',
                  active: 'bg-[#D81B22] text-white border-[#D81B22] shadow-md ring-2 ring-[#D81B22]/25',
                  inactive: 'bg-[#FFE4E6] text-[#9F1239] border-[#FDA4AF] hover:bg-[#FECDD3]',
                },
                {
                  key: 'ai-vision',
                  label: 'AI Vision',
                  active: 'bg-[#0284C7] text-white border-[#0284C7] shadow-md ring-2 ring-[#0284C7]/25',
                  inactive: 'bg-[#E0F2FE] text-[#075985] border-[#7DD3FC] hover:bg-[#BAE6FD]',
                },
                {
                  key: 'adhesion',
                  label: 'Ink Rub Test',
                  active: 'bg-[#0F766E] text-white border-[#0F766E] shadow-md ring-2 ring-[#0F766E]/25',
                  inactive: 'bg-[#CCFBF1] text-[#115E59] border-[#5EEAD4] hover:bg-[#99F6E4]',
                },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setVideoFilter(tab.key as typeof videoFilter)}
                  className={`cursor-pointer whitespace-nowrap rounded-md border px-4 py-2.5 text-sm font-bold tracking-tight transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#072247] ${
                    videoFilter === tab.key ? tab.active : tab.inactive
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filteredVideos.map((asset) => (
              <VideoCard key={asset.id} asset={asset} onSelect={onSelectVideo} />
            ))}
          </div>
        </div>
      </section>

      {/* 7. WHAT WE DO & WHY RISINGJET */}
      <section className="bg-rj-band-warm border-b border-rose-200/60 py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
            {/* What We Do */}
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-wide text-[#D81B22]">What We Do</p>
              <h2 className="mt-2 text-[clamp(1.65rem,2.6vw,2.15rem)] font-bold tracking-tight text-[#072247]">
                From Printing to Intelligent Production
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                Printing + Detection + Verification + Counting + Automation + Monitoring
              </p>

              <div className="mt-8 divide-y divide-[#E2E8F0] border-y border-[#E2E8F0]">
                {WHAT_WE_DO.map((item, idx) => (
                  <div key={item.title} className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-4">
                    <div className="sm:col-span-5">
                      <span className="font-mono text-xs text-[#64748B]">0{idx + 1}</span>
                      <h3 className="mt-0.5 text-base font-semibold text-[#072247]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-sm leading-relaxed text-[#475569] sm:col-span-7 sm:self-center">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Why RisingJet */}
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-wide text-[#D81B22]">Why RisingJet</p>
              <h2 className="mt-2 text-[clamp(1.65rem,2.6vw,2.15rem)] font-bold tracking-tight text-[#072247]">
                Engineered for Indian Plants
              </h2>
              <div className="mt-8 space-y-4">
                {WHY_RISINGJET.map((reason) => (
                  <div
                    key={reason.title}
                    className="rounded-lg border border-[#E2E8F0] bg-white p-4"
                  >
                    <h3 className="text-sm font-semibold text-[#072247]">{reason.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                      {reason.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Engineering Process Strip */}
          <div className="mt-16 rounded-lg border border-[#E2E8F0] bg-white p-7 sm:p-10">
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
              <div>
                <h3 className="text-2xl font-bold tracking-tight text-[#072247]">
                  Designed Around Your Production Line
                </h3>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#475569]">
                  Every production line is different. RisingJet provides application-specific engineering—from a single printing installation to a multi-line centralized MRP system.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="cursor-pointer self-start whitespace-nowrap text-sm font-semibold text-[#072247] underline-offset-4 hover:text-[#D81B22] hover:underline lg:self-auto"
              >
                View All 14 Services →
              </button>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {ENGINEERING_PROCESS.map((stage, idx) => (
                <div key={stage} className="border-t border-[#072247]/20 pt-3">
                  <span className="font-mono text-xs tabular-nums text-[#D81B22]">
                    0{idx + 1}
                  </span>
                  <p className="mt-1 text-base font-semibold text-[#072247]">{stage}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7B. CLIENT INDUSTRIES & EDITABLE TESTIMONIALS */}
      <ClientIndustriesSection />

      {/* 8. BOTTOM CONVERSION BAND */}
      <section className="bg-rj-band-sky py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="bg-rj-cta-vivid flex flex-col items-start justify-between gap-8 rounded-lg px-7 py-12 text-white shadow-md sm:px-12 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="company-brand-colorful font-display inline-block text-base font-extrabold tracking-tight sm:text-lg md:text-xl">
                RisingJet Automation Solutions Pvt. Ltd.
              </p>
              <h2 className="mt-2 text-[clamp(1.6rem,2.6vw,2.2rem)] font-bold tracking-tight text-white">
                Beyond Printing. Intelligent Automation.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-200">
                Planning to replace an imported printer, automate bag counting, add missing-print belt protection, or integrate centralized MRP control? Speak directly with our engineering team.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('contact', 'consultation-form')}
              className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-md bg-[#D81B22] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#B8141A]"
            >
              <span>Request Technical Consultation</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
