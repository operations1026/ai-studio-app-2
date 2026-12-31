import { useCallback, useEffect, useState } from 'react';
import { FloatingContact } from './components/FloatingContact';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { VideoLightbox } from './components/SafeMedia';
import { getProductBySlug, type ProductSlug } from './data/productsData';
import type { MediaAsset, PageRoute } from './data/siteData';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ServicesPage } from './pages/ServicesPage';
import { applySeo, buildOrganizationSchema } from './utils/seo';

interface ParsedRoute {
  page: PageRoute;
  productSlug: ProductSlug | null;
}

function parseHashRoute(): ParsedRoute {
  const cleanHash = window.location.hash.replace(/^#/, '');
  const [segment, subSegment] = cleanHash.split('/');

  if (segment === 'products' && subSegment) {
    const product = getProductBySlug(subSegment);
    if (product) {
      return { page: 'services', productSlug: product.slug };
    }
  }

  if (segment === 'about' || segment === 'services' || segment === 'contact') {
    return { page: segment, productSlug: null };
  }
  return { page: 'home', productSlug: null };
}

const PAGE_SEO: Record<PageRoute, { title: string; description: string; path: string }> = {
  home: {
    title: 'RisingJet Automation Solutions — Industrial Bag Printing & AI Counting',
    description:
      'Made-in-India industrial MRP & batch bag printing machines (DOD, CIJ, TIJ), AI camera bag counting, belt interlock controllers, and open-platform inks.',
    path: '#home',
  },
  about: {
    title: 'About RisingJet Automation — Made-in-India Coding Experts',
    description:
      'Learn about RisingJet Automation Solutions Pvt. Ltd., our Rohtas manufacturing plant, Gurugram office, and open-platform industrial coding vision.',
    path: '#about',
  },
  services: {
    title: 'Industrial Printing & Automation Services | RisingJet',
    description:
      'Explore 14 industrial automation services: DOD/CIJ/TIJ bag printers, AI bag counting, print verification interlock, centralized MRP, and local spares.',
    path: '#services',
  },
  contact: {
    title: 'Contact RisingJet Automation — Get Quote & Plant Trial',
    description:
      'Request a technical consultation, machine quotation, or plant trial for DOD/CIJ printers, AI bag counters, and open-platform inks across India.',
    path: '#contact',
  },
};

export default function App() {
  const [route, setRoute] = useState<ParsedRoute>(() => parseHashRoute());
  const [activeVideo, setActiveVideo] = useState<MediaAsset | null>(null);
  const [preselectedChallenge, setPreselectedChallenge] = useState<string | undefined>(undefined);

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(parseHashRoute());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Dynamically update <title>, meta description, OG/Twitter tags, canonical URL, and JSON-LD
  useEffect(() => {
    if (route.productSlug) {
      const product = getProductBySlug(route.productSlug);
      if (product) {
        applySeo({
          title: product.seoTitle,
          description: product.seoDescription,
          path: `#products/${product.slug}`,
          ogType: 'product',
          jsonLd: {
            '@context': 'https://schema.org',
            '@type': 'Product',
            name: product.shortTitle,
            description: product.seoDescription,
            category: product.category,
            brand: {
              '@type': 'Brand',
              name: 'RisingJet Automation Solutions',
            },
            manufacturer: {
              '@type': 'Organization',
              name: 'RisingJet Automation Solutions Pvt. Ltd.',
              url: 'https://risingjet.in',
            },
          },
        });
        return;
      }
    }

    const meta = PAGE_SEO[route.page];
    applySeo({
      title: meta.title,
      description: meta.description,
      path: meta.path,
      ogType: 'website',
      jsonLd: buildOrganizationSchema(),
    });
  }, [route]);

  const handleNavigate = useCallback(
    (page: PageRoute, sectionId?: string, challenge?: string) => {
      setRoute({ page, productSlug: null });
      if (challenge) {
        setPreselectedChallenge(challenge);
      }
      window.history.replaceState(null, '', page === 'home' ? '#home' : `#${page}`);

      if (sectionId) {
        window.setTimeout(() => {
          const el = document.getElementById(sectionId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }, 80);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [],
  );

  const handleSelectProduct = useCallback((slug: ProductSlug) => {
    setRoute({ page: 'services', productSlug: slug });
    window.history.replaceState(null, '', `#products/${slug}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const activeProduct = route.productSlug ? getProductBySlug(route.productSlug) : undefined;

  return (
    <div className="bg-rj-band-sky flex min-h-screen flex-col text-[#0F172A]">
      <Navbar
        currentPage={route.page}
        activeProductSlug={route.productSlug}
        onNavigate={handleNavigate}
        onSelectProduct={handleSelectProduct}
      />

      <main className="flex-1">
        {activeProduct ? (
          <ProductDetailPage
            product={activeProduct}
            onNavigate={handleNavigate}
            onSelectProduct={handleSelectProduct}
          />
        ) : (
          <>
            {route.page === 'home' && (
              <HomePage
                onNavigate={handleNavigate}
                onSelectVideo={setActiveVideo}
                onSelectProduct={handleSelectProduct}
              />
            )}
            {route.page === 'about' && <AboutPage onNavigate={handleNavigate} />}
            {route.page === 'services' && (
              <ServicesPage
                onNavigate={handleNavigate}
                onSelectVideo={setActiveVideo}
                onSelectProduct={handleSelectProduct}
              />
            )}
            {route.page === 'contact' && (
              <ContactPage initialChallenge={preselectedChallenge} />
            )}
          </>
        )}
      </main>

      <Footer onNavigate={handleNavigate} onSelectProduct={handleSelectProduct} />

      <FloatingContact />

      <VideoLightbox asset={activeVideo} onClose={() => setActiveVideo(null)} />
    </div>
  );
}
