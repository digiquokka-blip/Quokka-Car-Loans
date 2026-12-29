import servicesData from '../data/services.json';
import { ASSETS, AssetKey, RouteId, SERVICE_NAV_ITEMS, SITE } from '../data/site';
import { SafeImage } from '../components/SafeImage';

function resolveAsset(keyOrUrl: string): string {
  return keyOrUrl in ASSETS ? ASSETS[keyOrUrl as AssetKey] : keyOrUrl;
}

export interface ServiceDetailRecord {
  slug: RouteId;
  navTitle: string;
  navIcon: string;
  navDesc: string;
  badge: string;
  title: string;
  heroLead: string;
  heroMascot: { url: string; alt: string };
  whatTitle: string;
  whatParagraphs: string[];
  whatImage: { url: string; alt: string } | null;
  keyFeaturesTitle: string;
  keyFeatures: string[];
  whoTitle: string;
  whoCards: { icon: string; title: string; body: string }[];
  benefitsTitle: string;
  benefits: string[];
  considerTitle: string;
  considerations: string[];
  eligTitle: string;
  eligibility: string[];
  docsTitle: string;
  documents: string[];
  stepsTitle: string;
  steps: { label: string; title: string; body: string }[];
  guideTitle: string;
  guideSubtitle: string;
  guideCards: { icon: string; title: string; body: string }[];
  faqTitle: string;
  faqs: { q: string; a: string }[];
  related: { slug: RouteId; title: string; body: string }[];
  ctaTitle: string;
  ctaBody: string;
  ctaMascot: { url: string; alt: string };
}

const TYPED_SERVICES = servicesData as ServiceDetailRecord[];

interface ServiceDetailPageProps {
  slug: RouteId;
  onNavigate: (route: RouteId, opts?: { loanType?: string }) => void;
}

export function ServiceDetailPage({ slug, onNavigate }: ServiceDetailPageProps) {
  const service = TYPED_SERVICES.find((s) => s.slug === slug) ?? TYPED_SERVICES[0];
  const loanTypeOption =
    SERVICE_NAV_ITEMS.find((i) => i.slug === service.slug)?.loanOptionLabel ?? 'New Car Loan';

  return (
    <main id="top" className="flex-1">
      {/* 1. HERO WITH MASCOT & QUOTE BUTTON */}
      <section className="bg-light-surface border-b border-light-outline-variant py-section">
        <div className="max-w-7xl mx-auto px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            <div className="inline-flex items-center gap-gutter-sm self-start px-gutter-md py-1.5 rounded-full bg-lime-tint border border-light-outline-variant">
              <SafeImage src={ASSETS.qIcon} alt="" ariaHidden className="w-5 h-5 object-contain" />
              <span className="font-label text-label-md text-light-primary">{service.badge}</span>
            </div>

            <h1 className="font-display text-display-lg text-light-on-surface text-balance animate-fade-in-up">
              {service.title}
            </h1>

            <p className="text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              {service.heroLead}
            </p>

            <div className="flex flex-wrap items-center gap-gutter-md">
              <button
                type="button"
                onClick={() => onNavigate('contact', { loanType: loanTypeOption })}
                className="cursor-pointer inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-lg shadow-sm hover:-translate-y-0.5 hover:bg-brand-lime transition-all duration-state-change"
              >
                <span>Get a Free Quote</span>
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
              <a
                href={SITE.phoneHref}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded-full bg-light-surface-container-lowest text-light-primary border border-light-outline-variant font-label text-label-lg hover:bg-light-surface-container-low transition-colors duration-state-change tabular-nums"
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  call
                </span>
                <span>Call {SITE.phoneDisplay}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <div className="rounded-xl bg-lime-tint border border-light-outline-variant p-gutter-xl flex items-center justify-center w-full max-w-md">
              <SafeImage
                src={resolveAsset(service.heroMascot.url)}
                alt={service.heroMascot.alt}
                className="w-64 h-64 object-contain animate-mascot-float"
                fallbackLabel={service.title}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHAT IS IT? */}
      <section className="py-section bg-light-background">
        <div className="max-w-7xl mx-auto px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-lg text-light-on-surface text-balance">
              {service.whatTitle}
            </h2>
            {service.whatParagraphs.map((p, idx) => (
              <p
                key={idx}
                className={`${
                  idx === 0 ? 'text-body-lg' : 'text-body-md'
                } text-light-on-surface-variant text-pretty`}
              >
                {p}
              </p>
            ))}
            {service.whatImage && (
              <div className="rounded-xl overflow-hidden border border-light-outline-variant mt-gutter-sm">
                <SafeImage
                  src={resolveAsset(service.whatImage.url)}
                  alt={service.whatImage.alt}
                  className="w-full h-64 sm:h-72 object-cover"
                  fallbackLabel={service.title}
                />
              </div>
            )}
          </div>

          <div className="lg:col-span-5 rounded-xl bg-mint-tint border border-light-outline-variant p-gutter-xl flex flex-col gap-gutter-md">
            <h3 className="font-headline text-headline-sm text-light-on-primary-container">
              {service.keyFeaturesTitle}
            </h3>
            <ul className="flex flex-col gap-gutter-sm text-body-md text-light-on-primary-container">
              {service.keyFeatures.map((feat) => (
                <li key={feat} className="flex items-start gap-gutter-sm">
                  <span
                    className="material-symbols-outlined text-title-lg text-light-primary shrink-0"
                    aria-hidden="true"
                  >
                    check_circle
                  </span>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 3. WHO IT SUITS */}
      <section className="py-section bg-light-surface-container-low border-y border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-xl flex flex-col gap-gutter-xl">
          <h2 className="font-headline text-headline-lg text-light-on-surface text-balance">
            {service.whoTitle}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            {service.whoCards.map((card) => (
              <article
                key={card.title}
                className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-sm h-full"
              >
                <span className="material-symbols-outlined text-headline-md text-light-primary" aria-hidden="true">
                  {card.icon || 'verified'}
                </span>
                <h3 className="font-headline text-headline-sm text-light-on-surface">
                  {card.title}
                </h3>
                <p className="text-body-md text-light-on-surface-variant text-pretty">{card.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. BENEFITS & 5. THINGS TO CONSIDER */}
      <section className="py-section bg-light-background">
        <div className="max-w-7xl mx-auto px-gutter-xl grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl items-stretch">
          <div className="rounded-xl bg-lime-tint border border-light-outline-variant p-gutter-xl flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-md text-light-on-surface">
              {service.benefitsTitle}
            </h2>
            <ul className="flex flex-col gap-gutter-sm text-body-md text-light-on-surface">
              {service.benefits.map((b) => (
                <li key={b} className="flex items-start gap-gutter-sm">
                  <span
                    className="material-symbols-outlined text-title-lg text-light-primary shrink-0"
                    aria-hidden="true"
                  >
                    add_circle
                  </span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-gutter-xl flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-md text-light-on-surface">
              {service.considerTitle}
            </h2>
            <ul className="flex flex-col gap-gutter-sm text-body-md text-light-on-surface-variant">
              {service.considerations.map((c) => (
                <li key={c} className="flex items-start gap-gutter-sm">
                  <span
                    className="material-symbols-outlined text-title-lg text-light-primary shrink-0"
                    aria-hidden="true"
                  >
                    info
                  </span>
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 6. ELIGIBILITY CHECKLIST & 7. DOCUMENTS NEEDED */}
      <section className="py-section bg-light-surface-container-low border-y border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-xl grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl items-stretch">
          <div className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-xl flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-md text-light-on-surface">
              {service.eligTitle}
            </h2>
            <ul className="flex flex-col gap-gutter-sm text-body-md text-light-on-surface-variant">
              {service.eligibility.map((e) => (
                <li key={e} className="flex items-start gap-gutter-sm">
                  <span
                    className="material-symbols-outlined text-title-lg text-light-primary shrink-0"
                    aria-hidden="true"
                  >
                    check_box
                  </span>
                  <span>{e}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-xl flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-md text-light-on-surface">
              {service.docsTitle}
            </h2>
            <ul className="flex flex-col gap-gutter-sm text-body-md text-light-on-surface-variant">
              {service.documents.map((d) => (
                <li key={d} className="flex items-start gap-gutter-sm">
                  <span
                    className="material-symbols-outlined text-title-lg text-light-primary shrink-0"
                    aria-hidden="true"
                  >
                    description
                  </span>
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 8. 4-STEP PROCESS */}
      <section className="py-section bg-light-background">
        <div className="max-w-7xl mx-auto px-gutter-xl flex flex-col gap-gutter-xl">
          <h2 className="font-headline text-headline-lg text-light-on-surface text-balance">
            {service.stepsTitle}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            {service.steps.map((st, idx) => (
              <article
                key={st.title}
                className={`rounded-lg border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-sm h-full ${
                  idx === 0 ? 'bg-lime-tint' : 'bg-light-surface-container-low'
                }`}
              >
                <span className="font-label text-label-md text-light-primary">{st.label}</span>
                <h3 className="font-headline text-headline-sm text-light-on-surface">{st.title}</h3>
                <p className="text-body-md text-light-on-surface-variant">{st.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 9. SPECIAL GUIDE SECTION */}
      <section className="py-section bg-mint-tint border-y border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-headline text-headline-lg text-light-on-surface">
                {service.guideTitle}
              </h2>
              {service.guideSubtitle && (
                <p className="text-body-md text-light-on-surface-variant max-w-prose">
                  {service.guideSubtitle}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => onNavigate('contact', { loanType: loanTypeOption })}
              className="cursor-pointer self-start md:self-auto inline-flex items-center gap-gutter-xs font-label text-label-md text-light-primary hover:text-light-on-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm"
            >
              <span>Request personalised figures</span>
              <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            {service.guideCards.map((card) => (
              <article
                key={card.title}
                className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-sm"
              >
                <span className="material-symbols-outlined text-headline-md text-light-primary" aria-hidden="true">
                  {card.icon || 'check_circle'}
                </span>
                <h3 className="font-headline text-headline-sm text-light-on-surface">
                  {card.title}
                </h3>
                <p className="text-body-md text-light-on-surface-variant">{card.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 10. 4 FAQS */}
      <section className="py-section bg-light-background">
        <div className="max-w-4xl mx-auto px-gutter-xl flex flex-col gap-gutter-xl">
          <h2 className="font-headline text-headline-lg text-light-on-surface text-balance">
            {service.faqTitle}
          </h2>
          <div className="flex flex-col gap-gutter-md">
            {service.faqs.map((f, idx) => (
              <details
                key={f.q}
                open={idx === 0}
                className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg group transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                <summary className="flex items-center justify-between gap-gutter-md cursor-pointer list-none font-headline text-headline-sm text-light-on-surface">
                  <span>{f.q}</span>
                  <span
                    className="material-symbols-outlined text-title-lg text-light-primary group-open:rotate-180 transition-transform duration-state-change shrink-0"
                    aria-hidden="true"
                  >
                    expand_more
                  </span>
                </summary>
                <p className="mt-gutter-md text-body-md text-light-on-surface-variant">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 11. RELATED SERVICES */}
      <section className="py-section bg-light-surface-container-low border-t border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-xl flex flex-col gap-gutter-xl">
          <h2 className="font-headline text-headline-lg text-light-on-surface">Related services</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            {service.related.map((rel) => (
              <button
                key={rel.slug}
                type="button"
                onClick={() => onNavigate(rel.slug)}
                className="cursor-pointer text-left rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-md hover:border-light-primary hover:-translate-y-0.5 hover:shadow-md transition-all duration-200 h-full"
              >
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-headline text-headline-sm text-light-on-surface">
                    {rel.title}
                  </h3>
                  <p className="text-body-md text-light-on-surface-variant">{rel.body}</p>
                </div>
                <span className="inline-flex items-center gap-gutter-xs font-label text-label-md text-light-primary">
                  <span>Learn more</span>
                  <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                    arrow_forward
                  </span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 12. CALL TO ACTION */}
      <section className="py-section bg-light-background">
        <div className="max-w-7xl mx-auto px-gutter-xl">
          <div className="rounded-xl bg-mint-tint border border-light-outline-variant p-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-8 flex flex-col gap-gutter-md">
              <h2 className="font-headline text-headline-lg text-light-on-primary-container text-balance">
                {service.ctaTitle}
              </h2>
              <p className="text-body-lg text-light-on-primary-container max-w-prose">
                {service.ctaBody}
              </p>
              <div className="flex flex-wrap items-center gap-gutter-md">
                <button
                  type="button"
                  onClick={() => onNavigate('contact', { loanType: loanTypeOption })}
                  className="cursor-pointer inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-lg shadow-sm hover:-translate-y-0.5 hover:bg-brand-lime transition-all duration-state-change"
                >
                  <span>Get a Free Quote</span>
                </button>
                <a
                  href={SITE.phoneHref}
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded-full bg-light-surface-container-lowest text-light-primary border border-light-outline-variant font-label text-label-lg hover:bg-light-surface-container-low transition-colors duration-state-change tabular-nums"
                >
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    call
                  </span>
                  <span>{SITE.phoneDisplay}</span>
                </a>
              </div>
            </div>
            <div className="lg:col-span-4 flex justify-center">
              <SafeImage
                src={resolveAsset(service.ctaMascot.url)}
                alt={service.ctaMascot.alt}
                className="w-52 h-52 object-contain animate-mascot-float"
                fallbackLabel="Quokka Car Loans"
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
