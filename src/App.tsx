import { useCallback, useEffect, useState } from 'react';
import { FloatingContact } from './components/FloatingContact';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { VideoLightbox } from './components/SafeMedia';
import type { MediaAsset, PageRoute } from './data/siteData';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';

function parseHashRoute(): PageRoute {
  const hash = window.location.hash.replace('#', '').split('/')[0];
  if (hash === 'about' || hash === 'services' || hash === 'contact') {
    return hash;
  }
  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(() => parseHashRoute());
  const [activeVideo, setActiveVideo] = useState<MediaAsset | null>(null);
  const [preselectedChallenge, setPreselectedChallenge] = useState<string | undefined>(undefined);

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPage(parseHashRoute());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = useCallback(
    (page: PageRoute, sectionId?: string, challenge?: string) => {
      setCurrentPage(page);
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

  return (
    <div className="bg-rj-band-sky flex min-h-screen flex-col text-[#0F172A]">
      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage onNavigate={handleNavigate} onSelectVideo={setActiveVideo} />
        )}
        {currentPage === 'about' && <AboutPage onNavigate={handleNavigate} />}
        {currentPage === 'services' && (
          <ServicesPage onNavigate={handleNavigate} onSelectVideo={setActiveVideo} />
        )}
        {currentPage === 'contact' && (
          <ContactPage initialChallenge={preselectedChallenge} />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />

      <FloatingContact />

      <VideoLightbox asset={activeVideo} onClose={() => setActiveVideo(null)} />
    </div>
  );
}
