import logoUrl from '../assets/images/quokka-car-loans-logo.png';
import qIconUrl from '../assets/images/q-icon-mark.png';
import qGroupLogoUrl from '../assets/images/q-group-logo.png';
import mascotKeysUrl from '../assets/images/mascot-keys.png';
import mascotCarUrl from '../assets/images/mascot-car.png';
import mascotDrivingUrl from '../assets/images/mascot-driving.png';
import mascotClipboardUrl from '../assets/images/mascot-clipboard.png';
import mascotMotorbikeUrl from '../assets/images/mascot-motorbike.png';
import blogWaCarBuyingUrl from '../assets/images/blog-wa-car-buying.jpg';
import waRoadTripCaravanUrl from '../assets/images/wa-road-trip-caravan.jpg';

export type RouteId =
  | 'home'
  | 'about'
  | 'services'
  | 'new-car-loans'
  | 'used-car-loans'
  | 'private-sale-loans'
  | 'refinancing'
  | 'bad-credit-car-loans'
  | 'business-vehicle-finance'
  | 'novated-leasing'
  | 'caravan-motorbike-leisure-loans'
  | 'blog'
  | 'blog-article'
  | 'faq'
  | 'contact';

export type LegalDocId = 'privacy' | 'credit-guide' | 'terms';

export const ASSETS = {
  logo: logoUrl,
  qIcon: qIconUrl,
  qGroupLogo: qGroupLogoUrl,
  mascotKeys: mascotKeysUrl,
  mascotCar: mascotCarUrl,
  mascotDriving: mascotDrivingUrl,
  mascotClipboard: mascotClipboardUrl,
  mascotMotorbike: mascotMotorbikeUrl,
  blogWaCarBuying: blogWaCarBuyingUrl,
  waRoadTripCaravan: waRoadTripCaravanUrl,
} as const;

export type AssetKey = keyof typeof ASSETS;

export const SITE = {
  brand: 'Quokka Car Loans',
  phoneDisplay: '1800 786 552',
  phoneHref: 'tel:1800786552',
  email: 'hello@quokkacarloans.com.au',
  address: 'Level 2, 25 Richardson St, West Perth WA 6005',
  hours: 'Monday – Friday, 8:30 am – 5:00 pm AWST',
  hoursNote: 'Saturday & after-hours appointments available on request',
};

export interface NavServiceItem {
  slug: RouteId;
  title: string;
  shortDesc: string;
  icon: string;
  homeDesc: string;
  loanOptionLabel: string;
}

export const SERVICE_NAV_ITEMS: NavServiceItem[] = [
  {
    slug: 'new-car-loans',
    title: 'New Car Loans',
    shortDesc: 'Dealer purchases, EVs & pre-approval',
    homeDesc: 'Flexible finance for brand-new vehicles bought through Perth and WA dealerships.',
    icon: 'directions_car',
    loanOptionLabel: 'New Car Loan',
  },
  {
    slug: 'used-car-loans',
    title: 'Used Car Loans',
    shortDesc: 'Pre-owned cars & PPSR history checks',
    homeDesc: 'Practical loan structures for quality pre-owned cars, SUVs, and utes.',
    icon: 'time_to_leave',
    loanOptionLabel: 'Used Car Loan',
  },
  {
    slug: 'private-sale-loans',
    title: 'Private Sale Loans',
    shortDesc: 'Buy safely from a private seller',
    homeDesc: 'Support with vehicle checks, paperwork, and settlement when buying privately.',
    icon: 'handshake',
    loanOptionLabel: 'Private Sale Loan',
  },
  {
    slug: 'refinancing',
    title: 'Refinancing',
    shortDesc: 'Review your current loan & terms',
    homeDesc: 'Review your current car loan to see if a different structure suits your budget better.',
    icon: 'autorenew',
    loanOptionLabel: 'Refinancing',
  },
  {
    slug: 'bad-credit-car-loans',
    title: 'Bad Credit Car Loans',
    shortDesc: 'Respectful options for imperfect credit',
    homeDesc: 'Respectful assessment for past credit bumps, subject to responsible lending criteria.',
    icon: 'support_agent',
    loanOptionLabel: 'Bad Credit Car Loan',
  },
  {
    slug: 'business-vehicle-finance',
    title: 'Business Vehicle Finance',
    shortDesc: 'Utes, vans & fleets for ABN holders',
    homeDesc: 'Chattel mortgage and commercial finance for WA sole traders, tradies, and companies.',
    icon: 'local_shipping',
    loanOptionLabel: 'Business Vehicle Finance',
  },
  {
    slug: 'novated-leasing',
    title: 'Novated Leasing',
    shortDesc: 'Salary packaging via your employer',
    homeDesc: 'Salary-packaged vehicle arrangements coordinated with you and your employer.',
    icon: 'badge',
    loanOptionLabel: 'Novated Leasing',
  },
  {
    slug: 'caravan-motorbike-leisure-loans',
    title: 'Caravan, Motorbike & Leisure Loans',
    shortDesc: 'Caravans, bikes, boats & trailers',
    homeDesc: 'Finance for caravans, camper trailers, motorbikes, and boats built for WA weekends.',
    icon: 'rv_hookup',
    loanOptionLabel: 'Caravan, Motorbike & Leisure Loan',
  },
];

export const SERVICE_SLUGS = new Set<RouteId>(SERVICE_NAV_ITEMS.map((i) => i.slug));
