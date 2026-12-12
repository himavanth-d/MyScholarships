import React, { useEffect, useState } from 'react';
import { AppProvider } from './context/AppContext';
import { Navbar, RoutePath } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ExplorePage } from './pages/ExplorePage';
import { EligibilityPage } from './pages/EligibilityPage';
import { ScholarshipDetailPage } from './pages/ScholarshipDetailPage';
import { TrackerPage } from './pages/TrackerPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { DisclaimerPage, PrivacyPage } from './pages/LegalPages';

function parseHashToRoute(): RoutePath {
  if (typeof window === 'undefined') return { page: 'home' };
  const hash = window.location.hash.replace(/^#\/?/, '').trim();
  if (!hash || hash === 'home') return { page: 'home' };
  if (hash === 'explore') return { page: 'explore' };
  if (hash === 'eligibility') return { page: 'eligibility' };
  if (hash.startsWith('scholarship/')) {
    const id = decodeURIComponent(hash.slice('scholarship/'.length));
    return { page: 'scholarship', id };
  }
  if (hash.startsWith('tracker')) {
    const parts = hash.split('/');
    const tab = parts[1] as
      | 'favourites'
      | 'compare'
      | 'applications'
      | 'reminders'
      | undefined;
    return { page: 'tracker', tab };
  }
  if (hash === 'about') return { page: 'about' };
  if (hash === 'contact') return { page: 'contact' };
  if (hash === 'privacy') return { page: 'privacy' };
  if (hash === 'disclaimer') return { page: 'disclaimer' };
  return { page: 'home' };
}

function routeToHash(route: RoutePath): string {
  switch (route.page) {
    case 'home':
      return '#/';
    case 'explore':
      return '#/explore';
    case 'eligibility':
      return '#/eligibility';
    case 'scholarship':
      return `#/scholarship/${encodeURIComponent(route.id)}`;
    case 'tracker':
      return route.tab ? `#/tracker/${route.tab}` : '#/tracker';
    case 'about':
      return '#/about';
    case 'contact':
      return '#/contact';
    case 'privacy':
      return '#/privacy';
    case 'disclaimer':
      return '#/disclaimer';
  }
}

function AppShell() {
  const [route, setRoute] = useState<RoutePath>(() => parseHashToRoute());

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashToRoute());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (to: RoutePath) => {
    const targetHash = routeToHash(to);
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      setRoute(to);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 transition-colors dark:bg-[#060B19] dark:text-slate-100">
      <Navbar currentRoute={route} navigate={navigate} />

      <main className="flex-1">
        {route.page === 'home' && <HomePage navigate={navigate} />}
        {route.page === 'explore' && <ExplorePage navigate={navigate} />}
        {route.page === 'eligibility' && <EligibilityPage navigate={navigate} />}
        {route.page === 'scholarship' && (
          <ScholarshipDetailPage scholarshipId={route.id} navigate={navigate} />
        )}
        {route.page === 'tracker' && (
          <TrackerPage
            key={route.tab || 'default'}
            initialTab={route.tab}
            navigate={navigate}
          />
        )}
        {route.page === 'about' && <AboutPage navigate={navigate} />}
        {route.page === 'contact' && <ContactPage navigate={navigate} />}
        {route.page === 'privacy' && <PrivacyPage navigate={navigate} />}
        {route.page === 'disclaimer' && <DisclaimerPage navigate={navigate} />}
      </main>

      <Footer navigate={navigate} />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}
