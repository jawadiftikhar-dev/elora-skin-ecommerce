/**
 * Image-generation configuration.
 *
 * The visual assets shipped in /public/images were created with the exact model below
 * through the OpenRouter-backed image service provided by the development environment.
 * Runtime regeneration from the browser is intentionally not wired: an image provider key
 * must never be shipped in frontend code. A server endpoint can implement the interface
 * described in `src/services/image-generation/index.ts`.
 */
export const imageGenerationConfig = {
  provider: 'openrouter',
  model: 'openrouter/recraft/recraft-v4.1-flash-v2',
  modelLabel: 'Recraft V4.1 Flash V2',
  endpoint: '/api/image-generation',
  assetBase: '/images',
  aspect: {
    product: '4:5',
    portraitCampaign: '4:5',
    wideCampaign: '16:9',
    guide: '3:2',
  },
  artDirection:
    'Quiet clinical botanicals: warm ivory surfaces, travertine, soft diffused daylight, sage and blush accents, realistic packaging, restrained negative space, medium-format commercial photography, no rendered text.',
  envVar: 'OPENROUTER_API_KEY',
  integrationNote:
    'Static images in this build are real Recraft V4.1 Flash V2 outputs. Browser-side generation is disabled by design; connect the service interface to a server endpoint before enabling regeneration.',
} as const;

export type GeneratedAsset = {
  id: string;
  prompt: string;
  path: string;
  aspect: string;
  category: 'campaign' | 'category' | 'brand' | 'product' | 'guide' | 'social';
  status: 'generated';
};
