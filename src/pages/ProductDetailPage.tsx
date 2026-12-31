import { ArrowLeft, ArrowRight, Check, ChevronRight, Phone, ShieldCheck } from 'lucide-react';
import { WhatsAppIcon } from '../components/FloatingContact';
import { SafeImage } from '../components/SafeMedia';
import { PRODUCTS, type ProductItem, type ProductSlug } from '../data/productsData';
import { COMPANY_INFO, type PageRoute } from '../data/siteData';
import { trackCallClick, trackWhatsAppClick } from '../utils/analytics';

interface ProductDetailPageProps {
  product: ProductItem;
  onNavigate: (page: PageRoute, sectionId?: string, challenge?: string) => void;
  onSelectProduct: (slug: ProductSlug) => void;
}

export function ProductDetailPage({
  product,
  onNavigate,
  onSelectProduct,
}: ProductDetailPageProps) {
  const primaryPhone = COMPANY_INFO.phones[0];
  const waDigits = primaryPhone.href.replace(/\D/g, '');
  const waHref = `https://wa.me/${waDigits}?text=${encodeURIComponent(
    `Hello RisingJet Automation Solutions, I would like a quotation and technical details for: ${product.shortTitle}.`,
  )}`;

  const relatedProducts = PRODUCTS.filter((p) => p.slug !== product.slug);

  return (
    <div className="bg-rj-hero-vivid text-[#0F172A]">
      {/* Breadcrumb & Hero */}
      <section className="bg-rj-hero-vivid border-b border-blue-200/70">
        <div className="mx-auto max-w-[1280px] px-5 pb-14 pt-8 sm:px-8 lg:pb-18 lg:pt-10">
          {/* SEO Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-1.5 text-xs font-semibold text-[#475569]"
          >
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="cursor-pointer transition-colors hover:text-[#072247]"
            >
              Home
            </button>
            <ChevronRight className="h-3.5 w-3.5 text-[#94A3B8]" aria-hidden="true" />
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="cursor-pointer transition-colors hover:text-[#072247]"
            >
              Products &amp; Solutions
            </button>
            <ChevronRight className="h-3.5 w-3.5 text-[#94A3B8]" aria-hidden="true" />
            <span className="text-[#072247]">{product.shortTitle}</span>
          </nav>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Copy & Strong CTAs */}
            <div className="lg:col-span-6">
              <span
                className="inline-block rounded-md px-3 py-1 text-xs font-bold tracking-wide text-white"
                style={{ backgroundColor: product.accentColor }}
              >
                {product.category}
              </span>

              <h1 className="mt-4 text-[clamp(1.9rem,3.4vw,2.9rem)] font-bold leading-[1.1] tracking-tight text-[#072247]">
                {product.h1}
              </h1>

              <p className="mt-4 max-w-[62ch] text-[15px] leading-relaxed text-[#334155]">
                {product.heroSummary}
              </p>

              {/* Key highlight badges */}
              <div className="mt-5 flex flex-wrap gap-2">
                {product.heroHighlights.map((hl) => (
                  <span
                    key={hl}
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs font-bold text-[#072247] shadow-xs"
                  >
                    <ShieldCheck className="h-3.5 w-3.5 text-[#D81B22]" aria-hidden="true" />
                    <span>{hl}</span>
                  </span>
                ))}
              </div>

              {/* Strong Buyer CTAs */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackWhatsAppClick({
                      phone_number: primaryPhone.number,
                      department: primaryPhone.department,
                      product: product.slug,
                      location: 'product_page_hero',
                    })
                  }
                  className="inline-flex items-center gap-2 rounded-md bg-[#16A34A] px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#15803D]"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>WhatsApp for Price</span>
                </a>

                <button
                  type="button"
                  onClick={() =>
                    onNavigate('contact', 'consultation-form', product.inquiryChallenge)
                  }
                  className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-[#072247] px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#10325E]"
                >
                  <span>Get Quote / Plant Consultation</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <a
                  href={primaryPhone.href}
                  onClick={() =>
                    trackCallClick({
                      phone_number: primaryPhone.number,
                      department: primaryPhone.department,
                      product: product.slug,
                      location: 'product_page_hero',
                    })
                  }
                  className="inline-flex items-center gap-1.5 px-2 py-2.5 font-mono text-xs font-bold tabular-nums text-[#072247] hover:text-[#D81B22]"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>{primaryPhone.number}</span>
                </a>
              </div>
            </div>

            {/* Right Real Hardware Image */}
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-xl border border-[#CBD5E1] bg-white p-3 shadow-md">
                <SafeImage
                  src={product.primaryImage}
                  alt={product.primaryImageAlt}
                  containerClassName="aspect-[16/11] w-full rounded-lg bg-white"
                  className="h-full w-full object-contain"
                />
                {product.mediaNote && (
                  <p className="mt-2.5 rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900">
                    {product.mediaNote}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features + Technical Specifications */}
      <section className="bg-rj-band-sky border-b border-indigo-200/70 py-16 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Key Features */}
            <div className="rounded-xl border border-[#CBD5E1] bg-white p-6 shadow-xs sm:p-8 lg:col-span-6">
              <p className="text-xs font-bold tracking-wide text-[#D81B22]">Key Advantages</p>
              <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[#072247]">
                Built for Continuous Industrial Operation
              </h2>
              <ul className="mt-6 space-y-3.5">
                {product.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-3 text-sm leading-relaxed text-[#334155]">
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#DCFCE7] text-[#15803D]">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 border-t border-[#E2E8F0] pt-5">
                <p className="text-xs font-bold tracking-wide text-[#072247]">
                  Ideal Industries &amp; Lines
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {product.industries.map((ind) => (
                    <span
                      key={ind}
                      className="rounded-md border border-[#BFDBFE] bg-[#EFF6FF] px-3 py-1 text-xs font-semibold text-[#072247]"
                    >
                      {ind}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Technical Specs Table */}
            <div className="rounded-xl border border-[#CBD5E1] bg-white p-6 shadow-xs sm:p-8 lg:col-span-6">
              <p className="text-xs font-bold tracking-wide text-[#D81B22]">Technical Profile</p>
              <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[#072247]">
                Key Specifications
              </h2>
              <dl className="mt-6 divide-y divide-[#E2E8F0] border-y border-[#E2E8F0]">
                {product.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-12 sm:gap-4"
                  >
                    <dt className="text-xs font-bold text-[#475569] sm:col-span-5 sm:text-sm">
                      {spec.label}
                    </dt>
                    <dd className="font-mono text-xs font-semibold tabular-nums text-[#072247] sm:col-span-7 sm:text-sm">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <p className="mt-4 text-xs leading-relaxed text-[#64748B]">
                Configurations are customized to your conveyor speed, bag material, dust conditions, and existing plant setup.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Live Video Proof & Secondary Photo */}
      <section className="bg-rj-band-teal border-b border-teal-200/70 py-16 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
            {product.demoVideoSrc && (
              <div className="flex flex-col overflow-hidden rounded-xl border border-[#CBD5E1] bg-[#04152D] shadow-md lg:col-span-7">
                <div className="aspect-video w-full bg-black">
                  <video
                    src={product.demoVideoSrc}
                    controls
                    playsInline
                    muted
                    className="h-full w-full object-contain"
                  />
                </div>
                <div className="px-5 py-4">
                  <p className="text-xs font-bold uppercase tracking-wide text-[#FDE047]">
                    Live Field Recording
                  </p>
                  <p className="mt-1 text-sm text-slate-200">{product.demoVideoCaption}</p>
                </div>
              </div>
            )}

            <div
              className={`flex flex-col overflow-hidden rounded-xl border border-[#CBD5E1] bg-white shadow-md ${
                product.demoVideoSrc ? 'lg:col-span-5' : 'lg:col-span-12'
              }`}
            >
              <SafeImage
                src={product.secondaryImage}
                alt={product.secondaryImageAlt}
                containerClassName="aspect-[16/11] w-full flex-1 bg-white p-3"
                className="h-full w-full object-contain"
              />
              <div className="border-t border-[#E2E8F0] px-5 py-4">
                <p className="text-xs font-bold text-[#D81B22]">Application &amp; Hardware View</p>
                <p className="mt-1 text-sm font-medium text-[#334155]">
                  {product.secondaryImageAlt}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products (Internal SEO Linking) */}
      <section className="bg-rj-band-warm py-16 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold tracking-wide text-[#D81B22]">Explore More Systems</p>
              <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[#072247]">
                Other RisingJet Industrial Products
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-bold text-[#072247] hover:text-[#D81B22]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Home</span>
            </button>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {relatedProducts.map((rel) => (
              <button
                key={rel.slug}
                type="button"
                onClick={() => onSelectProduct(rel.slug)}
                className="group flex cursor-pointer flex-col overflow-hidden rounded-lg border border-[#CBD5E1] bg-white text-left shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#072247] hover:shadow-md"
              >
                <div className="aspect-[16/10] w-full border-b border-[#F1F5F9] bg-white p-2.5">
                  <img
                    src={rel.primaryImage}
                    alt={rel.primaryImageAlt}
                    className="h-full w-full object-contain"
                  />
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <span
                    className="text-[11px] font-bold uppercase tracking-wide"
                    style={{ color: rel.accentColor }}
                  >
                    {rel.category}
                  </span>
                  <h3 className="mt-1 text-sm font-bold leading-snug text-[#072247] group-hover:text-[#D81B22]">
                    {rel.shortTitle}
                  </h3>
                  <span className="mt-auto inline-flex items-center gap-1 pt-3 text-xs font-bold text-[#072247]">
                    View Details
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
