import { FormEvent, useMemo, useState } from 'react';
import { BLOG_ARTICLES, BlogArticle } from '../data/content';
import { ASSETS, RouteId } from '../data/site';
import { SafeImage } from '../components/SafeImage';

interface BlogPageProps {
  onNavigate: (route: RouteId, opts?: { articleId?: string }) => void;
}

type CategoryFilter = 'All' | BlogArticle['category'];
type PageFilter = 'all' | '1' | '2';

const CATEGORIES: CategoryFilter[] = [
  'All',
  'Car Buying',
  'Finance Tips',
  'Business',
  'WA Lifestyle',
];

const NEWSLETTER_KEY = 'quokka_newsletter_subscribed_email';

export function BlogPage({ onNavigate }: BlogPageProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('All');
  const [activePage, setActivePage] = useState<PageFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(() => {
    try {
      return window.localStorage.getItem(NEWSLETTER_KEY);
    } catch {
      return null;
    }
  });

  const featuredArticle = useMemo(
    () => BLOG_ARTICLES.find((a) => a.featured) ?? BLOG_ARTICLES[0],
    [],
  );

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BLOG_ARTICLES.filter((article) => {
      const matchCat = activeCategory === 'All' || article.category === activeCategory;
      const matchPage = activePage === 'all' || String(article.page) === activePage;
      const haystack = `${article.title} ${article.excerpt} ${article.category}`.toLowerCase();
      const matchQuery = !q || haystack.includes(q);
      return matchCat && matchPage && matchQuery;
    });
  }, [activeCategory, activePage, searchQuery]);

  const handleNewsletterSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = email.trim();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
    if (!valid) {
      setEmailError('Please enter a valid email address.');
      return;
    }
    setEmailError('');
    setSubscribedEmail(trimmed);
    try {
      window.localStorage.setItem(NEWSLETTER_KEY, trimmed);
    } catch {
      // ignore storage errors in restricted iframes
    }
  };

  const resetFilters = () => {
    setActiveCategory('All');
    setActivePage('all');
    setSearchQuery('');
  };

  return (
    <main id="top" className="flex-1">
      {/* HERO */}
      <section className="bg-light-surface border-b border-light-outline-variant py-section">
        <div className="max-w-7xl mx-auto px-gutter-xl flex flex-col gap-gutter-md">
          <div className="inline-flex items-center gap-gutter-sm self-start px-gutter-md py-1.5 rounded-full bg-lime-tint border border-light-outline-variant">
            <SafeImage src={ASSETS.qIcon} alt="" ariaHidden className="w-5 h-5 object-contain" />
            <span className="font-label text-label-md text-light-primary">
              WA Car Finance Journal
            </span>
          </div>
          <h1 className="font-display text-display-lg text-light-on-surface text-balance">
            Guides &amp; plain-English car finance tips
          </h1>
          <p className="text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
            Practical articles for Western Australian drivers—covering new and used loans, balloon
            payments, private sales, and FIFO finance.
          </p>
        </div>
      </section>

      {/* FEATURED ARTICLE */}
      <section className="py-section bg-light-background border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-xl">
          <article className="rounded-xl bg-mint-tint border border-light-outline-variant overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-6 min-h-64">
              <SafeImage
                src={featuredArticle.imageUrl ?? ASSETS.blogWaCarBuying}
                alt={featuredArticle.imageAlt ?? featuredArticle.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-6 p-gutter-xl flex flex-col justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-md">
                <div className="flex flex-wrap items-center gap-gutter-sm">
                  <span className="px-gutter-sm py-1 rounded-full bg-lime-tint border border-light-outline-variant font-label text-label-sm text-light-primary">
                    Featured • {featuredArticle.category}
                  </span>
                  <span className="text-body-sm text-light-on-primary-container">
                    {featuredArticle.readTime}
                  </span>
                </div>
                <h2 className="font-headline text-headline-lg text-light-on-primary-container text-balance">
                  {featuredArticle.title}
                </h2>
                <p className="text-body-md text-light-on-primary-container text-pretty">
                  {featuredArticle.excerpt}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('blog-article', { articleId: featuredArticle.id })}
                className="cursor-pointer inline-flex items-center gap-gutter-sm self-start px-gutter-lg py-3 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-lg hover:bg-brand-lime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change"
              >
                <span>Read article</span>
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </article>
        </div>
      </section>

      {/* SEARCH, CATEGORY FILTERS, ARTICLE CARDS & PAGINATION */}
      <section className="py-section bg-light-surface-container-low">
        <div className="max-w-7xl mx-auto px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-lg">
            {/* Category Filter Tabs */}
            <div
              className="flex flex-wrap items-center gap-gutter-sm"
              role="tablist"
              aria-label="Article categories"
            >
              {CATEGORIES.map((category) => {
                const isSelected = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => {
                      setActiveCategory(category);
                      setActivePage('all');
                    }}
                    className={`cursor-pointer px-gutter-md py-2 rounded-full font-label text-label-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change ${
                      isSelected
                        ? 'bg-light-primary text-light-on-primary'
                        : 'bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:bg-lime-tint'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {/* Search Bar */}
            <label className="relative w-full lg:w-80">
              <span className="sr-only">Search articles</span>
              <span
                className="material-symbols-outlined text-title-lg text-light-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              >
                search
              </span>
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setActivePage('all');
                }}
                placeholder="Search articles..."
                className="w-full pl-10 pr-gutter-md py-2.5 rounded-full bg-light-surface-container-lowest border border-light-outline text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
              />
            </label>
          </div>

          {/* Article Grid */}
          {filteredArticles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
              {filteredArticles.map((article) => {
                const badgeTint =
                  article.category === 'Finance Tips' || article.category === 'Business'
                    ? 'bg-mint-tint'
                    : 'bg-lime-tint';
                return (
                  <article
                    key={article.id}
                    className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-md hover:border-light-primary transition-colors duration-state-change h-full"
                  >
                    <div className="flex flex-col gap-gutter-sm">
                      <div className="flex items-center justify-between text-body-sm text-light-on-surface-variant">
                        <span
                          className={`px-gutter-sm py-0.5 rounded-full ${badgeTint} text-light-primary font-label text-label-sm`}
                        >
                          {article.category}
                        </span>
                        <span>{article.readTime}</span>
                      </div>
                      <h3 className="font-headline text-headline-sm text-light-on-surface">
                        {article.title}
                      </h3>
                      <p className="text-body-md text-light-on-surface-variant text-pretty">
                        {article.excerpt}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onNavigate('blog-article', { articleId: article.id })}
                      className="cursor-pointer self-start inline-flex items-center gap-gutter-xs font-label text-label-md text-light-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm"
                    >
                      <span>Read article</span>
                      <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                        arrow_forward
                      </span>
                    </button>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-xl text-center flex flex-col items-center gap-gutter-md">
              <SafeImage
                src={ASSETS.mascotClipboard}
                alt="Quokka Car Loans mascot holding a checklist"
                className="w-28 h-28 object-contain"
              />
              <h3 className="font-headline text-headline-sm text-light-on-surface">
                No matching articles found
              </h3>
              <p className="text-body-md text-light-on-surface-variant">
                Try clearing your search or switching back to All categories.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="cursor-pointer px-gutter-lg py-2 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-md hover:bg-brand-lime transition-colors duration-state-change"
              >
                Reset filters
              </button>
            </div>
          )}

          {/* Pagination */}
          <nav aria-label="Blog pagination" className="flex items-center justify-center gap-gutter-sm pt-gutter-md">
            {(
              [
                ['all', `All (${BLOG_ARTICLES.length})`],
                ['1', 'Page 1'],
                ['2', 'Page 2'],
              ] as [PageFilter, string][]
            ).map(([val, label]) => {
              const isSelected = activePage === val;
              return (
                <button
                  key={val}
                  type="button"
                  onClick={() => setActivePage(val)}
                  aria-current={isSelected ? 'page' : undefined}
                  className={`cursor-pointer px-gutter-md py-2 rounded-full font-label text-label-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change ${
                    isSelected
                      ? 'bg-light-primary text-light-on-primary'
                      : 'bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:bg-lime-tint'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </nav>
        </div>
      </section>

      {/* NEWSLETTER SIGNUP */}
      <section className="py-section bg-light-background border-t border-light-outline-variant">
        <div className="max-w-4xl mx-auto px-gutter-xl">
          <div className="rounded-xl bg-lime-tint border border-light-outline-variant p-gutter-xl grid grid-cols-1 md:grid-cols-12 gap-gutter-xl items-center">
            <div className="md:col-span-8 flex flex-col gap-gutter-md">
              <h2 className="font-headline text-headline-lg text-light-on-surface">
                Stay up to date with WA car finance tips
              </h2>
              <p className="text-body-md text-light-on-surface-variant">
                Get plain-English car buying guides from our West Perth team. No spam, unsubscribe
                anytime.
              </p>

              {subscribedEmail ? (
                <div className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-md flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm text-body-md text-light-on-surface">
                  <div className="flex items-start gap-gutter-sm">
                    <span
                      className="material-symbols-outlined text-title-lg text-success shrink-0 mt-0.5"
                      aria-hidden="true"
                    >
                      check_circle
                    </span>
                    <span>
                      Thanks for subscribing! We&apos;ll send new guides to{' '}
                      <strong className="font-semibold">{subscribedEmail}</strong>.
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSubscribedEmail(null);
                      setEmail('');
                      try {
                        window.localStorage.removeItem(NEWSLETTER_KEY);
                      } catch {
                        // ignore
                      }
                    }}
                    className="cursor-pointer self-start sm:self-center font-label text-label-sm text-light-primary hover:underline whitespace-nowrap shrink-0"
                  >
                    Change email
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleNewsletterSubmit}
                  noValidate
                  className="flex flex-col sm:flex-row gap-gutter-sm items-start"
                >
                  <div className="flex-1 w-full flex flex-col gap-gutter-xs">
                    <label htmlFor="newsletter-email" className="sr-only">
                      Email address
                    </label>
                    <input
                      id="newsletter-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (emailError) setEmailError('');
                      }}
                      placeholder="you@example.com.au"
                      aria-invalid={Boolean(emailError)}
                      aria-describedby={emailError ? 'newsletter-error' : undefined}
                      className={`w-full rounded-full px-gutter-lg py-3 bg-light-surface-container-lowest border text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                        emailError
                          ? 'border-light-primary ring-2 ring-light-primary'
                          : 'border-light-outline'
                      }`}
                    />
                    {emailError && (
                      <p
                        id="newsletter-error"
                        className="text-body-sm text-light-primary font-semibold pl-gutter-md"
                        role="alert"
                      >
                        {emailError}
                      </p>
                    )}
                  </div>
                  <button
                    type="submit"
                    className="cursor-pointer px-gutter-xl py-3 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-lg hover:bg-brand-lime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change shrink-0"
                  >
                    Subscribe
                  </button>
                </form>
              )}
            </div>
            <div className="md:col-span-4 flex justify-center">
              <SafeImage
                src={ASSETS.mascotKeys}
                alt="Quokka Car Loans mascot giving a thumbs up"
                className="w-40 h-40 object-contain"
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
