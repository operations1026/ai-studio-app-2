import { Camera, Film, Play, Upload } from 'lucide-react';
import { useState } from 'react';
import { ASSETS, type MediaAsset } from '../data/siteData';
import { SafeImage } from './SafeMedia';

type GalleryCategory = 'all' | 'printers' | 'printheads' | 'bags' | 'videos';

interface PlantGalleryItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<GalleryCategory, 'all'>;
  kind: 'image' | 'video' | 'placeholder';
  src?: string;
  poster?: string;
  slotHint?: string;
  videoAsset?: MediaAsset;
}

const GALLERY_ITEMS: PlantGalleryItem[] = [
  {
    id: 'gal-controller',
    title: 'RJA/DOD/PRO Stainless Steel Controller',
    subtitle: 'Dual-head console · QWERTY & ₹ MRP key · Ethernet ready',
    category: 'printers',
    kind: 'image',
    src: ASSETS.controllerStudio,
  },
  {
    id: 'gal-printhead',
    title: '7-Dot Stainless Steel DOD Print Head',
    subtitle: 'RisingJet 15.0 · Sealed housing for dusty cement lines',
    category: 'printheads',
    kind: 'image',
    src: ASSETS.printHeadStudio,
  },
  {
    id: 'gal-shree-video',
    title: 'Shree Cement Live Conveyor Printing',
    subtitle: 'Magna Solid Concrete paper bags · Continuous run trial',
    category: 'videos',
    kind: 'video',
    src: ASSETS.videoPaperBags1,
    videoAsset: {
      id: 'gal-vid-shree',
      title: 'Shree Cement Paper Bag Printing Trial',
      subtitle: 'Live Conveyor · Magna Solid Concrete',
      category: 'printing',
      type: 'video',
      src: ASSETS.videoPaperBags1,
      tag: 'Bag Printing',
      description: 'Live continuous DOD printing trial on Shree Cement Magna Solid Concrete paper bags.',
    },
  },
  {
    id: 'gal-bag-nuvoco',
    title: 'Printed Cement Bag — MRP & Batch Code',
    subtitle: 'Sharp contrast dot-matrix print on HDPE/PP woven bag',
    category: 'bags',
    kind: 'image',
    src: ASSETS.printTrialImage,
  },
  {
    id: 'gal-ink-solvent',
    title: '5L Black Ink & Solvent Wash Cans',
    subtitle: 'Min. 2,00,000 chars/litre (env. & settings dependent)',
    category: 'printers',
    kind: 'image',
    src: ASSETS.inkSolventStudio,
  },
  {
    id: 'gal-spares',
    title: '12-Item Local Spare Parts Lineup',
    subtitle: 'Nozzle plate, solenoids, O-rings, slugs & 25-pin cables',
    category: 'printheads',
    kind: 'image',
    src: ASSETS.sparePartsStudio,
  },
  {
    id: 'gal-dust-video',
    title: 'AI Bag Counter in Heavy Cement Dust',
    subtitle: 'Camera 694LM1 · Accurate counting through dense dust cloud',
    category: 'videos',
    kind: 'video',
    src: ASSETS.videoAiCounterDust,
    videoAsset: {
      id: 'gal-vid-dust',
      title: 'AI Bag Counting in Heavy Dust',
      subtitle: 'Camera 694LM1 · Live Plant Trial',
      category: 'ai-vision',
      type: 'video',
      src: ASSETS.videoAiCounterDust,
      tag: 'AI Vision',
      description: 'AI camera reliably tracks and counts every passing cement bag even in heavy dust.',
    },
  },
  {
    id: 'gal-bag-truck',
    title: 'Printed Bags on Truck Loading Line',
    subtitle: 'High-speed coding & dispatch count readiness',
    category: 'bags',
    kind: 'image',
    src: ASSETS.bagPrintingTruck,
  },
  // Clean drop-in placeholders for upcoming real photos/videos
  {
    id: 'slot-cij-install',
    title: 'CIJ Printer Line Installation',
    subtitle: 'Drop-in slot for real CIJ machine mounting photo/video',
    category: 'printers',
    kind: 'placeholder',
    slotHint: 'Replace in src/components/PlantGallerySection.tsx (slot-cij-install)',
  },
  {
    id: 'slot-fertilizer-bag',
    title: 'Fertilizer & Chemical Printed Bags',
    subtitle: 'Drop-in slot for real printed urea / chemical bag close-ups',
    category: 'bags',
    kind: 'placeholder',
    slotHint: 'Replace in src/components/PlantGallerySection.tsx (slot-fertilizer-bag)',
  },
  {
    id: 'slot-printhead-mount',
    title: 'Printhead Conveyor Bracket Setup',
    subtitle: 'Drop-in slot for on-site printhead mounting & sensor photo',
    category: 'printheads',
    kind: 'placeholder',
    slotHint: 'Replace in src/components/PlantGallerySection.tsx (slot-printhead-mount)',
  },
  {
    id: 'slot-plant-video',
    title: 'Customer Plant Commissioning Video',
    subtitle: 'Drop-in slot for next live installation clip (MP4)',
    category: 'videos',
    kind: 'placeholder',
    slotHint: 'Replace in src/components/PlantGallerySection.tsx (slot-plant-video)',
  },
];

const FILTER_TABS: Array<{ key: GalleryCategory; label: string }> = [
  { key: 'all', label: 'All Media' },
  { key: 'printers', label: 'Printers & Controllers' },
  { key: 'printheads', label: 'Printheads & Spares' },
  { key: 'bags', label: 'Printed Bags' },
  { key: 'videos', label: 'Plant Videos' },
];

interface PlantGallerySectionProps {
  onSelectVideo: (asset: MediaAsset) => void;
}

export function PlantGallerySection({ onSelectVideo }: PlantGallerySectionProps) {
  const [activeTab, setActiveTab] = useState<GalleryCategory>('all');

  const visibleItems =
    activeTab === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeTab);

  return (
    <section
      id="plant-gallery"
      className="bg-rj-band-sky scroll-mt-36 border-b border-blue-200/70 py-18 lg:py-22"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-wide text-[#D81B22]">
              Hardware &amp; Field Media
            </p>
            <h2 className="mt-2 text-[clamp(1.75rem,3vw,2.35rem)] font-bold tracking-tight text-[#072247]">
              Plant Installations &amp; Hardware Gallery
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#334155] sm:text-[15px]">
              Real photos and videos of RisingJet DOD/CIJ printers, stainless steel controllers, printheads, and printed cement/fertilizer bags—plus ready slots to drop in new plant media.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 rounded-lg border border-blue-200 bg-white/90 p-1.5 shadow-xs">
            {FILTER_TABS.map((tab) => {
              const active = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveTab(tab.key)}
                  className={`cursor-pointer whitespace-nowrap rounded-md px-3.5 py-2 text-xs font-bold transition-colors sm:text-sm ${
                    active
                      ? 'bg-[#072247] text-white shadow-sm'
                      : 'text-[#072247] hover:bg-[#DBEAFE]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {visibleItems.map((item) => {
            if (item.kind === 'placeholder') {
              return (
                <div
                  key={item.id}
                  className="flex flex-col overflow-hidden rounded-lg border-2 border-dashed border-[#94A3B8] bg-white/75"
                >
                  <div className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-2 bg-slate-50/90 px-4 text-center">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#DBEAFE] text-[#072247]">
                      {item.category === 'videos' ? (
                        <Film className="h-5 w-5" aria-hidden="true" />
                      ) : (
                        <Camera className="h-5 w-5" aria-hidden="true" />
                      )}
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#072247]">
                      <Upload className="h-3.5 w-3.5 text-[#D81B22]" aria-hidden="true" />
                      <span>Photo / Video Slot Ready</span>
                    </span>
                    <span className="max-w-[220px] font-mono text-[10px] leading-snug text-[#64748B]">
                      {item.slotHint}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col border-t border-dashed border-[#CBD5E1] p-4">
                    <h3 className="text-sm font-bold text-[#072247]">{item.title}</h3>
                    <p className="mt-1 text-xs text-[#64748B]">{item.subtitle}</p>
                  </div>
                </div>
              );
            }

            if (item.kind === 'video' && item.src && item.videoAsset) {
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectVideo(item.videoAsset!)}
                  className="group flex cursor-pointer flex-col overflow-hidden rounded-lg border border-[#CBD5E1] bg-white text-left shadow-xs transition-all hover:border-[#072247] hover:shadow-md"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#04152D]">
                    <video
                      src={item.src}
                      muted
                      playsInline
                      preload="metadata"
                      className="h-full w-full object-cover opacity-90 transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-[#04152D]/35">
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#072247] shadow-md transition-transform group-hover:scale-110">
                        <Play className="ml-0.5 h-5 w-5 fill-[#072247]" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-4">
                    <span className="text-[11px] font-bold uppercase tracking-wide text-[#D81B22]">
                      Plant Video
                    </span>
                    <h3 className="mt-1 text-sm font-bold text-[#072247]">{item.title}</h3>
                    <p className="mt-1 text-xs text-[#475569]">{item.subtitle}</p>
                  </div>
                </button>
              );
            }

            return (
              <figure
                key={item.id}
                className="flex flex-col overflow-hidden rounded-lg border border-[#CBD5E1] bg-white shadow-xs"
              >
                <SafeImage
                  src={item.src || ''}
                  alt={item.title}
                  containerClassName={`aspect-[4/3] w-full border-b border-[#F1F5F9] ${
                    item.category === 'bags' ? 'bg-slate-100' : 'bg-white p-2.5'
                  }`}
                  className={
                    item.category === 'bags'
                      ? 'h-full w-full object-cover'
                      : 'h-full w-full object-contain'
                  }
                />
                <figcaption className="flex flex-1 flex-col p-4">
                  <span className="text-[11px] font-bold uppercase tracking-wide text-[#0284C7]">
                    {item.category === 'printers'
                      ? 'Printer & Consumable'
                      : item.category === 'printheads'
                        ? 'Printhead & Spares'
                        : 'Printed Bag'}
                  </span>
                  <p className="mt-1 text-sm font-bold text-[#072247]">{item.title}</p>
                  <p className="mt-1 text-xs text-[#475569]">{item.subtitle}</p>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
