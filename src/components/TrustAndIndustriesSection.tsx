import { Droplets, Factory, Globe2, Quote, ShieldCheck } from 'lucide-react';

const TRUST_STATS = [
  {
    icon: Factory,
    value: 'Made in India',
    label: 'Plant in Rohtas, Bihar · Corporate Office in Gurugram',
    accent: '#072247',
  },
  {
    icon: Droplets,
    value: 'Open-Platform Ink',
    label: 'Min. 2,00,000 chars/litre · Zero vendor lock-in',
    accent: '#0F766E',
  },
  {
    icon: Globe2,
    value: 'Pan-India & Export Support',
    label: 'Fast domestic spares, commissioning & remote guidance',
    accent: '#0284C7',
  },
  {
    icon: ShieldCheck,
    value: 'Print + Verify + Interlock',
    label: 'Stops unprinted bags with automated belt-trip protection',
    accent: '#D81B22',
  },
];

// Editable client testimonial placeholders — replace with verified client quotes & names
const INDUSTRY_TESTIMONIALS = [
  {
    industry: 'Cement & Building Materials',
    accent: '#072247',
    bgTint: 'bg-[#EFF6FF] border-[#BFDBFE]',
    application: 'High-Speed Paper & HDPE Bag Coding + Dust-Resistant AI Counting',
    quote:
      '[Editable Client Quote] Replace this placeholder with verified feedback from your cement plant manager on print clarity, belt-trip reliability, and dust-zone bag counting accuracy.',
    author: '[Client Name / Designation]',
    plant: '[Cement Plant Name, City / State]',
  },
  {
    industry: 'Fertilizer Plants',
    accent: '#0F766E',
    bgTint: 'bg-[#F0FDFA] border-[#99F6E4]',
    application: 'MRP & Batch Printing · Adjacent Bag Support · Open-Platform Inks',
    quote:
      '[Editable Client Quote] Replace this placeholder with verified feedback from a fertilizer bagging line covering ink cost savings, local spares availability, and changeover speed.',
    author: '[Client Name / Designation]',
    plant: '[Fertilizer Unit Name, City / State]',
  },
  {
    industry: 'Chemicals & Industrial Packaging',
    accent: '#D81B22',
    bgTint: 'bg-[#FFF1F2] border-[#FECDD3]',
    application: 'Smudge-Resistant Batch Coding · Dispatch Counting · Centralized MRP',
    quote:
      '[Editable Client Quote] Replace this placeholder with verified feedback from a chemical packaging supervisor regarding ink adhesion, compliance assurance, and engineering support.',
    author: '[Client Name / Designation]',
    plant: '[Chemical Plant Name, City / State]',
  },
];

export function TrustStatsBar() {
  return (
    <div className="mt-10 grid grid-cols-1 gap-4 border-t border-blue-200/80 pt-7 sm:grid-cols-2 lg:grid-cols-4">
      {TRUST_STATS.map((stat) => {
        const Icon = stat.icon;
        return (
          <div
            key={stat.value}
            className="flex items-start gap-3.5 rounded-lg border border-[#CBD5E1] bg-white/95 p-4 shadow-xs"
          >
            <div
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md text-white"
              style={{ backgroundColor: stat.accent }}
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-sm font-extrabold text-[#072247]">{stat.value}</p>
              <p className="mt-0.5 text-xs leading-snug text-[#475569]">{stat.label}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function ClientIndustriesSection() {
  return (
    <section className="bg-rj-band-teal border-b border-teal-200/70 py-18 lg:py-22">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold tracking-wide text-[#D81B22]">
            Trusted Across Heavy Industry
          </p>
          <h2 className="mt-2 text-[clamp(1.7rem,2.9vw,2.3rem)] font-bold tracking-tight text-[#072247]">
            Built for Cement, Fertilizer &amp; Chemical Plants
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#334155] sm:text-[15px]">
            Engineered around real conveyor dust, humidity, and continuous shift demands. Replace the editable cards below with verified customer quotes and plant references.
          </p>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-6 md:grid-cols-3">
          {INDUSTRY_TESTIMONIALS.map((item) => (
            <article
              key={item.industry}
              className={`flex flex-col rounded-xl border p-6 shadow-xs ${item.bgTint}`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className="text-xs font-extrabold uppercase tracking-wide"
                  style={{ color: item.accent }}
                >
                  {item.industry}
                </span>
                <Quote className="h-5 w-5 opacity-30" style={{ color: item.accent }} aria-hidden="true" />
              </div>

              <p className="mt-2 text-xs font-semibold text-[#334155]">{item.application}</p>

              <blockquote className="mt-4 flex-1 text-sm italic leading-relaxed text-[#1E293B]">
                &ldquo;{item.quote}&rdquo;
              </blockquote>

              <div className="mt-5 border-t border-black/10 pt-3.5 text-xs">
                <p className="font-bold text-[#072247]">{item.author}</p>
                <p className="text-[#475569]">{item.plant}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
