import { FormEvent, useEffect, useRef, useState } from 'react';
import { ASSETS, LegalDocId, SERVICE_NAV_ITEMS, SITE } from '../data/site';
import { SafeImage } from '../components/SafeImage';

interface ContactPageProps {
  initialLoanType?: string;
  onOpenLegal: (doc: LegalDocId) => void;
  onSocialToast: (platform: string) => void;
}

interface StoredEnquiry {
  id: string;
  name: string;
  phone: string;
  email: string;
  loanType: string;
  amount: string;
  message: string;
  submittedAt: string;
}

const ENQUIRIES_KEY = 'quokka_recent_enquiries';
const LOAN_OPTIONS = SERVICE_NAV_ITEMS.map((item) => item.loanOptionLabel);

export function ContactPage({
  initialLoanType,
  onOpenLegal,
  onSocialToast,
}: ContactPageProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [loanType, setLoanType] = useState(
    initialLoanType && LOAN_OPTIONS.includes(initialLoanType)
      ? initialLoanType
      : LOAN_OPTIONS[0],
  );
  const [amount, setAmount] = useState('');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);

  const [errors, setErrors] = useState<{
    name?: string;
    phone?: string;
    email?: string;
    consent?: string;
  }>({});
  const [submitted, setSubmitted] = useState<{ name: string; loanType: string } | null>(null);

  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const consentRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (initialLoanType && LOAN_OPTIONS.includes(initialLoanType)) {
      setLoanType(initialLoanType);
      setSubmitted(null);
    }
  }, [initialLoanType]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const compactPhone = phone.replace(/\s+/g, '');
    const trimmedEmail = email.trim();

    const nextErrors: typeof errors = {};
    if (trimmedName.length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    if (compactPhone.length < 8) {
      nextErrors.phone = 'Please enter a valid Australian phone number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!consent) {
      nextErrors.consent = 'Please tick the privacy consent box before sending your enquiry.';
    }

    setErrors(nextErrors);

    if (nextErrors.name) {
      nameRef.current?.focus();
      return;
    }
    if (nextErrors.phone) {
      phoneRef.current?.focus();
      return;
    }
    if (nextErrors.email) {
      emailRef.current?.focus();
      return;
    }
    if (nextErrors.consent) {
      consentRef.current?.focus();
      return;
    }

    const record: StoredEnquiry = {
      id: `${Date.now()}`,
      name: trimmedName,
      phone: phone.trim(),
      email: trimmedEmail,
      loanType,
      amount: amount.trim(),
      message: message.trim(),
      submittedAt: new Date().toISOString(),
    };
    try {
      const existingRaw = window.localStorage.getItem(ENQUIRIES_KEY);
      const existing: StoredEnquiry[] = existingRaw ? JSON.parse(existingRaw) : [];
      window.localStorage.setItem(ENQUIRIES_KEY, JSON.stringify([record, ...existing].slice(0, 5)));
    } catch {
      // ignore storage errors
    }

    setSubmitted({ name: trimmedName, loanType });
  };

  const resetForm = () => {
    setSubmitted(null);
    setName('');
    setPhone('');
    setEmail('');
    setAmount('');
    setMessage('');
    setConsent(false);
    setErrors({});
  };

  return (
    <main id="top" className="flex-1">
      {/* 1. CONTACT HERO & TAP-TO-CALL BANNER */}
      <section className="bg-light-surface border-b border-light-outline-variant py-section">
        <div className="max-w-7xl mx-auto px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <div className="inline-flex items-center gap-gutter-sm self-start px-gutter-md py-1.5 rounded-full bg-lime-tint border border-light-outline-variant">
              <SafeImage src={ASSETS.qIcon} alt="" ariaHidden className="w-5 h-5 object-contain" />
              <span className="font-label text-label-md text-light-primary">West Perth Office</span>
            </div>
            <h1 className="font-display text-display-lg text-light-on-surface text-balance">
              Talk to our West Perth team
            </h1>
            <p className="text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              Call us directly, visit our West Perth office, or send an online enquiry below for an
              obligation-free quote.
            </p>
          </div>

          <div className="lg:col-span-5">
            <a
              href={SITE.phoneHref}
              className="rounded-xl bg-light-secondary-container text-light-on-secondary-container border border-light-outline-variant p-gutter-xl shadow-sm flex items-center gap-gutter-lg hover:bg-brand-lime transition-colors duration-state-change"
            >
              <div className="w-14 h-14 rounded-full bg-light-surface-container-lowest flex items-center justify-center text-light-primary shrink-0">
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  call
                </span>
              </div>
              <div className="flex flex-col">
                <span className="font-label text-label-md">Tap to call free</span>
                <span className="font-display text-headline-lg tabular-nums">
                  {SITE.phoneDisplay}
                </span>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* 2. ENQUIRY FORM + OFFICE DETAILS & MAP */}
      <section id="enquiry-form" className="py-section bg-light-background scroll-mt-20">
        <div className="max-w-7xl mx-auto px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Left: Enquiry Form */}
          <div className="lg:col-span-7 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-xl shadow-sm flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-headline text-headline-lg text-light-on-surface">
                Send an enquiry
              </h2>
              <p className="text-body-md text-light-on-surface-variant text-pretty">
                Share a few details about the vehicle you are considering and our West Perth team
                will be in touch.
              </p>
            </div>

            {submitted ? (
              <div className="rounded-lg bg-lime-tint border border-light-outline-variant p-gutter-lg flex flex-col sm:flex-row items-center gap-gutter-lg">
                <SafeImage
                  src={ASSETS.mascotKeys}
                  alt="Quokka Car Loans mascot giving a thumbs up"
                  className="w-32 h-32 object-contain shrink-0"
                />
                <div className="flex flex-col gap-gutter-sm">
                  <div className="inline-flex items-center gap-gutter-xs text-light-primary">
                    <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                      check_circle
                    </span>
                    <span className="font-headline text-headline-sm">Enquiry received!</span>
                  </div>
                  <p className="text-body-md text-light-on-surface">
                    Thanks{submitted.name ? `, ${submitted.name}` : ''}! Your {submitted.loanType}{' '}
                    enquiry has been noted. Our West Perth team will be in touch soon.
                  </p>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="cursor-pointer self-start px-gutter-lg py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-md text-light-primary hover:bg-light-surface-container-low transition-colors"
                  >
                    Send another enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg"
              >
                <label className="flex flex-col gap-gutter-xs sm:col-span-2">
                  <span className="font-label text-label-md text-light-on-surface">Full name</span>
                  <input
                    ref={nameRef}
                    id="c-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="Your full name"
                    aria-invalid={Boolean(errors.name)}
                    className={`w-full rounded px-gutter-md py-3 bg-light-surface-container-lowest border text-light-on-surface text-body-md focus:border-light-primary focus:ring-2 focus:ring-light-primary-container focus:outline-none ${
                      errors.name
                        ? 'border-light-primary ring-2 ring-light-primary'
                        : 'border-light-outline'
                    }`}
                  />
                  {errors.name && (
                    <span className="text-body-sm text-light-primary font-label" role="alert">
                      {errors.name}
                    </span>
                  )}
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-on-surface">
                    Phone number
                  </span>
                  <input
                    ref={phoneRef}
                    id="c-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                    }}
                    placeholder="0400 000 000"
                    aria-invalid={Boolean(errors.phone)}
                    className={`w-full rounded px-gutter-md py-3 bg-light-surface-container-lowest border text-light-on-surface text-body-md focus:border-light-primary focus:ring-2 focus:ring-light-primary-container focus:outline-none tabular-nums ${
                      errors.phone
                        ? 'border-light-primary ring-2 ring-light-primary'
                        : 'border-light-outline'
                    }`}
                  />
                  {errors.phone && (
                    <span className="text-body-sm text-light-primary font-label" role="alert">
                      {errors.phone}
                    </span>
                  )}
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-on-surface">
                    Email address
                  </span>
                  <input
                    ref={emailRef}
                    id="c-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder="you@example.com.au"
                    aria-invalid={Boolean(errors.email)}
                    className={`w-full rounded px-gutter-md py-3 bg-light-surface-container-lowest border text-light-on-surface text-body-md focus:border-light-primary focus:ring-2 focus:ring-light-primary-container focus:outline-none ${
                      errors.email
                        ? 'border-light-primary ring-2 ring-light-primary'
                        : 'border-light-outline'
                    }`}
                  />
                  {errors.email && (
                    <span className="text-body-sm text-light-primary font-label" role="alert">
                      {errors.email}
                    </span>
                  )}
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-on-surface">Loan type</span>
                  <select
                    id="c-loan-type"
                    value={loanType}
                    onChange={(e) => setLoanType(e.target.value)}
                    className="w-full rounded px-gutter-md py-3 bg-light-surface-container-lowest border border-light-outline text-light-on-surface text-body-md focus:border-light-primary focus:ring-2 focus:ring-light-primary-container focus:outline-none"
                  >
                    {LOAN_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-on-surface">
                    Approximate loan amount
                  </span>
                  <input
                    id="c-amount"
                    type="text"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="e.g. $35,000"
                    className="w-full rounded px-gutter-md py-3 bg-light-surface-container-lowest border border-light-outline text-light-on-surface text-body-md focus:border-light-primary focus:ring-2 focus:ring-light-primary-container focus:outline-none tabular-nums"
                  />
                </label>

                <label className="flex flex-col gap-gutter-xs sm:col-span-2">
                  <span className="font-label text-label-md text-light-on-surface">Message</span>
                  <textarea
                    id="c-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about the vehicle, preferred timeframe, or any questions..."
                    className="w-full rounded px-gutter-md py-3 bg-light-surface-container-lowest border border-light-outline text-light-on-surface text-body-md focus:border-light-primary focus:ring-2 focus:ring-light-primary-container focus:outline-none"
                  />
                </label>

                <div className="sm:col-span-2 flex flex-col gap-gutter-xs">
                  <div className="flex items-start gap-gutter-sm">
                    <input
                      ref={consentRef}
                      id="c-consent"
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => {
                        setConsent(e.target.checked);
                        if (errors.consent) setErrors((prev) => ({ ...prev, consent: undefined }));
                      }}
                      aria-invalid={Boolean(errors.consent)}
                      className={`mt-1 rounded border-light-outline text-light-primary focus:ring-light-primary-container ${
                        errors.consent ? 'ring-2 ring-light-primary' : ''
                      }`}
                    />
                    <label
                      htmlFor="c-consent"
                      className="text-body-sm text-light-on-surface-variant cursor-pointer"
                    >
                      I agree to the{' '}
                      <button
                        type="button"
                        onClick={() => onOpenLegal('privacy')}
                        className="cursor-pointer text-light-primary underline hover:text-light-on-primary-container"
                      >
                        Privacy Policy
                      </button>{' '}
                      and consent to Quokka Car Loans contacting me regarding this enquiry.
                    </label>
                  </div>
                  {errors.consent && (
                    <span className="text-body-sm text-light-primary font-label" role="alert">
                      {errors.consent}
                    </span>
                  )}
                </div>

                <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-xs">
                  <p className="text-body-sm text-light-on-surface-variant">
                    Obligation-free enquiry. Subject to lender assessment and approval criteria.
                  </p>
                  <button
                    type="submit"
                    className="cursor-pointer inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-lg shadow-sm hover:bg-brand-lime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change"
                  >
                    <span>Send Enquiry</span>
                    <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                      send
                    </span>
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right: Office Details, Map & Hours */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <div className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-gutter-xl flex flex-col gap-gutter-md">
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Office details
              </h2>

              <div className="flex flex-col gap-gutter-md text-body-md text-light-on-surface">
                <a
                  href={SITE.phoneHref}
                  className="flex items-start gap-gutter-sm hover:text-light-primary tabular-nums"
                >
                  <span
                    className="material-symbols-outlined text-title-lg text-light-primary shrink-0"
                    aria-hidden="true"
                  >
                    call
                  </span>
                  <div>
                    <p className="font-label text-label-md text-light-on-surface-variant">Phone</p>
                    <p>{SITE.phoneDisplay}</p>
                  </div>
                </a>

                <a
                  href={`mailto:${SITE.email}`}
                  className="flex items-start gap-gutter-sm hover:text-light-primary"
                >
                  <span
                    className="material-symbols-outlined text-title-lg text-light-primary shrink-0"
                    aria-hidden="true"
                  >
                    mail
                  </span>
                  <div>
                    <p className="font-label text-label-md text-light-on-surface-variant">Email</p>
                    <p>{SITE.email}</p>
                  </div>
                </a>

                <div className="flex items-start gap-gutter-sm">
                  <span
                    className="material-symbols-outlined text-title-lg text-light-primary shrink-0"
                    aria-hidden="true"
                  >
                    location_on
                  </span>
                  <div>
                    <p className="font-label text-label-md text-light-on-surface-variant">
                      Address
                    </p>
                    <p>{SITE.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-gutter-sm">
                  <span
                    className="material-symbols-outlined text-title-lg text-light-primary shrink-0"
                    aria-hidden="true"
                  >
                    schedule
                  </span>
                  <div>
                    <p className="font-label text-label-md text-light-on-surface-variant">
                      Opening hours
                    </p>
                    <p className="text-light-on-surface-variant">{SITE.hours}</p>
                    <p className="text-body-sm text-light-on-surface-variant">{SITE.hoursNote}</p>
                  </div>
                </div>
              </div>

              <div className="pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between gap-gutter-md">
                <span className="font-label text-label-md text-light-on-surface">Follow us</span>
                <div className="flex items-center gap-gutter-sm">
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
                      className="cursor-pointer w-9 h-9 rounded-full bg-light-surface-container-lowest border border-light-outline-variant flex items-center justify-center text-light-primary hover:bg-lime-tint transition-colors duration-state-change"
                    >
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                        <path d={soc.path} />
                      </svg>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* West Perth Street Map Card */}
            <div className="rounded-xl bg-mint-tint border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between gap-gutter-sm">
                <h3 className="font-headline text-headline-sm text-light-on-primary-container">
                  Find us in West Perth
                </h3>
                <span className="font-label text-label-sm text-light-primary bg-light-surface-container-lowest px-gutter-sm py-1 rounded-full border border-light-outline-variant">
                  WA 6005
                </span>
              </div>

              <div className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg relative overflow-hidden min-h-56 flex flex-col justify-between">
                <svg
                  className="w-full h-44"
                  viewBox="0 0 400 180"
                  fill="none"
                  role="img"
                  aria-label="Map of Level 2, 25 Richardson St, West Perth WA 6005"
                >
                  <rect width="400" height="180" rx="12" fill="#F2F7F6" />
                  {/* Roads */}
                  <path d="M0 45 H400" stroke="#C2C8C7" strokeWidth="6" />
                  <path d="M0 95 H400" stroke="#FFFFFF" strokeWidth="10" />
                  <path d="M0 145 H400" stroke="#C2C8C7" strokeWidth="6" />
                  <path d="M85 0 V180" stroke="#C2C8C7" strokeWidth="8" />
                  <path d="M210 0 V180" stroke="#C2C8C7" strokeWidth="6" />
                  <path d="M325 0 V180" stroke="#C2C8C7" strokeWidth="6" />
                  {/* Kings Park green */}
                  <rect x="0" y="152" width="400" height="28" fill="#E0F5F3" />
                  {/* Street labels */}
                  <text
                    x="110"
                    y="40"
                    fill="#424847"
                    fontSize="10"
                    fontFamily="Instrument Sans, sans-serif"
                  >
                    Hay St
                  </text>
                  <text
                    x="110"
                    y="99"
                    fill="#213433"
                    fontSize="11"
                    fontWeight="600"
                    fontFamily="Instrument Sans, sans-serif"
                  >
                    Richardson St
                  </text>
                  <text
                    x="110"
                    y="140"
                    fill="#424847"
                    fontSize="10"
                    fontFamily="Instrument Sans, sans-serif"
                  >
                    Kings Park Rd
                  </text>
                  <text
                    x="52"
                    y="75"
                    fill="#424847"
                    fontSize="10"
                    fontFamily="Instrument Sans, sans-serif"
                    transform="rotate(-90 52 75)"
                  >
                    Thomas St
                  </text>
                  {/* Pin at 25 Richardson St */}
                  <circle cx="210" cy="95" r="18" fill="#C1F039" opacity="0.5" />
                  <circle cx="210" cy="95" r="9" fill="#3E5150" />
                  <circle cx="210" cy="95" r="3.5" fill="#FFFFFF" />
                </svg>
                <div className="flex items-center justify-between gap-gutter-sm pt-gutter-sm">
                  <span className="text-body-sm text-light-on-surface-variant">
                    Near Kings Park &amp; Thomas St
                  </span>
                  <span className="font-label text-label-sm text-light-primary">
                    25 Richardson St
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
