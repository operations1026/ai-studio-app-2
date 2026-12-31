export type PageRoute = 'home' | 'about' | 'services' | 'contact';

export interface MediaAsset {
  id: string;
  title: string;
  subtitle: string;
  category: 'printing' | 'ai-vision' | 'adhesion' | 'hardware';
  type: 'video' | 'image';
  src: string;
  poster?: string;
  rotationClass?: string;
  tag: string;
  description: string;
  specs?: string[];
  formatNote?: string;
}

export interface ServiceItem {
  number: string;
  title: string;
  category: 'printing' | 'vision' | 'automation';
  tagline?: string;
  description: string;
  highlights: string[];
  process?: string[];
  image?: string;
  imageAlt?: string;
  imageRotation?: string;
  videoId?: string;
}

export const ASSETS = {
  logo: '/assets/aistudio/Logo_bfb816bb.png',
  // New studio hardware & consumables composite sheets
  controllerStudio: '/assets/aistudio/Controller_Images_225a1574.jpeg',
  printHeadStudio: '/assets/aistudio/Print_Head_Images_01c3abea.jpeg',
  inkSolventStudio: '/assets/aistudio/INK___Solvent_ac28378b.jpeg',
  sparePartsStudio: '/assets/aistudio/Spare_Parts_and_Consumables_2aa0019d.jpeg',
  // Printed bag field photography
  printTrialImage: '/assets/aistudio/Print_Trail_image_ad9bdfb9.jpeg',
  bagPrintings: '/assets/aistudio/Bag_Printings_121a5ef9.jpeg',
  bagPrintingClose: '/assets/aistudio/Bag_Printing_e448074e.jpeg',
  bagPrintingTruck: '/assets/aistudio/Bag_Printing_Bag_load_on_truck_19d08619.jpeg',
  bagPrintingTest: '/assets/aistudio/Bag_Printing_test_2847bb88.jpeg',
  // Live field videos
  videoPrintTrial: '/assets/aistudio/Print_Trail_Video_1dda6d38.mp4',
  videoPrintConveyor: '/assets/aistudio/Print_vide_8b839f79.mp4',
  videoInkRubTest: '/assets/aistudio/Ink_Rubbing_test_on_Paper_bag_fc9cd192.mp4',
  videoPaperBags1: '/assets/aistudio/Bag_Printing_Video_Paper_Bags_42317503.mp4',
  videoPaperBags2: '/assets/aistudio/Bag_Printing_Video2_b71f4d74.mp4',
  videoAiCounterAttached: '/assets/aistudio/AI_Based_Bag_Counter_attached_bag_8bcfc1ee.mp4',
  videoAiCounterDust: '/assets/aistudio/AI_Based_Bagcounter_974b687e.mp4',
  videoAiMrpInterlock: '/assets/aistudio/AI_Based_MRP_Check_Interlock_ac520303.mp4',
  videoAiMrpInterlockMov: '/assets/aistudio/AI_Based_MRP_Check_Interlock_4c9c6d28.mov',
} as const;

export const COMPANY_INFO = {
  name: 'RisingJet Automation Solutions Pvt. Ltd.',
  shortName: 'RisingJet',
  website: 'risingjet.in',
  tagline: 'Intelligent Coding. Smart Counting. Automated Compliance.',
  motto: 'Print. Verify. Count. Protect.',
  emails: {
    sales: 'Sales@risingjet.in',
    operations: 'operations@risingjet.in',
    general: 'risingjet@risingjet.in',
  },
  phones: [
    {
      department: 'Sales & Business Enquiries',
      number: '+91 9891860579',
      href: 'tel:+919891860579',
      scope:
        'New machine enquiries, product quotations, industrial automation projects, customized solutions, dealer & distributor enquiries, OEM partnerships, and business collaborations.',
    },
    {
      department: 'R&D & Technical Solutions',
      number: '+91 70098 07006',
      href: 'tel:+917009807006',
      scope:
        'New product development, customized machine development, AI camera-based solutions, MRP controller technology, printer integration, production-line automation, technical feasibility, and technology collaboration.',
    },
    {
      department: 'Operations & Customer Support',
      number: '+91 8699200446',
      href: 'tel:+918699200446',
      scope:
        'Installation & commissioning, project coordination, existing system support, service requirements, spare parts, maintenance, and production-line assistance.',
    },
  ],
  addresses: [
    {
      label: 'Manufacturing Plant',
      line: 'Plot No. 125, Vill- Sonoura, Tilouthu Sasaram Road, Sonoura, Tilouthu, Rohtas, Bihar – 821312',
    },
    {
      label: 'Corporate Office',
      line: '#307, Tower 8, 3rd Floor, The Serenas, Signature Global Infinity, Gurugram, Haryana – 122102',
    },
  ],
};

export const CONTROLLER_VIEWS = [
  {
    id: 'controller',
    label: 'Controller (RJA/DOD/PRO)',
    title: 'Dual-Head Stainless Steel Controller (RJA/DOD/PRO)',
    description:
      'Complete stainless steel console with membrane QWERTY keyboard, dedicated Head 1, Head 2, User & Main Menu keys, ₹ MRP shortcut key, rear HEAD-1/HEAD-2 ports, Ethernet interface, and engraved Made-in-India nameplate.',
    src: ASSETS.controllerStudio,
    alt: 'Studio sheet of RisingJet RJA/DOD/PRO stainless steel industrial MRP printing controller showing top keyboard, rear HEAD-1/HEAD-2/Ethernet ports, and side nameplate',
    specs: ['Model: RJA/DOD/PRO', 'Dual-Head & Ethernet', 'Made in India'],
  },
  {
    id: 'printhead',
    label: '7-Dot Print Head',
    title: 'RisingJet 15.0 Stainless Steel DOD Print Head',
    description:
      'Multi-angle view of the sealed 7-nozzle stainless steel print head assembly with precision orifice plate, D-sub & circular industrial connectors, and rugged dust-resistant housing built for cement and fertilizer plants.',
    src: ASSETS.printHeadStudio,
    alt: 'Six-angle studio sheet of RisingJet 7-dot stainless steel DOD print head assembly',
    specs: ['7-Dot Nozzle Plate', 'Shielded Connectors', 'Cement Plant Ready'],
  },
  {
    id: 'consumables',
    label: 'Ink & Solvent (5L)',
    title: 'Black Ink & Solvent Wash Solution (5 Litres Each)',
    description:
      'Fast-drying, high-contrast industrial black ink (Batch RJA202611BINK) paired with dedicated solvent wash solution (Batch RJA202611SOL) for clean nozzle maintenance and smudge-free coding. Delivers a minimum of 2,00,000 (2 lakh) characters printed per litre (actual yield depends on environment and machine settings).',
    src: ASSETS.inkSolventStudio,
    alt: 'RisingJet 5 Litre Black Ink and 5 Litre Solvent Wash Solution cans side by side',
    specs: ['5L Black Ink', '5L Solvent Wash', 'Min. 2,00,000 Chars / Litre', 'Open-Platform Compatible'],
  },
  {
    id: 'spares',
    label: 'Spare Parts Catalog',
    title: 'Components & Consumables — Complete Local Support',
    description:
      'Full 12-item lineup of locally supported spares: print heads, open print head, controller, 25-pin data cable, solenoid, plunger, magnet/articulation, ink & solvent, nozzle plate O-ring, ink tank O-ring, slug rubber, and SS tube.',
    src: ASSETS.sparePartsStudio,
    alt: 'RisingJet Industrial DOD Printing System Components and Consumables catalog showing 12 parts and spares',
    specs: ['12 Catalog Items', 'Indian Spares Supply', 'Rapid Availability'],
  },
];

export const CONTROLLER_INTEGRATIONS = [
  'MRP & batch printing control (DOD, CIJ & TIJ printers)',
  'Individual bag/product detection',
  'Adjacent/joint bag printing',
  'Print triggering',
  'Non-print detection',
  'Print-head failure monitoring',
  'Ink-related failure monitoring',
  'Sensor failure monitoring',
  'Alarm generation',
  'Belt trip/stop functionality',
  'Production-line & truck loader integration',
];

export const AI_MONITORED_ITEMS = [
  'Total bags/products',
  'Printed bags/products',
  'Non-printed bags/products',
  'Missing prints',
  'Printing abnormalities',
  'Production-count discrepancies',
  'Hardware/system failures',
];

export const VIDEO_GALLERY: MediaAsset[] = [
  {
    id: 'paper-bag-printing-1',
    title: 'High-Speed Conveyor Printing on Shree Cement Bags',
    subtitle: 'Magna Solid Concrete · Continuous Production Line',
    category: 'printing',
    type: 'video',
    src: ASSETS.videoPaperBags1,
    tag: 'Live Plant Trial',
    description:
      'Consistent, bold black batch code printing on high-speed moving Shree Cement (Magna Solid Concrete) kraft paper bags with accurate positional registration along the side gusset.',
    specs: ['Shree Cement / Kraft Paper', 'Consistent Position', 'High Conveyor Speed'],
  },
  {
    id: 'ai-mrp-interlock',
    title: 'AI MRP Print Verification & Belt Interlock',
    subtitle: 'Camera 662BC1 P2 · Real-Time Compliance Check',
    category: 'ai-vision',
    type: 'video',
    src: ASSETS.videoAiMrpInterlock,
    tag: 'AI Vision + Interlock',
    description:
      'Machine vision system tracking every cement bag across the counting line while simultaneously verifying printed versus non-printed status (total_bag_with_label vs. total_bag_without_label) to trigger alarms or belt trips on missed prints.',
    specs: ['Printed vs. Unprinted Detection', 'Real-Time Line Count', 'Alarm & Interlock Ready'],
  },
  {
    id: 'ai-counter-attached',
    title: 'AI Bag Counter — Attached & Overlapping Bags',
    subtitle: 'Camera 01 · High-Density Conveyor Stream',
    category: 'ai-vision',
    type: 'video',
    src: ASSETS.videoAiCounterAttached,
    tag: 'AI Vision Counting',
    description:
      'Intelligent bounding-box detection accurately separates and counts tightly grouped, stacked, or touching cement bags passing through high-speed loading chutes where conventional optical counters miss counts.',
    specs: ['Attached-Bag Separation', 'Chute & Conveyor Ready', 'Multi-Bag Tracking'],
  },
  {
    id: 'ai-counter-dust',
    title: 'AI Bag Counting in Heavy Cement Dust',
    subtitle: 'Camera 694LM1 · High-Dust Conveyor Environment',
    category: 'ai-vision',
    type: 'video',
    src: ASSETS.videoAiCounterDust,
    tag: 'AI Dust-Proof Counting',
    description:
      'Overhead AI machine vision counting cement bags reliably even under thick airborne cement dust clouds (total_bag_passed: 0 → 8), maintaining accurate tracking where conventional sensors struggle.',
    specs: ['Heavy-Dust Operation', 'Overhead Line View', 'Accurate Bag Count'],
  },
  {
    id: 'ink-rub-test',
    title: 'Ink Adhesion & Rubbing Resistance Test',
    subtitle: 'Shree Cement Kraft Paper Bag · Immediate Dry Check',
    category: 'adhesion',
    type: 'video',
    src: ASSETS.videoInkRubTest,
    tag: 'Quality Validation',
    description:
      'Immediately after printing on a moving conveyor line, the freshly coded cement bag is vigorously rubbed with a white cloth to validate rapid drying, crisp legibility, and zero smudging under handling.',
    specs: ['Rapid-Dry Formulation', 'Zero-Smudge Rub Test', 'High Contrast Black Ink'],
  },
  {
    id: 'paper-bag-printing-2',
    title: 'Close-Up Bag Coding Legibility Check',
    subtitle: 'Bangur OPC 53 · Side-Gusset Variable Data',
    category: 'printing',
    type: 'video',
    src: ASSETS.videoPaperBags2,
    tag: 'Print Quality',
    description:
      'Close-up verification of variable batch and plant code legibility on woven/laminated OPC 53 cement bags in dusty industrial plant operating conditions.',
    specs: ['OPC 53 Bag Line', 'Dusty Plant Tested', 'Clear Dot Formation'],
  },
  {
    id: 'print-conveyor-short',
    title: 'Truck Loader End-of-Line Discharge Check',
    subtitle: 'Post-Print Bag Transfer · Clear Legibility',
    category: 'printing',
    type: 'video',
    src: ASSETS.videoPrintConveyor,
    poster: ASSETS.printTrialImage,
    tag: 'Conveyor Integration',
    description:
      'End-of-belt transfer verification showing printed MRP and batch coding remaining sharp and intact as cement bags drop into the truck loading zone.',
    specs: ['Truck Loader Ready', 'Intact Post-Drop Code', 'Continuous Operation'],
  },
  {
    id: 'ai-mrp-interlock-mov',
    title: 'Extended AI MRP Interlock Recording (Original MOV)',
    subtitle: 'High-Resolution Vision Verification Footage',
    category: 'ai-vision',
    type: 'video',
    src: ASSETS.videoAiMrpInterlockMov,
    tag: 'AI Vision Archive',
    formatNote: 'Original .MOV file format — supported in Safari, macOS, and modern desktop browsers.',
    description:
      'Full-length original camera recording of the AI MRP verification and interlock system detecting printed and unprinted bags on the production belt.',
    specs: ['Original Camera Capture', '662BC1 P2 Feed', 'Interlock Validation'],
  },
];

export const HARDWARE_SHOWCASE = [
  {
    id: 'controller-studio',
    title: 'RisingJet RJA/DOD/PRO Controller',
    category: 'Control System',
    meta: 'Model RJA/DOD/PRO · Dual-Head & Ethernet · Made in India',
    image: ASSETS.controllerStudio,
    alt: 'RisingJet RJA/DOD/PRO stainless steel controller front, top keyboard, rear ports, and side nameplate view',
    rotationClass: '',
    description:
      'Brushed stainless steel console integrating Head 1 & Head 2 control, QWERTY membrane keypad with ₹ key, Ethernet interface, and alarm/belt-trip protection logic.',
  },
  {
    id: 'print-head-studio',
    title: '7-Dot DOD Print Head — Full View',
    category: 'Print Head',
    meta: 'RisingJet 15.0 · Stainless Nozzle Plate & Sealed Body',
    image: ASSETS.printHeadStudio,
    alt: 'Six-angle studio showcase of RisingJet 7-dot industrial DOD print head assembly',
    rotationClass: '',
    description:
      'Precision-machined 7-nozzle stainless steel orifice plate with shielded industrial connectors and rugged housing built for high-speed cement, fertilizer, and HDPE/PP woven bags.',
  },
  {
    id: 'ink-solvent-studio',
    title: 'Black Ink & Solvent Wash (5 Litres)',
    category: 'Consumables',
    meta: 'RJA202611BINK & RJA202611SOL · Fast-Dry · Min. 2,00,000 Characters / Litre',
    image: ASSETS.inkSolventStudio,
    alt: 'RisingJet 5 Litre Black Ink and 5 Litre Solvent Wash Solution cans',
    rotationClass: '',
    description:
      'High-contrast, fast-drying black ink paired with dedicated flush and wash solvent for clean print-head maintenance, strong substrate adhesion, and open-platform flexibility. Delivers a minimum of 2,00,000 (2 lakh) characters printed per litre (actual output depends on environment and machine settings).',
  },
  {
    id: 'spare-parts-studio',
    title: 'Complete Components & Spare Parts',
    category: 'Local Spares',
    meta: '12-Item DOD Parts Catalog · Indian Support',
    image: ASSETS.sparePartsStudio,
    alt: 'RisingJet Industrial DOD Printing System Components and Consumables catalog displaying 12 spares',
    rotationClass: '',
    description:
      'Print heads, open print head, controller, 25-pin data cable, solenoid, plunger, magnet/articulation, ink & solvent, nozzle plate O-ring, ink tank O-ring, slug rubber, and SS tube.',
  },
];

export const PRINT_SAMPLES = [
  {
    id: 'sample-nuvoco',
    title: 'Nuvoco PSC Cement Bag — MRP & Batch Code',
    subtitle: 'EU W07 M02 Y26 P11 MRP-Rs 460',
    image: ASSETS.printTrialImage,
    alt: 'Printed Nuvoco PSC cement bag on moving conveyor belt with batch and MRP Rs 460 code',
    rotationClass: '',
  },
  {
    id: 'sample-powermax',
    title: 'Bangur Powermax — High-Speed Woven Bag',
    subtitle: '35 04 44 11 · High-Contrast Ink',
    image: ASSETS.bagPrintings,
    alt: 'Bangur Powermax woven cement bag printed with bold black batch code on conveyor',
    rotationClass: '',
  },
  {
    id: 'sample-opc53',
    title: 'Bangur OPC 53 — Side Gusset Coding',
    subtitle: '23 43 10 1656 · Close-Up Registration',
    image: ASSETS.bagPrintingTest,
    alt: 'Close-up of crisp dot-matrix batch print on Bangur OPC 53 woven cement bag',
    rotationClass: '',
  },
  {
    id: 'sample-stack',
    title: 'Stacked Bags — Dispatch & Yard Visibility',
    subtitle: 'Institutional Supply · Readable in Bulk',
    image: ASSETS.bagPrintingTruck,
    alt: 'Stacked cement bags coded by RisingJet printer remaining clearly readable in warehouse',
    rotationClass: 'rotate-180',
  },
];

export const WHAT_WE_DO = [
  {
    title: 'MRP & Batch Printing',
    description:
      'Industrial printing systems (DOD, CIJ, TIJ, TTO & Laser) for MRP, batch, manufacturing date, expiry date, product codes and other variable information.',
  },
  {
    title: 'Bag Printing & Coding',
    description:
      'Reliable coding solutions for cement, fertilizer, chemical, and HDPE/PP woven industrial bags.',
  },
  {
    title: 'AI Bag Counting',
    description:
      'Intelligent camera-based automatic detection and counting of bags/products on conveyors and truck loaders.',
  },
  {
    title: 'Print Verification',
    description:
      'Detection and monitoring of printed and non-printed bags/products.',
  },
  {
    title: 'Centralized MRP Management',
    description:
      'Centralized control of MRP and coding information across multiple production lines and printers.',
  },
  {
    title: 'Bag-by-Bag Printing',
    description:
      'Individual bag/product detection and controlled printing, including adjacent/joint bag applications.',
  },
  {
    title: 'Production-Line Automation',
    description:
      'Integration of printers, sensors, cameras, controllers, conveyors and production systems.',
  },
];

export const WHY_RISINGJET = [
  {
    title: 'Made in India',
    description: 'Core technology, machines and critical spare parts developed with an Indian manufacturing focus.',
  },
  {
    title: 'Integrated Protection',
    description: 'Printing, detection, verification, alarm and belt-trip functionality can be integrated into one controller.',
  },
  {
    title: 'AI Vision',
    description: 'Intelligent camera-based counting and printed/non-printed bag detection.',
  },
  {
    title: 'Open Platform',
    description: 'Greater flexibility in selecting technically compatible inks and components.',
  },
  {
    title: 'Local Spares',
    description: 'Focus on Indian manufacturing of required spare parts to reduce overseas dependency.',
  },
  {
    title: 'Customized Solutions',
    description: 'Engineering designed around your production process.',
  },
  {
    title: 'Production Efficiency',
    description: 'Reduce manual intervention, counting errors and missed-print situations.',
  },
];

export const SERVICES_LIST: ServiceItem[] = [
  {
    number: '01',
    title: 'Industrial MRP & Batch Printing (DOD, CIJ, TIJ, TTO & Laser)',
    category: 'printing',
    description:
      'Complete industrial variable-data printing systems engineered to integrate smoothly with high-speed production and packaging lines.',
    highlights: [
      'MRP & pricing updates',
      'Batch & lot numbers',
      'Manufacturing & expiry dates',
      'Product codes & serial numbers',
      'Barcodes, QR codes & logos',
      'Variable production information',
    ],
    image: ASSETS.controllerStudio,
    imageAlt: 'RisingJet RJA/DOD/PRO stainless steel controller studio sheet',
  },
  {
    number: '02',
    title: 'Bag Printing & Coding (Cement, Fertilizer & HDPE/PP Bags)',
    category: 'printing',
    description:
      'Specialized printing solutions tailored around your exact bag substrate, conveyor dynamics, and line output requirements.',
    highlights: [
      'HDPE, PP woven, kraft paper & laminated bags',
      'Custom bag size & printing position',
      'Matched to conveyor speed & capacity',
      'Configurable print height & head count',
      'Cement, fertilizer & chemical bagging',
      'Dust-resistant industrial hardware',
    ],
    image: ASSETS.printTrialImage,
    imageAlt: 'Printed Nuvoco PSC cement bag on moving conveyor belt',
  },
  {
    number: '03',
    title: 'Adjacent / Joint Bag Printing',
    category: 'printing',
    tagline: 'Print Every Individual Bag — Even in High-Speed Bagging Applications',
    description:
      'RisingJet’s controller handles individual bag/product detection and controlled print triggering, including applications involving adjacent or closely positioned bags.',
    highlights: [
      'Individual bag detection',
      'Adjacent/joint bag handling',
      'Controlled print triggering',
      'Reduced missed-print situations',
      'Automated print monitoring',
      'Production-line integration',
    ],
    videoId: 'paper-bag-printing-1',
  },
  {
    number: '04',
    title: 'Integrated MRP Compliance Protection Controller',
    category: 'vision',
    tagline: 'One Controller. Multiple Functions.',
    description:
      'Our proprietary controller architecture integrates detection, printing, verification, alarm, and belt trip into one platform. When a non-printing condition is detected across controller, print head, ink system, sensor, communication, or trigger, it can sound an alarm and stop/trip the belt.',
    highlights: [
      'Controller & communication monitoring',
      'Print-head failure monitoring',
      'Ink system monitoring',
      'Sensor & print trigger checks',
      'Immediate alarm generation',
      'Configurable belt trip/stop interlock',
    ],
    process: ['Detection', 'Printing', 'Verification', 'Alarm', 'Belt Trip'],
    image: ASSETS.controllerStudio,
    imageAlt: 'RisingJet RJA/DOD/PRO stainless steel controller enclosure',
  },
  {
    number: '05',
    title: 'AI Camera-Based Bag Counting System',
    category: 'vision',
    description:
      'Intelligent machine vision detection and counting that goes beyond conventional counters by distinguishing between Printed Bags and Non-Printed Bags—even on high-density overlapping streams.',
    highlights: [
      'Cement, fertilizer & chemical bags',
      'High-speed bagging lines',
      'Truck loader bag counting',
      'Attached/overlapping bag separation',
      'Printed vs. non-printed counts',
      'Real-time production monitoring',
    ],
    videoId: 'ai-counter-attached',
  },
  {
    number: '06',
    title: 'AI Print Verification',
    category: 'vision',
    description:
      'Camera-based inspection configured to continuously verify whether the required print is present on every passing bag or product, providing an automated protection layer against missed prints.',
    highlights: [
      'Printed bag detection',
      'Non-printed bag detection',
      'Missing-print alerts',
      'Production count tracking',
      'Printing status monitoring',
      'Abnormality detection',
    ],
    videoId: 'ai-mrp-interlock',
  },
  {
    number: '07',
    title: 'Centralized MRP Management System',
    category: 'automation',
    description:
      'Manage MRP and variable coding information across multiple printers and production lines from a centralized control platform, engineered to interface with existing plant and enterprise systems.',
    highlights: [
      'Centralized message management',
      'Multiple printer & line management',
      'Product-wise coding templates',
      'Reduced manual data entry',
      'Faster product changeovers',
      'User access control & consistency',
    ],
    image: ASSETS.controllerStudio,
    imageAlt: 'Ethernet and dual-head interfaces on RisingJet RJA/DOD/PRO controller',
  },
  {
    number: '08',
    title: 'Print & Count Integrated Systems',
    category: 'vision',
    description:
      'Combines variable bag printing, automated counting, and verification into a unified production workflow to reduce manual intervention and improve plant visibility.',
    highlights: [
      'Synchronized print & count control',
      'Single-operator visibility',
      'Zero duplicate manual logs',
      'Truck loader discharge verification',
    ],
    process: ['Bag Detection', 'Bag Counting', 'Print Trigger', 'Print Verification', 'Production Data'],
  },
  {
    number: '09',
    title: 'Automated Bag-by-Bag Printing',
    category: 'printing',
    description:
      'Customized individual bag/product detection and precision-timed print triggering tailored for variable and traceable production lines.',
    highlights: [
      'Individual bag identification',
      'Sequential printing',
      'Batch-wise coding',
      'Product-specific MRP',
      'Automated print triggering',
      'Production traceability',
    ],
    image: ASSETS.bagPrintings,
    imageAlt: 'Individually coded Bangur Powermax cement bag on conveyor',
  },
  {
    number: '10',
    title: 'Production-Line Automation',
    category: 'automation',
    description:
      'End-to-end electrical, mechanical, and controls integration of industrial coding and vision equipment with existing plant machinery.',
    highlights: [
      'Sensors & encoders',
      'Industrial cameras & lighting',
      'Controllers & PLC systems',
      'Conveyors & truck loaders',
      'Print heads & printer interfaces',
      'Production monitoring & data links',
    ],
    image: ASSETS.bagPrintingTruck,
    imageAlt: 'Coded bags prepared for loading and dispatch',
    imageRotation: 'rotate-180',
  },
  {
    number: '11',
    title: 'Printer Integration & Retrofit',
    category: 'automation',
    tagline: "Already have a production line? You don't necessarily need to replace it.",
    description:
      'RisingJet designs retrofit automation kits that upgrade existing conveyors, bagging lines, PLCs, and installed printers with modern protection, verification, and counting.',
    highlights: [
      'Existing printers & print heads',
      'Installed conveyors & truck loaders',
      'Bagging machines & packers',
      'Legacy sensors & PLC cabinets',
      'Add-on AI camera upgrades',
      'Custom mounting brackets',
    ],
    image: ASSETS.printHeadStudio,
    imageAlt: 'RisingJet 7-dot stainless steel DOD print head assembly',
  },
  {
    number: '12',
    title: 'Indian Spare Parts, Inks & Service Support',
    category: 'automation',
    description:
      'Local manufacturing and dependable supply of critical spare parts, DOD black ink (min. 2,00,000 characters/litre, depending on environment & machine settings), solvent wash, CIJ ink, makeup, and cleaner—minimizing downtime caused by overseas supply chains.',
    highlights: [
      'Reduced import dependency',
      'Faster domestic availability',
      'Higher equipment serviceability',
      'Local technical support team',
      'Application-specific components',
      'Long-term equipment support',
    ],
    image: ASSETS.sparePartsStudio,
    imageAlt: 'RisingJet Industrial DOD spare parts and consumables catalog',
  },
  {
    number: '13',
    title: 'Open-Platform Printing Solutions',
    category: 'printing',
    description:
      'Systems engineered around customer freedom. Where technically compatible with the print head and substrate, customers can evaluate and run suitable third-party inks without unnecessary proprietary lock-in. Our industrial black ink prints a minimum of 2,00,000 (2 lakh) characters per litre (actual output depends on environment and machine settings).',
    highlights: [
      'Min. 2,00,000 characters/litre (env. & settings dependent)',
      'Evaluate ink cost & performance',
      'Verify quality & drying speed',
      'Choose local sourcing & availability',
      'Subject to print-head compatibility',
    ],
    image: ASSETS.inkSolventStudio,
    imageAlt: 'RisingJet 5L Black Ink and 5L Solvent Wash Solution cans',
  },
  {
    number: '14',
    title: 'Customized Industrial Automation',
    category: 'automation',
    description:
      'When an off-the-shelf machine cannot solve a specific line challenge, our R&D and engineering team builds a tailored automation system around your actual production conditions.',
    highlights: [
      'Line survey & feasibility study',
      'Custom mechanical & electronics design',
      'Prototype & bench testing',
      'On-site commissioning & training',
    ],
    process: [
      'Application Study',
      'Technical Design',
      'Prototype / Development',
      'System Integration',
      'Installation',
      'Commissioning',
      'Training',
      'Technical Support',
    ],
  },
];

export const INDUSTRIES_SERVED = [
  {
    name: 'Cement & Building Materials',
    details: 'MRP printing, bag-by-bag coding, counting, truck loader bag counter, AI print verification and production monitoring.',
  },
  {
    name: 'Fertilizer',
    details: 'Batch coding, MRP printing, bag counting and production traceability.',
  },
  {
    name: 'Chemicals',
    details: 'Industrial identification, coding and automated production monitoring.',
  },
  {
    name: 'Food & FMCG',
    details: 'Variable data printing, product identification and packaging automation.',
  },
  {
    name: 'Agriculture & Agro Products',
    details: 'Bag coding, counting and production monitoring.',
  },
  {
    name: 'Packaging',
    details: 'Automated coding, counting and product identification.',
  },
  {
    name: 'General Manufacturing',
    details: 'Customized industrial printing and production-line automation.',
  },
];

export const ABOUT_MANUFACTURING_FOCUS = [
  'Printing controllers',
  'Control electronics',
  'Machine assemblies',
  'Automation systems',
  'Bag counting systems',
  'AI vision solutions',
  'Critical spare parts',
  'Application-specific components',
];

export const ABOUT_VALUES = [
  {
    title: 'Innovation',
    description: 'We continuously develop technology around real industrial problems.',
  },
  {
    title: 'Reliability',
    description: 'Industrial equipment must perform consistently in demanding environments.',
  },
  {
    title: 'Customer Freedom',
    description: 'Technology should not unnecessarily lock customers into a single ecosystem.',
  },
  {
    title: 'Make in India',
    description: 'We believe India can design and manufacture world-class industrial automation technology.',
  },
  {
    title: 'Practical Engineering',
    description: 'Our solutions are designed around actual production conditions rather than theoretical applications.',
  },
  {
    title: 'Long-Term Partnership',
    description: 'We aim to remain a technology and service partner throughout the life of the equipment.',
  },
];

export const PRODUCTION_CHALLENGES = [
  'Replacing an Imported Machine',
  'Looking for an Indian-Manufactured Alternative',
  'Facing MRP Printing Issues',
  'Wanting to Automate Bag Counting',
  'Need Printed/Non-Printed Bag Detection',
  'Want to Integrate Printing & Belt Protection',
  'Looking for a Centralized MRP System',
  'Need a Customized Automation Solution',
];
