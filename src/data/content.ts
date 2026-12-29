import { RouteId, ASSETS } from './site';

export interface PathwayItem {
  id: string;
  label: string;
  icon: string;
  eyebrow: string;
  title: string;
  body: string;
  points: string[];
  targetRoute: RouteId;
  loanType: string;
}

export const PATHWAYS: PathwayItem[] = [
  {
    id: 'dealer',
    label: 'Dealer Car (New or Used)',
    icon: 'directions_car',
    eyebrow: 'Dealership Purchase',
    title: 'Compare finance before you step onto the yard',
    body: 'Whether you are looking at a brand-new model or a quality used car from a WA dealership, we help you explore pre-approval and compare loan structures clearly before you sign.',
    points: [
      'Pre-approval options available',
      'Fixed or balloon structures explained',
      'Direct settlement with your dealer',
    ],
    targetRoute: 'new-car-loans',
    loanType: 'New Car Loan',
  },
  {
    id: 'private',
    label: 'Private Sale Vehicle',
    icon: 'handshake',
    eyebrow: 'Private Seller',
    title: 'Guided finance for private car sales across WA',
    body: 'Buying from a private seller involves extra checks. We help coordinate PPSR verification, vehicle inspections, and direct payout to the seller or their existing financier.',
    points: [
      'PPSR & title check guidance',
      'Support with seller paperwork',
      'Direct settlement coordination',
    ],
    targetRoute: 'private-sale-loans',
    loanType: 'Private Sale Loan',
  },
  {
    id: 'refinance',
    label: 'Refinance Current Loan',
    icon: 'sync_alt',
    eyebrow: 'Refinancing',
    title: 'Review your existing car loan structure',
    body: 'If your circumstances have changed or you want to adjust your remaining term or balloon payment, our West Perth team can review whether refinancing makes sense for you.',
    points: [
      'Side-by-side loan comparison',
      'Payout figure coordination',
      'Clear explanation of exit & setup fees',
    ],
    targetRoute: 'refinancing',
    loanType: 'Refinancing',
  },
  {
    id: 'business',
    label: 'Business & ABN Vehicles',
    icon: 'local_shipping',
    eyebrow: 'Commercial & ABN',
    title: 'Vehicle finance built for WA sole traders and businesses',
    body: 'From single work utes to growing fleets, we help match chattel mortgage or commercial hire purchase options to your cash flow and tax structure.',
    points: [
      'Chattel mortgage & commercial options',
      'Low-doc & full-doc pathways',
      'Tailored to ABN & fleet buyers',
    ],
    targetRoute: 'business-vehicle-finance',
    loanType: 'Business Vehicle Finance',
  },
  {
    id: 'leisure',
    label: 'Caravan, Bike & Leisure',
    icon: 'two_wheeler',
    eyebrow: 'Lifestyle & Touring',
    title: 'Finance for caravans, camper trailers, motorbikes & boats',
    body: 'Planning to hit the WA coast or outback? We help you compare secured finance options for touring caravans, road bikes, off-roaders, and leisure craft.',
    points: [
      'Dealer or private seller purchases',
      'New and used leisure vehicles',
      'Personalised West Perth support',
    ],
    targetRoute: 'caravan-motorbike-leisure-loans',
    loanType: 'Caravan, Motorbike & Leisure Loan',
  },
];

export interface HowItWorksStep {
  step: number;
  label: string;
  title: string;
  shortDesc: string;
  icon: string;
  detailBadge: string;
  detailTitle: string;
  detailBody: string;
}

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    step: 1,
    label: 'Step 1',
    title: 'Enquire',
    shortDesc: 'Share your vehicle plans and budget online or by calling 1800 786 552.',
    icon: 'edit_note',
    detailBadge: 'Step 1 of 4 — Enquire',
    detailTitle: 'Tell us what you are looking to drive',
    detailBody:
      'Start with a quick online enquiry or a chat with our West Perth team. You do not need to have chosen a specific car yet—we can help you map out your budget first.',
  },
  {
    step: 2,
    label: 'Step 2',
    title: 'Compare',
    shortDesc: 'We walk through suitable lender options, terms, and features in plain English.',
    icon: 'compare_arrows',
    detailBadge: 'Step 2 of 4 — Compare',
    detailTitle: 'Compare suitable options side by side',
    detailBody:
      'We walk through eligible lender options, loan terms, and balloon structures in plain Australian English so you know exactly what each choice involves.',
  },
  {
    step: 3,
    label: 'Step 3',
    title: 'Approve',
    shortDesc: 'We prepare and submit your application with your chosen lender for assessment.',
    icon: 'verified',
    detailBadge: 'Step 3 of 4 — Approve',
    detailTitle: 'Lodge your application with confidence',
    detailBody:
      'Once you pick your preferred option, we help organise your supporting documents and submit the application to the lender for formal assessment.',
  },
  {
    step: 4,
    label: 'Step 4',
    title: 'Drive',
    shortDesc: 'Once settled, pick up your car from the dealer or private seller and hit the road.',
    icon: 'directions_car',
    detailBadge: 'Step 4 of 4 — Drive',
    detailTitle: 'Settle and collect the keys',
    detailBody:
      'We coordinate settlement with your dealership or private seller so you can drive away in your next car, ute, caravan, or motorbike.',
  },
];

export interface BlogArticle {
  id: string;
  slug: string;
  category: 'Car Buying' | 'Finance Tips' | 'Business' | 'WA Lifestyle';
  readTime: string;
  date: string;
  title: string;
  excerpt: string;
  icon: string;
  tint: 'lime' | 'mint' | 'surface';
  page: 1 | 2;
  featured?: boolean;
  imageUrl?: string;
  imageAlt?: string;
  tip: string;
  sections: {
    id: string;
    heading: string;
    paragraphs: string[];
  }[];
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'new-vs-used',
    slug: 'new-vs-used-car-loan',
    category: 'Car Buying',
    readTime: '5 min read',
    date: 'February 2026',
    title: 'New vs Used: Which Car Loan Suits You?',
    excerpt:
      'Comparing dealership new-car finance, pre-owned age limits, PPSR checks, and pre-approval before you shop across Perth and regional WA.',
    icon: 'directions_car',
    tint: 'lime',
    page: 1,
    featured: true,
    imageUrl: ASSETS.blogWaCarBuying,
    imageAlt: 'Modern hybrid SUV parked on a sunny tree-lined street in West Perth',
    tip: 'Before you pay a deposit on any used or private-sale car in WA, always run a PPSR check to confirm there is no existing finance owing and the vehicle has not been written off.',
    sections: [
      {
        id: 'key-differences',
        heading: '1. Key differences at a glance',
        paragraphs: [
          'Whether you buy a brand-new car from a Perth dealership or a pre-owned 4WD from a used yard or private seller, the right loan structure depends on the vehicle’s age, purchase price, and how long you plan to keep it.',
          'New car loans are typically secured against the vehicle and come with a clear dealer tax invoice, factory warranty, and straightforward registration. Used car loans can also be secured, though lenders check the vehicle’s age, odometer, and PPSR history.',
        ],
      },
      {
        id: 'vehicle-age',
        heading: '2. Vehicle age & security rules',
        paragraphs: [
          'Lenders set maximum vehicle age limits—both at the start of the loan and at the end of the term. If a car is older than a lender’s secured threshold, an unsecured personal loan or a shorter term may be required.',
          'Across our lender panel, options are tailored to match the age and odometer of your chosen vehicle so you can compare secured and unsecured terms side by side before applying.',
        ],
      },
      {
        id: 'pre-approval',
        heading: '3. Why pre-approval helps',
        paragraphs: [
          'Arranging pre-approval before visiting WA dealerships or private sellers lets you compare drive-away prices with a clear budget in mind—without feeling rushed in the finance office.',
        ],
      },
      {
        id: 'next-steps',
        heading: '4. Choosing your next step',
        paragraphs: [
          'Not sure whether a new, used, or private-sale loan fits best? Explore our Services overview or request an obligation-free quote from our West Perth team.',
        ],
      },
    ],
  },
  {
    id: 'balloon-payment',
    slug: 'what-is-a-balloon-payment',
    category: 'Finance Tips',
    readTime: '4 min read',
    date: 'January 2026',
    title: 'What Is a Balloon Payment?',
    excerpt:
      'Understand how residual lump sums affect regular repayments and your end-of-term options.',
    icon: 'calculate',
    tint: 'mint',
    page: 1,
    tip: 'When comparing a loan with a balloon payment against a standard amortising loan, always look at both the regular repayment and the final lump sum owed at the end.',
    sections: [
      {
        id: 'how-it-works',
        heading: '1. How a balloon payment works',
        paragraphs: [
          'A balloon payment (also called a residual value) is an agreed lump sum deferred until the very end of your car loan term. Because you are not paying down that portion during the term, your regular weekly, fortnightly, or monthly repayments can be lower.',
        ],
      },
      {
        id: 'end-of-term',
        heading: '2. Your options at the end of the term',
        paragraphs: [
          'When the loan matures, you typically have three pathways: pay out the balloon figure in full and keep the car, trade in or sell the vehicle to cover the residual, or apply to refinance the balloon balance into a new loan term (subject to lender criteria).',
        ],
      },
      {
        id: 'trade-offs',
        heading: '3. Total cost considerations',
        paragraphs: [
          'Because interest continues to be calculated on the deferred balloon amount over the life of the loan, the total interest paid over the full term is generally higher than on a loan without a balloon.',
        ],
      },
    ],
  },
  {
    id: 'private-sale-wa',
    slug: 'buying-a-car-privately-in-wa',
    category: 'Car Buying',
    readTime: '6 min read',
    date: 'January 2026',
    title: 'Buying a Car Privately in WA',
    excerpt:
      'How PPSR checks, mechanical inspections, and direct lender payouts protect you in a private sale.',
    icon: 'handshake',
    tint: 'lime',
    page: 1,
    tip: 'Never transfer funds directly to a private seller before confirming their ID matches the vehicle registration papers and verifying the PPSR certificate.',
    sections: [
      {
        id: 'ppsr-check',
        heading: '1. Start with a PPSR certificate',
        paragraphs: [
          'Using the car’s VIN, a Personal Property Securities Register (PPSR) search reveals whether money is still owing on the vehicle, whether it has been reported stolen, or if it has a written-off history.',
        ],
      },
      {
        id: 'inspection',
        heading: '2. Arrange an independent mechanical inspection',
        paragraphs: [
          'Unlike licensed dealerships, private sellers do not provide statutory warranties in Western Australia. A pre-purchase inspection gives you peace of mind about brakes, tyres, engine condition, and service records.',
        ],
      },
      {
        id: 'settlement',
        heading: '3. How private sale finance settles safely',
        paragraphs: [
          'Once approved, lenders coordinate directly with the seller—and any existing financier holding an encumbrance—so payouts are cleared cleanly before title transfers to you via WA DoT.',
        ],
      },
    ],
  },
  {
    id: 'comparison-rates',
    slug: 'comparison-rates-explained',
    category: 'Finance Tips',
    readTime: '4 min read',
    date: 'December 2025',
    title: 'Comparison Rates Explained',
    excerpt:
      'Why headline rates don’t tell the full story—and how fees factor into the total cost of a loan.',
    icon: 'balance',
    tint: 'mint',
    page: 1,
    tip: 'Always ask for a full breakdown of establishment fees, broker fees, and monthly account-keeping charges alongside any headline interest rate.',
    sections: [
      {
        id: 'what-included',
        heading: '1. What a comparison rate includes',
        paragraphs: [
          'A comparison rate rolls the nominal annual interest rate together with most known upfront and ongoing fees into a single percentage figure, based on a standard loan amount and term.',
        ],
      },
      {
        id: 'what-excluded',
        heading: '2. What is not included',
        paragraphs: [
          'Event-based fees—such as early termination charges, redraw fees, or optional insurance—are not included in a comparison rate. Your exact loan amount and term also affect the true cost.',
        ],
      },
    ],
  },
  {
    id: 'fifo-workers',
    slug: 'car-finance-for-fifo-workers',
    category: 'WA Lifestyle',
    readTime: '5 min read',
    date: 'December 2025',
    title: 'Car Finance for FIFO Workers',
    excerpt:
      'What documents WA fly-in, fly-out workers need—including rosters, allowances, and payslips.',
    icon: 'flight_takeoff',
    tint: 'lime',
    page: 1,
    tip: 'Keep a copy of your current roster confirmation alongside your two most recent payslips so we can present allowances and overtime clearly to lenders.',
    sections: [
      {
        id: 'allowances',
        heading: '1. How lenders assess FIFO income',
        paragraphs: [
          'Many WA lenders look favourably at stable mining, resources, and energy roles, including consistent site allowances and regular overtime when supported by payslips and YTD summaries.',
        ],
      },
      {
        id: 'timing',
        heading: '2. Arranging settlement around your swing',
        paragraphs: [
          'Our West Perth team handles paperwork digitally so you can review options while on site and time vehicle collection or dealership delivery for your R&R break.',
        ],
      },
    ],
  },
  {
    id: 'chattel-vs-lease',
    slug: 'chattel-mortgage-vs-lease-wa-tradies',
    category: 'Business',
    readTime: '5 min read',
    date: 'November 2025',
    title: 'Chattel Mortgage vs Lease for WA Tradies',
    excerpt:
      'Key structural differences for ABN holders upgrading a work ute or van—plus questions for your accountant.',
    icon: 'local_shipping',
    tint: 'surface',
    page: 2,
    tip: 'Before choosing a commercial vehicle finance structure, share the draft terms with your accountant so the ownership and GST treatment align with your business.',
    sections: [
      {
        id: 'ownership',
        heading: '1. Who owns the vehicle?',
        paragraphs: [
          'Under a chattel mortgage, your business takes ownership of the ute or van immediately at settlement, with the lender registering a security interest until the final payment clears. Under a finance lease, the lender owns the vehicle during the term.',
        ],
      },
      {
        id: 'cash-flow',
        heading: '2. Tailoring repayments to seasonal work',
        paragraphs: [
          'Commercial structures allow optional balloon payments and flexible terms so repayments line up with your cash flow, whether you run a single trade ute or a multi-vehicle crew.',
        ],
      },
    ],
  },
];

export const HOME_BLOG_HIGHLIGHTS = [
  {
    meta: 'January 2026 · Buying Guide',
    title: 'Buying a car privately in WA: what to check before you pay',
    excerpt:
      'A practical walkthrough of PPSR checks, mechanical inspections, and how private sale finance works in Western Australia.',
    icon: 'directions_car',
    tint: 'bg-lime-tint',
    articleId: 'private-sale-wa',
  },
  {
    meta: 'January 2026 · Finance Basics',
    title: 'How balloon payments work on a car loan',
    excerpt:
      'Understand residual values, how they lower regular repayments, and your options when the loan term ends.',
    icon: 'calculate',
    tint: 'bg-mint-tint',
    articleId: 'balloon-payment',
  },
  {
    meta: 'December 2025 · Preparation',
    title: 'What documents to gather before applying for car finance',
    excerpt:
      'A checklist of typical ID, income, and expense details lenders ask for during an assessment.',
    icon: 'description',
    tint: 'bg-light-surface-container',
    articleId: 'fifo-workers',
  },
];

export const HOME_FAQS = [
  {
    q: '1. Can I enquire before I have chosen a specific car?',
    a: 'Yes. Many WA drivers speak with us first to understand their borrowing capacity and explore pre-approval options before visiting dealerships or private sellers.',
  },
  {
    q: '2. Do you finance cars bought from private sellers in WA?',
    a: 'Yes. Our Private Sale Loans help coordinate vehicle checks, seller verification, and settlement directly with the private seller.',
  },
  {
    q: '3. What documents will I need to provide?',
    a: 'Typically you will need your Australian driver licence, recent payslips or tax returns if self-employed, and details of your regular income and living expenses. Exact requirements vary by lender.',
  },
  {
    q: '4. Can I apply if I have had past credit issues?',
    a: 'Yes, you can enquire about Bad Credit Car Loans. Every application is assessed individually against responsible lending criteria and lender guidelines.',
  },
  {
    q: '5. Will an initial enquiry affect my credit score?',
    a: 'Having an initial chat or requesting a quote with our West Perth team does not lodge a formal credit application. We explain before any formal credit check is submitted to a lender.',
  },
];

export type FaqCategory =
  | 'all'
  | 'applying'
  | 'eligibility'
  | 'repayments'
  | 'bad-credit'
  | 'business'
  | 'refinancing';

export const FAQ_ITEMS: { q: string; a: string; cats: FaqCategory[] }[] = [
  {
    q: 'What documents do I need?',
    a: 'Most lenders ask for current Australian photo ID (driver licence or passport), recent payslips (or tax returns and BAS if self-employed), an overview of living expenses and existing commitments, and vehicle details once you have selected a car.',
    cats: ['applying'],
  },
  {
    q: 'Will enquiring affect my credit score?',
    a: 'No. An initial conversation or obligation-free quote request with our West Perth team does not record a formal credit enquiry. We always confirm with you before lodging any formal application with a lender.',
    cats: ['applying'],
  },
  {
    q: 'Can I finance a private sale?',
    a: 'Yes. Private Sale Loans cover eligible cars, 4WDs, utes, caravans, and motorbikes bought from private sellers across WA. We assist with PPSR checks, ID verification, and direct payout to the seller or their financier.',
    cats: ['applying'],
  },
  {
    q: 'What is a balloon payment?',
    a: 'A balloon (or residual) payment is an agreed lump sum due at the end of your loan term. Deferring part of the balance reduces regular repayments, though interest accrues on the residual and total interest paid may be higher.',
    cats: ['repayments'],
  },
  {
    q: 'What is a comparison rate?',
    a: 'A comparison rate combines the headline annual interest rate with most standard upfront and ongoing fees into a single percentage, making it easier to compare similar loan products side by side.',
    cats: ['repayments'],
  },
  {
    q: 'Can I get a loan with bad credit?',
    a: 'You can still enquire. We work with lenders that assess applications with past defaults or limited credit history based on current affordability, income stability, and responsible lending criteria.',
    cats: ['bad-credit'],
  },
  {
    q: 'Can FIFO or self-employed workers apply?',
    a: 'Yes. We regularly assist FIFO workers (with payslips and roster confirmations), casual or contract employees, and ABN holders or sole traders seeking full-doc or low-doc vehicle finance.',
    cats: ['eligibility', 'business'],
  },
  {
    q: 'Can I repay early?',
    a: 'Many car loans allow extra repayments or early payout. However, early termination or break fees vary depending on the lender and whether your loan has a fixed or variable structure—we explain these clearly before you sign.',
    cats: ['repayments', 'refinancing'],
  },
];

export const TEAM_MEMBERS = [
  {
    name: 'Samir Patel',
    role: 'Principal Finance Broker',
    bio: 'Over 12 years helping Perth metro and regional WA buyers compare consumer and commercial vehicle finance options clearly.',
    bg: 'bg-mint-tint',
  },
  {
    name: 'Hannah McAllister',
    role: 'Senior Car Loan Specialist',
    bio: 'Specialises in new and used dealer purchases, private-sale PPSR checks, and refinancing existing car loans.',
    bg: 'bg-lime-tint',
  },
  {
    name: 'Liam O’Connor',
    role: 'Business & Asset Specialist',
    bio: 'Dedicated to ABN holders, WA tradies, and growing businesses financing work utes, vans, and multi-vehicle fleets.',
    bg: 'bg-mint-tint',
  },
  {
    name: 'Chloe Tran',
    role: 'Client & Settlement Coordinator',
    bio: 'Keeps paperwork simple from pre-approval through to dealer and private-seller settlements across Western Australia.',
    bg: 'bg-lime-tint',
  },
];
