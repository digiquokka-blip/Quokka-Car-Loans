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
  logo: 'https://lh3.googleusercontent.com/aida/ALJJyrDcop-rBiGJ0h12lEoYHkk6WVnLEA6fapDuhEYjYXEcN02w7dfqWHBChQBl2tEnp4EXvTT4-9UykJZdlNWNuTW0O6_Q6nvLniOtkpjP6JAG2pxnPPXImM68ACuy3E_lzyiIkRiuanv3c-4NZMF_T3-o0H_2Aal7pvlw6f-YlY_QmiFedMw7jN3QDhqsglbEDtHeY6AU0xqQqDAax1pRhOSzTZIkgnH09a6l9h-gDkmu3RGzxm5D6qfhv2SP',
  qIcon: 'https://lh3.googleusercontent.com/aida/ALJJyrA8EPPMKq7LFQ-TkE40QtY7-PTbPaXUZ5cugomL6G5H7C0ildnhUNiyc4BN-BfZ81U5Xq7y1H3bVQCnGkpfBwMyONm-sfe2abMFJXF7hlMhtkra7S3hn6S2686SKrVKwHQ5oUjY1WCaXpSWFoNpWLz_pXjuPhMkfzDT6pgrtayP9GB68JJWe3mgBS9a3r7SAZenK3EtFWPM2oCo1YF2hA4ulUXPYxrQYtOCKUfblw0E3aMD3lzbMLOPfxA',
  qGroupLogo: 'https://lh3.googleusercontent.com/aida/ALJJyrDRtTlaCXykkckJfMWJo9NhgyrxkNlWNrHcLN5eQTmtuKW5EDyVKQjs4Ugm1ImjdPIDgAWeEsIuaNm-ArKLLDf8n1TO0Wq-aePqX6IluihMrMA-AHJ6ONK7r-nWf71SAQRDSqJaLJyCa08GqIfz8U723Q-Nh-Soygu2uxBJqR985VuDO2lXt-04TgZRnTm1JINhE7bH2md37_Qz41NpOUsonmJSaFtSb5K8l8_DvSTODUVjlSM310tnAXts',
  mascotKeys: 'https://lh3.googleusercontent.com/aida/ALJJyrB0JBj2pjvMNeq4kBznXSB5PQ7qk_LPitArmYC9CDgwi8K82b7AH3mGRjvj7bcX8dUEAPE_RUPQ7j3XaVsArNvGv59nm06k6vzEAJ8xKk9plcsjWXmp9gjJW69XPiwIIiCc2_ZwbaAT5dyN5uFwsJWkcoHWOBZOhJoAt5q5nb421e9g2QQIAHp0-Eq97OYNONvNTW-22KNKj9Uz0uHhO2FF3xRnakehQHwvrAkz1mGUyKEWl8BBr9iFz3op',
  mascotCar: 'https://lh3.googleusercontent.com/aida/ALJJyrAs5FhBye6GCslZSYaySp5Vqm7yNXEKo5VcwCRjZriG-NHSUFWGjlOru1kASl3ASJsHXAaINluM820FEKt_AK2jE0KYde0XVVXry5PzGNXlck4DsdqjmRxX1TIBjlvj1FR_U0nN2Xllk5Q6UfJfA_v7vey8wO4bepAlyUT4sw6hkSJVJ62xdA0y5YHUmcEDI6Up8VTl5D6zpKQBzQAk5-2xehbx0thWRhmDaPJeycSRxMP1rZh8wM9X_WnH',
  mascotDriving: 'https://lh3.googleusercontent.com/aida/ALJJyrDms3iZuYQzPnYX6U9-VwgxtixmlwaogbdGrMCH9iOvZtqn3JLPob1r9n0sOSaWR0CAnzpFWCDJoChBzklcBAE8ldkkIcFwVabi-oFbn21n96WsirI8DQMzpXiWNS3_-D8H9-SagsQm0ZvFrCw9K9EjMnbsGXLRClDOWfnq7z6JbGCnRXiJNIPfV2wW3xQ8dY8EtwOHCOy46E7cqUQLil-XBRwEmRuL-t2ItLJj-XBQ14IiWB9-izGl-wKc',
  mascotClipboard: 'https://lh3.googleusercontent.com/aida/ALJJyrCJ0a4ZA40qKz5ASNvOwTa-fTLlSku9KzQh18rZQotudvthDh6dURqFpb55LV0H_uZga3DiLxam60kEiW8cP7dbzBlHcwvGxEgm2ErbMvFI_zf2VaMg6kfZtaprslFzFvnPgcSB3sQ70AxN4wmMVGrJE0NMyRKJikkYgE19aCubh627PCXeXc-KOKRiaDl59FnhtXRIiwQJARciIAuwXVzPOKYqNw9gOTTOhk6lWebU4Vb4cqf2zeTjhTo',
  mascotMotorbike: 'https://lh3.googleusercontent.com/aida/ALJJyrDNpW4Y1g-Xp9Y5ZE6o8n-fKp0nEQg1Nwbg0uPUOWg2pY_W7PIP1FnjSbSDu8zsgv6AhffKIPaHFWt_hMfsduTLjBXYquZsS0_qyJHUyMTtKZQVvD-5zkgFpibwrEOzSSP0t7lQxMeB6JzFn60ZoigO6mnT5ugPo-w9ULrcvgjJzo1rJmOFWGXph_MSEGiJFFG-4I5Qh7Qr6X5Nvy4-dPzPvrus31LOMkPqTliabuqfU0NEObpW_eBbTOJK',
  blogWaCarBuying: 'https://lh3.googleusercontent.com/aida/ALJJyrBlx3s6HopW7TgjJ81_MfMkQ1lHL2V5FP7fpJpnEEzbzlKAI1xOY7cpA-BZl64gBVuZlx2sSUwnWdwuZVa8qPMWs1shoXR6SiRa2SQQD-432BPuxJUrPHPZw40EAg_Guhcj2yxy2YRRDeMYmhYA_G50JvVQ6lh9cI9oaZD_lwxIIL6H5LeKdYdWmb79mLHtxJzRZnZ4sgP088t_h6sLCQabaygS_fAtakgSAwfGoKDqNhkpLCNrcnuAHDgBSCk',
  waRoadTripCaravan: 'https://lh3.googleusercontent.com/aida/ALJJyrBf94dMHEUaIdyHb_rIaZTH4n8yk17DRha5bwrM7KMxWzCm7RgFfEMMiiTLC50-uqsVM3-r26prLeV04-oopVuNBBD9oAsV96TMBVNztXDFz5Uii9s0UvPQ4zsVIQxZUvy5Q80l95iUQqHdm2ypmg7c7lVjxxyvbPjhxmP3PF-aOPU93l-LJTdV1friYUjAM7smwfsIzvUYSPynnX_cQwV49iH9C0v4WSF7jNmkAxHkrfvNHBzWOrFqTXGjq4OFHA',
} as const;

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
