# Image generation — Glowvia Skin

## Model

**`openrouter/recraft/recraft-v4.1-flash-v2`** (Recraft V4.1 Flash V2)

The 130 images shipped in `public/images` were generated with this exact model through the OpenRouter-backed image service available in the development environment. No other image model was substituted.

## Art direction

Quiet clinical botanicals: warm ivory surfaces, travertine, soft diffused daylight, sage and blush accents, realistic packaging, restrained negative space, medium-format commercial photography. Text is always rendered as HTML in the interface, never baked into generated imagery.

## Integration boundary

Runtime image generation is **not called from the browser**, because:

- OpenRouter credentials must never be shipped in frontend source code.
- The required model expects server-side request handling and secure key storage.
- The demo should not incur generation costs on every page load.

A reusable client boundary lives at `src/services/image-generation/index.ts`. It posts to `/api/image-generation` and fails gracefully. A production server route would:

1. Read `OPENROUTER_API_KEY` from the server environment.
2. Call `openrouter/recraft/recraft-v4.1-flash-v2`.
3. Save the output to object storage.
4. Return a stable URL and job metadata to the client.

The static visuals in this build are real model outputs, not placeholders. The service is intentionally inert until that endpoint exists.

## Asset count

| Group | Count | Location |
|---|---:|---|
| Product packshots | 44 | `public/images/products/{slug}-01.webp` |
| Product texture/detail views | 44 | `public/images/products/{slug}-02.webp` |
| Campaign banners | 10 | `public/images/campaign/*.webp` |
| Category visuals | 5 | `public/images/categories/*.webp` |
| House/brand visuals | 6 | `public/images/brands/*.webp` |
| Skin Studies visuals | 21 | `public/images/guides/*.webp` |
| **Total** | **130** | — |

Images were resized and compressed to WebP with the script in `scripts/optimize-images.mjs` (130.4 MB → 6.34 MB). Cards and galleries use `loading="lazy"` except priority hero/product media. `SmartImage` provides loading skeletons, an accessible failure state and retry.

## Placement map

### Campaign concepts (10)

| Asset | Concept | Placement |
|---|---|---|
| `campaign/hero-ritual.webp` | The Quiet Balance | Homepage hero, portrait |
| `campaign/barrier-ritual.webp` | The Barrier Ritual | Homepage campaign, collection, collection detail context |
| `campaign/botanica-edit.webp` | The Botanical Index | Homepage ingredient storytelling, Daylight Clarity collection |
| `campaign/nocturne.webp` | An Evening in Nocturne | Homepage fragrance strip, Nocturne collection, shop context |
| `campaign/monsoon-skin.webp` | The Monsoon Reset | Seasonal promo, Monsoon Reset collection, category context |
| `campaign/new-arrivals.webp` | The New Edit | Shop/new arrivals hero, First Shelf collection |
| `campaign/cleanser-edit.webp` | The Cleanser Study | Category promotion and social context |
| `campaign/skin-guides.webp` | Skin Studies | Guides hero and education promotion |
| `campaign/gifting.webp` | The Gifting Edit | Offers/sale hero, gifting collection, homepage promo |
| `campaign/founders-note.webp` | A Note from the Studio | About/brand storytelling page and social context |

No banner is reused as a product gallery image. The same campaign asset may appear in a related collection and its originating campaign page because it is the same campaign, not an unrelated placement.

### Product galleries

Each of the 44 catalogue records uses:

- `products/{slug}-01.webp` — primary studio packshot
- `products/{slug}-02.webp` — related texture/detail composition

The slug mapping is centralized in `src/data/products.ts`.

### Categories and houses

- `categories/creams.webp`, `face-wash.webp`, `face-masks.webp`, `perfumes.webp`, `serums.webp`
- `brands/glowvia-atelier.webp`, `verdant-study.webp`, `serein-rituals.webp`, `nocturne-maison.webp`, `ruh-botanica.webp`, `meridien.webp`

### Guides

Each of the 21 Skin Studies pages has a distinct generated still-life visual in `public/images/guides/{slug}.webp`, mapped in `src/data/guides.ts`.

## Prompt strategy

- Products: consistent unmarked packaging family, category-appropriate containers, one or two relevant botanical props, same camera/light direction.
- Perfumes: distinct flacon silhouettes, cap and glass colour by composition, fragrance notes represented through subtle props.
- Campaigns: composed with negative space for HTML overlay, 16:9 or portrait framing, no rendered copy.
- Guides: quiet still-life scenes that illustrate the topic without pretending to be medical diagrams.
- Brands/houses: one visual signature per internal house.

Prompt templates are exported from `src/services/image-generation/index.ts`. Full prompts for generated files are reproducible from these templates and the catalogue metadata.

## Credentials

Use `.env` on a server only:

```env
OPENROUTER_API_KEY=your_key_here
```

Never use a `VITE_` prefix for the key. `.env.example` contains the placeholder. The frontend service does not read credentials.
