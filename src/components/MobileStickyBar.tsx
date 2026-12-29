import { RouteId, SITE } from '../data/site';

interface MobileStickyBarProps {
  currentRoute: RouteId;
  onNavigate: (route: RouteId) => void;
}

export function MobileStickyBar({ currentRoute, onNavigate }: MobileStickyBarProps) {
  const handleQuote = () => {
    if (currentRoute === 'contact') {
      const formEl = document.getElementById('enquiry-form');
      if (formEl) {
        formEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    onNavigate('contact');
  };

  return (
    <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-light-background border-t border-light-outline-variant px-gutter-md py-gutter-sm flex items-center gap-gutter-sm shadow-lg">
      <a
        href={SITE.phoneHref}
        className="flex-1 inline-flex items-center justify-center gap-gutter-xs py-2.5 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-primary font-label text-label-md tabular-nums"
      >
        <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
          call
        </span>
        <span>Call</span>
      </a>
      <button
        type="button"
        onClick={handleQuote}
        className="cursor-pointer flex-1 inline-flex items-center justify-center gap-gutter-xs py-2.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-md hover:bg-brand-lime transition-colors"
      >
        <span>Get Quote</span>
      </button>
    </div>
  );
}
