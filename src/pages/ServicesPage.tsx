import { useState } from 'react';
import { ASSETS, RouteId, SERVICE_NAV_ITEMS } from '../data/site';
import { SafeImage } from '../components/SafeImage';

interface ServicesPageProps {
  onNavigate: (route: RouteId, opts?: { loanType?: string }) => void;
}

const SERVICE_CARDS = [
  {
    slug: 'new-car-loans' as RouteId,
    bg: 'bg-lime-tint',
    icon: 'directions_car',
    title: 'New Car Loans',
    body: 'Secured finance for brand-new cars and SUVs purchased through Perth and WA dealerships.',
  },
  {
    slug: 'used-car-loans' as RouteId,
    bg: 'bg-mint-tint',
    icon: 'car_rental',
    title: 'Used Car Loans',
    body: 'Practical loan structures for pre-owned cars, 4WDs, and utes from licensed WA dealers.',
  },
  {
    slug: 'private-sale-loans' as RouteId,
    bg: 'bg-lime-tint',
    icon: 'handshake',
    title: 'Private Sale Loans',
    body: 'Guided support with PPSR checks, inspections, and direct payout when buying privately.',
  },
  {
    slug: 'refinancing' as RouteId,
    bg: 'bg-mint-tint',
    icon: 'sync_alt',
    title: 'Refinancing',
    body: 'Review your current car loan to see if a different term or structure suits your budget better.',
  },
  {
    slug: 'bad-credit-car-loans' as RouteId,
    bg: 'bg-mint-tint',
    icon: 'favorite',
    title: 'Bad Credit Car Loans',
    body: 'Respectful assessment for past credit bumps, subject to responsible lending criteria.',
  },
  {
    slug: 'business-vehicle-finance' as RouteId,
    bg: 'bg-lime-tint',
    icon: 'local_shipping',
    title: 'Business Vehicle Finance',
    body: 'Chattel mortgage and commercial vehicle finance for WA sole traders, tradies, and companies.',
  },
  {
    slug: 'novated-leasing' as RouteId,
    bg: 'bg-mint-tint',
    icon: 'badge',
    title: 'Novated Leasing',
    body: 'Salary-packaged vehicle arrangements coordinated cleanly between you and your employer.',
  },
  {
    slug: 'caravan-motorbike-leisure-loans' as RouteId,
    bg: 'bg-lime-tint',
    icon: 'two_wheeler',
    title: 'Caravan, Motorbike & Leisure Loans',
    body: 'Finance for caravans, camper trailers, motorbikes, and boats built for WA weekends.',
  },
];

const COMPARISON_ROWS: { slug: RouteId; service: string; suits: string; security: string; balloon: string }[] = [
  {
    slug: 'new-car-loans',
    service: 'New Car Loans',
    suits: 'Buyers purchasing a brand-new car or SUV from a dealership',
    security: 'Secured by vehicle',
    balloon: 'Available (lender criteria)',
  },
  {
    slug: 'used-car-loans',
    service: 'Used Car Loans',
    suits: 'Buyers choosing a pre-owned car, 4WD, or ute from a dealer',
    security: 'Secured or unsecured (age dependent)',
    balloon: 'Available on eligible vehicles',
  },
  {
    slug: 'private-sale-loans',
    service: 'Private Sale Loans',
    suits: 'Buyers purchasing directly from a private seller in WA',
    security: 'Secured (subject to inspection & PPSR)',
    balloon: 'Available on eligible vehicles',
  },
  {
    slug: 'refinancing',
    service: 'Refinancing',
    suits: 'Drivers with an existing car loan looking to restructure',
    security: 'Secured by existing vehicle',
    balloon: 'Depends on vehicle age & lender',
  },
  {
    slug: 'bad-credit-car-loans',
    service: 'Bad Credit Car Loans',
    suits: 'Applicants with past credit defaults or irregular history',
    security: 'Secured by vehicle',
    balloon: 'Limited (lender dependent)',
  },
  {
    slug: 'business-vehicle-finance',
    service: 'Business Vehicle Finance',
    suits: 'Sole traders, ABN holders, and companies',
    security: 'Secured (Chattel Mortgage / Commercial)',
    balloon: 'Commonly available',
  },
  {
    slug: 'novated-leasing',
    service: 'Novated Leasing',
    suits: 'PAYG employees whose employer supports salary packaging',
    security: 'Lease over vehicle',
    balloon: 'Residual value applies',
  },
  {
    slug: 'caravan-motorbike-leisure-loans',
    service: 'Caravan, Motorbike & Leisure',
    suits: 'Tourers, riders, and boat buyers across WA',
    security: 'Secured by asset',
    balloon: 'Available on selected assets',
  },
];

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  const [use, setUse] = useState<'personal' | 'business' | 'salary'>('personal');
  const [source, setSource] = useState<'dealer-new' | 'dealer-used' | 'private' | 'refinance' | 'leisure'>('dealer-new');
  const [credit, setCredit] = useState<'clear' | 'bumps'>('clear');

  let recTitle = 'New Car Loan';
  let recBody =
    'A secured New Car Loan is typically used for brand-new vehicles bought from a licensed WA dealership, with options for fixed terms or a balloon residual.';
  let recSlug: RouteId = 'new-car-loans';

  if (credit === 'bumps') {
    recTitle = 'Bad Credit Car Loan';
    recBody =
      'Our specialists can review your current income and recent conduct respectfully to explore lenders that consider past credit bumps, subject to responsible lending criteria.';
    recSlug = 'bad-credit-car-loans';
  } else if (use === 'salary') {
    recTitle = 'Novated Leasing';
    recBody =
      'If your employer supports salary packaging, a novated lease lets you bundle vehicle finance and running costs through pre-tax and post-tax payroll deductions.';
    recSlug = 'novated-leasing';
  } else if (use === 'business') {
    recTitle = 'Business Vehicle Finance';
    recBody =
      'For ABN holders, sole traders, and companies, a chattel mortgage or commercial vehicle loan can be structured around business cash flow and residual preferences.';
    recSlug = 'business-vehicle-finance';
  } else if (source === 'refinance') {
    recTitle = 'Car Loan Refinancing';
    recBody =
      'If you already have a car loan, refinancing lets you review your remaining term, balloon structure, and payout figure against current options.';
    recSlug = 'refinancing';
  } else if (source === 'private') {
    recTitle = 'Private Sale Car Loan';
    recBody =
      'Buying from a private seller? We help coordinate PPSR checks, vehicle inspections, and direct settlement with the seller or their existing financier.';
    recSlug = 'private-sale-loans';
  } else if (source === 'leisure') {
    recTitle = 'Caravan, Motorbike & Leisure Loan';
    recBody =
      'Tailored secured finance for touring caravans, camper trailers, road or dirt bikes, and boats purchased from WA dealers or private sellers.';
    recSlug = 'caravan-motorbike-leisure-loans';
  } else if (source === 'dealer-used') {
    recTitle = 'Used Car Loan';
    recBody =
      'Practical secured or unsecured finance for pre-owned cars, 4WDs, and utes from licensed Western Australian dealerships.';
    recSlug = 'used-car-loans';
  }

  const matchedLoanType =
    SERVICE_NAV_ITEMS.find((i) => i.slug === recSlug)?.loanOptionLabel ?? 'New Car Loan';

  return (
    <main id="top" className="flex-1">
      {/* 1. SERVICES HERO */}
      <section className="bg-light-surface border-b border-light-outline-variant py-section">
        <div className="max-w-7xl mx-auto px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <div className="inline-flex items-center gap-gutter-sm self-start px-gutter-md py-1.5 rounded-full bg-lime-tint border border-light-outline-variant">
              <SafeImage src={ASSETS.qIcon} alt="" ariaHidden className="w-5 h-5 object-contain" />
              <span className="font-label text-label-md text-light-primary">
                8 Vehicle Finance Options
              </span>
            </div>
            <h1 className="font-display text-display-lg text-light-on-surface text-balance animate-fade-in-up">
              Car &amp; vehicle finance options
            </h1>
            <p className="text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              Compare all eight finance services we arrange from our West Perth office, or answer
              three quick questions below to see which structure may suit your situation.
            </p>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <div className="rounded-xl bg-lime-tint border border-light-outline-variant p-gutter-lg flex items-center gap-gutter-md">
              <SafeImage
                src={ASSETS.mascotMotorbike}
                alt="Quokka Car Loans mascot on a motorbike"
                className="w-36 h-36 object-contain shrink-0 animate-mascot-float"
                fallbackIcon="two_wheeler"
              />
              <div className="flex flex-col gap-gutter-xs">
                <p className="font-headline text-headline-sm text-light-on-surface">
                  Cars, utes, bikes &amp; caravans
                </p>
                <p className="text-body-sm text-light-on-surface-variant text-pretty">
                  Dealership, private sale, ABN, and refinancing pathways across Western Australia.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ALL EIGHT SERVICE CARDS */}
      <section id="all-services" className="py-section bg-light-background">
        <div className="max-w-7xl mx-auto px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <h2 className="font-headline text-headline-lg text-light-on-surface text-balance">
              Explore our eight finance services
            </h2>
            <p className="text-body-lg text-light-on-surface-variant text-pretty">
              Every loan is tailored to the vehicle you are buying and your personal or business
              circumstances.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            {SERVICE_CARDS.map((card) => (
              <article
                key={card.slug}
                className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-md hover:border-light-primary hover:-translate-y-0.5 hover:shadow-md transition-all duration-200 h-full"
              >
                <div className="flex flex-col gap-gutter-sm">
                  <div
                    className={`w-11 h-11 rounded-md ${card.bg} border border-light-outline-variant flex items-center justify-center text-light-primary`}
                  >
                    <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                      {card.icon}
                    </span>
                  </div>
                  <h3 className="font-headline text-headline-sm text-light-on-surface">
                    {card.title}
                  </h3>
                  <p className="text-body-md text-light-on-surface-variant text-pretty">
                    {card.body}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate(card.slug)}
                  className="cursor-pointer self-start inline-flex items-center gap-gutter-xs font-label text-label-md text-light-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm"
                >
                  <span>Learn more</span>
                  <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. WHICH LOAN SUITS ME? (3-QUESTION SELECTOR) */}
      <section id="loan-selector" className="py-section bg-lime-tint border-y border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-xl">
          <div className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-xl shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-headline text-headline-lg text-light-on-surface text-balance">
                  Which loan suits me?
                </h2>
                <p className="text-body-md text-light-on-surface-variant text-pretty">
                  Answer three quick questions to see a suggested starting point to discuss with our
                  West Perth team.
                </p>
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-on-surface">
                  1. Who will mainly use the vehicle?
                </span>
                <div className="flex flex-wrap gap-gutter-sm">
                  {(
                    [
                      ['personal', 'Personal or family'],
                      ['business', 'Business / ABN'],
                      ['salary', 'Salary packaging'],
                    ] as const
                  ).map(([val, label]) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setUse(val)}
                      className={`cursor-pointer px-gutter-md py-2 rounded-full border font-label text-label-md transition-colors duration-state-change whitespace-nowrap shrink-0 ${
                        use === val
                          ? 'border-light-primary bg-light-primary text-light-on-primary'
                          : 'border-light-outline-variant bg-light-surface-container-low text-light-on-surface hover:border-light-primary'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-on-surface">
                  2. Where are you buying from (or refinancing)?
                </span>
                <div className="flex flex-wrap gap-gutter-sm">
                  {(
                    [
                      ['dealer-new', 'Dealer (new)'],
                      ['dealer-used', 'Dealer (used)'],
                      ['private', 'Private seller'],
                      ['refinance', 'Existing loan'],
                      ['leisure', 'Caravan / motorbike'],
                    ] as const
                  ).map(([val, label]) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setSource(val)}
                      className={`cursor-pointer px-gutter-md py-2 rounded-full border font-label text-label-md transition-colors duration-state-change whitespace-nowrap shrink-0 ${
                        source === val
                          ? 'border-light-primary bg-light-primary text-light-on-primary'
                          : 'border-light-outline-variant bg-light-surface-container-low text-light-on-surface hover:border-light-primary'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-on-surface">
                  3. How would you describe your credit history?
                </span>
                <div className="flex flex-wrap gap-gutter-sm">
                  {(
                    [
                      ['clear', 'Clear credit history'],
                      ['bumps', 'Past credit bumps'],
                    ] as const
                  ).map(([val, label]) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setCredit(val)}
                      className={`cursor-pointer px-gutter-md py-2 rounded-full border font-label text-label-md transition-colors duration-state-change whitespace-nowrap shrink-0 ${
                        credit === val
                          ? 'border-light-primary bg-light-primary text-light-on-primary'
                          : 'border-light-outline-variant bg-light-surface-container-low text-light-on-surface hover:border-light-primary'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div
              key={recSlug}
              className="lg:col-span-5 rounded-lg bg-mint-tint border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md animate-panel-swap"
            >
              <div className="flex items-center gap-gutter-sm">
                <SafeImage
                  src={ASSETS.mascotKeys}
                  alt="Quokka Car Loans mascot"
                  className="w-16 h-16 object-contain shrink-0"
                />
                <div className="flex flex-col">
                  <span className="font-label text-label-sm text-light-primary uppercase tracking-wider">
                    Suggested Starting Point
                  </span>
                  <h3 className="font-headline text-headline-sm text-light-on-primary-container">
                    {recTitle}
                  </h3>
                </div>
              </div>
              <p className="text-body-md text-light-on-primary-container text-pretty">{recBody}</p>
              <p className="text-body-sm text-light-on-surface-variant">
                General guidance only—subject to individual assessment and lender criteria.
              </p>
              <div className="flex flex-wrap items-center gap-gutter-sm">
                <button
                  type="button"
                  onClick={() => onNavigate('contact', { loanType: matchedLoanType })}
                  className="cursor-pointer inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-lg shadow-sm hover:bg-brand-lime transition-colors duration-state-change"
                >
                  <span>Discuss this option</span>
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate(recSlug)}
                  className="cursor-pointer font-label text-label-md text-light-primary hover:underline px-2 py-2"
                >
                  View guide
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. COMPARISON TABLE */}
      <section className="py-section bg-light-background">
        <div className="max-w-7xl mx-auto px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <h2 className="font-headline text-headline-lg text-light-on-surface text-balance">
              Compare loan structures at a glance
            </h2>
            <p className="text-body-lg text-light-on-surface-variant text-pretty">
              See who each option typically suits, whether the vehicle is used as security, and
              whether a balloon (residual) option is available.
            </p>
          </div>

          <div className="rounded-xl border border-light-outline-variant bg-light-surface-container-lowest overflow-x-auto shadow-sm">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="bg-light-surface-container-low border-b border-light-outline-variant">
                  <th className="px-gutter-lg py-gutter-md font-headline text-headline-sm text-light-on-surface">
                    Service
                  </th>
                  <th className="px-gutter-lg py-gutter-md font-headline text-headline-sm text-light-on-surface">
                    Who it suits
                  </th>
                  <th className="px-gutter-lg py-gutter-md font-headline text-headline-sm text-light-on-surface">
                    Security
                  </th>
                  <th className="px-gutter-lg py-gutter-md font-headline text-headline-sm text-light-on-surface">
                    Balloon option
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant text-body-md text-light-on-surface-variant">
                {COMPARISON_ROWS.map((row, i) => (
                  <tr key={row.slug} className={i % 2 === 1 ? 'bg-light-surface' : ''}>
                    <td className="px-gutter-lg py-gutter-md font-title text-title-lg text-light-on-surface">
                      <button
                        type="button"
                        onClick={() => onNavigate(row.slug)}
                        className="cursor-pointer hover:text-light-primary hover:underline text-left"
                      >
                        {row.service}
                      </button>
                    </td>
                    <td className="px-gutter-lg py-gutter-md">{row.suits}</td>
                    <td className="px-gutter-lg py-gutter-md">{row.security}</td>
                    <td className="px-gutter-lg py-gutter-md">{row.balloon}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </main>
  );
}
