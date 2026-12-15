import type { Brand } from '../types';

/**
 * The six "houses" are Glowvia product lines, not third-party companies.
 * They are fully fictional and editable in this demonstration.
 */
export const brands: Brand[] = [
  {
    slug: 'glowvia-atelier',
    name: 'Glowvia Atelier',
    label: 'BARRIER ATELIER',
    number: 'House 01',
    tagline: 'Architecture for the skin you live in.',
    description:
      'The founding house. Creams and balms built around ceramides, cholesterol, peptides and plant lipids for skin that feels tight, reactive or easily overwhelmed.',
    story: [
      'Glowvia Atelier began with a single question: why does comfort disappear from so many routines? The first answer was a ceramide cream, formulated slowly around the three lipids skin already makes — ceramides, cholesterol and fatty acids — with squalane and oat to soften the finish.',
      'The Atelier range is deliberately small. Each moisturiser has a distinct place: a barrier cream for recovery, a peptide night cream for long evenings, a gel cream for humid mornings, a balm for exposed days. Textures are tested across dry, combination and sensitive skin profiles, and fragrances are kept low or absent.',
      'This is the house we recommend starting with if your skin has forgotten how to feel calm. Begin with a gentle cleanser and one moisturiser; add actives only when the barrier is ready.',
    ],
    image: '/images/brands/glowvia-atelier.webp',
    imageAlt: 'Sculptural stack of ivory ceramic cream jars on raw limestone',
    categories: ['creams', 'serums'],
    signatureIngredients: ['Ceramide NP', 'Squalane', 'Oat lipids', 'Panthenol', 'Peptides'],
    philosophy: 'The best barrier care is the one you are willing to repeat twice a day.',
    featuredProductSlugs: [
      'barrier-restore-ceramide-cream',
      'cloud-veil-peptide-night-cream',
      'ceramide-barrier-ampoule',
    ],
    accent: '#b8a98f',
  },
  {
    slug: 'verdant-study',
    name: 'Verdant Study',
    label: 'ACTIVE STUDIES',
    number: 'House 02',
    tagline: 'Botanicals, read carefully.',
    description:
      'A study of targeted actives and fermented botanicals. Serums for brightness, clarity and tone, formulated to be introduced slowly.',
    story: [
      'Verdant Study is where botanicals meet restraint. We are interested in ingredients with a long history and a legible purpose: green tea, rice ferment, bakuchiol, liquorice root, vitamin C derivatives and azelaic acid.',
      'Every serum in this house begins as a single-variable study — one central active, supported by humectants and soothing agents rather than crowded into an overloaded formula. The result is a concise wardrobe: a glow serum, a clarity serum, a renewal serum, each with a suggested rhythm and a clear warning about gradual introduction.',
      'We do not promise transformation. We offer well-considered formulas, honest use guidance, and the reminder that sensitivity, pregnancy and prescription skincare deserve a clinician’s advice.',
    ],
    image: '/images/brands/verdant-study.webp',
    imageAlt: 'Amber serum bottle and green botanical extract on a steel laboratory bench',
    categories: ['serums', 'creams'],
    signatureIngredients: ['Bakuchiol', 'Niacinamide', 'Vitamin C derivative', 'Fermented rice', 'Azelaic acid'],
    philosophy: 'A concentrated formula should solve one problem, not create three more.',
    featuredProductSlugs: [
      'vitamin-c-radiance-serum',
      'niacinamide-clarity-serum',
      'bakuchiol-soft-renewal-serum',
    ],
    accent: '#7e9276',
  },
  {
    slug: 'serein-rituals',
    name: 'Serein Rituals',
    label: 'MASK & RITUAL',
    number: 'House 03',
    tagline: 'Make a little room for slow.',
    description:
      'Masks, overnight treatments and seasonal resets. Creamy botanicals, cooling gels and clays for the moments when skin asks for a pause.',
    story: [
      'Serein is an old French word for the fine rain that falls from a clear sky. It suits this house: the quiet pause that arrives without drama. The range began with a chamomile and oat mask made for a friend undergoing a stressful season; it became a study of comfort textures.',
      'Today the house spans wash-off creams, cooling gels, enzyme masks and an overnight ceramide treatment. Each is designed to be used with a timer, a glass of water and no expectation beyond how your skin feels afterwards.',
      'Our masks are not a substitute for treatment or diagnosis. They are small rituals that make a routine more livable, especially when everything else feels loud.',
    ],
    image: '/images/brands/serein-rituals.webp',
    imageAlt: 'Blush clay mask in a ceramic bowl with a wooden spatula and soft towel',
    categories: ['face-masks', 'creams'],
    signatureIngredients: ['Chamomile extract', 'Kaolin', 'Oat kernel flour', 'Honey', 'Blue tansy'],
    philosophy: 'Ritual is simply attention, made repeatable.',
    featuredProductSlugs: [
      'botanical-calm-hydrating-mask',
      'overnight-ceramide-sleeping-mask',
      'honey-propolis-glow-mask',
    ],
    accent: '#c9a8a0',
  },
  {
    slug: 'nocturne-maison',
    name: 'Nocturne Maison',
    label: 'FRAGRANCE HOUSE',
    number: 'House 04',
    tagline: 'Composed for the hours after sundown.',
    description:
      'The fragrance wardrobe of Glowvia: ten compositions spanning white tea, fig, rose, oud, saffron and soft musk.',
    story: [
      'Nocturne began as a small collection of scent studies shared with friends — a fig leaf, a rose petal, a trace of oud on the wrist. It grew into a complete wardrobe built for the way fragrance is actually worn in Pakistan: in the heat, in air-conditioned rooms, at weddings, at work, alone.',
      'The compositions favour clarity over spectacle. Each opens with a recognisable top note, settles into a wearable heart, and leaves a quiet base on skin and fabric. Concentrations range from eau de cologne for daylight to extrait for evening, with enough structure to last without overwhelming a room.',
      'All fragrances shown are proposed catalogue compositions for this demonstration. They require perfumer approval, stability testing and regulatory review before any commercial release.',
    ],
    image: '/images/brands/nocturne-maison.webp',
    imageAlt: 'Amber perfume flacon on dark green marble with a dried rose and smoke',
    categories: ['perfumes'],
    signatureIngredients: ['Bergamot', 'Rose absolute', 'Oud accord', 'Saffron', 'Cashmeran'],
    philosophy: 'A scent should arrive before you, and stay after you leave.',
    featuredProductSlugs: [
      'velvet-bloom-eau-de-parfum',
      'midnight-oud-eau-de-parfum',
      'white-tea-ceremony-eau-de-toilette',
    ],
    accent: '#2c3b31',
  },
  {
    slug: 'ruh-botanica',
    name: 'Ruh Botanica',
    label: 'BOTANICAL CLEANSING',
    number: 'House 05',
    tagline: 'Familiar botanicals, reconsidered.',
    description:
      'Cleansers and masks drawing on South Asian botanicals — tulsi, rose, Multani clay, rice and neem — in modern formulations.',
    story: [
      'Ruh is the Urdu word for spirit or essence. Ruh Botanica looks to the ingredients that have lived in South Asian households for generations and treats them with the precision of a modern lab: cold-pressed oils, gentle surfactants, clay minerals and steam-distilled botanicals.',
      'The house began as a cleansing study. How do you make a face wash that removes sunscreen without leaving the tight, stripped feeling so many of us grew up accepting as clean? The answer was an amino-acid base, a soft gel texture, and a short list of familiar botanicals used at sensible levels.',
      'This is cleansing as care, not punishment. The range includes milky, gel and clay textures for different skin days, plus a rice powder wash for weekly use.',
    ],
    image: '/images/brands/ruh-botanica.webp',
    imageAlt: 'Sage cleanser bottle with tulsi, rose petals and Multani clay on ivory plaster',
    categories: ['face-wash', 'face-masks'],
    signatureIngredients: ['Tulsi extract', 'Rose water', 'Multani clay', 'Neem leaf extract', 'Rice starch'],
    philosophy: 'Familiar ingredients deserve careful formulation.',
    featuredProductSlugs: [
      'gentle-amino-acid-cleansing-gel',
      'enzyme-rice-powder-wash',
      'green-clay-clarifying-cleanser',
    ],
    accent: '#8c9b82',
  },
  {
    slug: 'meridien',
    name: 'Méridien',
    label: 'DAYLIGHT SKINCARE',
    number: 'House 06',
    tagline: 'For skin that meets the sun.',
    description:
      'Day creams, brightening creams and citrus-leaning fragrances for mornings in a bright, humid climate.',
    story: [
      'Méridien is the daylight house. It exists for skin that spends real time outdoors, in traffic, on rooftops, under air-conditioning that insists it is winter. The textures are lighter than Atelier’s, but the barrier logic is the same.',
      'The range centres on day creams with vitamin C and niacinamide, a gel cream for humidity, and citrus-led fragrance for the hours before noon. Sunscreen is treated as the non-negotiable finishing step; our cream pages explain how to layer it without pilling.',
      'Méridien fragrances are lighter in concentration by design. They are meant to be reapplied, carried in a bag, and shared with someone who asks what you are wearing.',
    ],
    image: '/images/brands/meridien.webp',
    imageAlt: 'Frosted moisturiser jar on sunlit linen with bergamot and fig leaf',
    categories: ['creams', 'perfumes'],
    signatureIngredients: ['Vitamin C derivative', 'Niacinamide', 'Bergamot', 'Fig leaf', 'Green mandarin'],
    philosophy: 'Daylight asks for lightness, not less care.',
    featuredProductSlugs: [
      'daybright-vitamin-c-cream',
      'rose-quartz-gel-cream',
      'neroli-tide-eau-de-toilette',
    ],
    accent: '#c8b184',
  },
];

export const getBrand = (slug: string) => brands.find((b) => b.slug === slug);
export const brandMap = Object.fromEntries(brands.map((b) => [b.slug, b]));
