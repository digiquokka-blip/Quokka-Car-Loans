import { useMemo, useState } from 'react';
import { FAQ_ITEMS, FaqCategory } from '../data/content';
import { ASSETS, RouteId, SITE } from '../data/site';
import { SafeImage } from '../components/SafeImage';

interface FaqPageProps {
  onNavigate: (route: RouteId) => void;
}

const FAQ_TABS: { id: FaqCategory; label: string }[] = [
  { id: 'all', label: 'All Questions' },
  { id: 'applying', label: 'Applying' },
  { id: 'eligibility', label: 'Eligibility' },
  { id: 'repayments', label: 'Repayments' },
  { id: 'bad-credit', label: 'Bad Credit' },
  { id: 'business', label: 'Business' },
  { id: 'refinancing', label: 'Refinancing' },
];

export function FaqPage({ onNavigate }: FaqPageProps) {
  const [activeCat, setActiveCat] = useState<FaqCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredFaqs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return FAQ_ITEMS.filter((item) => {
      const matchCat = activeCat === 'all' || item.cats.includes(activeCat);
      const matchQuery =
        !q || item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [activeCat, searchQuery]);

  return (
    <main id="top" className="flex-1">
      {/* 1. FAQ HERO & SEARCH BAR */}
      <section className="bg-light-surface border-b border-light-outline-variant py-section">
        <div className="max-w-4xl mx-auto px-gutter-xl flex flex-col items-center text-center gap-gutter-lg">
          <div className="inline-flex items-center gap-gutter-sm px-gutter-md py-1.5 rounded-full bg-lime-tint border border-light-outline-variant">
            <SafeImage src={ASSETS.qIcon} alt="" ariaHidden className="w-5 h-5 object-contain" />
            <span className="font-label text-label-md text-light-primary">Help &amp; Guidance</span>
          </div>

          <h1 className="font-display text-display-lg text-light-on-surface text-balance">
            Frequently asked questions
          </h1>

          <p className="text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
            Search common questions about applying for a car loan, eligibility, repayments, and
            refinancing in Western Australia.
          </p>

          {/* Search Bar */}
          <div className="w-full max-w-2xl relative">
            <label htmlFor="faq-search" className="sr-only">
              Search frequently asked questions
            </label>
            <span
              className="material-symbols-outlined text-title-lg text-light-on-surface-variant absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            >
              search
            </span>
            <input
              id="faq-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search questions (e.g. documents, balloon, private sale, FIFO)..."
              className="w-full pl-12 pr-gutter-lg py-3.5 rounded-full bg-light-surface-container-lowest border border-light-outline text-light-on-surface text-body-md focus:border-light-primary focus:ring-2 focus:ring-light-primary-container focus:outline-none shadow-sm"
            />
          </div>
        </div>
      </section>

      {/* 2. CATEGORY TABS & ACCORDIONS */}
      <section className="py-section bg-light-background">
        <div className="max-w-4xl mx-auto px-gutter-xl flex flex-col gap-gutter-xl">
          {/* Category Tabs */}
          <div
            className="flex flex-wrap items-center justify-center gap-gutter-sm"
            role="tablist"
            aria-label="FAQ categories"
          >
            {FAQ_TABS.map((tab) => {
              const isSelected = activeCat === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCat(tab.id)}
                  className={`cursor-pointer px-gutter-md py-2 rounded-full font-label text-label-md transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                    isSelected
                      ? 'bg-light-primary text-light-on-primary'
                      : 'bg-light-surface-container-low border border-light-outline-variant text-light-on-surface hover:border-light-primary'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Accordions List */}
          {filteredFaqs.length > 0 ? (
            <div className="flex flex-col gap-gutter-md">
              {filteredFaqs.map((item, idx) => (
                <details
                  key={item.q}
                  open={idx === 0 && activeCat === 'all' && !searchQuery.trim()}
                  className="group rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg hover:border-light-primary transition-colors duration-state-change"
                >
                  <summary className="flex items-center justify-between gap-gutter-md cursor-pointer list-none font-headline text-headline-sm text-light-on-surface">
                    <span>{item.q}</span>
                    <span
                      className="material-symbols-outlined text-title-lg text-light-primary shrink-0 group-open:rotate-180 transition-transform duration-state-change"
                      aria-hidden="true"
                    >
                      expand_more
                    </span>
                  </summary>
                  <p className="mt-gutter-md text-body-md text-light-on-surface-variant text-pretty">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          ) : (
            <div className="rounded-xl bg-lime-tint border border-light-outline-variant p-gutter-xl flex flex-col sm:flex-row items-center gap-gutter-lg text-center sm:text-left">
              <SafeImage
                src={ASSETS.mascotClipboard}
                alt="Quokka Car Loans mascot holding a checklist"
                className="w-32 h-32 object-contain shrink-0"
              />
              <div className="flex flex-col gap-gutter-sm">
                <h2 className="font-headline text-headline-sm text-light-on-surface">
                  No matching questions found
                </h2>
                <p className="text-body-md text-light-on-surface-variant">
                  Try another search term or call our West Perth team on {SITE.phoneDisplay} for a
                  plain-English answer.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveCat('all');
                    setSearchQuery('');
                  }}
                  className="cursor-pointer self-center sm:self-start px-gutter-lg py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-md text-light-primary hover:bg-light-background"
                >
                  Clear filters
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 3. STILL HAVE QUESTIONS CTA */}
      <section className="py-section bg-light-surface-container-low border-t border-light-outline-variant">
        <div className="max-w-4xl mx-auto px-gutter-xl flex flex-col sm:flex-row items-center justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Still have a question?
            </h2>
            <p className="text-body-md text-light-on-surface-variant">
              Speak directly with our West Perth office or send an enquiry online.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-gutter-sm shrink-0">
            <a
              href={SITE.phoneHref}
              className="inline-flex items-center gap-gutter-xs px-gutter-lg py-3 rounded-full bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-lg text-light-primary hover:bg-light-background transition-colors duration-state-change tabular-nums"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                call
              </span>
              <span>{SITE.phoneDisplay}</span>
            </a>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="cursor-pointer inline-flex items-center gap-gutter-xs px-gutter-xl py-3 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-lg hover:bg-brand-lime transition-colors duration-state-change"
            >
              <span>Contact Us</span>
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
