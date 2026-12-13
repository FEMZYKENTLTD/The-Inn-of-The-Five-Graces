/**
 * Verified facts — the single source of truth for on-site copy.
 * Every fact below is taken from the business's Google Maps listing
 * (https://maps.app.goo.gl/WDY8sKuXA1PgvJCQA). Nothing invented.
 */

export const business = {
  name: 'The Inn of The Five Graces',
  category: '5-star hotel',
  street: '150 E De Vargas St',
  city: 'Santa Fe',
  region: 'NM',
  postal: '87501',
  addressLine: '150 E De Vargas St, Santa Fe, NM 87501',
  plusCode: 'M3M6+FH Santa Fe, New Mexico',
  phoneDisplay: '(505) 992-0957',
  phoneHref: 'tel:+15059920957',
  website: 'fivegraces.com',
  websiteHref: 'https://fivegraces.com',
  mapsHref: 'https://maps.app.goo.gl/WDY8sKuXA1PgvJCQA',
  directionsHref:
    'https://www.google.com/maps/dir/?api=1&destination=35.6836358,-105.9385253',
  latitude: 35.6836358,
  longitude: -105.9385253,
  checkIn: '4:00 PM',
  checkOut: '11:00 AM',
  rating: '4.7',
  reviewCount: '191',
  description:
    "This high-end hotel made up of a collection of historic adobe and stone buildings is an 11 minute walk from the Georgia O'Keeffe Museum and 3 blocks from Santa Fe Plaza.",
} as const

/** Location facts stated in the listing description. */
export const locationFacts = [
  {
    id: 'plaza',
    label: '3 blocks',
    detail: 'from Santa Fe Plaza',
  },
  {
    id: 'okeeffe',
    label: '11 minute walk',
    detail: "from the Georgia O'Keeffe Museum",
  },
] as const

/** Arrival information stated in the listing. */
export const arrival = [
  { id: 'in', label: 'Check-in', value: '4:00 PM' },
  { id: 'out', label: 'Check-out', value: '11:00 AM' },
] as const

export type Amenity = {
  id: string
  label: string
  /** lucide icon name resolved in the AmenityIcon component */
  icon: string
  group: 'wellness' | 'dining' | 'services' | 'comfort'
}

/** Amenities exactly as listed on the Google Maps listing. */
export const amenities: Amenity[] = [
  { id: 'spa', label: 'Spa', icon: 'Flower2', group: 'wellness' },
  { id: 'pool', label: 'Outdoor pool', icon: 'Waves', group: 'wellness' },
  { id: 'fitness', label: 'Fitness center', icon: 'Dumbbell', group: 'wellness' },

  { id: 'restaurant', label: 'Restaurant', icon: 'Utensils', group: 'dining' },
  { id: 'bar', label: 'Bar', icon: 'Wine', group: 'dining' },
  { id: 'breakfast', label: 'Free breakfast', icon: 'Coffee', group: 'dining' },
  { id: 'room-service', label: 'Room service', icon: 'BellRing', group: 'dining' },

  { id: 'wifi', label: 'Free Wi-Fi', icon: 'Wifi', group: 'services' },
  { id: 'parking', label: 'Free parking', icon: 'CircleParking', group: 'services' },
  { id: 'laundry', label: 'Laundry service', icon: 'Shirt', group: 'services' },
  { id: 'business', label: 'Business center', icon: 'BriefcaseBusiness', group: 'services' },
  { id: 'shuttle', label: 'Airport shuttle', icon: 'Plane', group: 'services' },

  { id: 'ac', label: 'Air-conditioned', icon: 'Wind', group: 'comfort' },
  { id: 'kitchens', label: 'Kitchens in some rooms', icon: 'CookingPot', group: 'comfort' },
  { id: 'accessible', label: 'Accessible', icon: 'Accessibility', group: 'comfort' },
  { id: 'pets', label: 'Pet-friendly', icon: 'PawPrint', group: 'comfort' },
  { id: 'kids', label: 'Kid-friendly', icon: 'Baby', group: 'comfort' },
  { id: 'smoke-free', label: 'Smoke-free', icon: 'CigaretteOff', group: 'comfort' },
  { id: 'lgbtq', label: 'LGBTQ+ friendly', icon: 'HeartHandshake', group: 'comfort' },
] as const satisfies Amenity[]

export const amenityGroups: Record<Amenity['group'], string> = {
  wellness: 'Wellness & Recreation',
  dining: 'Dining',
  services: 'Services',
  comfort: 'Comfort & Policies',
}

/** Gallery images — photography depicts the property itself. */
export type Photo = {
  src: string
  alt: string
  caption: string
}

/**
 * Resolve a public asset against the configured base path so images work
 * both at the domain root and on a sub-path (e.g. GitHub Pages project site).
 */
const asset = (path: string): string => `${import.meta.env.BASE_URL}${path}`

export const photos = {
  heroDusk: {
    src: asset('images/exterior-dusk.webp'),
    alt: 'The adobe and stone buildings of The Inn of The Five Graces at dusk, with lit windows and a red patio umbrella beneath cottonwood trees.',
    caption: 'The inn at dusk',
  },
  exteriorWide: {
    src: asset('images/exterior-wide.jpg'),
    alt: 'Wide view of the inn’s low adobe buildings with turquoise-trimmed windows and chile ristras hanging along the portal.',
    caption: 'Adobe buildings, turquoise trim and chile ristras',
  },
  exteriorPano: {
    src: asset('images/exterior-panorama.jpg'),
    alt: 'Panoramic view of the historic adobe facade of the inn with carved wooden doors and hanging chile ristras.',
    caption: 'The historic facade on East De Vargas Street',
  },
  exteriorDay: {
    src: asset('images/exterior-day.jpg'),
    alt: 'Daytime view of the inn’s courtyard entrance with elephant statues flanking a carved doorway beneath a red umbrella.',
    caption: 'The courtyard entrance',
  },
  roomKiva: {
    src: asset('images/room-kiva.jpg'),
    alt: 'Guest room with a white bed, green runner, corner kiva fireplace with a fire burning, and a patterned rug.',
    caption: 'A guest room with a corner fireplace',
  },
  roomCarved: {
    src: asset('images/room-carved.jpg'),
    alt: 'Carved and painted wooden doorway framing a view into a bedroom with a white bed and green runner.',
    caption: 'Hand-carved doors between rooms',
  },
  suiteBeams: {
    src: asset('images/suite-beams.jpg'),
    alt: 'Suite with exposed wooden ceiling beams, a textile headboard, blue velvet chairs and a red runner across the bed.',
    caption: 'Beams, textiles and hand-painted furniture',
  },
  roomStone: {
    src: asset('images/room-stone.png'),
    alt: 'Room with a round stone fireplace, mirrored alcove, painted ceiling panel and a bed with a saffron runner.',
    caption: 'Stone hearth and painted ceiling panel',
  },
  suiteColorful: {
    src: asset('images/suite-colorful.jpg'),
    alt: 'Richly decorated suite with a paisley headboard, layered red and gold bedding, carved furniture and a mosaic-tiled bath beyond.',
    caption: 'Layered color and carved furniture',
  },
  poolDusk: {
    src: asset('images/pool-dusk.jpg'),
    alt: 'The outdoor pool at dusk beneath a sunset sky, framed by carved wooden pillars and a tiled mural wall.',
    caption: 'The outdoor pool at dusk',
  },
  poolSoaking: {
    src: asset('images/pool-soaking.jpg'),
    alt: 'The tiled soaking pool with small waterfalls spilling from a carved relief wall at evening.',
    caption: 'The tiled soaking pool',
  },
  poolLoungers: {
    src: asset('images/pool-loungers.jpg'),
    alt: 'Guests relaxing on red patterned lounge cushions beside the pool, with a stone portal and chile ristras in the background.',
    caption: 'Poolside in the courtyard',
  },
  courtyard: {
    src: asset('images/courtyard.jpg'),
    alt: 'Sunny courtyard with a tiered fountain, red cushioned chairs, a hanging daybed swing and turquoise-trimmed doors.',
    caption: 'The courtyard fountain',
  },
  spaWaterfall: {
    src: asset('images/spa-waterfall.png'),
    alt: 'A guest beneath a stone waterfall in the tiled pool, with carved columns at the pool’s edge.',
    caption: 'Water and stone at the pool',
  },
} as const satisfies Record<string, Photo>
