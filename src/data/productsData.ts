import { ASSETS } from './siteData';

export type ProductSlug =
  | 'dod-batch-coding-printer'
  | 'cij-printer'
  | 'ai-bag-counting-system'
  | 'mrp-belt-interlock-controller'
  | 'open-platform-consumables-inks';

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductItem {
  slug: ProductSlug;
  navLabel: string;
  shortTitle: string;
  h1: string;
  category: string;
  accentColor: string;
  seoTitle: string;
  seoDescription: string;
  heroSummary: string;
  inquiryChallenge: string;
  primaryImage: string;
  primaryImageAlt: string;
  secondaryImage: string;
  secondaryImageAlt: string;
  demoVideoSrc?: string;
  demoVideoCaption?: string;
  heroHighlights: string[];
  features: string[];
  specs: ProductSpec[];
  industries: string[];
  mediaNote?: string;
}

export const PRODUCTS: ProductItem[] = [
  {
    slug: 'dod-batch-coding-printer',
    navLabel: 'DOD Batch Coding Printer',
    shortTitle: 'DOD Batch Coding Printer',
    h1: 'DOD Batch Coding Printer for Heavy-Duty Bag Lines',
    category: 'Industrial Coding',
    accentColor: '#072247',
    seoTitle: 'DOD Batch Coding Printer | RisingJet Automation',
    seoDescription:
      'Heavy-duty Made-in-India DOD bag printing machine for cement, fertilizer, and HDPE/PP woven bags with fast-dry ink and local spares.',
    heroSummary:
      'Engineered in India for dusty cement, fertilizer, and chemical packing plants. Delivers sharp, high-contrast MRP, batch, date, and shift codes on HDPE, PP woven, and kraft paper bags at line speed.',
    inquiryChallenge: 'Replacing an Imported Machine',
    primaryImage: ASSETS.printHeadStudio,
    primaryImageAlt: 'RisingJet 7-dot stainless steel DOD print head assembly from six angles',
    secondaryImage: ASSETS.printTrialImage,
    secondaryImageAlt: 'Live printed cement bag with batch and MRP Rs 460 code on moving conveyor',
    demoVideoSrc: ASSETS.videoPaperBags1,
    demoVideoCaption: 'Live high-speed DOD bag printing trial on Shree Cement (Magna Solid Concrete) paper bags.',
    heroHighlights: ['7-Dot Stainless Nozzle Plate', 'Made in India · Local Spares', 'HDPE, PP & Paper Bags'],
    features: [
      'Rugged stainless steel 7-dot print head built for airborne cement and fertilizer dust',
      'Sharp, high-contrast batch, MRP, manufacturing date, and shift coding on moving conveyors',
      'Dual-head support via the RJA/DOD/PRO controller with dedicated Ethernet interface',
      'Open-platform ink compatibility to reduce long-term operating costs without vendor lock-in',
      'Fast domestic availability for nozzle plates, solenoids, O-rings, slugs, and data cables',
    ],
    specs: [
      { label: 'Print Head Model', value: 'RisingJet 15.0 (7-Dot Stainless Steel)' },
      { label: 'Controller Pairing', value: 'RJA/DOD/PRO Dual-Head Console' },
      { label: 'Substrates', value: 'HDPE, PP Woven, Laminated & Kraft Paper Bags' },
      { label: 'Ink Yield', value: 'Min. 2,00,000 Chars/Litre (env. & settings dependent)' },
      { label: 'Connectivity', value: '25-Pin Industrial Data + Ethernet' },
      { label: 'Origin & Support', value: 'Made in India · Pan-India & Export Support' },
    ],
    industries: ['Cement & Building Materials', 'Fertilizer', 'Chemicals', 'Agro & Grain Packaging'],
  },
  {
    slug: 'cij-printer',
    navLabel: 'CIJ Printer',
    shortTitle: 'CIJ Printer',
    h1: 'Continuous Inkjet (CIJ) Printer for High-Speed Coding',
    category: 'Non-Contact Coding',
    accentColor: '#D81B22',
    seoTitle: 'CIJ Industrial Printer | RisingJet Automation',
    seoDescription:
      'Continuous Inkjet (CIJ) printer for high-speed batch, MRP, and expiry coding with open-platform ink support and Indian service.',
    heroSummary:
      'Flexible non-contact Continuous Inkjet coding for high-speed packaging, FMCG, chemical, and industrial lines requiring crisp variable data, barcodes, and quick message changeovers.',
    inquiryChallenge: 'Facing MRP Printing Issues',
    primaryImage: ASSETS.controllerStudio,
    primaryImageAlt: 'RisingJet stainless steel industrial coding controller and console',
    secondaryImage: ASSETS.inkSolventStudio,
    secondaryImageAlt: 'RisingJet industrial black ink and solvent wash solution 5L cans',
    demoVideoSrc: ASSETS.videoPrintTrial,
    demoVideoCaption: 'High-speed conveyor coding demonstration with live product detection and variable data printing.',
    heroHighlights: ['Non-Contact High-Speed Coding', 'Open-Platform Consumables', 'Centralized MRP Ready'],
    features: [
      'Clean non-contact printing for curved, uneven, flat, and laminated packaging surfaces',
      'Supports MRP, batch codes, mfg/expiry dates, shift numbers, and production identifiers',
      'Compatible with RisingJet centralized MRP control and missing-print interlock architecture',
      'Freedom to evaluate technically compatible CIJ inks, makeup, and cleaner solutions',
      'Backed by Indian technical engineers for commissioning, training, and rapid maintenance',
    ],
    specs: [
      { label: 'Technology', value: 'Continuous Inkjet (CIJ) Non-Contact' },
      { label: 'Print Content', value: 'MRP, Batch, Date, Shift & Line Codes' },
      { label: 'Consumables', value: 'CIJ Ink, Makeup & Cleaner (Open-Platform Compatible)' },
      { label: 'Integration', value: 'Sensor Trigger, Alarm & Line Interlock Ready' },
      { label: 'Operating Modes', value: 'Standalone or Centralized MRP Network' },
      { label: 'Service Network', value: 'Pan-India Commissioning & Export Support' },
    ],
    industries: ['Food & FMCG', 'Chemicals', 'Cement & Construction', 'General Manufacturing'],
    mediaNote:
      'Ready-to-swap slot: drop in your latest real CIJ plant installation photo/video in src/data/productsData.ts when ready.',
  },
  {
    slug: 'ai-bag-counting-system',
    navLabel: 'AI Camera-Based Bag Counting System',
    shortTitle: 'AI Bag Counting System',
    h1: 'AI Camera-Based Bag Counting & Print Verification System',
    category: 'AI Machine Vision',
    accentColor: '#0284C7',
    seoTitle: 'AI Camera Bag Counting System | RisingJet',
    seoDescription:
      'AI vision-based bag counter that separates attached bags, counts through heavy cement dust, and detects unprinted bags on conveyors.',
    heroSummary:
      'Go beyond basic photoelectric counters. RisingJet’s industrial AI vision camera accurately counts touching/overlapping bags, sees through dense dust clouds, and flags unprinted bags in real time.',
    inquiryChallenge: 'Wanting to Automate Bag Counting',
    primaryImage: ASSETS.bagPrintingTruck,
    primaryImageAlt: 'Industrial bag conveyor and truck loader counting line installation',
    secondaryImage: ASSETS.bagPrintingClose,
    secondaryImageAlt: 'Printed cement bags verified on active packing conveyor belt',
    demoVideoSrc: ASSETS.videoAiCounterDust,
    demoVideoCaption: 'Camera 694LM1 · AI detects and counts every passing cement bag accurately through dense airborne dust.',
    heroHighlights: ['Separates Attached Bags', 'Works in Heavy Dust', 'Truck Loader & Belt Alerts'],
    features: [
      'Accurately separates and counts touching, joint, or overlapping bags without sensor double-counting',
      'Proven performance in heavy dust environments typical of cement and fertilizer truck loaders',
      'Simultaneous printed vs. non-printed bag detection with instant alarm and belt-trip output',
      'Live bag totals across packing belts, dispatch bays, and truck loading conveyors',
      'Rugged industrial camera mounting tailored around your existing conveyor layout',
    ],
    specs: [
      { label: 'Detection Engine', value: 'AI Computer Vision (Edge Inference)' },
      { label: 'Key Scenarios', value: 'Attached Bags, Overlapping Flow & Heavy Dust' },
      { label: 'Verification Mode', value: 'Printed vs. Non-Printed Bag Classification' },
      { label: 'Line Protection', value: 'Alarm Hooter & Optional Belt-Stop Interlock' },
      { label: 'Deployment Zones', value: 'Packing Conveyors, Chutes & Truck Loaders' },
      { label: 'Reporting', value: 'Shift & Dispatch Count Monitoring' },
    ],
    industries: ['Cement & Building Materials', 'Fertilizer', 'Agro Products', 'Bulk Logistics & Dispatch'],
  },
  {
    slug: 'mrp-belt-interlock-controller',
    navLabel: 'MRP & Belt Interlock Controller',
    shortTitle: 'MRP Adjacent & Belt Interlock Controller',
    h1: 'MRP Adjacent & Belt Interlock Controller (RJA/DOD/PRO)',
    category: 'Line Protection & Control',
    accentColor: '#0F766E',
    seoTitle: 'MRP & Belt Interlock Controller | RisingJet',
    seoDescription:
      'All-in-one stainless steel MRP & batch printing controller with adjacent bag coding, alarm output, and automatic belt-trip interlock.',
    heroSummary:
      'One stainless steel controller combining bag detection, adjacent/joint bag printing, live print verification, alarm signaling, and automatic belt-trip protection—so unprinted bags never leave your plant.',
    inquiryChallenge: 'Want to Integrate Printing & Belt Protection',
    primaryImage: ASSETS.controllerStudio,
    primaryImageAlt: 'RisingJet RJA/DOD/PRO stainless steel dual-head MRP controller studio sheet',
    secondaryImage: ASSETS.sparePartsStudio,
    secondaryImageAlt: 'RisingJet controller components and compatible industrial spare parts',
    demoVideoSrc: ASSETS.videoAiMrpInterlock,
    demoVideoCaption: 'Camera 662BC1 P2 · Live tracking of total, printed, and unprinted bags with automated belt-trip interlock.',
    heroHighlights: ['Adjacent Bag Support', 'Auto Alarm & Belt Trip', 'Centralized MRP Ready'],
    features: [
      'Detects printing faults across controller, print head, ink system, sensor, or communication link',
      'Triggers instant audible/visual alarm and stops or trips the conveyor belt automatically',
      'Handles adjacent/joint bag printing without skipping codes or misaligning registrations',
      'Dedicated ₹ MRP shortcut key, Head 1/Head 2 controls, and rugged QWERTY membrane keyboard',
      'Scales effortlessly to plant-wide Centralized MRP & multi-line batch changeover management',
    ],
    specs: [
      { label: 'Model', value: 'RisingJet RJA/DOD/PRO' },
      { label: 'Enclosure', value: 'Industrial Stainless Steel Console' },
      { label: 'Head Ports', value: 'Dual-Head (HEAD-1 & HEAD-2) Independent Control' },
      { label: 'Network Interface', value: 'Ethernet for Centralized MRP Sync' },
      { label: 'Interlock Output', value: 'Fault Alarm + Conveyor Belt Trip Relay' },
      { label: 'Keypad', value: 'Membrane QWERTY + Dedicated ₹ MRP Key' },
    ],
    industries: ['Cement & Building Materials', 'Fertilizer', 'Chemicals', 'Multi-Line Packaging Plants'],
  },
  {
    slug: 'open-platform-consumables-inks',
    navLabel: 'Consumables & Inks (Open-Platform)',
    shortTitle: 'Consumables & Inks (Open-Platform)',
    h1: 'Open-Platform Industrial Inks, Solvents & Local Spares',
    category: 'Consumables & Support',
    accentColor: '#C2410C',
    seoTitle: 'Open-Platform Inks & Solvents | RisingJet',
    seoDescription:
      'Industrial 5L black ink (min. 2,00,000 chars/litre, env. dependent), solvent wash, and open-platform spares with zero vendor lock-in.',
    heroSummary:
      'Fast-drying industrial black ink, dedicated solvent wash solution, and a complete 12-item local spares lineup. Engineered for high mileage and complete sourcing freedom—never locked to one proprietary cartridge.',
    inquiryChallenge: 'Looking for an Indian-Manufactured Alternative',
    primaryImage: ASSETS.inkSolventStudio,
    primaryImageAlt: 'RisingJet 5 Litre Black Ink and 5 Litre Solvent Wash Solution cans',
    secondaryImage: ASSETS.sparePartsStudio,
    secondaryImageAlt: 'Complete 12-item RisingJet DOD spare parts and consumables catalog',
    demoVideoSrc: ASSETS.videoInkRubTest,
    demoVideoCaption: 'Real cloth-rubbing ink adhesion test demonstrating fast drying and smudge resistance on paper bags.',
    heroHighlights: ['Min. 2,00,000 Chars / Litre', '5L Ink & 5L Solvent Wash', 'Zero Proprietary Lock-In'],
    features: [
      'Delivers a minimum of 2,00,000 (2 lakh) characters per litre (depends on environment & machine settings)',
      'Fast-drying, smudge-resistant high-contrast black ink formulated for HDPE, PP, and kraft paper bags',
      'Paired with dedicated solvent wash (Batch RJA202611SOL) for reliable nozzle plate maintenance',
      'Open-platform compatibility allows evaluation of technically suitable third-party inks and fluids',
      '12 locally stocked DOD spare items including O-rings, slugs, solenoids, SS tubes, and print heads',
    ],
    specs: [
      { label: 'Black Ink Pack', value: '5 Litre Can (Batch RJA202611BINK)' },
      { label: 'Solvent Wash Pack', value: '5 Litre Can (Batch RJA202611SOL)' },
      { label: 'Character Yield', value: 'Min. 2,00,000 Chars/Litre (env. & settings dependent)' },
      { label: 'Compatibility', value: 'RisingJet DOD & Open-Platform Evaluated Systems' },
      { label: 'Local Spares Catalog', value: '12 Core Mechanical, Fluid & Electronic Items' },
      { label: 'Supply Coverage', value: 'Pan-India Fast Dispatch & Export Ready' },
    ],
    industries: ['Cement & Building Materials', 'Fertilizer', 'Chemicals', 'High-Volume Bagging Plants'],
  },
];

export function getProductBySlug(slug: string): ProductItem | undefined {
  return PRODUCTS.find((item) => item.slug === slug);
}
