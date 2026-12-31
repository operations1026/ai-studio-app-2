import { CheckCircle2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { type FormEvent, useEffect, useState } from 'react';
import { WhatsAppIcon } from '../components/FloatingContact';
import { COMPANY_INFO, INDUSTRIES_SERVED, PRODUCTION_CHALLENGES } from '../data/siteData';
import { trackCallClick, trackGenerateLead, trackWhatsAppClick } from '../utils/analytics';

interface SavedInquiry {
  reference: string;
  submittedAt: string;
  companyName: string;
  contactName: string;
  phone: string;
  email: string;
  plantLocation: string;
  industry: string;
  productBagType: string;
  productionLines: string;
  currentPrinter: string;
  challenge: string;
  details: string;
  hasMedia: boolean;
}

const STORAGE_KEY = 'risingjet_consultation_inquiries';

function loadSavedInquiries(): SavedInquiry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as SavedInquiry[]) : [];
  } catch {
    return [];
  }
}

interface ContactPageProps {
  initialChallenge?: string;
}

export function ContactPage({ initialChallenge }: ContactPageProps = {}) {
  const [companyName, setCompanyName] = useState('');
  const [contactName, setContactName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [plantLocation, setPlantLocation] = useState('');
  const [industry, setIndustry] = useState(INDUSTRIES_SERVED[0].name);
  const [productBagType, setProductBagType] = useState('');
  const [productionLines, setProductionLines] = useState('1');
  const [currentPrinter, setCurrentPrinter] = useState('');
  const [challenge, setChallenge] = useState(initialChallenge || PRODUCTION_CHALLENGES[0]);
  const [details, setDetails] = useState('');
  const [hasMedia, setHasMedia] = useState(false);

  useEffect(() => {
    if (initialChallenge) {
      setChallenge(initialChallenge);
    }
  }, [initialChallenge]);

  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState<SavedInquiry | null>(null);
  const [history, setHistory] = useState<SavedInquiry[]>(() => loadSavedInquiries());

  const handleSelectChallenge = (selected: string) => {
    setChallenge(selected);
    const el = document.getElementById('consultation-form');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!companyName.trim() || !contactName.trim() || !phone.trim() || !email.trim()) {
      setErrorMsg('Please fill in Company Name, Contact Name, Phone Number, and Email.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    const digits = phone.replace(/\D/g, '');
    if (digits.length < 8) {
      setErrorMsg('Please enter a valid phone number.');
      return;
    }

    const entry: SavedInquiry = {
      reference: `RJ-${Date.now().toString().slice(-6)}`,
      submittedAt: new Date().toLocaleString('en-IN', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
      companyName: companyName.trim(),
      contactName: contactName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      plantLocation: plantLocation.trim(),
      industry,
      productBagType: productBagType.trim(),
      productionLines: productionLines.trim(),
      currentPrinter: currentPrinter.trim(),
      challenge,
      details: details.trim(),
      hasMedia,
    };

    const nextHistory = [entry, ...history].slice(0, 5);
    setHistory(nextHistory);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextHistory));
    } catch {
      // Ignore storage quota issues
    }
    setSubmitted(entry);
    trackGenerateLead({
      reference: entry.reference,
      industry: entry.industry,
      challenge: entry.challenge,
      production_lines: entry.productionLines,
      location: 'contact_form',
    });
  };

  const buildMailtoHref = (inquiry: SavedInquiry) => {
    const subject = encodeURIComponent(
      `Technical Consultation Request [${inquiry.reference}] - ${inquiry.companyName}`,
    );
    const body = encodeURIComponent(
      [
        `Reference: ${inquiry.reference}`,
        `Company Name: ${inquiry.companyName}`,
        `Contact Name: ${inquiry.contactName}`,
        `Phone: ${inquiry.phone}`,
        `Email: ${inquiry.email}`,
        `Plant Location: ${inquiry.plantLocation || 'Not provided'}`,
        `Industry: ${inquiry.industry}`,
        `Product / Bag Type: ${inquiry.productBagType || 'Not provided'}`,
        `Number of Production Lines: ${inquiry.productionLines || 'Not provided'}`,
        `Current Printer / Controller: ${inquiry.currentPrinter || 'Not provided'}`,
        `Primary Challenge: ${inquiry.challenge}`,
        `Photos / Videos Available: ${inquiry.hasMedia ? 'Yes' : 'No'}`,
        '',
        'Production Line Details / Requirement:',
        inquiry.details || 'Please contact me to discuss.',
      ].join('\n'),
    );
    return `mailto:${COMPANY_INFO.emails.sales}?subject=${subject}&body=${body}`;
  };

  const buildWhatsAppHref = (inquiry: SavedInquiry) => {
    const digits = COMPANY_INFO.phones[0].href.replace(/\D/g, '');
    const text = encodeURIComponent(
      [
        `Hello RisingJet, I have submitted a consultation request [${inquiry.reference}].`,
        `Company: ${inquiry.companyName}`,
        `Name: ${inquiry.contactName} (${inquiry.phone})`,
        `Industry: ${inquiry.industry}`,
        `Requirement: ${inquiry.challenge}`,
        inquiry.details ? `Details: ${inquiry.details}` : '',
      ]
        .filter(Boolean)
        .join('\n'),
    );
    return `https://wa.me/${digits}?text=${text}`;
  };

  const resetForm = () => {
    setSubmitted(null);
    setErrorMsg('');
    setCompanyName('');
    setContactName('');
    setPhone('');
    setEmail('');
    setPlantLocation('');
    setProductBagType('');
    setProductionLines('1');
    setCurrentPrinter('');
    setDetails('');
    setHasMedia(false);
  };

  return (
    <div className="bg-rj-hero-vivid text-[#0F172A]">
      {/* Hero */}
      <section className="bg-rj-hero-vivid border-b border-blue-200/60">
        <div className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 lg:py-20">
          <p className="text-xs font-semibold tracking-wide text-[#D81B22]">Contact Us</p>
          <h1 className="mt-3 max-w-3xl text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-[1.1] tracking-tight text-[#072247]">
            Let&apos;s Build a Smarter Production Line
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#475569]">
            Have a requirement for MRP &amp; batch printing, DOD/CIJ/TIJ bag printing machines, AI-based bag counting, centralized MRP management, print verification, or industrial automation? Connect directly with our sales, R&amp;D, or operations teams.
          </p>

          {/* 3 Department Phone Cards */}
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {COMPANY_INFO.phones.map((dept) => (
              <div
                key={dept.number}
                className="flex flex-col justify-between rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-6"
              >
                <div>
                  <h2 className="text-base font-semibold text-[#072247]">{dept.department}</h2>
                  <p className="mt-2 text-xs leading-relaxed text-[#475569]">{dept.scope}</p>
                </div>
                <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
                  <a
                    href={dept.href}
                    onClick={() =>
                      trackCallClick({
                        phone_number: dept.number,
                        department: dept.department,
                        location: 'contact_card',
                      })
                    }
                    className="inline-flex items-center gap-2 font-mono text-base font-semibold tabular-nums text-[#D81B22] transition-colors hover:text-[#072247]"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span>{dept.number}</span>
                  </a>
                  <a
                    href={`https://wa.me/${dept.href.replace(/\D/g, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackWhatsAppClick({
                        phone_number: dept.number,
                        department: dept.department,
                        location: 'contact_card',
                      })
                    }
                    className="inline-flex items-center gap-1.5 rounded-md bg-[#16A34A] px-2.5 py-1 text-xs font-semibold text-white transition-colors hover:bg-[#15803D]"
                  >
                    <WhatsAppIcon className="h-3.5 w-3.5" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content: Challenges + Consultation Form */}
      <section className="bg-rj-band-teal py-16 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Sidebar: Production Challenges, Emails & Addresses */}
            <div className="space-y-8 lg:col-span-5">
              <div className="rounded-lg border border-[#E2E8F0] bg-white p-6 sm:p-7">
                <h2 className="text-lg font-bold text-[#072247]">Have a Production Challenge?</h2>
                <p className="mt-1.5 text-xs text-[#475569]">
                  Select your requirement to pre-fill the technical consultation form:
                </p>
                <div className="mt-4 space-y-2">
                  {PRODUCTION_CHALLENGES.map((item) => {
                    const active = challenge === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => handleSelectChallenge(item)}
                        className={`flex w-full cursor-pointer items-center justify-between rounded-md border px-3.5 py-2.5 text-left text-sm font-medium transition-colors ${
                          active
                            ? 'border-[#072247] bg-[#072247] text-white'
                            : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#334155] hover:border-[#072247] hover:text-[#072247]'
                        }`}
                      >
                        <span>{item}</span>
                        <span className="text-xs opacity-80">{active ? 'Selected' : 'Select'}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Direct Emails */}
              <div className="rounded-lg border border-[#E2E8F0] bg-white p-6 sm:p-7">
                <h2 className="text-lg font-bold text-[#072247]">Email Contacts</h2>
                <ul className="mt-4 space-y-3 text-sm">
                  <li className="flex items-center gap-3">
                    <Mail className="h-4 w-4 shrink-0 text-[#D81B22]" aria-hidden="true" />
                    <a
                      href={`mailto:${COMPANY_INFO.emails.sales}`}
                      className="font-medium text-[#072247] hover:text-[#D81B22]"
                    >
                      {COMPANY_INFO.emails.sales}
                    </a>
                    <span className="text-xs text-[#64748B]">Sales</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Mail className="h-4 w-4 shrink-0 text-[#D81B22]" aria-hidden="true" />
                    <a
                      href={`mailto:${COMPANY_INFO.emails.operations}`}
                      className="font-medium text-[#072247] hover:text-[#D81B22]"
                    >
                      {COMPANY_INFO.emails.operations}
                    </a>
                    <span className="text-xs text-[#64748B]">Operations</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Mail className="h-4 w-4 shrink-0 text-[#D81B22]" aria-hidden="true" />
                    <a
                      href={`mailto:${COMPANY_INFO.emails.general}`}
                      className="font-medium text-[#072247] hover:text-[#D81B22]"
                    >
                      {COMPANY_INFO.emails.general}
                    </a>
                    <span className="text-xs text-[#64748B]">General</span>
                  </li>
                </ul>
              </div>

              {/* Plant & Corporate Addresses */}
              <div className="rounded-lg border border-[#E2E8F0] bg-white p-6 sm:p-7">
                <h2 className="text-lg font-bold text-[#072247]">Addresses</h2>
                <div className="mt-4 space-y-5">
                  {COMPANY_INFO.addresses.map((addr) => (
                    <div key={addr.label} className="flex items-start gap-3">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D81B22]" aria-hidden="true" />
                      <div>
                        <p className="text-sm font-semibold text-[#072247]">{addr.label}</p>
                        <p className="mt-1 text-sm leading-relaxed text-[#475569]">{addr.line}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Technical Consultation Form */}
            <div className="lg:col-span-7">
              <div
                id="consultation-form"
                className="scroll-mt-36 rounded-lg border border-[#E2E8F0] bg-white p-6 sm:p-9"
              >
                <h2 className="text-2xl font-bold tracking-tight text-[#072247]">
                  Request a Technical Consultation
                </h2>
                <p className="mt-2 text-sm text-[#475569]">
                  Share your production line details below. Our engineering team will evaluate your requirement and prepare a suitable configuration.
                </p>

                {submitted ? (
                  <div className="mt-8 rounded-lg border border-emerald-200 bg-emerald-50 p-6">
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        className="mt-0.5 h-6 w-6 shrink-0 text-emerald-700"
                        aria-hidden="true"
                      />
                      <div>
                        <h3 className="text-lg font-semibold text-emerald-950">
                          Consultation Summary Ready
                        </h3>
                        <p className="mt-1 text-sm text-emerald-900">
                          Reference <span className="font-mono font-semibold">{submitted.reference}</span> saved locally on this device ({submitted.submittedAt}). Send it straight to our sales team via email or call us directly for urgent plant lines.
                        </p>
                      </div>
                    </div>

                    <dl className="mt-5 grid grid-cols-1 gap-x-6 gap-y-2 border-t border-emerald-200 pt-4 text-xs text-emerald-950 sm:grid-cols-2">
                      <div>
                        <dt className="text-emerald-800">Company</dt>
                        <dd className="font-semibold">{submitted.companyName}</dd>
                      </div>
                      <div>
                        <dt className="text-emerald-800">Contact</dt>
                        <dd className="font-semibold">
                          {submitted.contactName} ({submitted.phone})
                        </dd>
                      </div>
                      <div>
                        <dt className="text-emerald-800">Industry</dt>
                        <dd className="font-semibold">{submitted.industry}</dd>
                      </div>
                      <div>
                        <dt className="text-emerald-800">Requirement</dt>
                        <dd className="font-semibold">{submitted.challenge}</dd>
                      </div>
                    </dl>

                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <a
                        href={buildMailtoHref(submitted)}
                        className="inline-flex items-center gap-2 rounded-md bg-[#072247] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#10325E]"
                      >
                        <Mail className="h-4 w-4" aria-hidden="true" />
                        <span>Send via Email Client</span>
                      </a>
                      <a
                        href={buildWhatsAppHref(submitted)}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() =>
                          trackWhatsAppClick({
                            phone_number: COMPANY_INFO.phones[0].number,
                            department: COMPANY_INFO.phones[0].department,
                            reference: submitted.reference,
                            location: 'contact_confirmation',
                          })
                        }
                        className="inline-flex items-center gap-2 rounded-md bg-[#16A34A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#15803D]"
                      >
                        <WhatsAppIcon className="h-4 w-4" />
                        <span>Send via WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={resetForm}
                        className="cursor-pointer rounded-md border border-[#CBD5E1] bg-white px-4 py-2.5 text-sm font-semibold text-[#072247] hover:bg-slate-50"
                      >
                        Submit Another Inquiry
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-7 space-y-5" noValidate>
                    {errorMsg && (
                      <div
                        className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800"
                        role="alert"
                      >
                        {errorMsg}
                      </div>
                    )}

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="companyName"
                          className="block text-xs font-semibold text-[#0F172A]"
                        >
                          Company Name <span className="text-[#D81B22]">*</span>
                        </label>
                        <input
                          id="companyName"
                          type="text"
                          required
                          value={companyName}
                          onChange={(e) => setCompanyName(e.target.value)}
                          placeholder="e.g., Shree Cement Plant Unit II"
                          className="mt-1.5 w-full rounded-md border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#072247] focus:outline-none focus:ring-2 focus:ring-[#072247]/15"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contactName"
                          className="block text-xs font-semibold text-[#0F172A]"
                        >
                          Contact Person <span className="text-[#D81B22]">*</span>
                        </label>
                        <input
                          id="contactName"
                          type="text"
                          required
                          value={contactName}
                          onChange={(e) => setContactName(e.target.value)}
                          placeholder="Full name"
                          className="mt-1.5 w-full rounded-md border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#072247] focus:outline-none focus:ring-2 focus:ring-[#072247]/15"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="phone"
                          className="block text-xs font-semibold text-[#0F172A]"
                        >
                          Phone Number <span className="text-[#D81B22]">*</span>
                        </label>
                        <input
                          id="phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 98XXXXXXXX"
                          className="mt-1.5 w-full rounded-md border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#072247] focus:outline-none focus:ring-2 focus:ring-[#072247]/15"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="email"
                          className="block text-xs font-semibold text-[#0F172A]"
                        >
                          Business Email <span className="text-[#D81B22]">*</span>
                        </label>
                        <input
                          id="email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="name@company.com"
                          className="mt-1.5 w-full rounded-md border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#072247] focus:outline-none focus:ring-2 focus:ring-[#072247]/15"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="plantLocation"
                          className="block text-xs font-semibold text-[#0F172A]"
                        >
                          Plant Location (City / State)
                        </label>
                        <input
                          id="plantLocation"
                          type="text"
                          value={plantLocation}
                          onChange={(e) => setPlantLocation(e.target.value)}
                          placeholder="e.g., Rohtas, Bihar"
                          className="mt-1.5 w-full rounded-md border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#072247] focus:outline-none focus:ring-2 focus:ring-[#072247]/15"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="industry"
                          className="block text-xs font-semibold text-[#0F172A]"
                        >
                          Industry
                        </label>
                        <select
                          id="industry"
                          value={industry}
                          onChange={(e) => setIndustry(e.target.value)}
                          className="mt-1.5 w-full rounded-md border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#072247] focus:outline-none focus:ring-2 focus:ring-[#072247]/15"
                        >
                          {INDUSTRIES_SERVED.map((item) => (
                            <option key={item.name} value={item.name}>
                              {item.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                      <div>
                        <label
                          htmlFor="productBagType"
                          className="block text-xs font-semibold text-[#0F172A]"
                        >
                          Product / Bag Type
                        </label>
                        <input
                          id="productBagType"
                          type="text"
                          value={productBagType}
                          onChange={(e) => setProductBagType(e.target.value)}
                          placeholder="HDPE, PP woven, Kraft"
                          className="mt-1.5 w-full rounded-md border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#072247] focus:outline-none focus:ring-2 focus:ring-[#072247]/15"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="productionLines"
                          className="block text-xs font-semibold text-[#0F172A]"
                        >
                          Production Lines
                        </label>
                        <input
                          id="productionLines"
                          type="number"
                          min="1"
                          max="100"
                          value={productionLines}
                          onChange={(e) => setProductionLines(e.target.value)}
                          className="mt-1.5 w-full rounded-md border border-[#CBD5E1] bg-white px-3.5 py-2.5 font-mono text-sm tabular-nums text-[#0F172A] focus:border-[#072247] focus:outline-none focus:ring-2 focus:ring-[#072247]/15"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="currentPrinter"
                          className="block text-xs font-semibold text-[#0F172A]"
                        >
                          Current Printer / Controller
                        </label>
                        <input
                          id="currentPrinter"
                          type="text"
                          value={currentPrinter}
                          onChange={(e) => setCurrentPrinter(e.target.value)}
                          placeholder="Optional"
                          className="mt-1.5 w-full rounded-md border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#072247] focus:outline-none focus:ring-2 focus:ring-[#072247]/15"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="challenge"
                        className="block text-xs font-semibold text-[#0F172A]"
                      >
                        Primary Requirement
                      </label>
                      <select
                        id="challenge"
                        value={challenge}
                        onChange={(e) => setChallenge(e.target.value)}
                        className="mt-1.5 w-full rounded-md border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#072247] focus:outline-none focus:ring-2 focus:ring-[#072247]/15"
                      >
                        {PRODUCTION_CHALLENGES.map((item) => (
                          <option key={item} value={item}>
                            {item}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="details"
                        className="block text-xs font-semibold text-[#0F172A]"
                      >
                        Production Line Details &amp; Current Problem
                      </label>
                      <textarea
                        id="details"
                        rows={4}
                        value={details}
                        onChange={(e) => setDetails(e.target.value)}
                        placeholder="Describe conveyor speed, bag weight/dimensions, print content (MRP, batch, date), and whether you require belt-trip interlock or truck loader counting."
                        className="mt-1.5 w-full rounded-md border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#072247] focus:outline-none focus:ring-2 focus:ring-[#072247]/15"
                      />
                    </div>

                    <label className="flex cursor-pointer items-center gap-2.5 text-xs text-[#334155]">
                      <input
                        type="checkbox"
                        checked={hasMedia}
                        onChange={(e) => setHasMedia(e.target.checked)}
                        className="h-4 w-4 rounded border-[#CBD5E1] text-[#072247] focus:ring-[#072247]"
                      />
                      <span>
                        I have photographs or videos of our production line ready to share by email/WhatsApp.
                      </span>
                    </label>

                    <div className="pt-2">
                      <button
                        type="submit"
                        className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-[#072247] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#10325E] sm:w-auto"
                      >
                        <Send className="h-4 w-4" aria-hidden="true" />
                        <span>Prepare Consultation Request</span>
                      </button>
                    </div>
                  </form>
                )}

                {/* Previously saved local inquiries */}
                {history.length > 0 && !submitted && (
                  <div className="mt-8 border-t border-[#E2E8F0] pt-6">
                    <h3 className="text-xs font-semibold text-[#64748B]">
                      Recent Saved Drafts on This Device
                    </h3>
                    <div className="mt-3 divide-y divide-[#F1F5F9]">
                      {history.map((item) => (
                        <div
                          key={item.reference}
                          className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-xs"
                        >
                          <div>
                            <span className="font-mono font-semibold text-[#072247]">
                              {item.reference}
                            </span>
                            <span className="mx-2 text-[#94A3B8]">·</span>
                            <span className="font-medium text-[#334155]">{item.companyName}</span>
                            <span className="mx-2 text-[#94A3B8]">·</span>
                            <span className="text-[#64748B]">{item.submittedAt}</span>
                          </div>
                          <a
                            href={buildMailtoHref(item)}
                            className="font-semibold text-[#D81B22] hover:underline"
                          >
                            Open Email
                          </a>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
