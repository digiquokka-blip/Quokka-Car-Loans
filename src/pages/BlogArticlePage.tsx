import { useEffect, useState } from 'react';
import { BLOG_ARTICLES } from '../data/content';
import { ASSETS, RouteId, SITE } from '../data/site';
import { SafeImage } from '../components/SafeImage';

interface BlogArticlePageProps {
  articleId?: string;
  onNavigate: (route: RouteId, opts?: { articleId?: string }) => void;
  onShareToast: (message: string) => void;
}

export function BlogArticlePage({
  articleId,
  onNavigate,
  onShareToast,
}: BlogArticlePageProps) {
  const article =
    BLOG_ARTICLES.find((item) => item.id === articleId) ?? BLOG_ARTICLES[0];
  const relatedArticles = BLOG_ARTICLES.filter((item) => item.id !== article.id).slice(0, 3);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCopied(false);
  }, [article.id]);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCopyLink = async () => {
    const url = `${window.location.origin}${window.location.pathname}#/blog-article?id=${encodeURIComponent(
      article.id,
    )}`;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(url);
      } else {
        const input = document.createElement('input');
        input.value = url;
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
      }
      setCopied(true);
      onShareToast('Article link copied to clipboard.');
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      onShareToast('Unable to copy automatically. Copy the URL from your address bar.');
    }
  };

  const heroTint =
    article.tint === 'mint'
      ? 'bg-mint-tint'
      : article.tint === 'lime'
        ? 'bg-lime-tint'
        : 'bg-light-surface-container';

  return (
    <main id="top" className="flex-1">
      {/* ARTICLE HERO */}
      <section className="bg-light-surface border-b border-light-outline-variant py-section">
        <div className="max-w-5xl mx-auto px-gutter-xl flex flex-col gap-gutter-lg">
          <button
            type="button"
            onClick={() => onNavigate('blog')}
            className="cursor-pointer inline-flex items-center gap-gutter-xs self-start font-label text-label-md text-light-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm"
          >
            <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
              arrow_back
            </span>
            <span>Back to Blog</span>
          </button>

          <div className="flex flex-wrap items-center gap-gutter-sm text-body-sm text-light-on-surface-variant">
            <span className="px-gutter-sm py-1 rounded-full bg-lime-tint border border-light-outline-variant font-label text-label-sm text-light-primary">
              {article.category}
            </span>
            <span>{article.date}</span>
            <span aria-hidden="true">•</span>
            <span>{article.readTime}</span>
          </div>

          <h1 className="font-display text-display-lg text-light-on-surface text-balance">
            {article.title}
          </h1>

          {article.imageUrl ? (
            <div className="rounded-xl overflow-hidden border border-light-outline-variant">
              <SafeImage
                src={article.imageUrl}
                alt={article.imageAlt ?? article.title}
                className="w-full h-72 sm:h-96 object-cover"
              />
            </div>
          ) : (
            <div
              className={`rounded-xl border border-light-outline-variant ${heroTint} px-gutter-xl py-12 flex flex-col sm:flex-row items-center gap-gutter-lg`}
            >
              <div className="w-20 h-20 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant flex items-center justify-center text-light-primary shrink-0">
                <span className="material-symbols-outlined text-5xl" aria-hidden="true">
                  {article.icon}
                </span>
              </div>
              <p className="text-body-lg text-light-on-surface max-w-prose text-center sm:text-left">
                {article.excerpt}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* ARTICLE BODY + TABLE OF CONTENTS */}
      <section className="py-section bg-light-background">
        <div className="max-w-5xl mx-auto px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Table of Contents & Share */}
          <aside className="lg:col-span-4 flex flex-col gap-gutter-lg lg:sticky lg:top-24">
            <nav
              aria-label="Table of contents"
              className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-sm"
            >
              <h2 className="font-headline text-headline-sm text-light-on-surface">
                In this article
              </h2>
              <ul className="flex flex-col gap-gutter-xs text-body-md text-light-on-surface-variant">
                {article.sections.map((section) => (
                  <li key={section.id}>
                    <button
                      type="button"
                      onClick={() => scrollToSection(section.id)}
                      className="cursor-pointer text-left hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm"
                    >
                      {section.heading}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-sm">
              <h3 className="font-headline text-headline-sm text-light-on-surface">
                Share this guide
              </h3>
              <div className="flex flex-wrap items-center gap-gutter-sm">
                <button
                  type="button"
                  aria-label="Share on Facebook"
                  onClick={() =>
                    onShareToast('Facebook sharing preview — copy the link to share this guide.')
                  }
                  className="cursor-pointer w-10 h-10 rounded-full bg-light-surface-container-low border border-light-outline-variant flex items-center justify-center text-light-primary hover:bg-lime-tint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                  </svg>
                </button>
                <button
                  type="button"
                  aria-label="Share on LinkedIn"
                  onClick={() =>
                    onShareToast('LinkedIn sharing preview — copy the link to share this guide.')
                  }
                  className="cursor-pointer w-10 h-10 rounded-full bg-light-surface-container-low border border-light-outline-variant flex items-center justify-center text-light-primary hover:bg-lime-tint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002zM7 8.48H3V21h4V8.48zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68z" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="cursor-pointer inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded-full bg-light-surface-container-low border border-light-outline-variant font-label text-label-md text-light-primary hover:bg-lime-tint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change"
                >
                  <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                    {copied ? 'check' : 'link'}
                  </span>
                  <span>{copied ? 'Copied' : 'Copy link'}</span>
                </button>
              </div>
            </div>
          </aside>

          {/* Main Readable Body */}
          <article className="lg:col-span-8 flex flex-col gap-gutter-xl">
            {article.sections.map((section, idx) => (
              <div key={section.id} className="flex flex-col gap-gutter-xl">
                <section id={section.id} className="flex flex-col gap-gutter-sm scroll-mt-24">
                  <h2 className="font-headline text-headline-md text-light-on-surface">
                    {section.heading}
                  </h2>
                  {section.paragraphs.map((para, pIdx) => (
                    <p
                      key={pIdx}
                      className={`${
                        idx === 0 && pIdx === 0 ? 'text-body-lg' : 'text-body-md'
                      } text-light-on-surface-variant text-pretty`}
                    >
                      {para}
                    </p>
                  ))}
                  {section.id === 'next-steps' && (
                    <div className="pt-gutter-xs flex flex-wrap gap-gutter-md">
                      <button
                        type="button"
                        onClick={() => onNavigate('services')}
                        className="cursor-pointer font-label text-label-md text-light-primary underline hover:text-light-on-primary-container"
                      >
                        Explore our Services overview →
                      </button>
                      <button
                        type="button"
                        onClick={() => onNavigate('contact')}
                        className="cursor-pointer font-label text-label-md text-light-primary underline hover:text-light-on-primary-container"
                      >
                        Request an obligation-free quote →
                      </button>
                    </div>
                  )}
                </section>

                {/* Mascot Tip Box after first section */}
                {idx === 0 && (
                  <aside className="rounded-xl bg-lime-tint border border-light-outline-variant p-gutter-lg flex flex-col sm:flex-row items-center gap-gutter-lg">
                    <SafeImage
                      src={ASSETS.mascotClipboard}
                      alt="Quokka Car Loans mascot holding a checklist"
                      className="w-24 h-24 object-contain shrink-0"
                    />
                    <div className="flex flex-col gap-gutter-xs">
                      <span className="font-label text-label-md text-light-primary uppercase tracking-wider">
                        Quokka Tip
                      </span>
                      <p className="text-body-md text-light-on-surface text-pretty">{article.tip}</p>
                    </div>
                  </aside>
                )}
              </div>
            ))}
          </article>
        </div>
      </section>

      {/* RELATED POSTS */}
      <section className="py-section bg-light-surface-container-low border-t border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-xl flex flex-col gap-gutter-xl">
          <h2 className="font-headline text-headline-lg text-light-on-surface">
            Related articles
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            {relatedArticles.map((related) => (
              <button
                key={related.id}
                type="button"
                onClick={() => onNavigate('blog-article', { articleId: related.id })}
                className="cursor-pointer text-left rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-md hover:border-light-primary hover:-translate-y-0.5 transition-all duration-state-change h-full"
              >
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-light-primary">
                    {related.category}
                  </span>
                  <h3 className="font-headline text-headline-sm text-light-on-surface">
                    {related.title}
                  </h3>
                  <p className="text-body-md text-light-on-surface-variant">{related.excerpt}</p>
                </div>
                <span className="inline-flex items-center gap-gutter-xs font-label text-label-md text-light-primary">
                  <span>Read more</span>
                  <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                    arrow_forward
                  </span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* QUOTE CALL TO ACTION */}
      <section className="py-section bg-light-background">
        <div className="max-w-7xl mx-auto px-gutter-xl">
          <div className="rounded-xl bg-mint-tint border border-light-outline-variant p-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-8 flex flex-col gap-gutter-md">
              <h2 className="font-headline text-headline-lg text-light-on-primary-container text-balance">
                Ready to compare car loan options?
              </h2>
              <p className="text-body-lg text-light-on-primary-container max-w-prose">
                Speak with our West Perth team or request an obligation-free quote today.
              </p>
              <div className="flex flex-wrap items-center gap-gutter-md">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="cursor-pointer inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-lg shadow-sm hover:bg-brand-lime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change"
                >
                  Get a Free Quote
                </button>
                <a
                  href={SITE.phoneHref}
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded-full bg-light-surface-container-lowest text-light-primary border border-light-outline-variant font-label text-label-lg hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change tabular-nums"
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
                src={ASSETS.mascotKeys}
                alt="Quokka Car Loans mascot holding a car key"
                className="w-52 h-52 object-contain"
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
