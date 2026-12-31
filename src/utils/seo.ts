export interface SeoConfig {
  title: string;
  description: string;
  path?: string;
  ogType?: 'website' | 'product';
  jsonLd?: Record<string, unknown>;
}

const SITE_NAME = 'RisingJet Automation Solutions';

function setMetaTag(selector: string, attribute: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attribute, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonical(url: string) {
  let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

function setJsonLd(schema?: Record<string, unknown>) {
  const id = 'rj-jsonld';
  let script = document.getElementById(id) as HTMLScriptElement | null;
  if (!schema) {
    if (script) script.remove();
    return;
  }
  if (!script) {
    script = document.createElement('script');
    script.id = id;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(schema);
}

export function applySeo({ title, description, path = '', ogType = 'website', jsonLd }: SeoConfig) {
  if (typeof document === 'undefined') return;

  document.title = title;

  setMetaTag('meta[name="description"]', 'name', 'description', description);
  setMetaTag('meta[property="og:title"]', 'property', 'og:title', title);
  setMetaTag('meta[property="og:description"]', 'property', 'og:description', description);
  setMetaTag('meta[property="og:type"]', 'property', 'og:type', ogType);
  setMetaTag('meta[property="og:site_name"]', 'property', 'og:site_name', SITE_NAME);

  setMetaTag('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
  setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', title);
  setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', description);

  if (typeof window !== 'undefined') {
    const canonicalUrl = `${window.location.origin}${window.location.pathname}${path}`;
    setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    setCanonical(canonicalUrl);
  }

  setJsonLd(jsonLd);
}

export function buildOrganizationSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'RisingJet Automation Solutions Pvt. Ltd.',
    url: 'https://risingjet.in',
    email: 'Sales@risingjet.in',
    telephone: '+91-9891860579',
    description:
      'Made-in-India industrial MRP & batch bag printing machines (DOD, CIJ, TIJ, TTO & Laser), AI camera-based bag counting, and open-platform industrial coding solutions.',
    address: [
      {
        '@type': 'PostalAddress',
        streetAddress: 'Plot No. 125, Vill- Sonoura, Tilouthu Sasaram Road',
        addressLocality: 'Rohtas',
        addressRegion: 'Bihar',
        postalCode: '821312',
        addressCountry: 'IN',
      },
      {
        '@type': 'PostalAddress',
        streetAddress: '#307, Tower 8, 3rd Floor, The Serenas, Signature Global Infinity',
        addressLocality: 'Gurugram',
        addressRegion: 'Haryana',
        postalCode: '122102',
        addressCountry: 'IN',
      },
    ],
  };
}
