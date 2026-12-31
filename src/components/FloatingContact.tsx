import { Phone } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';
import { trackCallClick, trackWhatsAppClick } from '../utils/analytics';

const PRIMARY_PHONE = COMPANY_INFO.phones[0];
const PRIMARY_DIGITS = PRIMARY_PHONE.href.replace(/\D/g, '');
const WHATSAPP_URL = `https://wa.me/${PRIMARY_DIGITS}?text=${encodeURIComponent(
  'Hello RisingJet Automation Solutions, I would like to enquire about your industrial coding, printing, and automation solutions.'
)}`;

export function WhatsAppIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2zm0 18.17h-.01c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.26 8.26 0 0 1-1.26-4.4c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.25-8.21 8.25zm4.52-6.16c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43-.14-.01-.31-.01-.48-.01-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07s.89 2.4 1.01 2.57c.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.23-.16-.48-.29z" />
    </svg>
  );
}

export function FloatingContact() {
  return (
    <div
      className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-2.5 sm:right-6 sm:bottom-6"
      aria-label="Quick contact actions"
    >
      <a
        href={PRIMARY_PHONE.href}
        onClick={() =>
          trackCallClick({
            phone_number: PRIMARY_PHONE.number,
            department: PRIMARY_PHONE.department,
            location: 'floating_button',
          })
        }
        aria-label={`Call ${PRIMARY_PHONE.department} at ${PRIMARY_PHONE.number}`}
        className="group inline-flex h-12 min-w-12 items-center justify-center gap-2 rounded-full bg-[#072247] px-3.5 text-white shadow-lg ring-1 ring-white/20 transition hover:bg-[#B81D24] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B81D24] focus-visible:ring-offset-2 sm:px-4"
      >
        <Phone className="h-5 w-5 shrink-0" />
        <span className="hidden text-sm font-semibold tracking-tight sm:inline">
          Call Now
        </span>
      </a>

      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() =>
          trackWhatsAppClick({
            phone_number: PRIMARY_PHONE.number,
            department: PRIMARY_PHONE.department,
            location: 'floating_button',
          })
        }
        aria-label={`Chat on WhatsApp with ${PRIMARY_PHONE.department} at ${PRIMARY_PHONE.number}`}
        className="group inline-flex h-12 min-w-12 items-center justify-center gap-2 rounded-full bg-[#16A34A] px-3.5 text-white shadow-lg ring-1 ring-white/25 transition hover:bg-[#15803D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A] focus-visible:ring-offset-2 sm:px-4"
      >
        <WhatsAppIcon className="h-5 w-5 shrink-0" />
        <span className="hidden text-sm font-semibold tracking-tight sm:inline">
          WhatsApp
        </span>
      </a>
    </div>
  );
}
