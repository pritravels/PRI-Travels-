import {
  CurrencyCode,
  Destination,
  ExperienceItem,
  Testimonial,
  TourPackage,
  TravelGuideArticle,
} from '../types/travel';

export const BRAND_IMAGES = {
  logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDvIUL6nLmTf82IWwQ6Bx9dGPkBcVDQMLPdqCuPPIyerj9XUiFjcQP75_P5KOMCiZ3-QgaZOxjoIzGKlUWPUgD0DciPQ_u78sIRhjdO5avxIaIOqKGJTtI6rUt9-MGw3342vm9KLFW6pWTgJfI0GwVCO7BKbyyx91nE2aXGZ3OxSOX8hveHS75TwHDSp8oItmSiRzHxPHA1Dfxu6xgd7RS16ZfSKi57Jo184-huqyY',
  profileAvatar:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAHVjSRx5kDn16q39gynrFajkibuk-QcfQ4reiblYEUTf_g28bisLi6deWyTYks_yyuFsOTlBkRBGFbvFu4OmUQalE6v1qJSorfmJXg1-JuMjKfb8IO-JVCqCHsxyVoYGD3_vIz59a9pFmrrVQvyVWQMRBnNILbms0eoUTXqZxy0QRxOFzej39m9opsNIf4GqwFzplYyv3K0XVlxu1gZg9elup7iG_F1cFbG54xNzs',
  heroElla:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuASeOAPOjjzImx8clhwldJQ6C9fTulkH6VJz6BV2jc7vAydPoEOLS_J4UNSPOXGHaFspL9-UCGoPZa1G9XlGrThq_fPLzXU-n2shaBIK67y8yr5dXPoAfAExVTARMz80ETpjJS8aeHxYVtvrZxZIhPHRP-P6WNovFSyULNf1SKWmkF6zip9DeTZRsN76KC4NJqJTomjnd282V55GLR6YOLev2Z72on8LKksnPTTTQA',
};

export const CURRENCY_RATES: Record<CurrencyCode, { symbol: string; rate: number }> = {
  USD: { symbol: '$', rate: 1 },
  LKR: { symbol: 'LKR ', rate: 298 },
  EUR: { symbol: '€', rate: 0.92 },
};

export function formatPrice(amountUsd: number, currency: CurrencyCode): string {
  const { symbol, rate } = CURRENCY_RATES[currency];
  const converted = Math.round(amountUsd * rate);
  if (currency === 'LKR') {
    const roundedLkr = Math.round(converted / 500) * 500;
    return `${symbol}${roundedLkr.toLocaleString('en-US')}`;
  }
  return `${symbol}${converted.toLocaleString('en-US')}`;
}

export const DESTINATIONS: Destination[] = [
  {
    id: 'ella',
    name: 'Ella & The Nine Arch Bridge',
    kicker: 'Highlands',
    metaNote: '1,041m Elevation',
    regionKey: 'highlands',
    summary:
      'Misty mountain trails, emerald tea plantations, hidden cold-water waterfalls, and the iconic colonial viaduct.',
    fullDescription:
      'Cradled in Sri Lanka’s misty Uva highlands, Ella pairs sweeping ridge walks with century-old railway engineering. Wake to cloud-swept valleys, hike Little Adam’s Peak at first light, and watch the blue highland express glide across the stone Nine Arch Bridge.',
    bestSeason: 'January – May & August – September',
    elevationOrCoast: '1,041m Highland Ridge',
    featured: true,
    imageUrl: BRAND_IMAGES.heroElla,
    imageAlt: 'Ella highlands and Nine Arch Bridge surrounded by lush misty tea hills',
    signatureExperiences: [
      'Private sunrise walk across Nine Arch Bridge before crowds arrive',
      'Guided tea tasting at a boutique Uva highland estate',
      'Chilled waterfall plunge at Diyaluma upper infinity pools',
    ],
    recommendedStay: 'Nine Skies Villa or 98 Acres Resort & Spa',
    relatedTourIds: ['sri-lanka-highlights', 'island-escape'],
  },
  {
    id: 'sigiriya',
    name: 'Sigiriya',
    kicker: 'UNESCO Heritage',
    regionKey: 'triangle',
    summary: 'Ancient 5th-century citadel and sky palace rising above the emerald canopy.',
    fullDescription:
      'Towering 200 meters above royal water gardens, King Kashyapa’s fifth-century Lion Rock fortress stands as one of Asia’s greatest feats of urban planning and fresco art. Ascend at dawn with our archaeologist guide as mist lifts from the Cultural Triangle.',
    bestSeason: 'January – September',
    elevationOrCoast: '349m Granite Monolith',
    featured: false,
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBKq91PGRqdy3uIPN6pWFuJbenUPUrCMiW19fezZaOvhV2NDcu6NV3nHxWFtkePuGJk3rwDH1HhCmH6CI_H7HAAsi9nk2p0A7FbBDPdqTjbqa-SU3mYIIehbdr7NxAfn2YMmRYXdq1mnJ6N0LrwFh2bJFOZQdJrwJM8jd8IGYcspLpktyEheXg-yLt6IcREfVbtU1BNyV3hDQJFSMnVhugDgctwrVF6TeMz5zxtilk',
    imageAlt: 'Sigiriya Lion Rock rising from lush Sri Lankan jungle canopy at sunrise',
    signatureExperiences: [
      'First-entry sunrise climb of Sigiriya Rock Fortress',
      'Pidurangala ridge sunset overlooking the Lion Rock',
      'Private village lake catamaran & woodfire lunch in Habarana',
    ],
    recommendedStay: 'Water Garden Sigiriya or Ulagalla by Uga',
    relatedTourIds: ['sri-lanka-highlights', 'cultural-heritage'],
  },
  {
    id: 'galle-fort',
    name: 'Galle Fort',
    kicker: 'Southern Bastion',
    regionKey: 'coast',
    summary: '17th-century ramparts, artisan jewelry ateliers, and restored spice merchant villas.',
    fullDescription:
      'Inside 17th-century coral-and-granite Dutch ramparts lies a living museum of cinnamon merchant mansions, boutique galleries, and sunset promenade walks overlooking the Indian Ocean.',
    bestSeason: 'December – April',
    elevationOrCoast: 'UNESCO Maritime Citadel',
    featured: false,
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBzydUFxF-pqE97EoiEIpU34D32h2CM1avatVRDLka-6WsFf4HF7NPkjK3eY9rQGFqC2Wv5qJBNAqLitUERKStLKWvhyHBeWuH3nOUypn0D4yHpP8kJk7RTE8myXpk4dM1MOxdAUZDxPP6_KMwW6v5Uj56lNojohuxB7BkMFjkI3xfkh8mvT66hqN4_t-aYBMHgIlge4CxnMCwtKTtSTYHemL_KWo9r9HDg9zZiZwc',
    imageAlt: 'Historic cobblestone streets and Dutch colonial architecture of Galle Fort at sunset',
    signatureExperiences: [
      'Private curator walking tour of hidden colonial courtyards',
      'Cinnamon & gemological atelier visit with local artisans',
      'Chef-hosted Dutch-Ceylonese dinner inside a restored mansion',
    ],
    recommendedStay: 'Amangalla or Galle Fort Hotel',
    relatedTourIds: ['sri-lanka-highlights', 'island-escape'],
  },
  {
    id: 'kandy',
    name: 'Kandy',
    kicker: 'Sacred Kingdom',
    regionKey: 'triangle',
    summary: 'Royal botanical gardens and the revered Temple of the Tooth.',
    fullDescription:
      'Sri Lanka’s last royal highland capital blends mist-rimmed Kandy Lake, sacred Buddhist evening drumming rituals at Sri Dalada Maligawa, and 147 acres of rare tropical flora at Peradeniya.',
    bestSeason: 'December – April & July – August',
    elevationOrCoast: '500m Royal Basin',
    featured: false,
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCTdH1h3d9gZJbTpnid2vPSE_9TSntBQXWcaobuKJxTRmQ_5Vt03nNm0oVwhRel_JulTyGYjwAx07h_04VLUwcMK8mX90F9rgX9f3kPTHuyc0m7oHA5eIY7CRoR2Qqs4n6x8zZaJ5HV5f1vh1p0tW8ThBux_gcjfidOYfazIT8RMzI-UIbs-vXFQIKNowPFJMRg5ydteB4pxMhxnMntzZbBpTvGRx9mgK6sYwKFAKo',
    imageAlt: 'Golden roofed Temple of the Sacred Tooth Relic beside tranquil Kandy Lake',
    signatureExperiences: [
      'VIP evening Thevava offering ceremony at Temple of the Tooth',
      'Private spice & Kandyan heritage estate walk',
      'First-class scenic train departure from Kandy toward Hatton & Ella',
    ],
    recommendedStay: 'Kings Pavilion or Malabar House',
    relatedTourIds: ['sri-lanka-highlights', 'cultural-heritage'],
  },
  {
    id: 'yala',
    name: 'Yala National Park',
    kicker: 'Wild Frontier',
    regionKey: 'wildlife',
    summary: 'Dense coastal scrub harboring the world’s highest leopard density.',
    fullDescription:
      'Where weathered granite outcrops meet coastal lagoons and dry monsoon forest, Yala is home to the elusive Sri Lankan leopard, sloth bears, mugger crocodiles, and roaming bull elephants.',
    bestSeason: 'February – July',
    elevationOrCoast: 'Coastal Dry-Zone Reserve',
    featured: false,
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDs3TZPrpyg1mPuhPsFiC9yX387uZeGGKAo1dNdocXuvxpLM6fhd2h3CmDmcI_1yD0-r7VS3QoxFQpQJVHOhFegLLffx4eg1ioNI_CqiyMxC3C4iYWMBwQcFr1ftnsoT6SVpx_w01DCaTtnBE6JLvJfYGp6wXOpCQOoRL_pyQw_Bs6fEFxBh26bY7kVzZgfNREhRMX6NU5mlFCTN3Hu0HZ5G-Q43JQOOoj4q3aG25o',
    imageAlt: 'Sri Lankan leopard resting on a granite boulder in Yala National Park at golden hour',
    signatureExperiences: [
      'Private customized open-top 4x4 game drives with senior tracker',
      'Quiet Block V & lesser-visited eastern buffer tracks',
      'Bush sundowners overlooking untouched Indian Ocean dunes',
    ],
    recommendedStay: 'Wild Coast Tented Lodge or Chena Huts by Uga',
    relatedTourIds: ['wild-sri-lanka-safari', 'island-escape'],
  },
  {
    id: 'nuwara-eliya',
    name: 'Nuwara Eliya',
    kicker: 'Little England',
    regionKey: 'highlands',
    summary: 'Cascading waterfalls, crisp mountain air, and premier single-origin tea estates.',
    fullDescription:
      'Set nearly two kilometers above sea level, Nuwara Eliya preserves manicured colonial tea bungalows, frost-kissed cloud forest trails in Horton Plains, and aromatic single-estate Pekoe tastings.',
    bestSeason: 'January – May',
    elevationOrCoast: '1,868m Cloud Country',
    featured: false,
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBhRkR38SDXuZjPz1dB1l3S03yOi6dclSv1bK6z60lfm92CeJLXVV_POh8jdnRxM8bQkaDEm6P_ijrdjf349Yr9KSPxufzJM0HZ0uO-UI_uYAwmoSeh2qMe870Rtc1K6e8ysDd-Uwf3BB-NXuY2YbjlIC6gdK6GVNF3LwKvhDhQXvHHG0b9tET-ti0HzoB7v7SDmXJc4bdMiVabGMUv-eWd-85e4mpiJsWeQQqtz3E',
    imageAlt: 'Rolling green tea estates and colonial hill country manor in Nuwara Eliya',
    signatureExperiences: [
      'Private tea planter’s bungalow high tea & estate tour',
      'Dawn trek through Horton Plains to World’s End escarpment',
      'Single-origin orthodox tea blending workshop',
    ],
    recommendedStay: 'Ceylon Tea Trails or The Grand Hotel Heritage Wing',
    relatedTourIds: ['sri-lanka-highlights', 'island-escape'],
  },
  {
    id: 'mirissa',
    name: 'Mirissa',
    kicker: 'Coastal Haven',
    regionKey: 'coast',
    summary: 'Blue whale maritime expeditions, sunset palm hills, and secluded golden sands.',
    fullDescription:
      'Along Sri Lanka’s palm-fringed southern arc, Mirissa and Weligama offer calm turquoise bays, seasonal blue whale sightings just offshore, and private clifftop sanctuaries designed for slow coastal living.',
    bestSeason: 'November – April',
    elevationOrCoast: 'Southern Reef Coast',
    featured: false,
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCHPCbIU5AFYBIklY1Pd0hk5ikaMaBp2dizm_uxYSwZwzfSEM4Vyb0dnm170yPzp8v1E1SVa0TKDvQxDKTOQWTq9s3aiTFVLFlNunHgrlTNXiL1_dOIlxWYn_t79aWF90Kbbp9jdXOnFrU1dTJj-gDYUtrs-gO34mi5e06l3r2eWeW9cV0H8GWAMgaGfiYCl8MypmBYDhu3JBXRmYvMeB3cA3l4JO2SJ8e95dLnHg8',
    imageAlt: 'Turquoise bay with leaning coconut palms over golden sand beach in Mirissa at sunset',
    signatureExperiences: [
      'Ethical private catamaran excursion for blue whales & spinner dolphins',
      'Sunset champagne picnic on a hidden Tangalle cove',
      'Private surf coaching & oceanfront Sri Lankan seafood barbecue',
    ],
    recommendedStay: 'Cape Weligama or Malabar Hill',
    relatedTourIds: ['island-escape'],
  },
];

export const TOUR_PACKAGES: TourPackage[] = [
  {
    id: 'sri-lanka-highlights',
    title: 'Sri Lanka Highlights',
    badge: 'Most Popular',
    badgeVariant: 'secondary',
    durationLabel: '7 Days / 6 Nights',
    days: 7,
    nights: 6,
    rating: 4.98,
    reviewsCount: 142,
    routeSummary: 'Colombo • Sigiriya Rock • Kandy • Scenic Train • Ella • Galle Fort',
    categories: ['All Expeditions', 'Heritage & Culture', 'Scenic Highlands'],
    regions: ['all', 'triangle', 'highlands', 'coast'],
    experiences: ['bespoke', 'heritage'],
    highlights: ['5-Star & Boutique Heritage Stays', 'Chauffeur & 1st Class Scenic Train'],
    priceUsd: 1250,
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCIww-I3JkDh3pVEM7T4Zf0WiXD3vyOsDJzzEKv2uOS1HI7yLW-JXiNn3nJ3pW30AynxZIC53deJtl1hmBEOoVlcVaChPOQL3LP8aTXKeksGvG-qSz1FRWZi9LU5N1cqHPWOoh7z7mC7oGhNIfn59JDMMpYKhzi2S3vQ4NnKjZV2r9WAMFcD6G7isw0Ju82UNxvpmmcAnLEXcOj_ElSTxnP4QYnZYSnF0RHppVDKxg',
    imageAlt: 'Scenic hill country tea plantation landscape in Sri Lanka',
    overview:
      'Our signature one-week arc across the Cultural Triangle, misty tea mountains, and the historic southern ramparts of Galle Fort. Crafted for first-time visitors seeking effortless pacing without sacrificing depth.',
    inclusions: [
      'Private climate-controlled luxury SUV with SLTDA-certified chauffeur-guide',
      '6 nights in vetted 5-star & boutique heritage properties with daily breakfast',
      'Reserved 1st-class observation train seats from Kandy to Ella',
      'VIP fast-track arrival assistance at Bandaranaike International Airport',
      '24/7 Colombo & Galle WhatsApp travel concierge',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival & Cultural Triangle Sanctuary',
        location: 'Colombo Airport → Sigiriya',
        description:
          'Private airport greeting with chilled king coconut and direct highway transfer to the lush heart of the Cultural Triangle.',
        stay: 'Water Garden Sigiriya',
        highlights: ['VIP airport welcome', 'Evening lakeside aperitif'],
      },
      {
        day: 2,
        title: 'Lion Rock Sunrise & Village Flavors',
        location: 'Sigiriya & Habarana',
        description:
          'Beat the sun up Sigiriya’s granite frescoes, then glide by wooden outrigger across a lotus lake to a clay-pot village lunch.',
        stay: 'Water Garden Sigiriya',
        highlights: ['Early-access Sigiriya climb', 'Woodfire village culinary host'],
      },
      {
        day: 3,
        title: 'Golden Caves & Sacred Kandy',
        location: 'Dambulla → Matale → Kandy',
        description:
          'Explore the 1st-century painted rock temples of Dambulla, walk a private organic spice garden, and attend evening temple drumming in Kandy.',
        stay: 'Kings Pavilion Kandy',
        highlights: ['Dambulla UNESCO caves', 'Evening Temple of the Tooth ceremony'],
      },
      {
        day: 4,
        title: 'Emerald Tea Trails by Rail',
        location: 'Kandy → Nanu Oya → Nuwara Eliya',
        description:
          'Board the legendary highland train through misty pine ridges and cascading waterfalls, arriving for fireside dining in an estate bungalow.',
        stay: 'Ceylon Tea Trails',
        highlights: ['Reserved 1st-class rail', 'Single-estate tea tasting'],
      },
      {
        day: 5,
        title: 'Nine Arch Viaduct & Little Adam’s Peak',
        location: 'Ella Highlands',
        description:
          'Walk the ridge line above Ella Gap at sunrise and take a private tuk-tuk down back-country tea lanes to the Nine Arch Bridge.',
        stay: 'Nine Skies Ella',
        highlights: ['Nine Arch Bridge morning walk', 'Highland infinity pool'],
      },
      {
        day: 6,
        title: 'Ramparts of the Indian Ocean',
        location: 'Ella → Galle Fort',
        description:
          'Descend from the cloud forests to the sun-washed cobblestone lanes of Galle Fort for an afternoon curator walk and rampart sunset.',
        stay: 'Amangalla / Galle Fort Hotel',
        highlights: ['Guided heritage fort walk', 'Spice merchant courtyard dinner'],
      },
      {
        day: 7,
        title: 'Coastal Morning & Colombo Departure',
        location: 'Galle → Colombo',
        description:
          'Unwind with an oceanfront Ceylon breakfast before a smooth expressway transfer to Colombo or your onward beach sanctuary.',
        stay: 'Departure Transfer Included',
        highlights: ['Flexible departure timing', 'Colombo boutique stop if desired'],
      },
    ],
  },
  {
    id: 'island-escape',
    title: 'Island Escape: Mountain to Coast',
    badge: 'Best for Couples',
    badgeVariant: 'tertiary',
    durationLabel: '10 Days / 9 Nights',
    days: 10,
    nights: 9,
    rating: 5.0,
    reviewsCount: 98,
    routeSummary: 'Cultural Triangle • Tea Valleys • Yala Safari • Mirissa & Bentota',
    categories: ['All Expeditions', 'Scenic Highlands', 'Wildlife Safari'],
    regions: ['all', 'triangle', 'highlands', 'wildlife', 'coast'],
    experiences: ['bespoke', 'honeymoon', 'safari'],
    highlights: ['Private Oceanfront Villa Resets', 'Private Sunset Catamaran Cruise'],
    priceUsd: 1890,
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD7VXs6eJyDDKulC033PTgunZlWHy6L-iHXWCD0BTDL1Kjr3Rr1pP7UjWfFRpTaHA5CWl_J9omvo9rHLVSDQDgvjb6Qeq-xJRhvrwqKlCTc2o_FDTt2FZ-ySE5JbSZAgqd7CZY7jTlnX5ygl40W6810mrC3dxLTKgH1qPhhaDtSct5kaKubitPGP1HId5KV76AMhxz3tW6_R8jSH_t8E95aTp5GEIF63mrZk7hFTvU',
    imageAlt: 'Secluded luxury beachfront pool villa in southern Sri Lanka at sunset',
    overview:
      'An intimate 10-day honeymoon and couples journey uniting private tea planters’ bungalows, leopard tracking from tented wilderness lodges, and barefoot ocean villas.',
    inclusions: [
      '9 nights in romantic heritage bungalows, tented safari suites & ocean villas',
      'Private chauffeur-driven executive SUV throughout',
      '2 private 4x4 leopard safaris in Yala National Park',
      'Private sunset catamaran charter off Mirissa & Weligama',
      'Candlelit beach or tea-garden celebration dinner',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Welcome to the Spice Island',
        location: 'Colombo → Wallawwa Sanctuary',
        description:
          'Decompress straight after touchdown amidst two-hundred-year-old tropical gardens just twenty minutes from the runway.',
        stay: 'The Wallawwa',
        highlights: ['Garden spa welcome', 'Private courtyard supper'],
      },
      {
        day: 2,
        title: 'Ancient Monoliths & Lake Reflections',
        location: 'Sigiriya',
        description:
          'Journey north into the Cultural Triangle for a private sunset climb and twilight champagne overlooking the rock.',
        stay: 'Ulagalla by Uga',
        highlights: ['Private plunge-pool villa', 'Night-sky stargazing'],
      },
      {
        day: 3,
        title: 'Kingdom of Kandy',
        location: 'Dambulla → Kandy',
        description:
          'Morning cave temples followed by an intimate hillside retreat overlooking the Knuckles mountain range.',
        stay: 'Kandy House',
        highlights: ['Private botanical walk', 'Kandyan heritage suite'],
      },
      {
        day: 4,
        title: 'Colonial Tea Country',
        location: 'Hatton Tea Valleys',
        description:
          'Step back into 1920s planter elegance beside Castlereagh Reservoir with curated high teas and lakeside kayaking.',
        stay: 'Ceylon Tea Trails',
        highlights: ['All-inclusive bungalow butler', 'Planter’s dinner'],
      },
      {
        day: 5,
        title: 'Highland Mist & Scenic Rail',
        location: 'Hatton → Ella',
        description:
          'Ride the panoramic carriage into Ella and retreat to a hillside terrace tucked amid organic tea rows.',
        stay: 'Nine Skies Ella',
        highlights: ['1st-class train journey', 'Private veranda dining'],
      },
      {
        day: 6,
        title: 'Into the Leopard Coast',
        location: 'Ella → Yala Wilderness',
        description:
          'Descend to Sri Lanka’s southeastern dunes for an afternoon game drive and firelit dinner beside the surf.',
        stay: 'Wild Coast Tented Lodge',
        highlights: ['Cocoon tented suite', 'Dusk safari drive'],
      },
      {
        day: 7,
        title: 'Dawn Tracking in Yala',
        location: 'Yala National Park',
        description:
          'Set out at 5:30 AM with our master naturalist along quiet granite waterholes to track leopards and sloth bears.',
        stay: 'Wild Coast Tented Lodge',
        highlights: ['Sunrise 4x4 safari', 'Bush breakfast hamper'],
      },
      {
        day: 8,
        title: 'Clifftop Villas of the South',
        location: 'Yala → Weligama / Mirissa',
        description:
          'Arrive at your clifftop ocean sanctuary in time for a private afternoon catamaran sail along the southern bays.',
        stay: 'Cape Weligama',
        highlights: ['Private sunset catamaran', 'Infinity crescent pool'],
      },
      {
        day: 9,
        title: 'Galle Fort & Barefoot Horizon',
        location: 'Mirissa & Galle',
        description:
          'Morning ocean swim or whale watch, followed by late-afternoon gelato and boutique browsing along Galle’s ramparts.',
        stay: 'Cape Weligama',
        highlights: ['Galle Fort sunset walk', 'Farewell tasting menu'],
      },
      {
        day: 10,
        title: 'Southern Expressway to Departure',
        location: 'Weligama → Colombo Airport',
        description:
          'Seamless 2.5-hour coastal expressway drive straight to your flight with curated Ceylon tea gifts.',
        stay: 'Departure Transfer Included',
        highlights: ['Late villa check-out option', 'VIP airport assist'],
      },
    ],
  },
  {
    id: 'wild-sri-lanka-safari',
    title: 'Wild Sri Lanka Safari',
    badge: 'Wildlife Specialist',
    badgeVariant: 'primary-dark',
    durationLabel: '6 Days / 5 Nights',
    days: 6,
    nights: 5,
    rating: 4.95,
    reviewsCount: 86,
    routeSummary: 'Udawalawe Elephants • Yala Leopards • Bundala Birds • Sinharaja',
    categories: ['All Expeditions', 'Wildlife Safari'],
    regions: ['all', 'wildlife', 'coast'],
    experiences: ['safari', 'bespoke'],
    highlights: ['Luxury Tented Camps under Stars', 'Master Naturalist Tracker Included'],
    priceUsd: 1420,
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuB4T2DxdlWQTmZfJszTxO2wX3MYUomCrpIeMzVVh-5b6C1edhiJWjr0U5JXcr7i0lx3T9Ukf3CrIIoUP0uqU68FjqYaT8zgErMNc7_Bl3Ml8X6vBeOgaz7hXwvg8qLjmTdppd_oDaMxKi9mbUVhKH1uuRfq89nvKcyINXh8npqKX8lbXTGozceyHh_U0jlDnpCppcM2bCQPhJTOhllpMl_jq493v6Ai-4IIEekomEg',
    imageAlt: 'Wild Asian elephants walking across grassy shores in Sri Lanka',
    overview:
      'Designed for wildlife photographers and nature purists: six days spanning elephant savannahs, leopard-dense dry forests, coastal Ramsar wetlands, and UNESCO lowland rainforest.',
    inclusions: [
      'Private customized photography-ready 4x4 safari jeeps with beanbags & coolers',
      'Senior wildlife naturalist accompanying key park drives',
      '5 nights in boutique tented camps & rainforest eco-lodges',
      'All national park entrance permits, tracker fees & conservation levies',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Rainforest Canopy Arrival',
        location: 'Colombo → Sinharaja',
        description:
          'Head south into the last viable tract of primary tropical rainforest, alive with endemic blue magpies and purple-faced langurs.',
        stay: 'Rainforest Eco Lodge',
        highlights: ['Twilight birding walk', 'Naturalist briefing'],
      },
      {
        day: 2,
        title: 'Into Sinharaja & Udawalawe Plains',
        location: 'Sinharaja → Udawalawe',
        description:
          'Morning guided rainforest trek before continuing to the open grasslands of Udawalawe, home to over 600 wild Asian elephants.',
        stay: 'Kalu’s Hideaway / Elephant Camp',
        highlights: ['Endemic birding trail', 'Evening elephant corridor watch'],
      },
      {
        day: 3,
        title: 'Savannah Herds & Coastal Camps',
        location: 'Udawalawe → Yala',
        description:
          'Morning safari through Udawalawe’s reservoirs before transferring to your luxury tented camp bordering Yala.',
        stay: 'Leopard Trails Yala',
        highlights: ['Full morning Udawalawe drive', 'Campfire dinner'],
      },
      {
        day: 4,
        title: 'Full-Day Leopard Expedition',
        location: 'Yala National Park',
        description:
          'Spend dawn to dusk inside the park with gourmet picnic lunches at quiet river bends to maximize big-cat encounters.',
        stay: 'Leopard Trails Yala',
        highlights: ['Full-day Yala permit', 'Golden-hour photography'],
      },
      {
        day: 5,
        title: 'Bundala Lagoon & Southern Shores',
        location: 'Bundala → Tangalle',
        description:
          'Track painted storks, flamingos, and marsh crocodiles along Bundala’s wetlands before unwinding on quiet Tangalle sands.',
        stay: 'Anantara Peace Haven / Amanwella',
        highlights: ['Ramsar wetland safari', 'Sea turtle conservation walk'],
      },
      {
        day: 6,
        title: 'Ocean Sunrise & Return',
        location: 'Tangalle → Colombo',
        description:
          'Morning coastal relaxation and seamless private transfer along the Southern Expressway.',
        stay: 'Departure Transfer Included',
        highlights: ['Expressway transfer', 'Curated wildlife photo log'],
      },
    ],
  },
  {
    id: 'cultural-heritage',
    title: 'Cultural Heritage Journey',
    badge: 'Archaeological Deep-Dive',
    badgeVariant: 'neutral',
    durationLabel: '5 Days / 4 Nights',
    days: 5,
    nights: 4,
    rating: 4.92,
    reviewsCount: 64,
    routeSummary: 'Anuradhapura • Polonnaruwa • Dambulla Caves • Kandy',
    categories: ['All Expeditions', 'Heritage & Culture'],
    regions: ['all', 'triangle'],
    experiences: ['heritage', 'bespoke'],
    highlights: ['VIP Access to Sacred Ceremonies', 'Expert Architectural Historian Guide'],
    priceUsd: 980,
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBuCAHgpmJ4QmnHOd0HH802UhDCuF3cIVRQemwCVlUvlPlqzvPwmVi06yA9a3KXDl3n2OiEPBGKP2La5i5Sr9vcNvKtWkRnbfeVPZKkcBfUCitrI7UlqRbwtgQ3AakbNfWkWM9R3T1WbvXZ73hUQ7QKIPxP8miJ5-eE6r7K5fD_aiXp16oLm-jIJe-o51yctofxmL24SoHpV3SQJoIoGCdM9pLzFxwSytxFdKfE6qM',
    imageAlt: 'Ancient brick stupa Ruwanwelisaya in Anuradhapura Sri Lanka at sunrise',
    overview:
      'Trace 2,500 years of unbroken hydraulic civilization, towering brick dagobas, granite Buddha sculptures, and living monastic traditions across Sri Lanka’s Cultural Triangle.',
    inclusions: [
      'Licensed architectural & archaeological specialist guide',
      '4 nights in serene heritage estates & lakefront retreats',
      'All UNESCO Cultural Triangle entry passes included',
      'Private temple offering & blessing arrangement in Anuradhapura & Kandy',
    ],
    itinerary: [
      {
        day: 1,
        title: 'The Sacred First Capital',
        location: 'Colombo → Anuradhapura',
        description:
          'Travel north to ancient Anuradhapura and experience twilight oil-lamp prayers beneath the 2,300-year-old Jaya Sri Maha Bodhi.',
        stay: 'Ulagalla by Uga',
        highlights: ['Sacred Bodhi Tree twilight', 'Private scholar orientation'],
      },
      {
        day: 2,
        title: 'Stupas & Twin Ponds',
        location: 'Anuradhapura & Mihintale',
        description:
          'Cycle quiet forest paths among monumental dagobas and climb Mihintale, the hilltop cradle of Sri Lankan Buddhism.',
        stay: 'Ulagalla by Uga',
        highlights: ['Ruwanwelisaya dawn visit', 'Mihintale stone stairways'],
      },
      {
        day: 3,
        title: 'Medieval Splendor of Polonnaruwa',
        location: 'Polonnaruwa → Sigiriya',
        description:
          'Marvel at the colossal rock-carved Buddhas of Gal Vihara and medieval royal council chambers beside Parakrama Samudra.',
        stay: 'Aliya Resort / Water Garden',
        highlights: ['Gal Vihara granite carvings', 'Ancient reservoir sunset'],
      },
      {
        day: 4,
        title: 'Sky Fortress & Painted Caves',
        location: 'Sigiriya → Dambulla → Kandy',
        description:
          'Ascend Sigiriya at first light, inspect 2,000 square meters of cave murals in Dambulla, and arrive in royal Kandy by dusk.',
        stay: 'Kings Pavilion Kandy',
        highlights: ['Sigiriya sunrise ascent', 'Kandy evening puja'],
      },
      {
        day: 5,
        title: 'Royal Gardens & Return',
        location: 'Kandy → Colombo',
        description:
          'Morning stroll through Peradeniya’s giant bamboo groves and orchid houses before returning to Colombo.',
        stay: 'Departure Transfer Included',
        highlights: ['Peradeniya Royal Gardens', 'Private chauffeur transfer'],
      },
    ],
  },
];

export const IMMERSIVE_EXPERIENCES: ExperienceItem[] = [
  {
    id: 'wildlife-safari',
    icon: '🐘',
    iconBgClass: 'bg-secondary-container text-on-secondary-container',
    title: 'Wildlife Safari',
    description:
      'Private open-top 4x4 safaris in Yala, Udawalawe & Wilpattu led by certified wildlife naturalists.',
    locations: 'Yala • Minneriya',
    duration: 'Half-day or Full-day',
    bestTime: '5:30 AM Dawn Drive',
    category: 'Wildlife Safari',
    fullDetails:
      'Skip crowded convoy lines with our senior trackers who know lesser-traveled forest tracks, seasonal elephant gathering corridors at Minneriya, and leopard territories across Yala and Wilpattu.',
  },
  {
    id: 'mountain-adventures',
    icon: '🏔️',
    iconBgClass: 'bg-tertiary-fixed text-on-tertiary-fixed',
    title: 'Mountain Adventures',
    description:
      'Sunrise hikes to Little Adam’s Peak, Ella Rock, and the mist-laden Knuckles Mountain Forest Reserve.',
    locations: 'Ella • Knuckles',
    duration: '3 – 6 Hours',
    bestTime: 'Jan – May & Aug – Sep',
    category: 'Scenic Highlands',
    fullDetails:
      'Lace up for guided ridge walks across cloud-forest escarpments, cardamom trails in the UNESCO Knuckles range, and refreshing waterfall swims above Ella.',
  },
  {
    id: 'beach-escapes',
    icon: '🌊',
    iconBgClass: 'bg-surface-container-high text-secondary',
    title: 'Secluded Beach Escapes',
    description:
      'Undiscovered coves, sea turtle nesting shores in Tangalle, and pristine white-sand sanctuaries in Nilaveli.',
    locations: 'Tangalle • Mirissa',
    duration: 'Multi-day Coastal Stay',
    bestTime: 'Year-round (East vs South)',
    category: 'All Expeditions',
    fullDetails:
      'We time your coastal sanctuary to Sri Lanka’s dual monsoon rhythm—sunny south-west coves from November to April, and tranquil turquoise Trincomalee bays from May to October.',
  },
  {
    id: 'tea-heritage',
    icon: '🍃',
    iconBgClass: 'bg-primary-fixed text-on-primary-fixed',
    title: 'Tea Plantation Heritage',
    description:
      'Pluck two leaves and a bud alongside master harvesters, followed by vintage factory cuppings in Hatton.',
    locations: 'Hatton • Nuwara Eliya',
    duration: '2.5 Hours',
    bestTime: 'Morning Mist Hours',
    category: 'Scenic Highlands',
    fullDetails:
      'Walk historic 19th-century tea fields with a resident planter, learn orthodox withering and rolling techniques, and sample rare silver-tip white teas on a colonial bungalow veranda.',
  },
  {
    id: 'sacred-heritage',
    icon: '🏛️',
    iconBgClass: 'bg-surface-container-highest text-primary',
    title: 'Living Sacred Heritage',
    description:
      'Monastic cave frescoes in Dambulla, private evening puja ceremonies, and sacred Bodhi tree blessings.',
    locations: 'Anuradhapura • Sigiriya',
    duration: 'Half-day Immersion',
    bestTime: 'Dawn & Dusk Offerings',
    category: 'Heritage & Culture',
    fullDetails:
      'Experience Sri Lanka’s spiritual pulse respectfully with knowledgeable cultural guides who arrange quiet morning blessings, heritage monastery visits, and curated temple access.',
  },
  {
    id: 'scenic-rail',
    icon: '🚂',
    iconBgClass: 'bg-secondary-container text-on-secondary-container',
    title: 'Scenic Mountain Rail',
    description:
      'Reserved first-class observation carriages through eucalyptus forests, misty valleys, and tea bridges.',
    locations: 'Kandy to Ella Route',
    duration: '4 – 6 Hours',
    bestTime: 'Morning Departure',
    category: 'Scenic Highlands',
    fullDetails:
      'Our concierge secures coveted reserved seats in advance while your chauffeur transports your luggage ahead to meet you seamlessly at your destination station.',
  },
  {
    id: 'culinary-secrets',
    icon: '🍛',
    iconBgClass: 'bg-tertiary-fixed text-on-tertiary-fixed',
    title: 'Clay Pot Culinary Masterclass',
    description:
      'Traditional woodfire cooking masterclasses with village grandmothers, grinding whole cardamom & coconut.',
    locations: 'Galle • Habarana',
    duration: '3 Hours',
    bestTime: 'Mid-morning Market + Lunch',
    category: 'Heritage & Culture',
    fullDetails:
      'Forage fresh wing beans, jackfruit, and curry leaves before grinding spices on a granite miris gala stone and slow-simmering six clay-pot curries over coconut husks.',
  },
  {
    id: 'surfing-ocean',
    icon: '🏄',
    iconBgClass: 'bg-surface-container-high text-secondary',
    title: 'Surfing & Ocean Expeditions',
    description:
      'World-class point breaks in Arugam Bay, gentle beginner longboard swells in Weligama, and reef snorkeling.',
    locations: 'Arugam Bay • Weligama',
    duration: '2 Hours – Full Day',
    bestTime: 'Morning Glassy Swell',
    category: 'All Expeditions',
    fullDetails:
      'From private ISA-certified surf coaching in sandy-bottom Weligama Bay to right-hand point breaks in Arugam Bay and reef snorkeling off Pigeon Island.',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'elena',
    quote:
      '“PRI Travels made our Sri Lankan journey completely unforgettable. Everything was flawlessly organized, from airport pickup in Colombo to our final sunset in Galle. The tea plantation bungalow in Hatton felt like something out of a classic colonial novel.”',
    author: 'Elena Rostova',
    origin: 'Zurich, Switzerland',
    tripName: '10-Day Custom Trip',
    avatarUrl: BRAND_IMAGES.profileAvatar,
  },
  {
    id: 'vance',
    quote:
      '“Our chauffeur guide Dinesh felt like family within hours. Navigating the mountain passes to Ella with two kids was seamless, and spotting three leopards in Yala was pure magic. We will never use anyone else in Sri Lanka.”',
    author: 'Marcus & Sarah Vance',
    origin: 'Melbourne, Australia',
    tripName: 'Wild Sri Lanka Safari',
    initials: 'MV',
    initialsTone: 'secondary',
  },
  {
    id: 'david',
    quote:
      '“The bespoke boutique villas they booked blew us away. Seamless WhatsApp concierge communication whenever we wanted to change lunch plans or add a private surf instructor. World-class island execution.”',
    author: 'David Chen',
    origin: 'Singapore',
    tripName: '7-Day Coastal Highlights',
    initials: 'DC',
    initialsTone: 'tertiary',
  },
];

export const TRAVEL_GUIDES: TravelGuideArticle[] = [
  {
    id: 'best-places-2026',
    category: 'Itinerary Guide',
    date: 'March 2026',
    readTime: '7 min read',
    title: 'Best Places to Visit in Sri Lanka (2026 Edition)',
    excerpt:
      'From the remote beaches of Nilaveli to the dramatic escarpment of World’s End in Horton Plains.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBydu9pDz6A3alOTDstrv2iTciFPxBXw2EKiXk0pFiUw1XnYaCQUKAtED3d0QPNWEQkmkAm6zn7SMjC33d2UsXPF8Nh7ln3HOkxfBVKbggIxCGtX0yCi8kmu_JkrRRbB2RLA6-r3AGAfoAnkJySUBfVJ1scHqEHbuDMQqBlZOvjObsO_opqFur6T-73U_DnaPwVdI6xG-t_6NwwumZxyWhs8Iw_IlbqbC6SaaALJJk',
    imageAlt: 'Scenic panoramic shot of Ella valley with clouds rolling across tea peaks',
    author: 'Kavinda Perera',
    authorRole: 'Lead Journey Architect, PRI Travels',
    sections: [
      {
        heading: '1. The Ancient Heart: Sigiriya & Anuradhapura',
        body: 'Begin in the Cultural Triangle where fifth-century sky palaces and sacred Bodhi shrines rise from forested plains. Arrive before 7:00 AM at Sigiriya to climb in cool morning air while langurs leap across the water gardens.',
      },
      {
        heading: '2. Cloud Forests & Tea Country: Hatton to Ella',
        body: 'Ascend into Sri Lanka’s central highlands where emerald estates cloak steep valleys. Base yourself in a heritage tea bungalow in Hatton before riding the famed highland railway past waterfalls into Ella.',
      },
      {
        heading: '3. Wild & Maritime South: Yala, Tangalle & Galle Fort',
        body: 'Track leopards across granite outcrops at dawn, then decompress inside the 17th-century coral ramparts of Galle Fort—home to Sri Lanka’s finest restored merchant villas and sunset promenades.',
      },
    ],
    proTip:
      'Pair 2 nights in the Cultural Triangle with 2 nights in the tea hills and 3 nights on the coast for an effortless rhythm without long back-to-back drives.',
  },
  {
    id: 'monsoon-guide',
    category: 'Weather & Seasons',
    date: 'February 2026',
    readTime: '5 min read',
    title: 'Best Time to Visit Sri Lanka: Weather & Monsoon Guide',
    excerpt:
      'Understanding the two distinct microclimates to ensure clear skies throughout your trip.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBbBZ2oM6853G3huJF4z7HDCfXtD2x2XUl2sFOeja7Zs-hOcKOdXzAMZ1xSTvTs5gg_PzMXBHWAIbpC0cmE0T2UK-DMocVlI_ePCrRkHlx72F-nOVAqhbXOgEfJudCVgqH6yxxPIndfckvlzktTTJ2Yo3yp-3zs7Is9LWF7k84P_xkEd7RlB_GiKBexGUTIWsQDMQ512IRM1uiiQu_yxSJ2ucQx8zBxXpG3tnvYzkE',
    imageAlt: 'Tropical coastline in Sri Lanka with golden sun ray breaking through palm fronds',
    author: 'Nadeesha Silva',
    authorRole: 'Senior Expedition Planner',
    sections: [
      {
        heading: 'December – April: The Golden Southern & Highland Window',
        body: 'The Maha northeast monsoon subsides, bringing calm turquoise seas to Galle, Mirissa, and Tangalle, crisp sunshine across Nuwara Eliya and Ella, and prime blue whale sightings offshore.',
      },
      {
        heading: 'May – September: East Coast & Cultural Triangle Clarity',
        body: 'While southwest rains kiss the southern coast, the Cultural Triangle, Trincomalee, Pasikudah, and Arugam Bay enter dry, sun-drenched peak season—plus Minneriya’s famed elephant gathering peaks in August.',
      },
    ],
    proTip:
      'Sri Lanka is truly a year-round destination: our designers simply rotate your coastal finale between the southwest and northeast coasts depending on your month of travel.',
  },
  {
    id: 'sri-lankan-food',
    category: 'Culinary Story',
    date: 'January 2026',
    readTime: '6 min read',
    title: 'Sri Lankan Food You Must Try: 12 Dishes Beyond Kottu',
    excerpt:
      'Black pepper crab, freshly made egg hoppers, pol sambol, and village clay pot curries.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuB6Ep38JUd_GDE-0XrdNBPQqP8J5Wklp8ZEGep0RI2aM5jAaCDGW8yByI2VTy3Dv6rb4b_StFCLd5Gq6skgJrOo04E0oEEFVzwGLrw7hO9BL9hV6ZzVqQw1y6y4gT6v85Tciw48HML4TaWc9BQSr5Ar7i0v30v8blF7oyy67GnkFvmxwp-G5AYaWf4z1_R36sYjUn_f_1Ym9xDcM7KiP52uRNgWMFIvUafd23KZhjU',
    imageAlt: 'Traditional Sri Lankan hopper meal served in clay pots with sambal and curries',
    author: 'Dilshan Fernando',
    authorRole: 'Culinary & Heritage Curator',
    sections: [
      {
        heading: 'Morning Rituals: Crispy Hoppers & Pol Sambol',
        body: 'Bowl-shaped fermented rice-flour hoppers (appa) cooked in curved cast-iron pans, served crisp at the edges with a runny yolk center, fiery lime-kissed coconut sambol, and slow-caramelized seeni sambol.',
      },
      {
        heading: 'Clay-Pot Curries & Jaffna Lagoon Crabs',
        body: 'From wild cashew curry simmered in roasted coconut milk to fiery Jaffna crab curry seasoned with drumstick leaves and whole black peppercorns, every province tells its spice story in earthenware.',
      },
    ],
    proTip:
      'Ask your PRI chauffeur-guide to arrange a mid-day stop at a family-run Habarana clay-pot kitchen—far richer and fresher than highway buffet stops.',
  },
  {
    id: 'ultimate-7-day-route',
    category: 'Master Plan',
    date: 'January 2026',
    readTime: '8 min read',
    title: 'The Ultimate 7-Day Sri Lanka Route: Highlands to Coast',
    excerpt:
      'The most efficient sequence to experience ancient Sigiriya, hill country rail, and historic Galle.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuADyJ4KgwQmWylVowc6R0FS69uenBZcpQP-_tfB2ZxsX0ds30fj63CDOKT0Ks3_G-PfjJD8TlYxUAEc8Xl09OLsK45xGRyRBPLrpARwYMr4Q4Eqj4DwO2ad87CM5ztssTNjrLggKJCoRfvLWyq-08RTwEjy1fmK1lhmGu-HXr0ZiyvJjE2UUgTS7ztASb0k-V2Jq68MpEuuFzSR6xDa5piI2QR9-ofCkS8nBQ9laAk',
    imageAlt: 'Blue passenger train winding through emerald tea hills in Sri Lanka',
    author: 'Kavinda Perera',
    authorRole: 'Lead Journey Architect, PRI Travels',
    sections: [
      {
        heading: 'Smart Sequencing Prevents Highway Fatigue',
        body: 'Traveling clockwise—Colombo to Sigiriya, south through Kandy into the tea hills, and down via Ella to Galle’s expressway—minimizes backtracking and keeps drives under 3 hours.',
      },
      {
        heading: 'Seamless Rail Luggage Handoff',
        body: 'Board the iconic mountain train light with just a daypack and camera while your chauffeur transports your suitcases ahead to meet you at the platform.',
      },
    ],
    proTip:
      'The Kandy-to-Ella section is scenic, yet Nanu Oya to Ella delivers the steepest tea cliffs and tunnels in just three comfortable hours.',
  },
  {
    id: 'best-beaches',
    category: 'Coastal Guide',
    date: 'December 2025',
    readTime: '4 min read',
    title: 'Best Beaches in Sri Lanka: From Mirissa to Nilaveli',
    excerpt:
      'Where to find calm swimming bays, vibrant coral reefs, and silent clifftop sanctuaries.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD0IHo1N-APzkEA6aQZ0MKprhYFG3LsWeCHzHeFpqtN-xUQf6NKwWe7Imo0DjzElVqI_f-duxO0tztOjm7nx33_jXbYFcIG9JMQKsGkNe1TNKClZ-Zo1Es5C1eH9wYJtHmPz4BH8CMFlNK56yQj3nKXzTntXk8SMm9_y044rCKKtTnrQq0ZY3H1tnTRk7hz5peucwKM_lca7OWlo3119o2-6R-ufZ-1xC4x5oC_pwA',
    imageAlt: 'Untouched sandy beach cove with curved palm trees in Tangalle Sri Lanka',
    author: 'Amaya Jayawardena',
    authorRole: 'Coastal Sanctuary Specialist',
    sections: [
      {
        heading: 'Tangalle & Mawella: Untouched Southern Coves',
        body: 'East of Mirissa’s lively cafés, Tangalle unfolds in long golden crescents backed by quiet lagoons and sea turtle nesting beaches—ideal for private villa stays.',
      },
      {
        heading: 'Nilaveli & Pigeon Island: Summer Reef Calm',
        body: 'Between May and September, Sri Lanka’s northeast coast offers bath-warm water, shallow reef snorkeling beside blacktip reef sharks, and peaceful sunrise walks.',
      },
    ],
    proTip:
      'Choose crescent bays like Hiriketiya, Weligama, or Thalpe for calm morning swims protected by outer reefs.',
  },
  {
    id: 'safari-guide',
    category: 'Wildlife Fieldwork',
    date: 'November 2025',
    readTime: '6 min read',
    title: 'Sri Lanka Safari Guide: Yala vs Wilpattu vs Udawalawe',
    excerpt:
      'Detailed comparison of crowds, leopard sightings, elephant herds, and seasonal timings.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBJrvF770pMs9-6pRptJ0kpP2mfrXDAZWgKZsQJmRvRdaAepKJ3BWWtqL_HF9FcVV1-l0CUBRmLmMlKAQkUYoIn6hM8XWA9RfoNzC31SuOSMP5D8Gk5RKXrCMKv6WSuMN11Wa4BKWvVB3Au0G6qrrlj5orsz4EsQXH5-l9k6knuZIc5OKBFSIPNiITiKBc239uazAEpjzKRzDM8PoXqHI8FvAxtYXD2bnzYpEHMVJY',
    imageAlt: 'Safari jeep viewing wild elephants grazing in Udawalawe National Park',
    author: 'Rohan Wijesinghe',
    authorRole: 'Head Naturalist Advisor',
    sections: [
      {
        heading: 'Yala: Highest Leopard Density & Coastal Drama',
        body: 'Block 1 boasts the planet’s highest concentration of wild leopards, while Blocks 3 and 5 reward patience with far fewer jeeps and atmospheric river crossings.',
      },
      {
        heading: 'Wilpattu & Udawalawe: Serenity vs Guaranteed Elephants',
        body: 'Wilpattu’s natural sand-rimmed lakes (villus) offer unmatched solitude for leopard and sloth bear tracking, whereas Udawalawe’s open grasslands guarantee close elephant herd sightings year-round.',
      },
    ],
    proTip:
      'Book a full-day park entry rather than two rushed half-day drives—mid-day quiet near waterholes often brings the finest solitary leopard sightings.',
  },
];

export const RHYTHM_OPTIONS = [
  { id: 'scenic', label: '🌿 Scenic & Relaxed', title: 'Scenic & Relaxed' },
  { id: 'safari', label: '🐆 Wild & Safari', title: 'Wild & Safari' },
  { id: 'culture', label: '🏛️ Culture & Forts', title: 'Culture & Forts' },
  { id: 'beach', label: '🌊 Beach Sanctuary', title: 'Beach Sanctuary' },
];
