import { ASSETS, LegalDocId, RouteId, SERVICE_NAV_ITEMS, SITE } from '../data/site';
import { SafeImage } from './SafeImage';

interface FooterProps {
  onNavigate: (route: RouteId) => void;
  onOpenLegal: (doc: LegalDocId) => void;
  onSocialToast: (platform: string) => void;
}

export function Footer({ onNavigate, onOpenLegal, onSocialToast }: FooterProps) {
  return (
    <footer
      id="footer"
      className="bg-light-surface-container-low border-t border-light-outline-variant text-light-on-surface"
    >
      <div className="max-w-7xl mx-auto px-gutter-xl py-section grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-gutter-xl">
        {/* Brand & Contact */}
        <div className="lg:col-span-4 flex flex-col gap-gutter-md">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex items-center self-start cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm"
            aria-label="Quokka Car Loans"
          >
            <SafeImage
              src={ASSETS.logo}
              alt="Quokka Car Loans"
              className="h-10 w-auto object-contain"
              fallbackLabel="Quokka Car Loans"
            />
          </button>
          <p className="text-body-md text-light-on-surface-variant max-w-xs">
            Car and vehicle finance specialists in West Perth, Western Australia.
          </p>
          <div className="flex flex-col gap-gutter-xs text-body-md text-light-on-surface">
            <a
              href={SITE.phoneHref}
              className="inline-flex items-center gap-gutter-sm hover:text-light-primary transition-colors tabular-nums"
            >
              <span className="material-symbols-outlined text-title-lg text-light-primary" aria-hidden="true">
                call
              </span>
              <span>{SITE.phoneDisplay}</span>
            </a>
            <a
              href={`mailto:${SITE.email}`}
              className="inline-flex items-center gap-gutter-sm hover:text-light-primary transition-colors"
            >
              <span className="material-symbols-outlined text-title-lg text-light-primary" aria-hidden="true">
                mail
              </span>
              <span>{SITE.email}</span>
            </a>
            <p className="inline-flex items-start gap-gutter-sm text-light-on-surface-variant">
              <span
                className="material-symbols-outlined text-title-lg text-light-primary shrink-0"
                aria-hidden="true"
              >
                location_on
              </span>
              <span>{SITE.address}</span>
            </p>
          </div>
        </div>

        {/* Quick Links */}
        <div className="lg:col-span-2 flex flex-col gap-gutter-sm">
          <h3 className="font-headline text-headline-sm text-light-on-surface">Quick links</h3>
          <ul className="flex flex-col gap-gutter-xs text-body-md text-light-on-surface-variant">
            {(
              [
                ['home', 'Home'],
                ['about', 'About'],
                ['services', 'Services'],
                ['blog', 'Blog'],
                ['faq', 'FAQ'],
                ['contact', 'Get a Free Quote'],
              ] as [RouteId, string][]
            ).map(([slug, label]) => (
              <li key={slug}>
                <button
                  type="button"
                  onClick={() => onNavigate(slug)}
                  className="cursor-pointer hover:text-light-primary transition-colors text-left"
                >
                  {label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Services Links */}
        <div className="lg:col-span-4 flex flex-col gap-gutter-sm">
          <h3 className="font-headline text-headline-sm text-light-on-surface">Services</h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-xs text-body-md text-light-on-surface-variant">
            {SERVICE_NAV_ITEMS.map((item) => (
              <li key={item.slug}>
                <button
                  type="button"
                  onClick={() => onNavigate(item.slug)}
                  className="cursor-pointer hover:text-light-primary transition-colors text-left"
                >
                  {item.title}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Social & Legal */}
        <div className="lg:col-span-2 flex flex-col gap-gutter-md">
          <h3 className="font-headline text-headline-sm text-light-on-surface">Follow us</h3>
          <div className="flex flex-wrap items-center gap-gutter-sm">
            {[
              {
                name: 'Facebook',
                path: 'M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z',
              },
              {
                name: 'Instagram',
                path: 'M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4h-9zm9.75 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
              },
              {
                name: 'LinkedIn',
                path: 'M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002zM7 8.48H3V21h4V8.48zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68z',
              },
              {
                name: 'TikTok',
                path: 'M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.298 0 .593.046.876.135V9.4a6.33 6.33 0 0 0-1-.08A6.34 6.34 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.04-.1z',
              },
              {
                name: 'YouTube',
                path: 'M21.58 7.19a2.75 2.75 0 0 0-1.94-1.94C17.93 4.8 12 4.8 12 4.8s-5.93 0-7.64.45A2.75 2.75 0 0 0 2.42 7.19C2 8.9 2 12 2 12s0 3.1.42 4.81a2.75 2.75 0 0 0 1.94 1.94c1.71.45 7.64.45 7.64.45s5.93 0 7.64-.45a2.75 2.75 0 0 0 1.94-1.94C22 15.1 22 12 22 12s0-3.1-.42-4.81zM10 15.1V8.9L15.2 12 10 15.1z',
              },
            ].map((soc) => (
              <button
                key={soc.name}
                type="button"
                aria-label={soc.name}
                onClick={() => onSocialToast(soc.name)}
                className="cursor-pointer w-9 h-9 rounded-full bg-light-surface-container-lowest border border-light-outline-variant flex items-center justify-center text-light-primary hover:bg-lime-tint hover:-translate-y-0.5 transition-all duration-state-change"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d={soc.path} />
                </svg>
              </button>
            ))}
          </div>

          <div className="flex flex-col items-start gap-gutter-xs text-body-sm text-light-on-surface-variant">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="cursor-pointer hover:text-light-primary transition-colors"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('credit-guide')}
              className="cursor-pointer hover:text-light-primary transition-colors"
            >
              Credit Guide
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="cursor-pointer hover:text-light-primary transition-colors"
            >
              Terms
            </button>
          </div>
        </div>
      </div>

      <div className="border-t border-light-outline-variant bg-light-surface-container">
        <div className="max-w-7xl mx-auto px-gutter-xl py-gutter-md flex flex-col sm:flex-row items-center justify-between gap-gutter-sm text-body-sm text-light-on-surface-variant">
          <span>© 2026 Quokka Car Loans. All rights reserved.</span>
          <span>Australian Credit Licence / Credit Representative details available in our Credit Guide.</span>
        </div>
      </div>
    </footer>
  );
}
