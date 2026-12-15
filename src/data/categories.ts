import type { Category } from '../types';

export const categories: Category[] = [
  {
    slug: 'creams',
    name: 'Creams',
    index: '01',
    tagline: 'Cushion, seal, repeat.',
    description:
      'Barrier-first moisturisers and balms in textures that range from cloud-light gel to deep overnight cushion.',
    longDescription:
      'A moisturiser is not a finishing step; it is the architecture of comfortable skin. Our cream range is built around ceramides, squalane, peptides and oat lipids, with each texture written for a different climate and skin behaviour. Choose a lighter gel for humid Karachi evenings, a richer balm for air-conditioned winters, or a night cream when the barrier needs quiet repair. Every formula is designed to layer without pilling under sunscreen.',
    image: '/images/categories/creams.webp',
    imageAlt: 'Three ceramic moisturiser jars on a travertine plinth with linen and olive',
    accent: 'sand',
    skinConcerns: ['Barrier support', 'Dryness', 'Dehydration', 'Fine lines', 'Sensitivity'],
  },
  {
    slug: 'face-wash',
    name: 'Face Wash',
    index: '02',
    tagline: 'A clean start, without the squeak.',
    description:
      'Amino-acid gels, milky lotions and clay cleansers that remove the day while leaving the barrier intact.',
    longDescription:
      'The right cleanser should leave skin soft, not tight. We formulate at skin-friendly pH with mild surfactants, then adjust the texture for your climate: a rinse-off gel for oily afternoons, a milky lotion for dry mornings, and a powdered enzyme wash for weekly polishing. Use one cleanser for daily life and reserve stronger options for the days your skin actually needs them.',
    image: '/images/categories/face-wash.webp',
    imageAlt: 'A sage pump cleanser and ivory tube on wet limestone with a fresh leaf',
    accent: 'sage',
    skinConcerns: ['Congestion', 'Oiliness', 'Makeup removal', 'Sensitivity', 'Texture'],
  },
  {
    slug: 'face-masks',
    name: 'Face Masks',
    index: '03',
    tagline: 'Fifteen minutes, well spent.',
    description:
      'Wash-off, jelly and overnight masks for hydration, calming, gentle resurfacing and seasonal resets.',
    longDescription:
      'Masks are the pause in a routine, not a punishment. Our range includes cooling gels for heat-stressed skin, creamy botanical masks for barrier comfort, and enzyme or clay treatments for texture. Many are designed to be used once or twice a week; the overnight mask is written for the nights when even a three-step routine feels like too much. Patch test new masks and keep them away from broken skin.',
    image: '/images/categories/face-masks.webp',
    imageAlt: 'Blush and sage ceramic mask jars with a rose and eucalyptus on travertine',
    accent: 'blush',
    skinConcerns: ['Dehydration', 'Dullness', 'Congestion', 'Redness comfort', 'Weekly ritual'],
  },
  {
    slug: 'perfumes',
    name: 'Perfumes',
    index: '04',
    tagline: 'A wardrobe, not a signature.',
    description:
      'A study of eight wearable extraits, eaux de parfum and a cologne — from fig and cedar to rose and oud.',
    longDescription:
      'Glowvia fragrance is composed in restrained concentrations for the Pakistani climate: enough presence to sit close to the skin, enough softness to be worn in the heat. Explore white tea and neroli for daytime, fig and cedar for the office, rose absolue for evenings, and oud or tobacco for cooler months. All fragrances are proposed catalogue compositions for this demonstration and require perfumer approval before commercial release.',
    image: '/images/categories/perfumes.webp',
    imageAlt: 'Three luxury perfume flacons on walnut and travertine with a dried rose',
    accent: 'forest',
    skinConcerns: ['Fragrance wardrobe', 'Gifting', 'Layering'],
  },
  {
    slug: 'serums',
    name: 'Serums',
    index: '05',
    tagline: 'Concentrated, never crowded.',
    description:
      'Targeted water-light and oil-based concentrates for brightness, hydration, clarity and gentle renewal.',
    longDescription:
      'Our serums are designed to be introduced one at a time, not layered all at once. Begin with hydration or barrier support, then add a single active such as vitamin C, niacinamide, azelaic acid or a gentle retinoid according to your skin’s tolerance and goals. Each bottle has a clear use case, a suggested rhythm and a shelf-life note. When in doubt, consult a qualified dermatologist before starting an active.',
    image: '/images/categories/serums.webp',
    imageAlt: 'Three glass serum dropper bottles on an ivory stone shelf with golden droplets',
    accent: 'paper',
    skinConcerns: ['Brightness', 'Texture', 'Hydration', 'Fine lines', 'Tone'],
  },
];

export const getCategory = (slug: string) => categories.find((category) => category.slug === slug);

export const categoryMap = Object.fromEntries(categories.map((category) => [category.slug, category]));
