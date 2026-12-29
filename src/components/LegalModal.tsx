import { useEffect } from 'react';
import { LegalDocId, SITE } from '../data/site';

interface LegalModalProps {
  doc: LegalDocId | null;
  onClose: () => void;
}

const LEGAL_COPY: Record<LegalDocId, { title: string; updated: string; paragraphs: string[] }> = {
  privacy: {
    title: 'Privacy Policy',
    updated: 'Updated January 2026',
    paragraphs: [
      'Quokka Car Loans respects your privacy and handles personal information in accordance with the Australian Privacy Principles (APPs) under the Privacy Act 1988 (Cth).',
      'When you submit an enquiry, we collect contact details and general information about the vehicle you are looking to finance so our West Perth team can respond to your request. Enquiries submitted in this preview are stored only in your browser.',
      `To request access, correction, or deletion of personal information, contact our Privacy Officer at ${SITE.email} or call ${SITE.phoneDisplay}.`,
    ],
  },
  'credit-guide': {
    title: 'Credit Guide',
    updated: 'Updated January 2026',
    paragraphs: [
      'This Credit Guide outlines how Quokka Car Loans (part of Q Group) provides credit assistance for consumer and commercial vehicle finance across Western Australia.',
      'Before recommending a loan or submitting a formal application to a lender, we complete a preliminary assessment to verify that the proposed credit contract is not unsuitable for your financial situation and requirements.',
      'We may receive commission from lenders upon settlement of a finance contract. Exact fees, comparison rates, and representative details are disclosed in your Credit Quote and Credit Proposal before you sign any contract.',
    ],
  },
  terms: {
    title: 'Website Terms of Use',
    updated: 'Updated January 2026',
    paragraphs: [
      'Information published on this website is general in nature and does not constitute personal financial, tax, or legal advice. Always consider your own circumstances and speak with a qualified adviser where needed.',
      'All vehicle finance applications are subject to responsible lending assessment, lender criteria, terms, conditions, and fees.',
      `For questions regarding these terms or to confirm current product information, contact us at ${SITE.address} or on ${SITE.phoneDisplay}.`,
    ],
  },
};

export function LegalModal({ doc, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!doc) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [doc, onClose]);

  if (!doc) return null;
  const info = LEGAL_COPY[doc];

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/45 p-gutter-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-xl bg-light-surface-container-lowest border border-light-outline-variant shadow-2xl p-gutter-xl flex flex-col gap-gutter-md animate-panel-swap"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-md">
          <div className="flex flex-col gap-1">
            <h2 id="legal-modal-title" className="font-headline text-headline-md text-light-on-surface">
              {info.title}
            </h2>
            <span className="text-body-sm text-light-on-surface-variant">{info.updated}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="cursor-pointer w-9 h-9 rounded-full border border-light-outline-variant flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="flex flex-col gap-gutter-sm text-body-md text-light-on-surface-variant">
          {info.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        <div className="pt-gutter-sm flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer px-gutter-lg py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
