import { Mail, MapPin, Phone } from 'lucide-react';
import { PRODUCTS, type ProductSlug } from '../data/productsData';
import { ASSETS, COMPANY_INFO, type PageRoute } from '../data/siteData';
import { trackCallClick, trackWhatsAppClick } from '../utils/analytics';
import { WhatsAppIcon } from './FloatingContact';

interface FooterProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
  onSelectProduct: (slug: ProductSlug) => void;
}

export function Footer({ onNavigate, onSelectProduct }: FooterProps) {
  return (
    <footer className="bg-rj-footer-vivid border-t border-white/15 text-slate-200">
      <div className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Brand summary */}
          <div className="lg:col-span-3">
            <div className="inline-block rounded-md bg-white px-4 py-2.5">
              <img
                src={ASSETS.logo}
                alt="RisingJet Automation Solutions Pvt. Ltd."
                className="h-10 w-auto object-contain sm:h-12"
              />
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-300">
              Indian technology and manufacturing company specializing in industrial MRP &amp; batch bag printing machines (DOD, CIJ, TIJ, TTO &amp; Laser), AI camera-based bag counting, and production-line automation.
            </p>
            <p className="mt-4 text-xs font-medium tracking-wide text-slate-400">
              Made in India · Open by Design · Intelligent by Technology
            </p>
          </div>

          {/* Flagship Products */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white">Products</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              {PRODUCTS.map((prod) => (
                <li key={prod.slug}>
                  <button
                    type="button"
                    onClick={() => onSelectProduct(prod.slug)}
                    className="cursor-pointer text-left transition-colors hover:text-white"
                  >
                    {prod.shortTitle}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white">Company</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="cursor-pointer transition-colors hover:text-white"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="cursor-pointer transition-colors hover:text-white"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="cursor-pointer transition-colors hover:text-white"
                >
                  Services
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'centralized-mrp')}
                  className="cursor-pointer transition-colors hover:text-white"
                >
                  Centralized MRP &amp; Integration
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'field-proof')}
                  className="cursor-pointer transition-colors hover:text-white"
                >
                  Live Field Videos
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="cursor-pointer transition-colors hover:text-white"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Contact numbers & emails */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-white">Direct Connect</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              {COMPANY_INFO.phones.map((item) => (
                <li key={item.number} className="flex items-start gap-2.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#D81B22]" aria-hidden="true" />
                  <div>
                    <div className="text-xs text-slate-400">{item.department}</div>
                    <a
                      href={item.href}
                      onClick={() =>
                        trackCallClick({
                          phone_number: item.number,
                          department: item.department,
                          location: 'footer',
                        })
                      }
                      className="font-mono text-sm tabular-nums text-white transition-colors hover:text-slate-200"
                    >
                      {item.number}
                    </a>
                  </div>
                </li>
              ))}
              <li className="flex items-start gap-2.5">
                <WhatsAppIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#22C55E]" />
                <div>
                  <div className="text-xs text-slate-400">WhatsApp (Sales &amp; Enquiries)</div>
                  <a
                    href={`https://wa.me/${COMPANY_INFO.phones[0].href.replace(/\D/g, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackWhatsAppClick({
                        phone_number: COMPANY_INFO.phones[0].number,
                        department: COMPANY_INFO.phones[0].department,
                        location: 'footer',
                      })
                    }
                    className="font-mono text-sm tabular-nums text-[#86EFAC] transition-colors hover:text-white"
                  >
                    Chat on WhatsApp
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5 pt-1">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#D81B22]" aria-hidden="true" />
                <div className="space-y-1 text-xs">
                  <a href={`mailto:${COMPANY_INFO.emails.sales}`} className="block text-slate-200 hover:text-white">
                    {COMPANY_INFO.emails.sales}
                  </a>
                  <a href={`mailto:${COMPANY_INFO.emails.operations}`} className="block text-slate-200 hover:text-white">
                    {COMPANY_INFO.emails.operations}
                  </a>
                  <a href={`mailto:${COMPANY_INFO.emails.general}`} className="block text-slate-200 hover:text-white">
                    {COMPANY_INFO.emails.general}
                  </a>
                </div>
              </li>
            </ul>
          </div>

          {/* Locations */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white">Locations</h3>
            <ul className="mt-4 space-y-4 text-sm text-slate-300">
              {COMPANY_INFO.addresses.map((addr) => (
                <li key={addr.label} className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D81B22]" aria-hidden="true" />
                  <div>
                    <div className="text-xs font-semibold text-white">{addr.label}</div>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-300">{addr.line}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {COMPANY_INFO.name}. All rights reserved.</p>
          <p>{COMPANY_INFO.website} · Beyond Printing. Intelligent Automation.</p>
        </div>
      </div>
    </footer>
  );
}
