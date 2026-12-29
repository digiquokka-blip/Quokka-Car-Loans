import { useCallback, useEffect, useRef, useState } from 'react';
import { BLOG_ARTICLES } from './data/content';
import { LegalDocId, RouteId, SERVICE_NAV_ITEMS, SERVICE_SLUGS } from './data/site';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { LegalModal } from './components/LegalModal';
import { MobileStickyBar } from './components/MobileStickyBar';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { BlogPage } from './pages/BlogPage';
import { BlogArticlePage } from './pages/BlogArticlePage';
import { FaqPage } from './pages/FaqPage';
import { ContactPage } from './pages/ContactPage';

const VALID_ROUTES = new Set<RouteId>([
  'home',
  'about',
  'services',
  'new-car-loans',
  'used-car-loans',
  'private-sale-loans',
  'refinancing',
  'bad-credit-car-loans',
  'business-vehicle-finance',
  'novated-leasing',
  'caravan-motorbike-leisure-loans',
  'blog',
  'blog-article',
  'faq',
  'contact',
]);

function parseHash(): { route: RouteId; articleId?: string } {
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  if (!raw) return { route: 'home' };

  const [pathPart, queryPart] = raw.split('?');
  const candidate = (pathPart || 'home') as RouteId;
  const route: RouteId = VALID_ROUTES.has(candidate) ? candidate : 'home';

  let articleId: string | undefined;
  if (queryPart) {
    const params = new URLSearchParams(queryPart);
    const id = params.get('id');
    if (id) articleId = id;
  }
  return { route, articleId };
}

function buildHash(route: RouteId, articleId?: string): string {
  if (route === 'home') return '#/';
  if (route === 'blog-article' && articleId) {
    return `#/blog-article?id=${encodeURIComponent(articleId)}`;
  }
  return `#/${route}`;
}

function getPageTitle(route: RouteId, articleId?: string): string {
  if (route === 'home') return 'Quokka Car Loans — Simple, Honest Car Finance in WA';
  if (route === 'about') return 'About Us — Quokka Car Loans';
  if (route === 'services') return 'Our Services — Quokka Car Loans';
  if (route === 'blog') return 'Blog — Quokka Car Loans';
  if (route === 'faq') return 'Frequently Asked Questions — Quokka Car Loans';
  if (route === 'contact') return 'Contact Us — Quokka Car Loans';
  if (route === 'blog-article') {
    const found = BLOG_ARTICLES.find((a) => a.id === articleId) ?? BLOG_ARTICLES[0];
    return `${found.title} — Quokka Car Loans`;
  }
  const service = SERVICE_NAV_ITEMS.find((s) => s.slug === route);
  return service ? `${service.title} — Quokka Car Loans` : 'Quokka Car Loans';
}

export default function App() {
  const initial = parseHash();
  const [currentRoute, setCurrentRoute] = useState<RouteId>(initial.route);
  const [selectedArticleId, setSelectedArticleId] = useState<string | undefined>(
    initial.articleId,
  );
  const [selectedLoanType, setSelectedLoanType] = useState<string | undefined>(undefined);
  const [legalDoc, setLegalDoc] = useState<LegalDocId | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 3200);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      const next = parseHash();
      setCurrentRoute(next.route);
      setSelectedArticleId(next.articleId);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    document.title = getPageTitle(currentRoute, selectedArticleId);
  }, [currentRoute, selectedArticleId]);

  const handleNavigate = useCallback(
    (route: RouteId, opts?: { loanType?: string; articleId?: string }) => {
      if (opts?.loanType) {
        setSelectedLoanType(opts.loanType);
      }
      const nextArticleId = route === 'blog-article' ? opts?.articleId : undefined;
      if (route === 'blog-article') {
        setSelectedArticleId(nextArticleId);
      }
      setCurrentRoute(route);
      const nextHash = buildHash(route, nextArticleId);
      if (window.location.hash !== nextHash) {
        window.location.hash = nextHash;
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [],
  );

  const handleSocialToast = useCallback(
    (platform: string) => {
      showToast(`Official Quokka Car Loans ${platform} link opens once published.`);
    },
    [showToast],
  );

  const renderPage = () => {
    if (currentRoute === 'home') {
      return <HomePage onNavigate={handleNavigate} />;
    }
    if (currentRoute === 'about') {
      return <AboutPage onNavigate={handleNavigate} />;
    }
    if (currentRoute === 'services') {
      return <ServicesPage onNavigate={handleNavigate} />;
    }
    if (SERVICE_SLUGS.has(currentRoute)) {
      return <ServiceDetailPage slug={currentRoute} onNavigate={handleNavigate} />;
    }
    if (currentRoute === 'blog') {
      return <BlogPage onNavigate={handleNavigate} />;
    }
    if (currentRoute === 'blog-article') {
      return (
        <BlogArticlePage
          articleId={selectedArticleId}
          onNavigate={handleNavigate}
          onShareToast={showToast}
        />
      );
    }
    if (currentRoute === 'faq') {
      return <FaqPage onNavigate={handleNavigate} />;
    }
    return (
      <ContactPage
        initialLoanType={selectedLoanType}
        onOpenLegal={setLegalDoc}
        onSocialToast={handleSocialToast}
      />
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-background text-light-on-background font-body antialiased">
      <Header currentRoute={currentRoute} onNavigate={handleNavigate} />

      {renderPage()}

      <Footer
        onNavigate={handleNavigate}
        onOpenLegal={setLegalDoc}
        onSocialToast={handleSocialToast}
      />

      <MobileStickyBar currentRoute={currentRoute} onNavigate={handleNavigate} />

      <LegalModal doc={legalDoc} onClose={() => setLegalDoc(null)} />

      {/* Accessible transient toast feedback */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-24 lg:bottom-6 right-4 lg:right-6 z-50 max-w-sm rounded-lg bg-light-on-primary-container text-light-background px-gutter-md py-3 shadow-xl flex items-center gap-gutter-sm border border-light-primary"
        >
          <span className="material-symbols-outlined text-title-lg text-light-secondary-container shrink-0" aria-hidden="true">
            info
          </span>
          <span className="text-body-sm flex-1">{toast}</span>
          <button
            type="button"
            onClick={() => setToast(null)}
            aria-label="Dismiss notification"
            className="cursor-pointer text-light-background/80 hover:text-light-background shrink-0"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </div>
      )}
    </div>
  );
}
