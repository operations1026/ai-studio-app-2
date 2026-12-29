import { ArrowRight, Check } from 'lucide-react';
import { SafeImage } from '../components/SafeMedia';
import {
  ABOUT_MANUFACTURING_FOCUS,
  ABOUT_VALUES,
  ASSETS,
  type PageRoute,
} from '../data/siteData';

interface AboutPageProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

const TRANSITIONS = [
  { from: 'Imported Equipment', to: 'Indian Innovation' },
  { from: 'Manual Inspection', to: 'Intelligent Detection' },
  { from: 'Simple Printing', to: 'Printing Assurance' },
  { from: 'Conventional Counting', to: 'AI-Based Monitoring' },
  { from: 'Closed Systems', to: 'Open Technology' },
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="bg-rj-hero-vivid text-[#0F172A]">
      {/* Hero */}
      <section className="bg-rj-hero-vivid border-b border-blue-200/60">
        <div className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 lg:py-20">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-center lg:col-span-7">
              <p className="text-xs font-semibold tracking-wide text-[#D81B22]">
                About RisingJet Automation Solutions Pvt. Ltd.
              </p>
              <h1 className="mt-3 text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-[1.1] tracking-tight text-[#072247]">
                Engineering a Smarter, More Independent Industrial Future
              </h1>
              <p className="mt-5 max-w-[65ch] text-base leading-relaxed text-[#475569]">
                RisingJet Automation Solutions Pvt. Ltd. is an Indian industrial technology and manufacturing company focused on industrial coding, marking, DOD/CIJ/TIJ bag printing machines, bag counting, machine vision, and production-line automation.
              </p>
              <p className="mt-4 text-sm font-medium text-[#072247]">
                Industrial Printing + Electronics + Automation + Machine Vision + Software + Production-Line Integration
              </p>
            </div>

            <div className="lg:col-span-5">
              <SafeImage
                src={ASSETS.controllerStudio}
                alt="RisingJet RJA/DOD/PRO stainless steel controller studio sheet manufactured in India"
                containerClassName="flex h-full min-h-[260px] w-full items-center justify-center rounded-lg border border-[#E2E8F0] bg-white p-4"
                className="h-full w-full object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Journey & Manufacturing Philosophy */}
      <section className="bg-rj-band-sky border-b border-indigo-200/60 py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-wide text-[#D81B22]">Our Journey</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#072247]">
                Built Around Industrial Independence
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#475569]">
                Industrial manufacturers often depend on imported printing equipment, proprietary consumables, and overseas spare parts. RisingJet was established with a different vision:
              </p>
              <ul className="mt-6 space-y-3 border-t border-[#E2E8F0] pt-5 text-base font-semibold text-[#072247]">
                <li>Build the technology in India.</li>
                <li>Manufacture the critical components in India.</li>
                <li>Support the customer in India.</li>
                <li>Give customers greater freedom and control.</li>
              </ul>
            </div>

            <div className="rounded-lg border border-[#E2E8F0] bg-white p-7 sm:p-9 lg:col-span-7">
              <p className="text-xs font-semibold tracking-wide text-[#D81B22]">
                Our Manufacturing Philosophy
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#072247]">
                Designed in India. Manufactured for Industrial Reliability.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                We are not simply assembling imported equipment. Our focus is on developing and manufacturing core systems and critical components in India wherever practical—improving customization, serviceability, spare availability, and long-term support.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {ABOUT_MANUFACTURING_FOCUS.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2.5 rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 text-sm font-medium text-[#072247]"
                  >
                    <Check className="h-4 w-4 shrink-0 text-[#D81B22]" aria-hidden="true" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Missed Print & AI Vision Approach */}
      <section className="bg-rj-band-warm border-b border-orange-200/60 py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
            {/* Missed-Print Problem */}
            <div className="flex flex-col justify-between rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-7 sm:p-9">
              <div>
                <p className="text-xs font-semibold tracking-wide text-[#D81B22]">
                  Solving the Missed-Print Problem
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#072247]">
                  Printing Is Not Enough. You Need to Know When Printing Fails.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                  In a high-speed production environment, a printer failure can send multiple bags forward without mandatory information. Manual inspection cannot catch every miss in time.
                </p>
                <p className="mt-4 text-sm font-semibold text-[#072247]">
                  Our systems move from manual detection after the problem occurs to automated detection and production protection:
                </p>
                <p className="mt-3 rounded-md border border-[#E2E8F0] bg-white p-4 font-mono text-xs leading-relaxed text-[#072247]">
                  Detect the Product → Trigger the Print → Verify the Printing Condition → Identify a Failure → Generate an Alarm → Stop / Trip the Production Belt
                </p>
              </div>
            </div>

            {/* AI Vision Approach */}
            <div className="flex flex-col justify-between rounded-lg bg-[#072247] p-7 text-white sm:p-9">
              <div>
                <p className="text-xs font-semibold tracking-wide text-[#F87171]">
                  Our AI Vision Approach
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-white">
                  Answering the Question That Actually Matters
                </h2>

                <div className="mt-6 space-y-5">
                  <div className="border-t border-white/15 pt-4">
                    <p className="text-xs font-medium text-slate-300">Traditional bag counters ask:</p>
                    <p className="mt-1 text-lg font-medium text-slate-200">
                      &ldquo;How many bags have passed?&rdquo;
                    </p>
                  </div>
                  <div className="border-t border-white/15 pt-4">
                    <p className="text-xs font-medium text-[#F87171]">RisingJet AI camera systems ask:</p>
                    <p className="mt-1 text-lg font-semibold text-white">
                      &ldquo;How many bags passed — and were they printed?&rdquo;
                    </p>
                  </div>
                </div>

                <p className="mt-6 text-sm leading-relaxed text-slate-200">
                  By identifying and counting both printed and non-printed bags in real time, our vision layer connects production output directly to printing quality.
                </p>
              </div>
            </div>
          </div>

          {/* Breaking Closed-System Model */}
          <div className="mt-12 rounded-lg border border-[#E2E8F0] bg-white p-7 sm:p-9">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="text-xs font-semibold tracking-wide text-[#D81B22]">
                  Breaking the Closed-System Model
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#072247]">
                  Technology Should Give Customers Freedom.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                  Industrial customers should not be unnecessarily dependent on one manufacturer for every consumable or replacement part.
                </p>
              </div>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-8">
                {[
                  {
                    title: 'Suitable Third-Party Ink',
                    text: 'Where technically compatible with the print head and application, customers can use suitable inks from different sources.',
                  },
                  {
                    title: 'Local Spare Parts',
                    text: 'We focus on manufacturing and supplying critical spare parts in India for rapid service turnaround.',
                  },
                  {
                    title: 'Customization',
                    text: 'Every system can be adapted mechanically and electronically to specific production line requirements.',
                  },
                  {
                    title: 'Upgrades',
                    text: 'Modular controller and camera architecture built with future integration and upgrades in mind.',
                  },
                ].map((item) => (
                  <div key={item.title} className="border-t border-[#E2E8F0] pt-4">
                    <h3 className="text-base font-semibold text-[#072247]">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision, Mission & Values */}
      <section className="bg-rj-band-teal border-b border-teal-200/60 py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="rounded-lg border border-[#E2E8F0] bg-white p-7 sm:p-9">
              <p className="text-xs font-semibold tracking-wide text-[#D81B22]">Our Vision</p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#072247]">
                To Build India&apos;s Most Trusted Ecosystem for Intelligent Industrial Coding &amp; Automation.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#475569]">
                We envision a future where Indian manufacturers access advanced industrial printing and automation technology without unnecessary dependence on imported equipment, proprietary consumables, or closed technology ecosystems.
              </p>
            </div>
            <div className="rounded-lg border border-[#E2E8F0] bg-white p-7 sm:p-9">
              <p className="text-xs font-semibold tracking-wide text-[#D81B22]">Our Mission</p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#072247]">
                Practical, Reliable, Flexible Industrial Automation.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#475569]">
                Developing and manufacturing solutions focused on: Printing accuracy · Production efficiency · Product traceability · Counting accuracy · Operational safety · Equipment serviceability · Local manufacturing capability.
              </p>
            </div>
          </div>

          <div className="mt-14">
            <h2 className="text-2xl font-bold tracking-tight text-[#072247]">Our Values</h2>
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {ABOUT_VALUES.map((val, idx) => (
                <div key={val.title} className="rounded-lg border border-[#E2E8F0] bg-white p-6">
                  <span className="font-mono text-xs tabular-nums text-[#D81B22]">0{idx + 1}</span>
                  <h3 className="mt-2 text-lg font-semibold text-[#072247]">{val.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">{val.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Industry Transformation */}
          <div className="bg-rj-band-navy mt-16 rounded-lg p-8 text-white shadow-md sm:p-10">
            <p className="text-xs font-semibold tracking-wide text-[#F87171]">
              Our Vision for the Industry
            </p>
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
              {TRANSITIONS.map((item) => (
                <div key={item.from} className="border-t border-white/15 pt-4">
                  <p className="text-xs text-slate-400">From {item.from}</p>
                  <p className="mt-1.5 text-sm font-semibold text-white">To {item.to}</p>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
              <p className="text-sm text-slate-300">
                This is the RisingJet approach. Partner with our engineering team on your next line upgrade.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('contact', 'consultation-form')}
                className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-md bg-white px-5 py-2.5 text-sm font-semibold text-[#072247] transition-colors hover:bg-slate-100"
              >
                <span>Talk to Engineering</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
