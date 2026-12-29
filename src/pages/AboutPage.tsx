import { TEAM_MEMBERS } from '../data/content';
import { ASSETS, RouteId, SITE } from '../data/site';
import { SafeImage } from '../components/SafeImage';

interface AboutPageProps {
  onNavigate: (route: RouteId) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <main id="top" className="flex-1">
      {/* 1. PAGE HERO & OUR STORY */}
      <section className="bg-light-surface border-b border-light-outline-variant py-section">
        <div className="max-w-7xl mx-auto px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            <div className="inline-flex items-center gap-gutter-sm self-start px-gutter-md py-1.5 rounded-full bg-lime-tint border border-light-outline-variant">
              <SafeImage src={ASSETS.qIcon} alt="" ariaHidden className="w-5 h-5 object-contain" />
              <span className="font-label text-label-md text-light-primary">
                West Perth, Western Australia
              </span>
            </div>

            <h1 className="font-display text-display-lg text-light-on-surface text-balance animate-fade-in-up">
              Friendly WA car finance, built around real people
            </h1>

            <div className="flex flex-col gap-gutter-md max-w-prose">
              <h2 className="font-headline text-headline-sm text-light-primary">Our story</h2>
              <p className="text-body-lg text-light-on-surface-variant text-pretty">
                Quokka Car Loans is a part of Q Group. Based in West Perth, our team focuses on
                plain-English vehicle finance for Western Australians—removing guesswork and
                showroom pressure from every loan comparison.
              </p>
              <p className="text-body-md text-light-on-surface-variant text-pretty">
                From first-time buyers in Perth metro to regional families, FIFO rosters, and local
                small businesses, we stay by your side from your first enquiry right through to
                settlement day.
              </p>
              <div className="inline-flex items-center gap-gutter-md self-start rounded-lg bg-light-surface-container-lowest border border-light-outline-variant px-gutter-md py-3 shadow-sm transition-all duration-state-change hover:-translate-y-0.5 hover:shadow-md">
                <SafeImage
                  src={ASSETS.qGroupLogo}
                  alt="Q Group"
                  className="h-8 w-auto object-contain shrink-0"
                  fallbackLabel="Q Group"
                />
                <span className="text-body-sm text-light-on-surface-variant border-l border-light-outline-variant pl-gutter-md">
                  Quokka Car Loans is a part of Q Group
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <div className="rounded-xl bg-lime-tint border border-light-outline-variant p-gutter-xl flex flex-col items-center text-center gap-gutter-md max-w-md w-full shadow-sm transition-all duration-state-change hover:-translate-y-1 hover:shadow-md">
              <SafeImage
                src={ASSETS.mascotClipboard}
                alt="Quokka Car Loans mascot holding a checklist"
                className="w-56 h-56 object-contain transition-transform duration-state-change hover:scale-105 animate-mascot-float"
                fallbackLabel="West Perth Team"
              />
              <div className="flex flex-col gap-gutter-xs">
                <p className="font-headline text-headline-sm text-light-on-surface">
                  Level 2, 25 Richardson St
                </p>
                <p className="text-body-md text-light-on-surface-variant">
                  West Perth WA 6005 · Helping drivers across Western Australia
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. MISSION & VALUES */}
      <section className="py-section bg-light-background">
        <div className="max-w-7xl mx-auto px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            <div className="lg:col-span-5 flex flex-col gap-gutter-sm">
              <h2 className="font-headline text-headline-lg text-light-on-surface text-balance">
                Our mission &amp; values
              </h2>
              <p className="text-body-lg text-light-on-surface-variant text-pretty">
                Our mission is to make vehicle finance clear, respectful, and straightforward for
                Western Australian buyers—so you always understand your options before you sign.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg items-stretch">
              {[
                [
                  'bg-lime-tint',
                  'chat',
                  'Plain English, no jargon',
                  'We explain loan terms, fees, balloon options, and comparison details clearly so you know where you stand before committing.',
                ],
                [
                  'bg-mint-tint',
                  'verified_user',
                  'Responsible lending first',
                  'Every application is assessed carefully against your real budget and circumstances—never one-size-fits-all promises.',
                ],
                [
                  'bg-mint-tint',
                  'explore',
                  'Built for WA lifestyles',
                  'From city commuters and family SUVs to regional utes, FIFO rosters, and weekend caravans, we understand how WA drives.',
                ],
                [
                  'bg-lime-tint',
                  'support_agent',
                  'One dedicated specialist',
                  'Deal directly with a West Perth specialist who stays with you from your first question right through to collecting the keys.',
                ],
              ].map(([bg, icon, title, body]) => (
                <article
                  key={title}
                  className="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-sm h-full"
                >
                  <div
                    className={`w-11 h-11 rounded-md ${bg} border border-light-outline-variant flex items-center justify-center text-light-primary`}
                  >
                    <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                      {icon}
                    </span>
                  </div>
                  <h3 className="font-headline text-headline-sm text-light-on-surface">{title}</h3>
                  <p className="text-body-md text-light-on-surface-variant text-pretty">{body}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. HOW WE HELP WESTERN AUSTRALIANS */}
      <section className="py-section bg-light-surface-container-low border-y border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <h2 className="font-headline text-headline-lg text-light-on-surface text-balance">
              How we help Western Australians
            </h2>
            <p className="text-body-lg text-light-on-surface-variant text-pretty">
              Whether you are buying in Perth metro or regional WA, our team handles the legwork
              between you, the seller, and the lender.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            {[
              [
                'search',
                'Comparing options clearly',
                'We walk you through suitable loan structures, terms, and features side by side so you can choose what fits your budget.',
              ],
              [
                'fact_check',
                'Dealer & private sale support',
                'Buying from a dealership or a private seller? We help coordinate vehicle checks, paperwork, and settlement with the seller.',
              ],
              [
                'work',
                'FIFO, ABN & varied income',
                'We work with full-time, part-time, casual, FIFO, and self-employed applicants to present your application clearly to lenders.',
              ],
            ].map(([icon, title, body]) => (
              <article
                key={title}
                className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-sm h-full"
              >
                <span className="material-symbols-outlined text-headline-md text-light-primary" aria-hidden="true">
                  {icon}
                </span>
                <h3 className="font-headline text-headline-sm text-light-on-surface">{title}</h3>
                <p className="text-body-md text-light-on-surface-variant text-pretty">{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. MEET THE TEAM */}
      <section className="py-section bg-light-background">
        <div className="max-w-7xl mx-auto px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <h2 className="font-headline text-headline-lg text-light-on-surface text-balance">
              Meet our West Perth team
            </h2>
            <p className="text-body-lg text-light-on-surface-variant text-pretty">
              Dedicated specialists who know Western Australian dealerships, private sellers, and
              commercial vehicle finance inside out.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            {TEAM_MEMBERS.map((member) => (
              <article
                key={member.name}
                className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col items-center text-center gap-gutter-md h-full transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                <div
                  className={`w-28 h-28 rounded-full ${member.bg} border border-light-outline-variant flex flex-col items-center justify-center text-light-primary`}
                >
                  <span className="material-symbols-outlined text-display-lg" aria-hidden="true">
                    person
                  </span>
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-headline text-headline-sm text-light-on-surface">
                    {member.name}
                  </h3>
                  <p className="font-label text-label-md text-light-primary">{member.role}</p>
                  <p className="text-body-sm text-light-on-surface-variant text-pretty">
                    {member.bio}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. MASCOT INTRODUCTION */}
      <section className="py-section bg-lime-tint border-y border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-5 flex items-center justify-center gap-gutter-md">
            <SafeImage
              src={ASSETS.mascotKeys}
              alt="Quokka Car Loans mascot with car key"
              className="w-40 sm:w-44 h-40 sm:h-44 object-contain animate-mascot-float"
            />
            <SafeImage
              src={ASSETS.mascotDriving}
              alt="Quokka Car Loans mascot driving"
              className="w-44 sm:w-48 h-44 sm:h-48 object-contain"
            />
          </div>
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <span className="font-label text-label-md text-light-primary uppercase tracking-wider">
              Our WA Mascot
            </span>
            <h2 className="font-headline text-headline-lg text-light-on-surface text-balance">
              Why a Quokka?
            </h2>
            <p className="text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              Native to Western Australia and famously approachable, the quokka sums up how we think
              vehicle finance should feel: welcoming, upbeat, and completely free of unnecessary
              stress. You will spot our quokka guiding you through quotes, checklists, and
              settlement steps across the site.
            </p>
          </div>
        </div>
      </section>

      {/* 6. CLOSING CALL TO ACTION */}
      <section className="py-section bg-light-background">
        <div className="max-w-7xl mx-auto px-gutter-xl">
          <div className="rounded-xl bg-mint-tint border border-light-outline-variant p-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-8 flex flex-col gap-gutter-md">
              <h2 className="font-headline text-headline-lg text-light-on-primary-container text-balance">
                Ready to chat with our West Perth team?
              </h2>
              <p className="text-body-lg text-light-on-primary-container max-w-prose text-pretty">
                Get an obligation-free quote online or call us directly to talk through your next
                car, ute, caravan, or motorbike.
              </p>
              <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="cursor-pointer inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-lg shadow-sm transition-all duration-state-change hover:-translate-y-0.5 hover:bg-brand-lime"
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
            <div className="lg:col-span-4 flex justify-center">
              <SafeImage
                src={ASSETS.mascotCar}
                alt="Quokka Car Loans mascot leaning on a car"
                className="w-60 h-60 object-contain animate-mascot-float"
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
