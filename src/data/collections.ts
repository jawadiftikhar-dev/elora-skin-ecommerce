import type { Collection } from '../types';

export const collections: Collection[] = [
  {
    slug: 'the-barrier-ritual',
    name: 'The Barrier Ritual',
    index: '01',
    tagline: 'A quiet foundation for skin that feels too much',
    description:
      'Three essentials and two optional layers for rebuilding comfort: a gentle cleanse, a hydrating serum, a ceramide cream, and an overnight mask for the nights that need more.',
    editorial:
      'This is where most Glowvia routines begin. Not because barrier care is fashionable, but because almost everything else is easier when skin is comfortable. The ritual is deliberately short: cleanse without stripping, add water, seal it in. Use the ampoule for a week when skin feels fragile; add the sleeping mask on the nights when the air-conditioning wins.',
    image: '/images/campaign/barrier-ritual.webp',
    productSlugs: [
      'gentle-amino-acid-cleansing-gel',
      'hyaluronic-plump-serum',
      'barrier-restore-ceramide-cream',
      'ceramide-barrier-ampoule',
      'overnight-ceramide-sleeping-mask',
      'ceramide-cholesterol-barrier-balm',
    ],
    bannerId: 'barrier-ritual',
  },
  {
    slug: 'monsoon-reset',
    name: 'The Monsoon Reset',
    index: '02',
    tagline: 'Lighter layers for humid, unsettled days',
    description:
      'A gel-textured edit for the months when the air is heavy: a cream-to-foam cleanse, a cooling gel cream, a weekly clay pause and a blue tansy mask for hot evenings.',
    editorial:
      'Monsoon skin is not one thing. It is sunscreen and sweat, then a blast of air-conditioning, then a late-night cup of chai. This edit keeps textures light and cleansing gentle, with one clay step a week and a cooling mask for the days when everything feels warm. If your skin is dry rather than combination, swap the gel cream for Barrier Restore at night.',
    image: '/images/campaign/monsoon-skin.webp',
    productSlugs: [
      'hydra-calm-cream-to-foam-cleanser',
      'rose-quartz-gel-cream',
      'niacinamide-clarity-serum',
      'green-clay-clarifying-cleanser',
      'blue-tansy-cooling-gel-mask',
      'kaolin-green-tea-clarifying-mask',
    ],
    bannerId: 'monsoon-reset',
  },
  {
    slug: 'evening-in-nocturne',
    name: 'An Evening in Nocturne',
    index: '03',
    tagline: 'Fragrance for the hours after sundown',
    description:
      'A fragrance wardrobe for late dinners, weddings and quiet evenings: rose, oud, amber and the softest musk in the house.',
    editorial:
      'Nocturne is best explored on skin, not paper. Start with Velvet Bloom if you like flowers, Fig & Cedar if you prefer green, Midnight Oud if you want depth. Layer Cashmere Musk underneath any of them for a softer, more skin-close finish. The extraits are intentionally generous; one spray is usually enough.',
    image: '/images/campaign/nocturne.webp',
    productSlugs: [
      'velvet-bloom-eau-de-parfum',
      'fig-cedar-eau-de-parfum',
      'rose-absolue-eau-de-parfum',
      'midnight-oud-eau-de-parfum',
      'saffron-resin-extrait-de-parfum',
      'cashmere-musk-eau-de-parfum',
    ],
    bannerId: 'nocturne-evening',
  },
  {
    slug: 'the-first-shelf',
    name: 'The First Shelf',
    index: '04',
    tagline: 'Four products to begin with, nothing to decipher',
    description:
      'A considerate starter edit: a daily cleanser, a hydrating serum, a barrier cream and a balm for the dry corners. Everything else can wait.',
    editorial:
      'If you are starting from zero, start here. The First Shelf is built to be repeated: cleanse, hydrate, seal, protect (with a sunscreen of your choice). Use the balm on lips, cuticles and dry patches. Add a serum or mask only after two weeks of consistency. A routine you can keep is more valuable than a shelf you cannot.',
    image: '/images/campaign/new-arrivals.webp',
    productSlugs: [
      'gentle-amino-acid-cleansing-gel',
      'hyaluronic-plump-serum',
      'barrier-restore-ceramide-cream',
      'ceramide-cholesterol-barrier-balm',
    ],
    bannerId: 'new-arrivals-edit',
  },
  {
    slug: 'daylight-clarity',
    name: 'Daylight Clarity',
    index: '05',
    tagline: 'Brightening, in daylight and without drama',
    description:
      'A morning-focused edit for dullness and uneven-looking tone: vitamin C, niacinamide, a light day cream and a weekly jelly mask.',
    editorial:
      'Brightening is a patient project. This edit pairs a daily vitamin C serum with a niacinamide serum (alternate mornings if your skin is reactive), a light day cream and a weekly vitamin C jelly mask. Sunscreen is the most important product in this collection and is not included; choose one you will wear every day. Give the routine eight weeks before judging it.',
    image: '/images/campaign/botanica-edit.webp',
    productSlugs: [
      'vitamin-c-radiance-serum',
      'niacinamide-clarity-serum',
      'daybright-vitamin-c-cream',
      'vitamin-c-brightening-jelly-mask',
      'rose-quartz-gel-cream',
    ],
    bannerId: 'botanical-index',
  },
  {
    slug: 'the-gifting-edit',
    name: 'The Gifting Edit',
    index: '06',
    tagline: 'Considered gifts, quietly wrapped',
    description:
      'Fragrance, barrier care and a few small luxuries for first routines, long evenings and people who already have everything.',
    editorial:
      'A good gift is one the person will actually use. For a first routine, choose The First Shelf. For a fragrance lover, start with Cashmere Musk or Velvet Bloom. For someone who lives in air-conditioning, the Barrier Balm and Overnight Mask are safe, useful choices. Every demonstration order can include a gift note at checkout; wrapping is not yet a live service.',
    image: '/images/campaign/gifting.webp',
    productSlugs: [
      'velvet-bloom-eau-de-parfum',
      'cashmere-musk-eau-de-parfum',
      'ceramide-cholesterol-barrier-balm',
      'overnight-ceramide-sleeping-mask',
      'barrier-restore-ceramide-cream',
    ],
    bannerId: 'gifting-edit',
  },
];

export const collectionMap = Object.fromEntries(collections.map((collection) => [collection.slug, collection]));
export const getCollection = (slug: string) => collectionMap[slug];
