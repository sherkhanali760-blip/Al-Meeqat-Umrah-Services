export interface UmrahPackage {
  id: string;
  title: string;
  category: 'Classic' | 'Family' | 'Ramadan & Luxury';
  duration: string;
  priceFrom: string;
  makkahHotel: string;
  madinahHotel: string;
  walkDistance: string;
  highlights: string[];
  summary: string;
}

export interface JourneyStep {
  number: string;
  title: string;
  timing: string;
  description: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  origin: string;
  journey: string;
}

export interface SubmittedInquiry {
  reference: string;
  fullName: string;
  email: string;
  phone: string;
  message: string;
  submittedAt: string;
  agentReply?: string | null;
  asyncAccepted?: boolean;
}

export const IMAGES = {
  heroHaram: '/src/assets/images/hero_masjid_haram_1797675271387.jpg',
  madinahCourtyard: '/src/assets/images/service_madinah_courtyard_1797675270477.jpg',
  hotelSanctuary: '/src/assets/images/service_hotel_sanctuary_1797675270855.jpg',
  islamicArches: '/src/assets/images/journey_islamic_arches_1797675272022.jpg',
} as const;

export const TRUST_FACTS = [
  { value: '14+ Years', label: 'Licensed Umrah guidance' },
  { value: '250 m', label: 'Max walk to Haram gates' },
  { value: '100%', label: 'Saudi Umrah visa handled' },
  { value: '24/7', label: 'On-ground Mutawif care' },
] as const;

export const SERVICES = [
  {
    number: '01',
    title: 'Umrah Visa & Flight Coordination',
    subtitle: 'Documentation · Direct routing · Arrival meet',
    description:
      'Complete processing of your Saudi Umrah visa, Rawdah permit scheduling, and coordinated flight itineraries from major international hubs with airport reception in Jeddah or Madinah.',
    featured: true,
    image: IMAGES.madinahCourtyard,
    imageAlt: 'Morning sunlight across Masjid an-Nabawi courtyard shading umbrellas in Madinah',
  },
  {
    number: '02',
    title: 'Haram-Adjacent Accommodations',
    subtitle: 'Makkah · Madinah · Daily breakfast',
    description:
      'Quiet, restful five-star and boutique stays carefully chosen within a short, level walk of Masjid al-Haram and Masjid an-Nabawi so every prayer feels unhurried.',
    featured: false,
    image: IMAGES.hotelSanctuary,
    imageAlt: 'Minimalist serene hotel suite with brushed brass Islamic geometric screen',
  },
  {
    number: '03',
    title: 'Private Haramain & Chauffeur Transfers',
    subtitle: 'High-speed rail · Private SUVs',
    description:
      'Seamless luggage-assisted transfers between Jeddah airport, Makkah, and Madinah via reserved Haramain High-Speed Railway seats or private air-conditioned vehicles.',
    featured: false,
    image: null,
    imageAlt: '',
  },
  {
    number: '04',
    title: 'Scholar-Led Guidance & Ziyarat',
    subtitle: 'Small groups · Historical sites',
    description:
      'Calm, authentic instruction on the rites of Ihram, Tawaf, and Sa’i led by experienced scholars, alongside unhurried visits to Quba, Uhud, and sacred landmarks.',
    featured: false,
    image: null,
    imageAlt: '',
  },
] as const;

export const PACKAGES: UmrahPackage[] = [
  {
    id: 'classic-8-night',
    title: 'Essential Makkah & Madinah',
    category: 'Classic',
    duration: '8 Nights · 9 Days',
    priceFrom: '$1,890',
    makkahHotel: '4-star Haram Courtyard',
    madinahHotel: '4-star Central Northern Piazza',
    walkDistance: '240 m walk to gates',
    summary:
      'A balanced, thoughtfully paced pilgrimage designed for first-time pilgrims and working professionals seeking clear guidance and reliable comfort.',
    highlights: [
      'Umrah visa issuance and Rawdah slot reservation',
      '4 nights in Makkah and 4 nights in Madinah with breakfast',
      'Haramain High-Speed Railway transfer between both cities',
      'Guided group Umrah performance and Ziyarat tour',
    ],
  },
  {
    id: 'family-10-night',
    title: 'Multi-Generational Family Umrah',
    category: 'Family',
    duration: '10 Nights · 11 Days',
    priceFrom: '$2,450',
    makkahHotel: '5-star Suites near King Fahd Gate',
    madinahHotel: '5-star Family Suites near Gate 310',
    walkDistance: '120 m level walk',
    summary:
      'Spacious interconnected rooms, wheelchair assistance upon request, and private family vehicles built around children and elderly parents.',
    highlights: [
      'Dedicated private airport and intercity SUV transfers',
      'Flexible pacing with private family Mutawif guidance',
      'Step-free Haram access routes and mobility support',
      '5 nights in Makkah and 5 nights in Madinah with half-board option',
    ],
  },
  {
    id: 'sanctuary-12-night',
    title: 'Haram-View Sanctuary Retreat',
    category: 'Ramadan & Luxury',
    duration: '12 Nights · 13 Days',
    priceFrom: '$3,680',
    makkahHotel: '5-star Kaaba-View Clock Tower Residences',
    madinahHotel: '5-star Green Dome Facing Hotel',
    walkDistance: 'Direct courtyard access',
    summary:
      'Reserved for Ramadan, school breaks, and couples preferring serene privacy, direct mosque frontage, and concierge coordination throughout the stay.',
    highlights: [
      'Guaranteed Kaaba-view or courtyard-facing suite tiers',
      'Fast-track Jeddah arrival lounge and chauffeur service',
      'Daily suhoor/iftar or breakfast dining in quiet lounges',
      'Private scholar companion for tailored Ziyarat sessions',
    ],
  },
];

export const JOURNEY_STEPS: JourneyStep[] = [
  {
    number: '01',
    title: 'Personal Consultation & Visa',
    timing: 'Before departure',
    description:
      'Share your preferred dates and rooming needs. Our desk prepares your Umrah visa, flight options, and Rawdah prayer permit without guesswork.',
  },
  {
    number: '02',
    title: 'Arrival & Ihram Preparation',
    timing: 'Day 1',
    description:
      'Meet our local host directly after customs. Receive a calm briefing on Meeqat etiquette, Ihram timing, and direct transfer to your hotel.',
  },
  {
    number: '03',
    title: 'Makkah & Guided Umrah',
    timing: 'Days 2–5',
    description:
      'Perform Tawaf and Sa’i at an unhurried hour accompanied by your Mutawif, followed by quiet days dedicated to prayer and reflection.',
  },
  {
    number: '04',
    title: 'Madinah & Sacred Ziyarat',
    timing: 'Days 6–9',
    description:
      'Travel smoothly to Madinah for peaceful mornings near the Prophet’s Mosque, accompanied by visits to Quba Mosque and Mount Uhud.',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    quote:
      'Traveling with my seventy-four-year-old mother felt daunting before we spoke with Al-Meeqat. Every gate route, wheelchair request, and train seat was already handled when we landed.',
    name: 'Tariq Mahmood',
    origin: 'Birmingham, UK',
    journey: '10-Night Family Umrah · February 2026',
  },
  {
    id: 't2',
    quote:
      'Nothing was rushed. Our guide met us after Isha when the courtyard was calmer, walked us through every du’a with clarity, and let our family absorb the moment in peace.',
    name: 'Nadia Benali',
    origin: 'Toronto, Canada',
    journey: '8-Night Classic Umrah · January 2026',
  },
  {
    id: 't3',
    quote:
      'From the first message to the drive back to Jeddah, responses were honest and prompt. Staying steps from the piazza meant we never missed Fajr at the Haram.',
    name: 'Yusuf Al-Khatib',
    origin: 'Kuala Lumpur, Malaysia',
    journey: '12-Night Sanctuary Retreat · March 2026',
  },
];
