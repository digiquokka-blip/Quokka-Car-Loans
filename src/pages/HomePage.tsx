import { useState } from 'react';
import {
  HOME_BLOG_HIGHLIGHTS,
  HOME_FAQS,
  HOW_IT_WORKS_STEPS,
  PATHWAYS,
} from '../data/content';
import { ASSETS, RouteId, SERVICE_NAV_ITEMS, SITE } from '../data/site';
import { SafeImage } from '../components/SafeImage';

interface HomePageProps {
  onNavigate: (route: RouteId, opts?: { loanType?: string; articleId?: string }) => void;
}

type GuideTopic = 'documents' | 'dealer-private' | 'loan-structure' | 'wa-tips';

export function HomePage({ onNavigate }: HomePageProps) {
  const [selectedPathwayId, setSelectedPathwayId] = useState<string>('dealer');
  const [activeStep, setActiveStep] = useState<number>(1);
  const [guideTopic, setGuideTopic] = useState<GuideTopic>('documents');
  const [heroTilt, setHeroTilt] = useState({ rx: 0, ry: 0, tz: 0, scale: 1, bx: 0, by: 0 });

  const pathway = PATHWAYS.find((p) => p.id === selectedPathwayId) ?? PATHWAYS[0];
  const stepInfo = HOW_IT_WORKS_STEPS.find((s) => s.step === activeStep) ?? HOW_IT_WORKS_STEPS[0];

  const scrollToQuickQuote = () => {
    const el = document.getElementById('quick-quote');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleHeroMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setHeroTilt({
      rx: -y * 10,
      ry: x * 14,
      tz: 24,
      scale: 1.02,
      bx: x,
      by: y,
    });
  };

  const handleHeroLeave = () => {
    setHeroTilt({ rx: 0, ry: 0, tz: 0, scale: 1, bx: 0, by: 0 });
  };

  return (
    <main id="top" className="flex-1">
      {/* 1. HERO SECTION */}
      <section className="bg-light-surface border-b border-light-outline-variant py-section">
        <div className="max-w-7xl mx-auto px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
            <div className="inline-flex items-center gap-gutter-sm self-start px-gutter-md py-1.5 rounded-full bg-lime-tint border border-light-outline-variant">
              <SafeImage
                src={ASSETS.qIcon}
                alt=""
                ariaHidden
                className="w-5 h-5 object-contain"
              />
              <span className="font-label text-label-md text-light-primary">
                West Perth &amp; Western Australia Car Finance
              </span>
            </div>

            <h1 className="font-display text-display-lg text-light-on-surface text-balance animate-fade-in-up">
              Your next car, one hop closer
            </h1>

            <p className="text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              Friendly, straightforward vehicle finance from our West Perth team. Compare tailored
              loan options for new cars, used cars, private sales, and leisure vehicles across
              Western Australia.
            </p>

            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
              <button
                type="button"
                onClick={scrollToQuickQuote}
                className="cursor-pointer inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-lg shadow-sm transition-all duration-state-change ease-state-change hover:-translate-y-0.5 hover:bg-brand-lime active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <span>Get a Free Quote</span>
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  arrow_forward
                </span>
              </button>

              <a
                href={SITE.phoneHref}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded-full bg-light-surface-container-lowest text-light-primary border border-light-outline-variant font-label text-label-lg transition-all duration-state-change ease-state-change hover:-translate-y-0.5 hover:bg-light-surface-container-low active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary tabular-nums"
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  call
                </span>
                <span>Call {SITE.phoneDisplay}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 flex justify-center">
            <div
              onMouseMove={handleHeroMove}
              onMouseLeave={handleHeroLeave}
              className="relative w-full max-w-xl py-gutter-lg flex items-center justify-center cursor-pointer"
              style={{ perspective: '1100px' }}
            >
              <div
                className="absolute w-80 h-80 sm:w-96 sm:h-96 rounded-full bg-lime-tint pointer-events-none"
                style={{ transform: 'translateZ(-30px)' }}
              />
              <div className="absolute bottom-6 w-4/5 h-8 rounded-full bg-light-surface-container-high opacity-80 blur-md pointer-events-none" />

              <div
                className="relative z-10 w-full flex justify-center transition-transform duration-state-change ease-state-change"
                style={{
                  transformStyle: 'preserve-3d',
                  transform: `rotateX(${heroTilt.rx}deg) rotateY(${heroTilt.ry}deg) translateZ(${heroTilt.tz}px) scale(${heroTilt.scale})`,
                }}
              >
                <SafeImage
                  src={ASSETS.mascotCar}
                  alt="Quokka Car Loans mascot leaning on a car and holding car keys"
                  className="w-full max-h-96 object-contain drop-shadow-xl select-none animate-mascot-float"
                  fallbackLabel="Quokka Car Loans"
                />
              </div>

              <div
                className="hidden sm:flex absolute top-6 right-2 z-20 items-center gap-gutter-xs px-gutter-md py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant shadow-md transition-transform duration-state-change ease-state-change pointer-events-none"
                style={{
                  transform: `translate3d(${heroTilt.bx * 18}px, ${heroTilt.by * 14}px, 40px)`,
                }}
              >
                <span className="material-symbols-outlined text-title-lg text-light-primary" aria-hidden="true">
                  key
                </span>
                <span className="font-label text-label-md text-light-on-surface">
                  8 Loan Options
                </span>
              </div>

              <div
                className="hidden sm:flex absolute bottom-10 left-0 z-20 items-center gap-gutter-xs px-gutter-md py-2 rounded-full bg-light-secondary-container border border-light-outline-variant shadow-md transition-transform duration-state-change ease-state-change pointer-events-none"
                style={{
                  transform: `translate3d(${heroTilt.bx * -14}px, ${heroTilt.by * -12}px, 36px)`,
                }}
              >
                <span
                  className="material-symbols-outlined text-title-lg text-light-on-secondary-container"
                  aria-hidden="true"
                >
                  location_on
                </span>
                <span className="font-label text-label-md text-light-on-secondary-container">
                  West Perth Local Team
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. VEHICLE & FINANCE PATHWAY SELECTOR */}
      <section id="quick-quote" className="py-section bg-light-background scroll-mt-20">
        <div className="max-w-7xl mx-auto px-gutter-xl">
          <article className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-xl shadow-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-4 flex flex-col items-center text-center gap-gutter-md bg-lime-tint rounded-lg p-gutter-lg border border-light-outline-variant">
              <SafeImage
                src={ASSETS.mascotKeys}
                alt="Quokka Car Loans mascot holding a car key"
                className="w-48 h-48 object-contain animate-mascot-float"
                fallbackLabel="Quokka Guide"
              />
              <header className="flex flex-col gap-gutter-xs">
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  Not sure where to start?
                </h2>
                <p className="text-body-md text-light-on-surface-variant">
                  Pick what you are looking to finance and see how our West Perth team helps you
                  compare your options.
                </p>
              </header>
            </div>

            <div className="lg:col-span-8 flex flex-col gap-gutter-lg">
              <div className="flex flex-col gap-gutter-sm">
                <span className="font-label text-label-md text-light-on-surface">
                  What are you planning to finance?
                </span>
                <div
                  className="flex flex-wrap gap-gutter-sm"
                  role="tablist"
                  aria-label="Vehicle finance pathways"
                >
                  {PATHWAYS.map((p) => {
                    const active = p.id === selectedPathwayId;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setSelectedPathwayId(p.id)}
                        className={`cursor-pointer inline-flex items-center gap-gutter-xs px-gutter-md py-2.5 rounded-full border font-label text-label-md transition-all duration-state-change hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary whitespace-nowrap shrink-0 ${
                          active
                            ? 'border-light-primary bg-light-primary text-light-on-primary shadow-sm hover:shadow-md'
                            : 'border-light-outline-variant bg-light-surface-container-low text-light-on-surface hover:border-light-primary hover:bg-lime-tint hover:shadow-sm'
                        }`}
                      >
                        <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                          {p.icon}
                        </span>
                        <span>{p.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div
                key={pathway.id}
                className="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md animate-panel-swap"
              >
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-light-primary uppercase tracking-wider">
                    {pathway.eyebrow}
                  </span>
                  <h3 className="font-headline text-headline-sm text-light-on-surface">
                    {pathway.title}
                  </h3>
                  <p className="text-body-md text-light-on-surface-variant">{pathway.body}</p>
                </div>

                <ul className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md pt-gutter-xs">
                  {pathway.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-gutter-xs text-body-sm text-light-on-surface">
                      <span
                        className="material-symbols-outlined text-light-primary text-title-lg shrink-0"
                        aria-hidden="true"
                      >
                        check_circle
                      </span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-gutter-xs">
                  <button
                    type="button"
                    onClick={() => onNavigate(pathway.targetRoute)}
                    className="cursor-pointer inline-flex items-center gap-gutter-xs font-label text-label-md text-light-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm"
                  >
                    <span>Explore {pathway.eyebrow} details</span>
                    <span className="material-symbols-outlined text-title-sm" aria-hidden="true">
                      arrow_forward
                    </span>
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-gutter-md">
                <p className="text-body-sm text-light-on-surface-variant">
                  Obligation-free chat with our West Perth team. Subject to lender assessment and
                  approval criteria.
                </p>
                <div className="flex flex-wrap items-center gap-gutter-sm">
                  <a
                    href={SITE.phoneHref}
                    className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-3 rounded-full border border-light-outline bg-light-surface-container-lowest text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-low transition-colors duration-state-change tabular-nums"
                  >
                    <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                      call
                    </span>
                    <span>{SITE.phoneDisplay}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => onNavigate('contact', { loanType: pathway.loanType })}
                    className="cursor-pointer inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-lg shadow-sm transition-all duration-state-change ease-state-change hover:-translate-y-0.5 hover:bg-brand-lime active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  >
                    <span>Get a Free Quote</span>
                    <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                      arrow_forward
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* 3. EIGHT SERVICE CARDS */}
      <section id="services" className="py-section bg-light-surface-container-low border-y border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm max-w-2xl">
              <h2 className="font-headline text-headline-lg text-light-on-surface text-balance">
                Car &amp; vehicle finance tailored to you
              </h2>
              <p className="text-body-lg text-light-on-surface-variant text-pretty">
                Whether you are buying from a WA dealership, a private seller, or upgrading your
                business fleet, we help you compare options clearly.
              </p>
            </div>
            <div className="hidden md:flex items-center gap-gutter-md bg-light-surface-container-lowest border border-light-outline-variant rounded-lg px-gutter-md py-2">
              <SafeImage
                src={ASSETS.mascotMotorbike}
                alt="Quokka Car Loans mascot on a motorbike"
                className="w-16 h-16 object-contain"
                fallbackIcon="two_wheeler"
              />
              <span className="text-body-sm text-light-on-surface-variant max-w-xs">
                Cars, utes, motorbikes, caravans &amp; leisure finance.
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            {SERVICE_NAV_ITEMS.map((svc) => (
              <button
                key={svc.slug}
                type="button"
                onClick={() => onNavigate(svc.slug)}
                className="cursor-pointer text-left h-full rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-light-primary hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
              >
                <div className="w-12 h-12 rounded-md bg-lime-tint border border-light-outline-variant flex items-center justify-center text-light-primary">
                  <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                    {svc.icon === 'time_to_leave'
                      ? 'car_rental'
                      : svc.icon === 'support_agent'
                      ? 'fact_check'
                      : svc.icon}
                  </span>
                </div>
                <header className="flex flex-col gap-gutter-xs">
                  <h3 className="font-headline text-headline-sm text-light-on-surface">
                    {svc.title}
                  </h3>
                  <p className="text-body-md text-light-on-surface-variant text-pretty">
                    {svc.homeDesc}
                  </p>
                </header>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 4. HOW IT WORKS */}
      <section className="py-section bg-light-background">
        <div className="max-w-7xl mx-auto px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <h2 className="font-headline text-headline-lg text-light-on-surface text-balance">
              How it works
            </h2>
            <p className="text-body-lg text-light-on-surface-variant text-pretty">
              Four clear steps from your first enquiry to collecting the keys. Select a step to see
              what happens next.
            </p>
          </div>

          <div className="flex flex-col gap-gutter-lg">
            <div className="w-full h-3 rounded-full bg-light-surface-container-high overflow-hidden">
              <div
                className="h-full rounded-full bg-brand-lime transition-transform duration-surface-enter origin-left"
                style={{ transform: `scaleX(${activeStep / 4})` }}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
              {HOW_IT_WORKS_STEPS.map((st) => {
                const isActive = st.step === activeStep;
                return (
                  <button
                    key={st.step}
                    type="button"
                    onClick={() => setActiveStep(st.step)}
                    aria-pressed={isActive}
                    className={`cursor-pointer text-left rounded-lg border p-gutter-lg flex flex-col gap-gutter-sm transition-all duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                      isActive
                        ? 'border-light-primary bg-lime-tint shadow-sm'
                        : 'border-light-outline-variant bg-light-surface-container-lowest hover:border-light-primary'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`px-3 py-1 rounded-full font-label text-label-sm ${
                          isActive
                            ? 'bg-light-primary text-light-on-primary'
                            : 'bg-light-surface-container text-light-on-surface'
                        }`}
                      >
                        {st.label}
                      </span>
                      <span className="material-symbols-outlined text-light-primary" aria-hidden="true">
                        {st.icon}
                      </span>
                    </div>
                    <h3 className="font-headline text-headline-sm text-light-on-surface">
                      {st.title}
                    </h3>
                    <p className="text-body-md text-light-on-surface-variant">{st.shortDesc}</p>
                  </button>
                );
              })}
            </div>

            <div
              key={stepInfo.step}
              className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center animate-panel-swap"
            >
              <div className="lg:col-span-7 flex flex-col gap-gutter-sm">
                <span className="self-start px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-md">
                  {stepInfo.detailBadge}
                </span>
                <h3 className="font-headline text-headline-md text-light-on-surface">
                  {stepInfo.detailTitle}
                </h3>
                <p className="text-body-lg text-light-on-surface-variant text-pretty">
                  {stepInfo.detailBody}
                </p>
              </div>
              <div className="lg:col-span-5 flex justify-center">
                <SafeImage
                  src={ASSETS.mascotDriving}
                  alt="Quokka Car Loans mascot driving a car"
                  className="w-full max-w-xs h-52 object-contain animate-mascot-float"
                  fallbackLabel="Drive Away"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CAR FINANCE ESSENTIALS */}
      <section id="finance-guide" className="py-section bg-lime-tint border-y border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <h2 className="font-headline text-headline-lg text-light-on-surface text-balance">
              What to know before you apply
            </h2>
            <p className="text-body-lg text-light-on-surface-variant text-pretty">
              Plain-English guidance for Western Australian drivers comparing car finance options,
              paperwork, and loan structures.
            </p>
          </div>

          <div className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-xl shadow-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
              <div className="flex flex-wrap gap-gutter-sm" role="tablist" aria-label="Car finance topics">
                {(
                  [
                    ['documents', 'Documents Checklist'],
                    ['dealer-private', 'Dealer vs Private Sale'],
                    ['loan-structure', 'Secured vs Unsecured'],
                    ['wa-tips', 'WA Buyer Checks'],
                  ] as [GuideTopic, string][]
                ).map(([id, label]) => {
                  const active = guideTopic === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setGuideTopic(id)}
                      className={`cursor-pointer px-gutter-md py-2.5 rounded-full font-label text-label-md transition-colors duration-state-change whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                        active
                          ? 'bg-light-primary text-light-on-primary'
                          : 'bg-light-surface-container-low text-light-on-surface border border-light-outline-variant hover:border-light-primary'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>

              {guideTopic === 'documents' && (
                <div className="flex flex-col gap-gutter-md animate-panel-swap">
                  <h3 className="font-headline text-headline-md text-light-on-surface">
                    Typical documents lenders ask for
                  </h3>
                  <p className="text-body-md text-light-on-surface-variant">
                    Having your paperwork ready helps your specialist compare eligible options
                    without unnecessary back-and-forth. Exact requirements depend on your employment
                    type and the lender.
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                    {[
                      ['badge', 'Photo ID', 'Current Australian driver licence or passport.'],
                      ['receipt_long', 'Proof of income', 'Recent payslips, or tax returns & BAS if self-employed.'],
                      ['account_balance_wallet', 'Living expenses', 'Overview of rent or mortgage and regular commitments.'],
                      ['directions_car', 'Vehicle details', 'Quote or listing if chosen (optional for pre-approval).'],
                    ].map(([icon, title, body]) => (
                      <li
                        key={title}
                        className="rounded-md bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex items-start gap-gutter-sm"
                      >
                        <span className="material-symbols-outlined text-light-primary shrink-0" aria-hidden="true">
                          {icon}
                        </span>
                        <div className="flex flex-col gap-gutter-xs">
                          <span className="font-label text-label-md text-light-on-surface">{title}</span>
                          <span className="text-body-sm text-light-on-surface-variant">{body}</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {guideTopic === 'dealer-private' && (
                <div className="flex flex-col gap-gutter-md animate-panel-swap">
                  <h3 className="font-headline text-headline-md text-light-on-surface">
                    Buying from a dealership vs a private seller
                  </h3>
                  <p className="text-body-md text-light-on-surface-variant">
                    Both pathways are straightforward when you know what checks are involved before
                    settlement.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                    <div className="rounded-md bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-xs">
                      <span className="font-title text-title-lg text-light-on-surface">
                        Dealership purchases
                      </span>
                      <p className="text-body-sm text-light-on-surface-variant">
                        Dealers supply a tax invoice and registration transfer paperwork directly,
                        and funds settle straight to the dealership.
                      </p>
                    </div>
                    <div className="rounded-md bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-xs">
                      <span className="font-title text-title-lg text-light-on-surface">
                        Private seller purchases
                      </span>
                      <p className="text-body-sm text-light-on-surface-variant">
                        We assist with seller ID verification, PPSR encumbrance checks, and
                        independent vehicle inspections before settlement.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {guideTopic === 'loan-structure' && (
                <div className="flex flex-col gap-gutter-md animate-panel-swap">
                  <h3 className="font-headline text-headline-md text-light-on-surface">
                    Understanding secured vs unsecured car loans
                  </h3>
                  <p className="text-body-md text-light-on-surface-variant">
                    Your vehicle&apos;s age, value, and how you plan to use it help determine which
                    loan structure fits best.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                    <div className="rounded-md bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-xs">
                      <span className="font-title text-title-lg text-light-on-surface">
                        Secured car loan
                      </span>
                      <p className="text-body-sm text-light-on-surface-variant">
                        Uses the vehicle as security for the loan. Commonly used for newer cars,
                        dealer purchases, and larger loan amounts.
                      </p>
                    </div>
                    <div className="rounded-md bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-xs">
                      <span className="font-title text-title-lg text-light-on-surface">
                        Unsecured personal loan
                      </span>
                      <p className="text-body-sm text-light-on-surface-variant">
                        No asset security required—often considered for older vehicles or smaller
                        budgets that fall outside secured criteria.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {guideTopic === 'wa-tips' && (
                <div className="flex flex-col gap-gutter-md animate-panel-swap">
                  <h3 className="font-headline text-headline-md text-light-on-surface">
                    Essential WA vehicle checks
                  </h3>
                  <p className="text-body-md text-light-on-surface-variant">
                    Before committing to any car in Western Australia, take a few minutes to verify
                    its history and running costs.
                  </p>
                  <ul className="flex flex-col gap-gutter-sm text-body-md text-light-on-surface-variant">
                    {[
                      'Run a PPSR certificate using the VIN to confirm there is no existing finance owing or written-off history.',
                      'Factor in WA Department of Transport vehicle licence transfer fees and stamp duty in your total budget.',
                      'Arrange comprehensive insurance quotes early, as secured loans require cover before settlement.',
                    ].map((tip) => (
                      <li key={tip} className="flex items-start gap-gutter-sm">
                        <span className="material-symbols-outlined text-light-primary shrink-0" aria-hidden="true">
                          check_circle
                        </span>
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="lg:col-span-5 rounded-lg bg-light-surface-container-low border border-light-outline-variant p-gutter-xl flex flex-col items-center text-center gap-gutter-md">
              <SafeImage
                src={ASSETS.mascotClipboard}
                alt="Quokka Car Loans mascot holding a clipboard"
                className="w-44 h-44 object-contain animate-mascot-float"
                fallbackLabel="Checklist Helper"
              />
              <h3 className="font-headline text-headline-sm text-light-on-surface">
                Need a hand sorting your options?
              </h3>
              <p className="text-body-md text-light-on-surface-variant">
                Our West Perth specialists can walk you through pre-approval, private sale checks,
                and loan terms in one quick call.
              </p>
              <div className="flex flex-wrap justify-center gap-gutter-sm pt-gutter-xs">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="cursor-pointer inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-lg shadow-sm transition-all duration-state-change hover:-translate-y-0.5 hover:bg-brand-lime"
                >
                  <span>Get a Free Quote</span>
                </button>
                <a
                  href={SITE.phoneHref}
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-3 rounded-full bg-light-surface-container-lowest text-light-primary border border-light-outline-variant font-label text-label-lg hover:bg-light-surface-container transition-colors duration-state-change tabular-nums"
                >
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    call
                  </span>
                  <span>{SITE.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6A. WHY CHOOSE US */}
      <section id="why-choose-us" className="py-section bg-light-background">
        <div className="max-w-7xl mx-auto px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <h2 className="font-headline text-headline-lg text-light-on-surface text-balance">
              Why choose Quokka Car Loans
            </h2>
            <p className="text-body-lg text-light-on-surface-variant text-pretty">
              Local knowledge from our West Perth office, paired with clear communication from your
              first question to settlement.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            {[
              [
                'location_on',
                'Based in West Perth',
                'Speak directly with a local WA team at Level 2, 25 Richardson St, West Perth—or over the phone wherever you are in Western Australia.',
              ],
              [
                'balance',
                'Clear, honest comparisons',
                'We explain loan terms, fees, and balloon options in plain Australian English so you can choose what fits your budget.',
              ],
              [
                'support_agent',
                'Personalised support',
                'From dealer purchases to private sales and leisure vehicles, one dedicated specialist helps coordinate your paperwork.',
              ],
            ].map(([icon, title, body]) => (
              <article
                key={title}
                className="h-full rounded-lg bg-light-surface-container-low border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="w-12 h-12 rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex items-center justify-center text-light-primary">
                  <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                    {icon}
                  </span>
                </div>
                <h3 className="font-headline text-headline-sm text-light-on-surface">{title}</h3>
                <p className="text-body-md text-light-on-surface-variant">{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6B. THREE LATEST BLOG CARDS */}
      <section id="blog" className="py-section bg-light-surface-container-low border-y border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-sm max-w-2xl">
              <h2 className="font-headline text-headline-lg text-light-on-surface text-balance">
                Latest from our blog
              </h2>
              <p className="text-body-lg text-light-on-surface-variant text-pretty">
                Practical car-buying and finance guides for Western Australian drivers.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('blog')}
              className="cursor-pointer self-start md:self-auto inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm"
            >
              <span>View all articles</span>
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            {HOME_BLOG_HIGHLIGHTS.map((post) => (
              <article
                key={post.title}
                className="h-full rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-md shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="flex flex-col gap-gutter-md">
                  <div
                    className={`rounded-md ${post.tint} border border-light-outline-variant px-gutter-md py-8 flex items-center justify-center`}
                  >
                    <span
                      className="material-symbols-outlined text-display-lg text-light-primary"
                      aria-hidden="true"
                    >
                      {post.icon}
                    </span>
                  </div>
                  <header className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm text-light-secondary">{post.meta}</span>
                    <h3 className="font-headline text-headline-sm text-light-on-surface">
                      {post.title}
                    </h3>
                  </header>
                  <p className="text-body-md text-light-on-surface-variant">{post.excerpt}</p>
                </div>
                <footer className="pt-gutter-sm">
                  <button
                    type="button"
                    onClick={() => onNavigate('blog-article', { articleId: post.articleId })}
                    className="cursor-pointer inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm"
                  >
                    <span>Read article</span>
                    <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                      arrow_forward
                    </span>
                  </button>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6C. FIVE-QUESTION FAQ ACCORDION */}
      <section id="faq" className="py-section bg-light-background">
        <div className="max-w-4xl mx-auto px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm text-center items-center">
            <h2 className="font-headline text-headline-lg text-light-on-surface text-balance">
              Frequently asked questions
            </h2>
            <p className="text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              Answers to common questions about getting a car loan in Perth and across Western
              Australia.
            </p>
          </div>

          <div className="flex flex-col gap-gutter-md">
            {HOME_FAQS.map((item, idx) => (
              <details
                key={item.q}
                name="home-faq-group"
                open={idx === 0}
                className="group rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                <summary className="flex items-center justify-between gap-gutter-md cursor-pointer list-none font-title text-title-lg text-light-on-surface">
                  <span>{item.q}</span>
                  <span
                    className="material-symbols-outlined text-light-primary transition-transform duration-state-change group-open:rotate-180 shrink-0"
                    aria-hidden="true"
                  >
                    expand_more
                  </span>
                </summary>
                <div className="pt-gutter-md text-body-md text-light-on-surface-variant">
                  <p>{item.a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 6D. CLOSING CTA BANNER */}
      <section className="py-section bg-light-surface border-t border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-xl">
          <div className="rounded-xl bg-mint-tint border border-light-outline-variant p-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-8 flex flex-col gap-gutter-md">
              <h2 className="font-headline text-headline-lg text-light-on-primary-container text-balance">
                Ready to take the next hop?
              </h2>
              <p className="text-body-lg text-light-on-primary-container max-w-prose text-pretty">
                Chat with our West Perth car finance team or request a free, obligation-free quote
                online today.
              </p>
              <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="cursor-pointer inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-lg shadow-sm transition-all duration-state-change ease-state-change hover:-translate-y-0.5 hover:bg-brand-lime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                >
                  <span>Get a Free Quote</span>
                </button>
                <a
                  href={SITE.phoneHref}
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded-full bg-light-surface-container-lowest text-light-primary border border-light-outline-variant font-label text-label-lg hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change tabular-nums"
                >
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    call
                  </span>
                  <span>Call {SITE.phoneDisplay}</span>
                </a>
              </div>
            </div>
            <div className="lg:col-span-4 flex justify-center">
              <SafeImage
                src={ASSETS.mascotKeys}
                alt="Quokka Car Loans mascot giving a thumbs up with car keys"
                className="w-56 h-56 object-contain animate-mascot-float"
                fallbackLabel="Quokka Car Loans"
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
