import { imageGenerationConfig } from '../../config/imageGeneration';

export type VisualAspect = '4:5' | '16:9' | '3:2' | '1:1';

export interface VisualRequest {
  /** Stable identifier, used for filenames and traceability. */
  id: string;
  category: 'campaign' | 'category' | 'brand' | 'product' | 'guide' | 'social';
  prompt: string;
  aspect: VisualAspect;
  /** Optional array of paths or URLs to existing generated visuals for style continuity. */
  references?: string[];
}

export interface VisualResult {
  id: string;
  url: string;
  model: string;
  prompt: string;
  aspect: VisualAspect;
  createdAt: string;
}

export class ImageGenerationError extends Error {
  code: 'not_configured' | 'request_failed' | 'invalid_response';
  constructor(code: ImageGenerationError['code'], message: string) {
    super(message);
    this.name = 'ImageGenerationError';
    this.code = code;
  }
}

/**
 * The single image-generation boundary for the app. The browser must not hold an
 * OpenRouter API key; this client posts to a server endpoint that owns the key and
 * the provider call. Static assets in this build were generated ahead of time with
 * the same model and are served from /public/images.
 */
export const imageGenerationService = {
  model: imageGenerationConfig.model,
  endpoint: imageGenerationConfig.endpoint,
  artDirection: imageGenerationConfig.artDirection,

  isSupported(): boolean {
    return Boolean(imageGenerationConfig.endpoint);
  },

  async generateVisual(request: VisualRequest): Promise<VisualResult> {
    if (!imageGenerationConfig.endpoint) {
      throw new ImageGenerationError('not_configured', 'No server-side image-generation endpoint is configured.');
    }
    let response: Response;
    try {
      response = await fetch(imageGenerationConfig.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: imageGenerationConfig.model,
          prompt: `${request.prompt}\n\nArt direction: ${imageGenerationConfig.artDirection}`,
          aspect: request.aspect,
          id: request.id,
          references: request.references ?? [],
        }),
      });
    } catch {
      throw new ImageGenerationError('request_failed', 'The image-generation service could not be reached. Your current assets are unaffected.');
    }
    if (!response.ok) {
      throw new ImageGenerationError(
        'request_failed',
        response.status === 404
          ? 'The image-generation endpoint is not connected in this deployment. Assets already generated remain available.'
          : `Image generation failed with status ${response.status}. Please retry later.`,
      );
    }
    const payload = (await response.json()) as Partial<VisualResult>;
    if (!payload.url) {
      throw new ImageGenerationError('invalid_response', 'The image service returned no image URL.');
    }
    return {
      id: payload.id ?? request.id,
      url: payload.url,
      model: payload.model ?? imageGenerationConfig.model,
      prompt: request.prompt,
      aspect: request.aspect,
      createdAt: payload.createdAt ?? new Date().toISOString(),
    };
  },
};

const formulaLine =
  'Premium commercial skincare packshot, vertical 4:5 composition, unmarked packaging, realistic materials, warm ivory studio background, soft diffused daylight, quiet luxury apothecary mood, no text, no logos.';

export const visualPrompts = {
  productPackshot: (subject: string, prop: string) => `${subject} ${prop} ${formulaLine}`,
  productDetail: (texture: string, packaging: string) =>
    `Premium skincare texture detail for an ecommerce gallery, vertical 4:5 macro composition, ${texture}, with the soft-focus edge of ${packaging} in the background, warm ivory palette, realistic commercial beauty photography, no text, no logos.`,
  campaign: (scene: string, negativeSpace: 'left' | 'right' = 'left') =>
    `Wide horizontal 16:9 premium skincare campaign photograph with generous negative space on the ${negativeSpace} for HTML text overlay. ${scene} Realistic commercial beauty photography, warm ivory and sage palette, no text, no logos.`,
  guide: (subject: string) =>
    `Editorial skincare education still life, horizontal 3:2 composition. ${subject} Warm ivory, sage and blush palette, soft diffused daylight, quiet premium apothecary mood, realistic medium-format photography, no readable text, no logos, no infographics.`,
  brand: (subject: string) =>
    `Premium brand editorial image, vertical 4:5. ${subject} Warm ivory and sage palette, quiet luxury skincare atmosphere, realistic commercial photography, no readable text, no logos.`,
};
