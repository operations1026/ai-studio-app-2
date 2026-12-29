import {
  ArrowRight,
  Camera,
  Check,
  Cpu,
  Layers,
  Network,
  Printer,
  Server,
  ShieldCheck,
} from 'lucide-react';
import { useState } from 'react';
import type { PageRoute } from '../data/siteData';

interface CentralizedMrpSectionProps {
  onNavigate: (page: PageRoute, sectionId?: string, preselectChallenge?: string) => void;
}

const MRP_FEATURES = [
  'Centralized message management',
  'Multiple printer management',
  'Product-wise coding information',
  'Reduced manual data entry',
  'Faster product changeovers',
  'User access control',
  'Production-line integration',
  'Coding consistency across lines',
];

const INTEGRATION_DEVICES = [
  'DOD, CIJ & TIJ print heads',
  'Industrial sensors & encoders',
  'AI vision cameras',
  'RisingJet MRP controllers',
  'PLC & SCADA systems',
  'Conveyors & bagging machines',
  'Truck loaders',
  'Existing printer retrofits',
  'Belt trip / alarm relays',
  'Production monitoring tools',
  'Enterprise ERP data links',
];

const PRESETS = [
  { id: 'psc', label: 'PSC Cement', mrp: '460', batch: 'EU W07 M02 Y26 P11' },
  { id: 'opc', label: 'OPC 53 Cement', mrp: '485', batch: 'OP W07 M02 Y26 P08' },
  { id: 'fert', label: 'Fertilizer Bag', mrp: '266', batch: 'FT B14 M02 Y26 U02' },
];

const LINES = [
  { id: 'L1', name: 'Packing Line 1', device: 'RJA/DOD/PRO · Head 1 & 2' },
  { id: 'L2', name: 'Packing Line 2', device: 'RJA/DOD/PRO · Dual-Head' },
  { id: 'TL3', name: 'Truck Loader 3', device: 'Controller + AI Camera' },
];

export function CentralizedMrpSection({ onNavigate }: CentralizedMrpSectionProps) {
  const [selectedPreset, setSelectedPreset] = useState(PRESETS[0].id);
  const [mrpInput, setMrpInput] = useState(PRESETS[0].mrp);
  const [batchInput, setBatchInput] = useState(PRESETS[0].batch);
  const [syncedMrp, setSyncedMrp] = useState(PRESETS[0].mrp);
  const [syncedBatch, setSyncedBatch] = useState(PRESETS[0].batch);
  const [syncedLabel, setSyncedLabel] = useState(PRESETS[0].label);
  const [lastSyncedText, setLastSyncedText] = useState('All 3 lines displaying the same coded message.');

  const handlePreset = (presetId: string) => {
    const found = PRESETS.find((p) => p.id === presetId);
    if (!found) return;
    setSelectedPreset(found.id);
    setMrpInput(found.mrp);
    setBatchInput(found.batch);
  };

  const handleSync = () => {
    const cleanMrp = mrpInput.trim() || '0';
    const cleanBatch = batchInput.trim() || 'BATCH-01';
    const presetName = PRESETS.find((p) => p.id === selectedPreset)?.label || 'Custom SKU';
    setSyncedMrp(cleanMrp);
    setSyncedBatch(cleanBatch);
    setSyncedLabel(presetName);
    setLastSyncedText(`Preview updated for ${presetName} — MRP Rs ${cleanMrp} applied across all lines.`);
  };

  return (
    <section
      id="centralized-mrp"
      className="bg-rj-band-indigo scroll-mt-36 border-b border-indigo-200/60 py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-wide text-[#D81B22]">
              Centralized MRP &amp; System Integration
            </p>
            <h2 className="mt-2.5 text-[clamp(1.75rem,3vw,2.5rem)] font-bold tracking-tight text-[#072247]">
              One Central Platform Across Every Printer &amp; Production Line
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#475569]">
              Manage MRP, batch numbers, and product-wise coding templates across multiple printers, packing lines, and truck loaders from a centralized platform—engineered to integrate with existing PLCs, conveyors, sensors, cameras, and enterprise systems.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('contact', 'consultation-form', 'Looking for a Centralized MRP System')}
            className="inline-flex shrink-0 cursor-pointer items-center gap-2 self-start rounded-md bg-[#072247] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#10325E] lg:self-auto"
          >
            <span>Enquire About Centralized MRP</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* 3-Layer Integration Architecture Flow */}
        <div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-4">
          <div className="flex flex-col justify-between rounded-lg border border-indigo-200 bg-white p-5">
            <div>
              <Server className="h-5 w-5 text-[#072247]" aria-hidden="true" />
              <p className="mt-3 font-mono text-xs font-medium text-[#D81B22]">Layer 01</p>
              <h3 className="mt-1 text-base font-semibold text-[#072247]">Central MRP Desk / ERP</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">
                Single master source for MRP, batch codes, user access control, and SKU templates.
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-lg border border-indigo-200 bg-white p-5">
            <div>
              <Network className="h-5 w-5 text-[#1D4ED8]" aria-hidden="true" />
              <p className="mt-3 font-mono text-xs font-medium text-[#D81B22]">Layer 02</p>
              <h3 className="mt-1 text-base font-semibold text-[#072247]">Plant Network &amp; PLC</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">
                Ethernet and industrial I/O links connecting centralized updates to plant automation systems.
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-lg border border-indigo-200 bg-white p-5">
            <div>
              <Cpu className="h-5 w-5 text-[#072247]" aria-hidden="true" />
              <p className="mt-3 font-mono text-xs font-medium text-[#D81B22]">Layer 03</p>
              <h3 className="mt-1 text-base font-semibold text-[#072247]">Line Controllers</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">
                RisingJet RJA/DOD/PRO controllers triggering print heads, alarms, and belt-trip interlocks.
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-lg border border-indigo-200 bg-white p-5">
            <div>
              <div className="flex items-center gap-2 text-[#D81B22]">
                <Printer className="h-5 w-5" aria-hidden="true" />
                <Camera className="h-5 w-5" aria-hidden="true" />
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="mt-3 font-mono text-xs font-medium text-[#D81B22]">Layer 04</p>
              <h3 className="mt-1 text-base font-semibold text-[#072247]">Printers, AI &amp; Conveyors</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">
                DOD, CIJ, TIJ print heads, AI cameras, encoders, sensors, and truck loaders working together.
              </p>
            </div>
          </div>
        </div>

        {/* Interactive Concept Preview + Capabilities */}
        <div className="mt-10 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Interactive Multi-Line Preview */}
          <div className="flex flex-col justify-between rounded-lg border border-[#072247]/15 bg-white p-6 sm:p-7 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-lg font-bold text-[#072247]">
                  Centralized MRP Changeover Preview
                </h3>
                <span className="text-xs font-medium text-[#64748B]">
                  Interactive illustration
                </span>
              </div>
              <p className="mt-1.5 text-sm text-[#475569]">
                See how one centralized update pushes consistent MRP and batch information simultaneously across multiple packing lines—avoiding manual line-by-line edits.
              </p>

              {/* Preset selector */}
              <div className="mt-5 flex flex-wrap items-center gap-1.5 rounded-lg bg-[#F1F5F9] p-1">
                {PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handlePreset(preset.id)}
                    className={`cursor-pointer whitespace-nowrap rounded-md px-3.5 py-2 text-xs font-semibold transition-colors ${
                      selectedPreset === preset.id
                        ? 'bg-white text-[#072247] shadow-sm'
                        : 'text-[#475569] hover:text-[#072247]'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-12">
                <div className="sm:col-span-4">
                  <label htmlFor="preview-mrp" className="block text-xs font-semibold text-[#0F172A]">
                    MRP (₹)
                  </label>
                  <input
                    id="preview-mrp"
                    type="text"
                    value={mrpInput}
                    onChange={(e) => setMrpInput(e.target.value)}
                    className="mt-1.5 w-full rounded-md border border-[#CBD5E1] bg-white px-3 py-2 font-mono text-sm tabular-nums text-[#0F172A] focus:border-[#072247] focus:outline-none focus:ring-2 focus:ring-[#072247]/15"
                  />
                </div>
                <div className="sm:col-span-5">
                  <label htmlFor="preview-batch" className="block text-xs font-semibold text-[#0F172A]">
                    Batch / Date String
                  </label>
                  <input
                    id="preview-batch"
                    type="text"
                    value={batchInput}
                    onChange={(e) => setBatchInput(e.target.value)}
                    className="mt-1.5 w-full rounded-md border border-[#CBD5E1] bg-white px-3 py-2 font-mono text-sm text-[#0F172A] focus:border-[#072247] focus:outline-none focus:ring-2 focus:ring-[#072247]/15"
                  />
                </div>
                <div className="flex items-end sm:col-span-3">
                  <button
                    type="button"
                    onClick={handleSync}
                    className="w-full cursor-pointer whitespace-nowrap rounded-md bg-[#D81B22] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#B8141A]"
                  >
                    Sync Lines
                  </button>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {LINES.map((line) => (
                  <div
                    key={line.id}
                    className="rounded-md border border-[#E2E8F0] bg-[#04152D] p-4 text-white"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-white">{line.name}</span>
                      <span className="font-mono text-[#93C5FD]">{line.id}</span>
                    </div>
                    <p className="mt-0.5 text-[11px] text-slate-400">{line.device}</p>
                    <div className="mt-3 rounded border border-white/15 bg-black/40 px-2.5 py-2 font-mono text-[11px] leading-relaxed text-[#E0F2FE]">
                      <div>{syncedLabel}</div>
                      <div className="font-semibold text-white">
                        {syncedBatch} MRP-Rs {syncedMrp}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <p className="mt-4 text-xs font-medium text-[#475569]">{lastSyncedText}</p>
          </div>

          {/* Right column: Features & Retrofit Integration */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div className="rounded-lg border border-[#E2E8F0] bg-white p-6">
              <div className="flex items-center gap-2">
                <Layers className="h-4 w-4 text-[#D81B22]" aria-hidden="true" />
                <h3 className="text-base font-bold text-[#072247]">
                  Centralized MRP Key Features
                </h3>
              </div>
              <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
                {MRP_FEATURES.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-[#334155]">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#072247]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-rj-cta-vivid rounded-lg p-6 text-white shadow-sm">
              <h3 className="text-base font-bold text-white">
                Retrofit &amp; Line Integration Capabilities
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-100">
                Already have a production line? RisingJet integrates and upgrades existing equipment without replacing your entire setup:
              </p>
              <p className="mt-3 text-xs leading-relaxed text-white/95">
                {INTEGRATION_DEVICES.join(' · ')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
