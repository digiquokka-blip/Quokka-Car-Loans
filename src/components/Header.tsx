import { useEffect, useRef, useState } from 'react';
import { ASSETS, RouteId, SERVICE_NAV_ITEMS, SERVICE_SLUGS, SITE } from '../data/site';
import { SafeImage } from './SafeImage';

interface HeaderProps {
  currentRoute: RouteId;
  onNavigate: (route: RouteId, opts?: { loanType?: string }) => void;
}

export function Header({ currentRoute, onNavigate }: HeaderProps) {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const isServicesActive = currentRoute === 'services' || SERVICE_SLUGS.has(currentRoute);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('click', handleOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('click', handleOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const go = (route: RouteId, opts?: { loanType?: string }) => {
    setServicesOpen(false);
    setMobileOpen(false);
    onNavigate(route, opts);
  };

  return (
    <header className="sticky top-0 z-50 bg-light-background border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-xl py-3 flex items-center justify-between gap-gutter-lg">
        {/* Brand Logo */}
        <button
          type="button"
          onClick={() => go('home')}
          className="flex items-center shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm"
          aria-label="Quokka Car Loans Home"
        >
          <SafeImage
            src={ASSETS.logo}
            alt="Quokka Car Loans"
            className="h-10 w-auto object-contain"
            fallbackLabel="Quokka Car Loans"
          />
        </button>

        {/* Primary Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-gutter-lg">
          <button
            type="button"
            onClick={() => go('home')}
            aria-current={currentRoute === 'home' ? 'page' : undefined}
            className={`cursor-pointer whitespace-nowrap shrink-0 font-label text-label-lg rounded-sm transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
              currentRoute === 'home'
                ? 'text-light-primary hover:text-light-on-primary-container'
                : 'text-light-on-surface hover:text-light-primary'
            }`}
          >
            Home
          </button>

          <button
            type="button"
            onClick={() => go('about')}
            aria-current={currentRoute === 'about' ? 'page' : undefined}
            className={`cursor-pointer whitespace-nowrap shrink-0 font-label text-label-lg rounded-sm transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
              currentRoute === 'about'
                ? 'text-light-primary hover:text-light-on-primary-container'
                : 'text-light-on-surface hover:text-light-primary'
            }`}
          >
            About
          </button>

          {/* Services Dropdown */}
          <div
            ref={dropdownRef}
            className="relative group"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setServicesOpen((prev) => !prev);
              }}
              aria-expanded={servicesOpen}
              aria-controls="services-dropdown-menu"
              aria-current={isServicesActive ? 'page' : undefined}
              className={`cursor-pointer whitespace-nowrap shrink-0 inline-flex items-center gap-gutter-xs font-label text-label-lg transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm ${
                isServicesActive
                  ? 'text-light-primary hover:text-light-on-primary-container'
                  : 'text-light-on-surface hover:text-light-primary'
              }`}
            >
              <span>Services</span>
              <span
                className={`material-symbols-outlined text-title-lg transition-transform duration-state-change ${
                  servicesOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              >
                expand_more
              </span>
            </button>

            <div
              id="services-dropdown-menu"
              className={`absolute left-0 top-full pt-3 w-[540px] z-50 transition-all duration-200 ease-out ${
                servicesOpen
                  ? 'opacity-100 visible pointer-events-auto translate-y-0'
                  : 'opacity-0 invisible pointer-events-none translate-y-1'
              }`}
            >
              <div className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant shadow-xl overflow-hidden">
                <div className="px-gutter-md py-2.5 bg-light-surface-container-low border-b border-light-outline-variant flex items-center justify-between gap-gutter-sm">
                  <div className="flex items-center gap-gutter-xs">
                    <SafeImage
                      src={ASSETS.qIcon}
                      alt=""
                      ariaHidden
                      className="w-4 h-4 object-contain"
                    />
                    <span className="font-label text-label-md text-light-on-surface">
                      Car &amp; Vehicle Finance
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => go('services')}
                    className="cursor-pointer font-label text-label-sm text-light-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm whitespace-nowrap shrink-0"
                  >
                    Compare all 8 options →
                  </button>
                </div>

                <div className="p-gutter-sm grid grid-cols-2 gap-gutter-xs">
                  {SERVICE_NAV_ITEMS.map((item) => {
                    const active = currentRoute === item.slug;
                    return (
                      <button
                        key={item.slug}
                        type="button"
                        onClick={() => go(item.slug)}
                        className={`cursor-pointer text-left group/item flex items-start gap-gutter-sm p-gutter-sm rounded-md border transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                          active
                            ? 'bg-lime-tint border-light-outline-variant'
                            : 'hover:bg-lime-tint border-transparent'
                        }`}
                      >
                        <span
                          className={`w-8 h-8 rounded flex items-center justify-center shrink-0 transition-colors duration-state-change ${
                            active
                              ? 'bg-light-secondary-container text-light-on-secondary-container'
                              : 'bg-mint-tint text-light-primary group-hover/item:bg-light-secondary-container group-hover/item:text-light-on-secondary-container'
                          }`}
                        >
                          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                            {item.icon}
                          </span>
                        </span>
                        <span className="flex flex-col">
                          <span className="font-label text-label-md text-light-on-surface group-hover/item:text-light-primary transition-colors duration-state-change">
                            {item.slug === 'caravan-motorbike-leisure-loans'
                              ? 'Caravan, Motorbike & Leisure'
                              : item.title}
                          </span>
                          <span className="text-body-sm text-light-on-surface-variant">
                            {item.shortDesc}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="px-gutter-md py-2.5 bg-light-surface-container-low border-t border-light-outline-variant flex items-center justify-between gap-gutter-sm">
                  <span className="text-body-sm text-light-on-surface-variant">
                    Not sure which loan fits?
                  </span>
                  <button
                    type="button"
                    onClick={() => go('contact')}
                    className="cursor-pointer inline-flex items-center gap-gutter-xs font-label text-label-md text-light-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm whitespace-nowrap shrink-0"
                  >
                    <span>Get a Free Quote</span>
                    <span className="material-symbols-outlined text-title-sm" aria-hidden="true">
                      arrow_forward
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => go('blog')}
            aria-current={currentRoute === 'blog' || currentRoute === 'blog-article' ? 'page' : undefined}
            className={`cursor-pointer whitespace-nowrap shrink-0 font-label text-label-lg rounded-sm transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
              currentRoute === 'blog' || currentRoute === 'blog-article'
                ? 'text-light-primary hover:text-light-on-primary-container'
                : 'text-light-on-surface hover:text-light-primary'
            }`}
          >
            Blog
          </button>

          <button
            type="button"
            onClick={() => go('faq')}
            aria-current={currentRoute === 'faq' ? 'page' : undefined}
            className={`cursor-pointer whitespace-nowrap shrink-0 font-label text-label-lg rounded-sm transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
              currentRoute === 'faq'
                ? 'text-light-primary hover:text-light-on-primary-container'
                : 'text-light-on-surface hover:text-light-primary'
            }`}
          >
            FAQ
          </button>

          <button
            type="button"
            onClick={() => go('contact')}
            aria-current={currentRoute === 'contact' ? 'page' : undefined}
            className={`cursor-pointer whitespace-nowrap shrink-0 font-label text-label-lg rounded-sm transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
              currentRoute === 'contact'
                ? 'text-light-primary hover:text-light-on-primary-container'
                : 'text-light-on-surface hover:text-light-primary'
            }`}
          >
            Contact
          </button>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-gutter-md shrink-0">
          <a
            href={SITE.phoneHref}
            className="hidden md:inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary hover:text-light-on-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm transition-colors duration-state-change tabular-nums whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              call
            </span>
            <span>{SITE.phoneDisplay}</span>
          </a>

          <button
            type="button"
            onClick={() => go('contact')}
            className="hidden sm:inline-flex cursor-pointer items-center justify-center gap-gutter-sm px-gutter-lg py-2.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-lg shadow-sm transition-transform duration-state-change ease-state-change hover:-translate-y-0.5 hover:bg-brand-lime active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary whitespace-nowrap shrink-0"
          >
            <span>Get a Free Quote</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden cursor-pointer inline-flex items-center justify-center w-10 h-10 rounded border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
              {mobileOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-menu-drawer"
          className="lg:hidden border-t border-light-outline-variant bg-light-background px-gutter-xl py-gutter-lg max-h-[80vh] overflow-y-auto"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-gutter-sm">
            <button
              type="button"
              onClick={() => go('home')}
              className={`text-left py-2 font-label text-label-lg ${
                currentRoute === 'home' ? 'text-light-primary' : 'text-light-on-surface hover:text-light-primary'
              }`}
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => go('about')}
              className={`text-left py-2 font-label text-label-lg ${
                currentRoute === 'about' ? 'text-light-primary' : 'text-light-on-surface hover:text-light-primary'
              }`}
            >
              About
            </button>
            <button
              type="button"
              onClick={() => go('services')}
              className={`text-left py-2 font-label text-label-lg ${
                currentRoute === 'services' ? 'text-light-primary' : 'text-light-on-surface hover:text-light-primary'
              }`}
            >
              All Services
            </button>
            <div className="pl-gutter-md flex flex-col gap-gutter-xs border-l-2 border-light-outline-variant">
              {SERVICE_NAV_ITEMS.map((item) => (
                <button
                  key={item.slug}
                  type="button"
                  onClick={() => go(item.slug)}
                  className={`text-left py-1 text-body-md ${
                    currentRoute === item.slug
                      ? 'text-light-primary font-semibold'
                      : 'text-light-on-surface-variant hover:text-light-primary'
                  }`}
                >
                  {item.title}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => go('blog')}
              className={`text-left py-2 font-label text-label-lg ${
                currentRoute === 'blog' || currentRoute === 'blog-article'
                  ? 'text-light-primary'
                  : 'text-light-on-surface hover:text-light-primary'
              }`}
            >
              Blog
            </button>
            <button
              type="button"
              onClick={() => go('faq')}
              className={`text-left py-2 font-label text-label-lg ${
                currentRoute === 'faq' ? 'text-light-primary' : 'text-light-on-surface hover:text-light-primary'
              }`}
            >
              FAQ
            </button>
            <button
              type="button"
              onClick={() => go('contact')}
              className={`text-left py-2 font-label text-label-lg ${
                currentRoute === 'contact' ? 'text-light-primary' : 'text-light-on-surface hover:text-light-primary'
              }`}
            >
              Contact
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
