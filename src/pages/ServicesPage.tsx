import { ArrowRight, Check, Play } from 'lucide-react';
import { useState } from 'react';
import { SafeImage } from '../components/SafeMedia';
import { PRODUCTS, type ProductSlug } from '../data/productsData';
import {
  INDUSTRIES_SERVED,
  SERVICES_LIST,
  VIDEO_GALLERY,
  type MediaAsset,
  type PageRoute,
} from '../data/siteData';

interface ServicesPageProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
  onSelectVideo: (asset: MediaAsset) => void;
  onSelectProduct: (slug: ProductSlug) => void;
}

const TECHNOLOGY_PROMISES = [
  {
    title: 'Made in India',
    description: 'Indian-focused engineering and manufacturing.',
  },
  {
    title: 'Open by Design',
    description: 'Greater flexibility in compatible consumables and components.',
  },
  {
    title: 'Intelligent by Technology',
    description: 'AI vision, automated detection and production monitoring.',
  },
  {
    title: 'Integrated by Engineering',
    description: 'Printing, counting, verification and belt protection in integrated systems.',
  },
  {
    title: 'Built for Industry',
    description: 'Designed for demanding, high-speed production environments.',
  },
];

export function ServicesPage({
  onNavigate,
  onSelectVideo,
  onSelectProduct,
}: ServicesPageProps) {
  const [filter, setFilter] = useState<'all' | 'printing' | 'vision' | 'automation'>('all');

  const filteredServices =
    filter === 'all' ? SERVICES_LIST : SERVICES_LIST.filter((s) => s.category === filter);

  return (
    <div className="bg-rj-hero-vivid text-[#0F172A]">
      {/* Hero */}
      <section className="bg-rj-hero-vivid border-b border-blue-200/60">
        <div className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 lg:py-20">
          <p className="text-xs font-semibold tracking-wide text-[#D81B22]">Services</p>
          <h1 className="mt-3 max-w-3xl text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-[1.1] tracking-tight text-[#072247]">
            Our Industrial Automation &amp; Printing Services
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#475569]">
            Complete industrial coding, marking, bag counting, and automation services—from application study and system design to installation, commissioning, and long-term technical support.
          </p>

          {/* Category Filter */}
          <div className="mt-8 inline-flex flex-wrap items-center gap-1 rounded-lg bg-[#F1F5F9] p-1">
            {[
              { id: 'all', label: 'All Services (14)' },
              { id: 'printing', label: 'Printing & Coding' },
              { id: 'vision', label: 'AI Vision & Protection' },
              { id: 'automation', label: 'Automation & Support' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id as typeof filter)}
                className={`cursor-pointer whitespace-nowrap rounded-md px-4 py-2 text-xs font-semibold transition-colors ${
                  filter === tab.id
                    ? 'bg-white text-[#072247] shadow-sm'
                    : 'text-[#475569] hover:text-[#072247]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Flagship Dedicated Product Pages */}
          <div className="mt-8 rounded-xl border border-blue-200 bg-white/90 p-5 shadow-xs">
            <p className="text-xs font-extrabold uppercase tracking-wide text-[#D81B22]">
              Dedicated Product Pages
            </p>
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

      {/* Numbered Services List */}
      <section className="bg-rj-band-indigo border-b border-indigo-200/60 py-16 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="space-y-6">
            {filteredServices.map((service) => {
              const linkedVideo = service.videoId
                ? VIDEO_GALLERY.find((v) => v.id === service.videoId)
                : undefined;

              return (
                <article
                  key={service.number}
                  className="overflow-hidden rounded-lg border border-[#E2E8F0] bg-white"
                >
                  <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
                    <div
                      className={`flex flex-col justify-between p-6 sm:p-8 ${
                        service.image || linkedVideo ? 'lg:col-span-8' : 'lg:col-span-12'
                      }`}
                    >
                      <div>
                        <div className="flex items-center gap-3 text-xs text-[#64748B]">
                          <span className="font-mono font-medium tabular-nums text-[#D81B22]">
                            {service.number}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="capitalize">
                            {service.category === 'vision'
                              ? 'AI Vision & Protection'
                              : service.category === 'printing'
                              ? 'Printing & Coding'
                              : 'Automation & Support'}
                          </span>
                        </div>
                        <h2 className="mt-2 text-xl font-bold tracking-tight text-[#072247] sm:text-2xl">
                          {service.title}
                        </h2>
                        {service.tagline && (
                          <p className="mt-1.5 text-sm font-semibold text-[#334155]">
                            {service.tagline}
                          </p>
                        )}
                        <p className="mt-3 max-w-[68ch] text-sm leading-relaxed text-[#475569] sm:text-[15px]">
                          {service.description}
                        </p>

                        <ul className="mt-5 grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
                          {service.highlights.map((h) => (
                            <li key={h} className="flex items-start gap-2 text-sm text-[#334155]">
                              <Check
                                className="mt-0.5 h-4 w-4 shrink-0 text-[#072247]"
                                aria-hidden="true"
                              />
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>

                        {service.process && (
                          <div className="mt-6 rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 font-mono text-xs text-[#072247]">
                            {service.process.join(' → ')}
                          </div>
                        )}
                      </div>

                      <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-[#F1F5F9] pt-4">
                        <button
                          type="button"
                          onClick={() => onNavigate('contact', 'consultation-form')}
                          className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-[#072247] underline-offset-4 transition-colors hover:text-[#D81B22] hover:underline"
                        >
                          <span>Enquire About This Service</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>

                    {linkedVideo && (
                      <div className="flex flex-col border-t border-[#E2E8F0] bg-[#04152D] lg:col-span-4 lg:border-l lg:border-t-0">
                        <button
                          type="button"
                          onClick={() => onSelectVideo(linkedVideo)}
                          className="group relative flex h-full min-h-[220px] w-full cursor-pointer items-center justify-center overflow-hidden text-left"
                        >
                          {linkedVideo.poster ? (
                            <img
                              src={linkedVideo.poster}
                              alt={linkedVideo.title}
                              className="h-full w-full object-cover opacity-85 transition-transform duration-300 group-hover:scale-[1.03]"
                            />
                          ) : (
                            <video
                              src={linkedVideo.src}
                              muted
                              playsInline
                              preload="metadata"
                              className="h-full w-full object-cover opacity-85 transition-transform duration-300 group-hover:scale-[1.03]"
                            />
                          )}
                          <div
                            className="absolute inset-0 bg-gradient-to-t from-[#04152D]/90 via-[#04152D]/30 to-transparent"
                            aria-hidden="true"
                          />
                          <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#072247] shadow-md transition-transform duration-150 group-hover:scale-110">
                            <Play className="ml-0.5 h-5 w-5 fill-[#072247]" aria-hidden="true" />
                          </span>
                          <div className="absolute inset-x-0 bottom-0 z-10 p-4">
                            <p className="text-xs font-medium text-slate-300">Watch Field Video</p>
                            <p className="mt-0.5 text-sm font-semibold text-white">
                              {linkedVideo.title}
                            </p>
                          </div>
                        </button>
                      </div>
                    )}

                    {!linkedVideo && service.image && (
                      <div className="flex items-center border-t border-[#E2E8F0] bg-white lg:col-span-4 lg:border-l lg:border-t-0">
                        <SafeImage
                          src={service.image}
                          alt={service.imageAlt || service.title}
                          containerClassName="h-full min-h-[220px] w-full bg-white p-3"
                          className={`h-full w-full ${
                            service.image.includes('Controller_Images') ||
                            service.image.includes('Print_Head_Images') ||
                            service.image.includes('INK___Solvent') ||
                            service.image.includes('Spare_Parts_and_Consumables')
                              ? 'object-contain'
                              : 'rounded-md object-cover'
                          }`}
                          rotationClass={service.imageRotation}
                        />
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Industries We Serve */}
      <section className="bg-rj-band-warm border-b border-orange-200/60 py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#D81B22]">
              Industries We Serve
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#072247]">
              Built for Demanding Industrial Environments
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES_SERVED.map((ind, idx) => (
              <div
                key={ind.name}
                className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-6"
              >
                <span className="font-mono text-xs tabular-nums text-[#D81B22]">
                  0{idx + 1}
                </span>
                <h3 className="mt-2 text-lg font-semibold text-[#072247]">{ind.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">{ind.details}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The RisingJet Difference & Technology Promise */}
      <section className="bg-rj-band-navy py-20 text-white">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <p className="text-xs font-semibold tracking-wide text-[#F87171]">
            The RisingJet Difference
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white">
            From Reactive Checks to Automated Protection
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="rounded-lg border border-white/15 bg-white/5 p-7">
              <p className="text-xs font-semibold text-slate-300">Conventional Industrial Printing</p>
              <p className="mt-3 font-mono text-sm leading-relaxed text-slate-200">
                Print → Operator Checks → Problem Detected Later → Manual Intervention
              </p>
            </div>
            <div className="rounded-lg border border-[#D81B22]/60 bg-[#072247] p-7">
              <p className="text-xs font-semibold text-[#F87171]">RisingJet Intelligent Printing</p>
              <p className="mt-3 font-mono text-sm font-medium leading-relaxed text-white">
                Detect → Print → Verify → Count → Alert → Trip / Stop if Required → Record &amp; Monitor
              </p>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 border-t border-white/15 pt-10 sm:grid-cols-2 lg:grid-cols-5">
            {TECHNOLOGY_PROMISES.map((promise) => (
              <div key={promise.title}>
                <h3 className="text-sm font-semibold text-white">{promise.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                  {promise.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
            <div>
              <p className="text-lg font-bold text-white">
                Beyond Printing. Beyond Counting. Intelligent Production Protection.
              </p>
              <p className="mt-1 text-xs text-slate-300">
                RisingJet — Indian Technology. Open Innovation. Intelligent Automation.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('contact', 'consultation-form')}
              className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-md bg-[#D81B22] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#B8141A]"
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
