/**
 * Central brand configuration.
 * Replace these values with the real business details before launch.
 * Values marked `demo` are deliberately non-operational placeholders.
 */
export const brand = {
  name: 'GLOWVIA SKIN',
  wordmark: 'GLOWVIA',
  suffix: 'SKIN',
  legalName: 'Glowvia Skin — demonstration storefront',
  origin: 'Islamabad, Pakistan',
  since: '2019',
  tagline: 'Botanical biotics for a resilient barrier.',
  shortDescription:
    'A considered skincare house built around barrier health, botanical actives and quiet daily ritual.',
  longDescription:
    'Glowvia Skin is a single-brand skincare house built on a simple belief: skin behaves best when it is supported, not stripped. We work in small, deliberate ranges — barrier creams, gentle cleansers, targeted serums, slow masks and a fragrance wardrobe — each designed to earn a place on your shelf.',
  founded: 2019,
  founderName: 'Glowvia Skin Studio',
  businessEmail: 'care@glowvia.example',
  businessPhone: '+92 300 000 0000',
  whatsapp: '+92 300 000 0000',
  supportHours: 'Mon–Sat, 10:00–18:00 PKT',
  address: 'Studio address to be confirmed — Islamabad, Pakistan',
  currency: 'PKR',
  currencySymbol: 'Rs.',
  timezone: 'Asia/Karachi',
  freeShippingThreshold: 15_000,
  standardShipping: 350,
  expressShipping: 650,
  socialLinks: [
    { label: 'Instagram', href: 'https://instagram.com/', handle: '@glowvia.example (demo)', demo: true },
    { label: 'TikTok', href: 'https://tiktok.com/', handle: '@glowvia.example (demo)', demo: true },
    { label: 'Pinterest', href: 'https://pinterest.com/', handle: 'Glowvia Skin (demo)', demo: true },
  ],
  demoNotice:
    'This is a frontend demonstration. Imagery, reviews, prices and company details are sample content for presentation.',
} as const;

export type BrandConfig = typeof brand;
