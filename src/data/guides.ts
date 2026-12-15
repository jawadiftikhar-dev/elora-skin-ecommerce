import type { SkincareGuide } from '../types';

const demoSeo = (title: string, description: string) => ({
  title: `${title} | Glowvia Skin Studies`,
  description,
});

export const guides: SkincareGuide[] = [
  {
    slug: 'understanding-your-skin-type',
    title: 'Understanding Your Skin Type',
    subtitle: 'A practical way to read what your skin is asking for',
    topic: 'Foundations',
    readTime: 7,
    image: '/images/guides/understanding-your-skin-type.webp',
    imageAlt: 'Four small ceramic dishes of different skincare textures on ivory linen',
    publishedAt: '2026-01-09',
    intro:
      'Skin type is not a permanent label. It is a description of how your skin behaves in a particular climate, season and routine. This guide offers a simple, non-medical way to observe your skin and choose textures that suit it — without turning a skincare shelf into a personality test.',
    sections: [
      {
        heading: 'Start with a clean slate',
        paragraphs: [
          'Cleanse with a gentle product, pat dry, and wait thirty minutes without applying anything. This gives your skin a chance to return to its own baseline. Then look at it in daylight, not bathroom lighting, and notice how it feels rather than how it looks in a magnifying mirror.',
        ],
        bullets: [
          'Tight and flaky after cleansing: your skin may lean dry.',
          'Shiny by midday across the forehead and nose: your skin may lean oily.',
          'Shiny in the T-zone, comfortable or tight on the cheeks: combination is likely.',
          'Stings, flushes or reacts quickly to new products: sensitive-leaning, regardless of oil level.',
        ],
      },
      {
        heading: 'Separate type from condition',
        paragraphs: [
          'Oily skin can also be dehydrated. Dry skin can also be sensitive. Acne, rosacea, eczema and pigmentation are conditions, not skin types, and they deserve a qualified clinician rather than a new serum. The aim of this exercise is not to diagnose anything; it is to choose a cleanser and moisturiser that feel comfortable most days.',
        ],
      },
      {
        heading: 'Choose textures, not promises',
        paragraphs: [
          'A gel cream suits humid, combination skin better than a heavy balm. A milky cleanser is often kinder than a foaming gel in winter. If your skin feels tight after every cleanse, the cleanser is the first thing to change, not the serum. Add one product at a time and give it two weeks before judging it.',
        ],
      },
      {
        heading: 'Re-check each season',
        paragraphs: [
          'Skin changes with humidity, air-conditioning, travel, stress and hormonal cycles. The routine that worked in Karachi in August may feel insufficient in Islamabad in January. Re-evaluate each season instead of forcing the same five steps year-round. Use our guide to layering to adjust without starting over.',
        ],
      },
    ],
    relatedProductSlugs: ['barrier-restore-ceramide-cream', 'gentle-amino-acid-cleansing-gel', 'niacinamide-clarity-serum'],
    relatedGuideSlugs: ['choosing-a-facial-cleanser', 'hydration-and-barrier-care', 'minimal-skincare-routine'],
    seo: demoSeo('Understanding Your Skin Type', 'A practical guide to observing dry, oily, combination and sensitive skin, choosing textures and re-evaluating your routine each season.'),
  },
  {
    slug: 'morning-skincare-routine',
    title: 'Building a Morning Skincare Routine',
    subtitle: 'Five minutes, three decisions and a sunscreen you will actually wear',
    topic: 'Routines',
    readTime: 6,
    image: '/images/guides/morning-skincare-routine.webp',
    imageAlt: 'Sunlit vanity with a serum, cream and linen towel',
    publishedAt: '2026-01-12',
    intro:
      'A morning routine does not need seven steps. It needs a cleanse that respects the barrier, one targeted treatment at most, a moisturiser and sunscreen. The rest is optional. Build the core first, then add only what earns its place.',
    sections: [
      {
        heading: 'The core four',
        bullets: [
          'Cleanse: for many people, a gentle rinse or a small amount of cleanser is enough in the morning.',
          'Treat: vitamin C or niacinamide if brightness or clarity is your goal. One is enough.',
          'Moisturise: a light cream or gel cream, even if your skin feels oily.',
          'Protect: broad-spectrum sunscreen, applied generously and again during the day when possible.',
        ],
      },
      {
        heading: 'Order matters, but not as much as consistency',
        paragraphs: [
          'Apply products from thinnest to thickest: serum, lotion or cream, then sunscreen. Wait about thirty seconds between layers if pilling is an issue. If you are short on time, a moisturiser with SPF can work for incidental exposure, but it is difficult to apply enough for a full day outdoors.',
        ],
      },
      {
        heading: 'Adjust for the climate',
        paragraphs: [
          'In humid weather, the Rose Quartz Gel Cream may be enough. In dry air-conditioning, layer it under a slightly richer cream at night. In summer, keep a cleanser that removes sweat and sunscreen without stripping; at night, that may mean a second cleanse. Do not add more actives just because the weather changed; change textures first.',
        ],
      },
      {
        heading: 'What to skip',
        paragraphs: [
          'Skip a morning retinoid if your skin is new to it. Skip harsh scrubs before sun exposure. Skip the eight-step routine you saw online if it makes you late for work. A routine you repeat is more useful than a perfect routine you abandon by Wednesday.',
        ],
      },
    ],
    relatedProductSlugs: ['vitamin-c-radiance-serum', 'daybright-vitamin-c-cream', 'gentle-amino-acid-cleansing-gel'],
    relatedGuideSlugs: ['sunscreen-application-basics', 'evening-skincare-routine', 'how-to-layer-skincare'],
    seo: demoSeo('Building a Morning Skincare Routine', 'A clear, climate-aware morning routine with cleanser, treatment, moisturiser and sunscreen. Practical guidance from Glowvia Skin Studies.'),
  },
  {
    slug: 'evening-skincare-routine',
    title: 'Building an Evening Skincare Routine',
    subtitle: 'A slower reset for the end of a long day',
    topic: 'Routines',
    readTime: 7,
    image: '/images/guides/evening-skincare-routine.webp',
    imageAlt: 'Dim evening vanity with a serum bottle, candle and folded linen',
    publishedAt: '2026-01-15',
    intro:
      'Evening is when many of us actually have time for skincare — and also when we are most likely to overdo it. The goal is not to punish skin for the day. It is to remove what does not belong, support what does, and let the barrier do its work overnight.',
    sections: [
      {
        heading: 'Cleanse properly, not aggressively',
        paragraphs: [
          'If you wore sunscreen or makeup, use a gentle first cleanse to dissolve it, then a second with a low-foam gel or milk. On days without sunscreen or makeup, one gentle cleanse is enough. Rinse with lukewarm water; hot water leaves skin feeling tighter and is rarely helpful.',
        ],
      },
      {
        heading: 'Choose one active',
        bullets: [
          'Brightening: vitamin C or niacinamide in the morning; azelaic or a gentle retinoid at night if tolerated.',
          'Renewal: retinal or bakuchiol, introduced slowly and never on the same night as strong acids.',
          'Hydration: hyaluronic acid or a barrier ampoule on nights when skin feels depleted.',
        ],
      },
      {
        heading: 'Seal with the right texture',
        paragraphs: [
          'A gel cream is fine for humid evenings. A richer cream or sleeping mask suits air-conditioned rooms and dry winters. Press the moisturiser in rather than rubbing; the finish should feel comfortable, not occlusive. If you wake up greasy, reduce the amount or change texture, not the number of steps.',
        ],
      },
      {
        heading: 'Give actives a schedule',
        paragraphs: [
          'A simple rhythm: Monday and Thursday for a renewal serum; Tuesday and Friday for a hydrating mask; other nights for cleanser, serum, moisturiser. Write it down if you keep forgetting what you used. A calendar is more useful than another bottle.',
        ],
      },
    ],
    relatedProductSlugs: ['overnight-ceramide-sleeping-mask', 'retinal-night-repair-serum', 'milky-oat-cleansing-lotion'],
    relatedGuideSlugs: ['introducing-retinoids-carefully', 'how-to-layer-skincare', 'face-masks-guide'],
    seo: demoSeo('Building an Evening Skincare Routine', 'How to cleanse, treat and seal skin at night without overdoing actives, with a simple weekly rhythm for serums and masks.'),
  },
  {
    slug: 'how-to-layer-skincare',
    title: 'How to Layer Skincare Products',
    subtitle: 'A sensible order for the products you already own',
    topic: 'Technique',
    readTime: 5,
    image: '/images/guides/how-to-layer-skincare.webp',
    imageAlt: 'Glass droppers and layered liquids in a precise editorial arrangement',
    publishedAt: '2026-01-18',
    intro:
      'Layering is not a secret sequence that unlocks perfect skin. It is a practical way to apply water-based and oil-based products so they absorb comfortably. Thin before thick, water before oil, and sunscreen last in the morning. That is most of it.',
    sections: [
      {
        heading: 'The general order',
        bullets: [
          'Cleanser',
          'Water-based serum or ampoule',
          'Lotion, gel cream or cream',
          'Facial oil or balm, only where needed',
          'Sunscreen in the morning, as the final step',
        ],
      },
      {
        heading: 'Wait, but not too long',
        paragraphs: [
          'You do not need to wait five minutes between every layer. Thirty to sixty seconds is usually enough for a serum to settle. If a product pills, apply less of the previous layer or give it more time. Pilling is usually a texture conflict, not a sign that the product is not working.',
        ],
      },
      {
        heading: 'Do not stack every active',
        paragraphs: [
          'Vitamin C in the morning and a gentle retinoid at night is a common, sensible split. Niacinamide can be used with either. Avoid layering strong exfoliating acids with retinoids on the same night, and avoid introducing two new actives in the same fortnight. If skin stings or flakes, reduce frequency before adding a soothing product.',
        ],
      },
      {
        heading: 'Build around your climate',
        paragraphs: [
          'In high humidity, you may only need a serum and a gel cream. In dry air-conditioning, add a hydrating layer and seal it. A facial oil is optional and should be used sparingly; it seals, it does not hydrate. If you are unsure, simplify to three products for two weeks, then add one back at a time.',
        ],
      },
    ],
    relatedProductSlugs: ['hyaluronic-plump-serum', 'barrier-restore-ceramide-cream', 'rose-quartz-gel-cream'],
    relatedGuideSlugs: ['morning-skincare-routine', 'understanding-active-ingredients', 'minimal-skincare-routine'],
    seo: demoSeo('How to Layer Skincare Products', 'A practical layering order for serums, moisturisers, oils and sunscreen, with guidance for avoiding pilling and overusing actives.'),
  },
  {
    slug: 'understanding-active-ingredients',
    title: 'Understanding Active Ingredients',
    subtitle: 'What vitamin C, niacinamide, retinoids and acids actually do',
    topic: 'Ingredients',
    readTime: 9,
    image: '/images/guides/understanding-active-ingredients.webp',
    imageAlt: 'Amber bottles, botanical extracts and glass beakers in soft light',
    publishedAt: '2026-01-21',
    intro:
      'An active is simply an ingredient included for a specific function beyond moisturising or cleansing. That function may be brightening, exfoliating, renewing or supporting the barrier. Understanding the category helps you avoid buying three products that do the same thing — or layering combinations your skin cannot tolerate.',
    sections: [
      {
        heading: 'The main families',
        bullets: [
          'Vitamin C derivatives: used in brightening formulas; stabilised forms are gentler but still require sunscreen and patience.',
          'Niacinamide: a versatile water-soluble ingredient used in formulas for shine, texture and tone.',
          'Retinoids: vitamin A derivatives used for renewal; they require gradual introduction and daily sun protection.',
          'Acids (AHA/BHA/azelaic): used for exfoliation or tone support; start slowly and avoid combining with retinoids.',
          'Barrier ingredients: ceramides, cholesterol, fatty acids, panthenol and squalane support comfort rather than “correcting” skin.',
        ],
      },
      {
        heading: 'More is not better',
        paragraphs: [
          'A formula can contain an active without promising a clinical outcome. Introduction matters more than the number of actives in your routine: one new product at a time, two weeks of observation, and a lower frequency if skin reacts. If you are using prescription skincare or have a diagnosed condition, ask your clinician before adding anything.',
        ],
      },
      {
        heading: 'Read the whole formula',
        paragraphs: [
          'Ingredient lists are ordered by concentration in most markets, but the percentage of a named active is not always disclosed. A product can be gentle and still effective for its cosmetic purpose. Be sceptical of “clean” or “medical-grade” language; those words are not regulated the way they sound.',
        ],
      },
      {
        heading: 'A simple starter wardrobe',
        paragraphs: [
          'A hydrating serum, one brightening serum, one gentle cleanser and a barrier moisturiser cover most cosmetic goals. Add a retinoid only after the rest is stable. Add an exfoliant only if texture is your main concern. Everything else is optional, and no routine needs to be built in a week.',
        ],
      },
    ],
    relatedProductSlugs: ['niacinamide-clarity-serum', 'vitamin-c-radiance-serum', 'azelaic-tone-refining-serum'],
    relatedGuideSlugs: ['vitamin-c-in-skincare', 'introducing-retinoids-carefully', 'niacinamide-guide'],
    seo: demoSeo('Understanding Active Ingredients', 'A plain-language guide to vitamin C, niacinamide, retinoids, acids and barrier ingredients — and how to introduce them without overloading skin.'),
  },
  {
    slug: 'hydration-and-barrier-care',
    title: 'Hydration and Skin Barrier Care',
    subtitle: 'Why comfortable skin is built, not scrubbed',
    topic: 'Barrier',
    readTime: 8,
    image: '/images/guides/hydration-and-barrier-care.webp',
    imageAlt: 'Water droplets on a leaf beside a cream jar in soft daylight',
    publishedAt: '2026-01-24',
    intro:
      'The skin barrier is the outermost layer of skin, a structure that helps retain water and limit what gets through from the environment. You do not need to “repair” it every week. Most of the work is avoiding things that strip it, then giving it consistent support.',
    sections: [
      {
        heading: 'What stripping looks like',
        bullets: [
          'Skin feels tight or squeaky after cleansing.',
          'Moisturisers sting on contact, especially after exfoliation.',
          'Flaking appears despite regular use of rich creams.',
          'Redness or heat lingers after a hot shower or a new product.',
        ],
      },
      {
        heading: 'Support with the basics',
        paragraphs: [
          'Use a gentle cleanser, lukewarm water and a moisturiser with ingredients like ceramides, squalane, glycerin, panthenol or oat. Apply moisturiser to slightly damp skin. If you use actives, reduce frequency rather than layering more soothing products on top. Sleep, hydration and indoor humidity matter too, though they are less marketable than a serum.',
        ],
      },
      {
        heading: 'Humectants and occlusives',
        paragraphs: [
          'Humectants such as glycerin and hyaluronic acid draw water toward the skin. Occlusives such as squalane, shea butter and waxes slow water loss. A good moisturiser often contains both, which is why simply adding a hyaluronic serum without a cream can leave skin feeling tight in dry air.',
        ],
      },
      {
        heading: 'When to seek help',
        paragraphs: [
          'Persistent redness, swelling, pain, cracked skin, or a rash that does not settle deserves a qualified clinician. Barrier creams can comfort, but they are not treatments for eczema, rosacea or infection. If you are unsure, stop the newest product first and simplify.',
        ],
      },
    ],
    relatedProductSlugs: ['barrier-restore-ceramide-cream', 'hyaluronic-plump-serum', 'ceramide-barrier-ampoule'],
    relatedGuideSlugs: ['winter-barrier-care', 'caring-for-sensitive-skin', 'understanding-your-skin-type'],
    seo: demoSeo('Hydration and Skin Barrier Care', 'What the skin barrier does, how stripping happens, and how gentle cleansing, humectants and occlusives can support comfortable skin.'),
  },
  {
    slug: 'sunscreen-application-basics',
    title: 'Sunscreen Application Basics',
    subtitle: 'The step that does the most for your skin',
    topic: 'Protection',
    readTime: 5,
    image: '/images/guides/sunscreen-application-basics.webp',
    imageAlt: 'Hands applying cream beside citrus and a linen cloth in sunlight',
    publishedAt: '2026-01-27',
    intro:
      'Sunscreen is the most reliable anti-ageing and tone-protecting step in a routine. It is also the one most of us under-apply. This guide covers practical application, not brand claims — always check the label of the product you actually own.',
    sections: [
      {
        heading: 'How much, how often',
        paragraphs: [
          'For the face and neck, aim for about two finger-lengths of product, or a generous teaspoon. Apply as the last step of your morning routine. Reapply every two hours if you are outdoors or near a window, and after swimming or heavy sweating. Indoors, a single morning application is often enough for incidental light.',
        ],
      },
      {
        heading: 'Under makeup',
        paragraphs: [
          'Let sunscreen settle for two to three minutes before foundation. A light moisturiser underneath helps prevent pilling. Do not rely on the SPF in foundation or moisturiser for a full day outdoors; it is difficult to apply enough. A dedicated sunscreen is easier to use generously.',
        ],
      },
      {
        heading: 'Do not forget',
        bullets: [
          'Ears, hairline, neck, and the backs of the hands.',
          'The eye area: use a sunscreen that does not sting, or wrap-around sunglasses.',
          'Reapplication after wiping your face with a towel.',
          'Children and anyone with a photosensitive condition should follow clinician advice.',
        ],
      },
      {
        heading: 'A note on claims',
        paragraphs: [
          'SPF numbers are measured under controlled conditions and do not reflect how much you apply in real life. Choose a broad-spectrum sunscreen you enjoy wearing, then wear it consistently. Glowvia does not currently sell sunscreen in this demonstration catalogue; this guide is educational only.',
        ],
      },
    ],
    relatedProductSlugs: ['daybright-vitamin-c-cream', 'vitamin-c-radiance-serum', 'rose-quartz-gel-cream'],
    relatedGuideSlugs: ['morning-skincare-routine', 'vitamin-c-in-skincare', 'how-to-layer-skincare'],
    seo: demoSeo('Sunscreen Application Basics', 'How much sunscreen to apply, when to reapply, how to layer under makeup and why consistent use matters more than the SPF number.'),
  },
  {
    slug: 'choosing-a-facial-cleanser',
    title: 'Choosing a Suitable Facial Cleanser',
    subtitle: 'How to stop confusing tight skin with clean skin',
    topic: 'Cleansing',
    readTime: 6,
    image: '/images/guides/choosing-a-facial-cleanser.webp',
    imageAlt: 'Foam, pump cleanser and water droplets on a cream stone surface',
    publishedAt: '2026-01-30',
    intro:
      'A cleanser has one main job: remove what does not belong without leaving skin uncomfortable. If your face feels tight, squeaky or dry after washing, the product — or the way you are using it — is probably too strong.',
    sections: [
      {
        heading: 'Match the format to the day',
        bullets: [
          'Gel or foaming: good for oily or combination skin, sunscreen days and humid mornings.',
          'Milk or lotion: good for dry, sensitive or winter skin; often used without water.',
          'Clay cleanser: a weekly option for congestion, not an everyday staple for most people.',
          'Powder or enzyme wash: a gentle weekly polish; avoid on broken or irritated skin.',
        ],
      },
      {
        heading: 'Watch the after-feel',
        paragraphs: [
          'A good cleanser should leave skin soft within a minute, not progressively tighter. If you need to rush to moisturiser, try a lower-foam product, use less, or shorten the contact time. A second cleanse is only necessary if the first did not remove sunscreen or makeup.',
        ],
      },
      {
        heading: 'The water matters too',
        paragraphs: [
          'Very hot water can strip the skin and worsen dryness. Use lukewarm water and pat dry rather than rubbing. If you use a cloth, choose a soft, clean one and launder it regularly. Avoid shared face towels, especially during flu season.',
        ],
      },
      {
        heading: 'When to double cleanse',
        paragraphs: [
          'Double cleansing is useful after heavy sunscreen, makeup or a day in a polluted city. Use a gentle oil or balm first, then a low-foam gel. If your skin is dry or sensitive, a single milky cleanse is often enough. More cleansing is not automatically better.',
        ],
      },
    ],
    relatedProductSlugs: ['gentle-amino-acid-cleansing-gel', 'milky-oat-cleansing-lotion', 'green-clay-clarifying-cleanser'],
    relatedGuideSlugs: ['understanding-your-skin-type', 'oily-skin-routine', 'caring-for-sensitive-skin'],
    seo: demoSeo('Choosing a Suitable Facial Cleanser', 'Gel, milk, clay or powder? How to choose a cleanser by skin behaviour and avoid the tight, stripped feeling that comes with over-cleansing.'),
  },
  {
    slug: 'vitamin-c-in-skincare',
    title: 'Understanding Vitamin C in Skincare',
    subtitle: 'What it is used for, and why sunscreen still does the heavy lifting',
    topic: 'Ingredients',
    readTime: 7,
    image: '/images/guides/vitamin-c-in-skincare.webp',
    imageAlt: 'Halved orange and amber serum dropper bottle in warm light',
    publishedAt: '2026-02-02',
    intro:
      'Vitamin C is one of the most studied cosmetic ingredients, but the marketing around it is often louder than the science. In simple terms, it is used in brightening and antioxidant formulas. It is not a substitute for sunscreen, and it is not a quick fix for pigmentation.',
    sections: [
      {
        heading: 'Forms and stability',
        paragraphs: [
          'Pure L-ascorbic acid is potent but unstable in water and can sting. Derivatives such as sodium ascorbyl phosphate are often gentler and easier to formulate, though they may behave differently on skin. Stability matters: a serum that has turned deep orange or brown may have oxidised and should be replaced.',
        ],
      },
      {
        heading: 'How to introduce it',
        bullets: [
          'Start with a derivative-based serum every other morning.',
          'Apply to clean skin before moisturiser and sunscreen.',
          'Use a dedicated sunscreen daily; vitamin C is not a replacement.',
          'Give it six to eight weeks before judging visible tone.',
          'Stop if irritation persists rather than layering more products.',
        ],
      },
      {
        heading: 'Can you use it with niacinamide?',
        paragraphs: [
          'For most people, yes. The old warning about vitamin C and niacinamide reacting is largely about formulation conditions, not a universal rule. A well-formulated product containing both can be used, and separate products can be layered if they do not pill or sting. If your skin reacts, simplify.',
        ],
      },
      {
        heading: 'Manage expectations',
        paragraphs: [
          'Cosmetic brightening is gradual and uneven. Sun protection, sleep and consistency matter more than the percentage on a label. If you have melasma, post-inflammatory pigmentation or a medical concern, a qualified dermatologist can offer treatments that a cosmetic serum cannot.',
        ],
      },
    ],
    relatedProductSlugs: ['vitamin-c-radiance-serum', 'daybright-vitamin-c-cream', 'vitamin-c-brightening-jelly-mask'],
    relatedGuideSlugs: ['sunscreen-application-basics', 'understanding-active-ingredients', 'niacinamide-guide'],
    seo: demoSeo('Understanding Vitamin C in Skincare', 'What vitamin C does in a cosmetic routine, how to introduce it gently, signs of oxidation and why SPF remains essential.'),
  },
  {
    slug: 'introducing-retinoids-carefully',
    title: 'Introducing Retinoids Carefully',
    subtitle: 'A slow, sensible approach to vitamin A',
    topic: 'Actives',
    readTime: 8,
    image: '/images/guides/introducing-retinoids-carefully.webp',
    imageAlt: 'Dark evening still life with a serum bottle, moonlit shadow and dried botanical',
    publishedAt: '2026-02-05',
    intro:
      'Retinoids are vitamin A derivatives used in cosmetic renewal formulas. They can be effective and they can also irritate. This guide is general education, not medical advice. If you are pregnant, breastfeeding, using prescription retinoids or managing a skin condition, speak to a qualified clinician first.',
    sections: [
      {
        heading: 'Start lower and slower than the label suggests',
        paragraphs: [
          'Begin with once a week, at night, on dry skin. Use a pea-sized amount for the whole face. If your skin is dry or reactive, apply moisturiser first and the retinoid over it (the “sandwich” method). After four weeks without irritation, you can add a second night. Stop increasing if skin is flaking or stinging.',
        ],
      },
      {
        heading: 'Sunscreen is part of the protocol',
        paragraphs: [
          'Retinoids can make skin more sensitive to sunlight. Use broad-spectrum sunscreen every morning, reapply when outdoors, and avoid deliberate tanning. This is not optional. If you cannot commit to daily sun protection, choose a gentler renewal ingredient such as bakuchiol instead.',
        ],
      },
      {
        heading: 'Do not layer everything at once',
        bullets: [
          'No strong acids on the same night.',
          'No waxing or harsh scrubs on treated areas.',
          'Avoid the immediate eye area unless the product is specifically designed for it.',
          'If irritation is significant, stop and let skin settle rather than adding a second cream.',
        ],
      },
      {
        heading: 'Pregnancy and medical care',
        paragraphs: [
          'Many clinicians advise avoiding retinoids during pregnancy and breastfeeding. This demonstration cannot determine what is safe for you. If you are pregnant, planning a pregnancy or breastfeeding, ask your clinician before using any vitamin A product. Prescription retinoids should only be used under medical supervision.',
        ],
      },
    ],
    relatedProductSlugs: ['retinal-night-repair-serum', 'bakuchiol-soft-renewal-serum', 'barrier-restore-ceramide-cream'],
    relatedGuideSlugs: ['understanding-active-ingredients', 'evening-skincare-routine', 'hydration-and-barrier-care'],
    seo: demoSeo('Introducing Retinoids Carefully', 'How to start a cosmetic retinoid slowly, use the sandwich method, protect skin from sun and know when to seek clinical advice.'),
  },
  {
    slug: 'niacinamide-guide',
    title: 'Niacinamide: What It Is and How to Use It',
    subtitle: 'The unglamorous ingredient that suits a lot of routines',
    topic: 'Ingredients',
    readTime: 5,
    image: '/images/guides/niacinamide-guide.webp',
    imageAlt: 'Clear serum, green tea leaves and a glass dish on warm ivory',
    publishedAt: '2026-02-08',
    intro:
      'Niacinamide is a form of vitamin B3 used in many cosmetic formulas for oil control, texture and tone. It is water-soluble, generally well tolerated and easy to layer — which is why it appears in so many products, sometimes several at once.',
    sections: [
      {
        heading: 'What it is used for',
        paragraphs: [
          'Cosmetic niacinamide is used to support the look of more even tone and refined texture, and to help manage visible shine. It is not an acne treatment and does not replace prescription care. Results are gradual, and the ingredient works best as part of a consistent routine with sunscreen.',
        ],
      },
      {
        heading: 'How to add it',
        bullets: [
          'Choose one niacinamide serum rather than layering three products that already contain it.',
          'Apply to clean skin morning or evening, before moisturiser.',
          'Start once daily; reduce frequency if you notice stinging.',
          'Pair with sunscreen if your goal is tone.',
        ],
      },
      {
        heading: 'Flushing and sensitivity',
        paragraphs: [
          'Some people experience temporary flushing from niacinamide, especially at higher levels. It is often harmless but can be uncomfortable. If it persists, stop the product and simplify. A cosmetic reaction is a reason to pause, not a reason to add another serum.',
        ],
      },
      {
        heading: 'A note on percentages',
        paragraphs: [
          'More niacinamide is not automatically better. Many well-formulated products use modest levels. In this demonstration catalogue we do not make concentration or efficacy claims; product specifications are proposed content and require brand and formulation approval.',
        ],
      },
    ],
    relatedProductSlugs: ['niacinamide-clarity-serum', 'fermented-rice-glow-serum', 'daybright-vitamin-c-cream'],
    relatedGuideSlugs: ['understanding-active-ingredients', 'oily-skin-routine', 'vitamin-c-in-skincare'],
    seo: demoSeo('Niacinamide: What It Is and How to Use It', 'A practical introduction to cosmetic niacinamide, how to layer it, what to expect and why more is not always better.'),
  },
  {
    slug: 'minimal-skincare-routine',
    title: 'How to Build a Minimal Skincare Routine',
    subtitle: 'Three products, two weeks, one clear decision at a time',
    topic: 'Routines',
    readTime: 4,
    image: '/images/guides/minimal-skincare-routine.webp',
    imageAlt: 'Three minimal skincare products on a bare ivory shelf',
    publishedAt: '2026-02-11',
    intro:
      'A minimal routine is not a compromise. It is a way to find out what your skin actually needs before adding more. Start with three products that cover cleansing, hydration and protection, then change one thing at a time.',
    sections: [
      {
        heading: 'The three-product core',
        bullets: [
          'A gentle cleanser suited to your skin’s after-feel.',
          'A moisturiser that keeps skin comfortable for most of the day.',
          'A broad-spectrum sunscreen you are willing to wear daily.',
        ],
      },
      {
        heading: 'Two weeks of observation',
        paragraphs: [
          'Use the same three products for two weeks. Notice tightness, shine, flaking and comfort. Do not judge a product on day two. If something is clearly wrong — stinging, swelling or a rash — stop and seek advice. Otherwise, make one change at a time so you know what caused the difference.',
        ],
      },
      {
        heading: 'Add in the right order',
        paragraphs: [
          'If skin feels dehydrated, add a hydrating serum before the moisturiser. If tone is the goal, add a vitamin C or niacinamide serum in the morning. If texture is the issue, add a gentle exfoliant once a week. Add a mask only after the core is stable.',
        ],
      },
      {
        heading: 'What to keep',
        paragraphs: [
          'Keep the routine small enough to repeat on a bad day. A minimalist shelf is easier to travel with, easier to store and less likely to contain three products doing the same thing. The best routine is not the most complete one; it is the one you can maintain.',
        ],
      },
    ],
    relatedProductSlugs: ['gentle-amino-acid-cleansing-gel', 'hyaluronic-plump-serum', 'barrier-restore-ceramide-cream'],
    relatedGuideSlugs: ['how-to-layer-skincare', 'understanding-your-skin-type', 'morning-skincare-routine'],
    seo: demoSeo('How to Build a Minimal Skincare Routine', 'A three-product starting routine, two-week observation method and the right order to add hydrators, actives and masks.'),
  },
  {
    slug: 'caring-for-sensitive-skin',
    title: 'Caring for Sensitive Skin',
    subtitle: 'Fewer products, softer textures and a slower pace',
    topic: 'Sensitivity',
    readTime: 7,
    image: '/images/guides/caring-for-sensitive-skin.webp',
    imageAlt: 'Soft cotton, cream and chamomile on a quiet ivory surface',
    publishedAt: '2026-02-14',
    intro:
      'Sensitive skin is not one condition. It may mean easily irritated, reactive, prone to redness or simply intolerant of strong products. This guide focuses on reducing avoidable irritation. Persistent symptoms need clinical assessment.',
    sections: [
      {
        heading: 'Simplify before you solve',
        paragraphs: [
          'Remove the newest product, the strongest active and any scrub or tool you have used recently. Return to a gentle cleanser, a basic moisturiser and sunscreen for two weeks. This is not forever; it is a way to establish a baseline. Keep a short note of what you used and how your skin felt.',
        ],
      },
      {
        heading: 'Choose textures that comfort',
        bullets: [
          'A milky cleanser rather than a foaming gel.',
          'A fragrance-free cream with ceramides, oat or squalane.',
          'A mineral-based sunscreen if chemical filters sting, subject to label guidance.',
          'A cooling gel mask for heat, not a hot towel or steam treatment.',
        ],
      },
      {
        heading: 'Patch test new products',
        paragraphs: [
          'Apply a small amount behind the ear or on the inner forearm for two to three days before using it on the face. This does not catch every reaction, but it is a reasonable precaution. Stop immediately if you experience swelling, hives, severe pain or difficulty breathing — those are medical concerns, not skincare problems.',
        ],
      },
      {
        heading: 'Be sceptical of “sensitive skin” labels',
        paragraphs: [
          'The phrase is used broadly and is not a guarantee. Fragrance-free does not always mean irritation-free, and botanical does not always mean gentle. Patch test, read the label, and keep a note of the ingredients that have caused problems before. A clinician can help identify triggers.',
        ],
      },
    ],
    relatedProductSlugs: ['oat-milk-rescue-cream', 'botanical-calm-hydrating-mask', 'milky-oat-cleansing-lotion'],
    relatedGuideSlugs: ['hydration-and-barrier-care', 'understanding-your-skin-type', 'choosing-a-facial-cleanser'],
    seo: demoSeo('Caring for Sensitive Skin', 'How to simplify a reactive routine, choose comfortable textures, patch test and recognise when sensitive skin needs clinical help.'),
  },
  {
    slug: 'oily-skin-routine',
    title: 'Oily Skin: Cleansing and Moisturizing Without Stripping',
    subtitle: 'Shine is not a reason to skip moisture',
    topic: 'Skin types',
    readTime: 6,
    image: '/images/guides/oily-skin-routine.webp',
    imageAlt: 'Green clay, citrus and a cleanser on a fresh stone surface',
    publishedAt: '2026-02-17',
    intro:
      'Oily skin can be a sign of a healthy barrier, not a problem to scrub away. The goal is to remove excess surface oil and keep skin comfortable, not to create that tight, matte feeling that often leads to more oil production later.',
    sections: [
      {
        heading: 'Cleanse twice, gently',
        paragraphs: [
          'Use a low-foam gel in the evening to remove sunscreen. A morning cleanse can be water or a small amount of the same gel. Clay cleansers can be used two or three times a week, not daily. Avoid scrubbing, hot water and alcohol-heavy toners; they tend to make shine worse over time.',
        ],
      },
      {
        heading: 'Moisturise anyway',
        paragraphs: [
          'Choose a gel cream rather than a heavy cream. A moisturiser helps reduce water loss and makes the skin feel more comfortable; it will not “feed” oil production. If you dislike the feeling of creams, a light gel with glycerin and niacinamide may be easier to wear under sunscreen.',
        ],
      },
      {
        heading: 'Target shine, not oil itself',
        bullets: [
          'Blotting papers are less disruptive than repeated powdering.',
          'A niacinamide serum may help with the look of shine and texture.',
          'A weekly clay mask can absorb surface oil without daily stripping.',
          'Avoid over-washing; two gentle cleanses a day is usually enough.',
        ],
      },
      {
        heading: 'Know when it is more than oil',
        paragraphs: [
          'Acne, cystic breakouts, painful nodules and sudden changes in oil production deserve medical advice. A cosmetic routine can support the skin, but it is not a substitute for a dermatologist. Be especially cautious with strong acids and retinoids if you are already using prescription acne treatment.',
        ],
      },
    ],
    relatedProductSlugs: ['green-clay-clarifying-cleanser', 'niacinamide-clarity-serum', 'rose-clay-purifying-mask'],
    relatedGuideSlugs: ['choosing-a-facial-cleanser', 'niacinamide-guide', 'face-masks-guide'],
    seo: demoSeo('Oily Skin: Cleansing and Moisturizing Without Stripping', 'A practical oily-skin routine that cleanses gently, uses gel moisturiser and targets shine without over-drying.'),
  },
  {
    slug: 'dry-skin-layering',
    title: 'Dry Skin: Layering Hydration',
    subtitle: 'How to build a routine that still feels comfortable at 4pm',
    topic: 'Skin types',
    readTime: 6,
    image: '/images/guides/dry-skin-layering.webp',
    imageAlt: 'Rich cream, oats and a linen cloth layered on warm ivory stone',
    publishedAt: '2026-02-20',
    intro:
      'Dry skin lacks oil; dehydrated skin lacks water. Many people have both, especially in air-conditioning. The answer is usually a combination of humectants, emollients and a seal — applied in layers that do not feel heavy.',
    sections: [
      {
        heading: 'Hydrate, then seal',
        paragraphs: [
          'Apply a hydrating serum or a light lotion to damp skin. Follow with a richer cream while the first layer is still tacky. This traps water and reduces the tight feeling that returns by midday. A facial oil can be pressed over the cream at night if skin still feels rough.',
        ],
      },
      {
        heading: 'Avoid the usual drying habits',
        bullets: [
          'Long, hot showers and steam rooms.',
          'Foaming cleansers used twice a day in winter.',
          'Harsh scrubs and daily exfoliating acids.',
          'Alcohol-heavy toners and setting sprays.',
          'Forgetting to drink water or humidify the bedroom.',
        ],
      },
      {
        heading: 'A simple layering plan',
        paragraphs: [
          'Morning: milky cleanse (or water), hydrating serum, rich cream, sunscreen. Evening: milky cleanse, hydrating serum or ampoule, richer cream; twice a week, a honey or ceramide mask. In winter, add a balm to dry patches and use a humidifier if the room is very dry.',
        ],
      },
      {
        heading: 'When dryness is not cosmetic',
        paragraphs: [
          'Persistent cracking, bleeding, severe itching or patches that do not respond to moisturiser should be assessed by a clinician. Dryness can also be a symptom of a skin condition or a reaction to a product. Stop the newest product and seek advice if symptoms are significant.',
        ],
      },
    ],
    relatedProductSlugs: ['squalane-comfort-rich-cream', 'ceramide-barrier-ampoule', 'honey-propolis-glow-mask'],
    relatedGuideSlugs: ['hydration-and-barrier-care', 'winter-barrier-care', 'how-to-layer-skincare'],
    seo: demoSeo('Dry Skin: Layering Hydration', 'How to layer hydrating serums, rich creams and balms for dry skin, plus the daily habits that make dryness worse.'),
  },
  {
    slug: 'understanding-exfoliation',
    title: 'Understanding Exfoliation',
    subtitle: 'Physical, enzymatic and acid exfoliants without the redness',
    topic: 'Technique',
    readTime: 7,
    image: '/images/guides/understanding-exfoliation.webp',
    imageAlt: 'Rice powder, enzyme paste and a soft towel on ivory stone',
    publishedAt: '2026-02-23',
    intro:
      'Exfoliation removes dead surface cells. It can improve the look of texture and brightness, but it is also one of the easiest steps to overdo. The right frequency depends on your skin, the product and the rest of your routine.',
    sections: [
      {
        heading: 'Know your options',
        bullets: [
          'Physical: jojoba beads, rice powder, soft brushes. Gentle pressure only; no walnut-shell scrubs.',
          'Enzymatic: papain or pumpkin enzymes that loosen dead cells without friction.',
          'AHAs: water-soluble acids such as lactic or glycolic, used for surface texture and tone.',
          'BHA: oil-soluble salicylic acid, often used for congested pores.',
          'Azelaic: not strictly an exfoliant, but used in tone-refining products.',
        ],
      },
      {
        heading: 'Start with once a week',
        paragraphs: [
          'Use one exfoliating product once a week for four weeks. If skin is comfortable, you can add a second session. Do not use multiple exfoliants on the same day, and do not combine them with a retinoid on the same night unless a clinician has advised it. If skin stings, flakes or looks shiny, stop.',
        ],
      },
      {
        heading: 'Aftercare is part of the treatment',
        paragraphs: [
          'Follow with a hydrating serum and a barrier cream. Use sunscreen daily; exfoliated skin is more vulnerable to sun damage. Avoid hot showers, saunas and waxing for a few days after an acid treatment. Do not pick at flaking skin.',
        ],
      },
      {
        heading: 'When not to exfoliate',
        paragraphs: [
          'Avoid exfoliation on active rashes, sunburn, broken skin, cold sores or after recent waxing or cosmetic procedures. If you have a diagnosed skin condition, ask your clinician before adding an exfoliant. Smooth skin is not worth a damaged barrier.',
        ],
      },
    ],
    relatedProductSlugs: ['enzyme-rice-powder-wash', 'pumpkin-enzyme-resurfacing-mask', 'azelaic-tone-refining-serum'],
    relatedGuideSlugs: ['face-masks-guide', 'understanding-active-ingredients', 'hydration-and-barrier-care'],
    seo: demoSeo('Understanding Exfoliation', 'A guide to physical, enzymatic and acid exfoliants, how often to use them and how to protect skin afterwards.'),
  },
  {
    slug: 'face-masks-guide',
    title: 'Face Masks: Choosing and Using Them',
    subtitle: 'A fifteen-minute ritual, not a weekly punishment',
    topic: 'Rituals',
    readTime: 6,
    image: '/images/guides/face-masks-guide.webp',
    imageAlt: 'Mask jars, a wooden spatula and a linen towel in soft steam',
    publishedAt: '2026-02-26',
    intro:
      'A face mask is a short, focused treatment. It can add hydration, comfort or gentle exfoliation, but it cannot fix a routine that is already irritating the skin. Choose a mask for the state your skin is in today, not the shelf you wish you had.',
    sections: [
      {
        heading: 'Match the mask to the moment',
        bullets: [
          'Cream or honey masks: comfort and hydration when skin feels tight.',
          'Clay masks: temporary oil absorption and a cleaner-looking T-zone.',
          'Cooling gels: heat and flush comfort after a hot day.',
          'Enzyme masks: gentle weekly texture support.',
          'Overnight masks: an extra seal for depleted skin, not an everyday necessity.',
        ],
      },
      {
        heading: 'Use a timer',
        paragraphs: [
          'Most wash-off masks need eight to fifteen minutes. Remove clay before it cracks; cracking is not a sign that it is working harder. Do not leave an exfoliating mask on longer than directed. If the mask stings significantly, remove it immediately.',
        ],
      },
      {
        heading: 'Finish with moisture',
        paragraphs: [
          'After rinsing, apply a hydrating serum and a moisturiser. A clay mask can leave skin temporarily dehydrated, so do not follow it with a strong acid. In summer, a chilled gel mask can be a pleasant evening reset; in winter, a cream mask is often more comfortable.',
        ],
      },
      {
        heading: 'Keep it occasional',
        paragraphs: [
          'One or two masks a week is plenty for most people. If you feel you need a mask every day, the routine underneath may need attention. Masking should feel like care, not compensation.',
        ],
      },
    ],
    relatedProductSlugs: ['botanical-calm-hydrating-mask', 'rose-clay-purifying-mask', 'blue-tansy-cooling-gel-mask'],
    relatedGuideSlugs: ['understanding-exfoliation', 'caring-for-sensitive-skin', 'evening-skincare-routine'],
    seo: demoSeo('Face Masks: Choosing and Using Them', 'How to choose a cream, clay, gel or enzyme mask, how long to leave it on and how to care for skin afterwards.'),
  },
  {
    slug: 'fragrance-in-skincare',
    title: 'Fragrance in Skincare: What to Know',
    subtitle: 'Scent, sensitivity and the difference between perfume and skincare',
    topic: 'Ingredients',
    readTime: 5,
    image: '/images/guides/fragrance-in-skincare.webp',
    imageAlt: 'Rose petals, a perfume flacon and a cream jar on warm stone',
    publishedAt: '2026-02-29',
    intro:
      'Fragrance makes a product pleasant to use, but it is also one of the more common causes of cosmetic irritation. If your skin is reactive, choosing fragrance-free products is a reasonable first step. Personal fragrance is a separate conversation.',
    sections: [
      {
        heading: '“Fragrance-free” and “unscented” are not the same',
        paragraphs: [
          'Fragrance-free usually means no fragrance has been added. Unscented may mean a masking fragrance was used to cover the smell of raw materials. Neither guarantees that a product will not irritate you. Read the ingredient list if you have known sensitivities, and patch test.',
        ],
      },
      {
        heading: 'Where scent comes from',
        bullets: [
          'Added fragrance/parfum, which may contain dozens of compounds.',
          'Essential oils, which are fragrant and can also irritate.',
          'Botanical extracts, which may carry a natural scent.',
          'Masking agents used to neutralise an unpleasant base.',
        ],
      },
      {
        heading: 'Perfume belongs on skin, not in a routine',
        paragraphs: [
          'Do not apply perfume to broken or irritated skin, and avoid spraying it directly onto the face. If you have sensitive skin, spray fragrance onto clothing or hair rather than the neck. A fragrance can be beautiful and still be the wrong product for a reactive barrier.',
        ],
      },
      {
        heading: 'Keep a note',
        paragraphs: [
          'If a product stings, write down the ingredients and the date. Reactions are easier to spot when you have a record. This is not a diagnosis, but it can help a clinician or inform future choices. Stop using anything that causes significant swelling, hives or pain.',
        ],
      },
    ],
    relatedProductSlugs: ['velvet-bloom-eau-de-parfum', 'cashmere-musk-eau-de-parfum', 'rose-quartz-gel-cream'],
    relatedGuideSlugs: ['caring-for-sensitive-skin', 'decoding-ingredient-labels', 'understanding-active-ingredients'],
    seo: demoSeo('Fragrance in Skincare: What to Know', 'The difference between fragrance-free and unscented, how essential oils fit in, and how to reduce fragrance-related irritation.'),
  },
  {
    slug: 'pakistani-summer-skincare',
    title: 'Seasonal Skincare for Pakistani Summers',
    subtitle: 'Heat, humidity, dust and air-conditioning in the same day',
    topic: 'Climate',
    readTime: 7,
    image: '/images/guides/pakistani-summer-skincare.webp',
    imageAlt: 'Cooling gel, water droplets and tulsi leaves in bright summer light',
    publishedAt: '2026-03-04',
    intro:
      'A Pakistani summer asks a lot of skin: heat, humidity, dust, sun and then a blast of cold air-conditioning. The right routine is usually lighter in texture but still protective, with a cleanser that removes sunscreen without stripping.',
    sections: [
      {
        heading: 'Lighten the texture, not the protection',
        paragraphs: [
          'Swap a rich cream for a gel cream in the morning. Keep a hydrating serum if skin feels tight indoors. Continue with sunscreen and reapply when you are outdoors or near a window for long periods. A lighter moisturiser does not mean you can skip sun protection.',
        ],
      },
      {
        heading: 'Cleanse for sunscreen and sweat',
        paragraphs: [
          'In the evening, use a gentle first cleanse if you wore heavy sunscreen or makeup, then a low-foam gel. Avoid washing your face repeatedly during the day; blotting papers and a light hydrating mist are less disruptive. If you are outdoors and sweaty, rinse with water and reapply sunscreen rather than scrubbing.',
        ],
      },
      {
        heading: 'Manage heat and friction',
        bullets: [
          'Keep a cooling gel mask in the fridge for flushed evenings.',
          'Wear a clean cotton mask or scarf if dust irritates your skin.',
          'Change pillowcases more often in humid weather.',
          'Stay hydrated and avoid very hot showers after a hot day.',
        ],
      },
      {
        heading: 'Do not confuse sweat with oil',
        paragraphs: [
          'Shine after a commute may be sweat, not sebum. Over-washing can make skin feel tight and then oilier. A gentle cleanse, a light gel moisturiser and a niacinamide serum are often enough. If you develop a heat rash or persistent irritation, seek medical advice.',
        ],
      },
    ],
    relatedProductSlugs: ['blue-tansy-cooling-gel-mask', 'rose-quartz-gel-cream', 'hydra-calm-cream-to-foam-cleanser'],
    relatedGuideSlugs: ['oily-skin-routine', 'sunscreen-application-basics', 'choosing-a-facial-cleanser'],
    seo: demoSeo('Seasonal Skincare for Pakistani Summers', 'A hot-weather routine for heat, humidity and air-conditioning, with lighter textures, sensible cleansing and consistent sun protection.'),
  },
  {
    slug: 'winter-barrier-care',
    title: 'Winter Barrier Care',
    subtitle: 'When the air turns dry and every cream feels too light',
    topic: 'Climate',
    readTime: 6,
    image: '/images/guides/winter-barrier-care.webp',
    imageAlt: 'Rich cream, almond and a soft knit blanket in warm winter light',
    publishedAt: '2026-03-07',
    intro:
      'Winter in Pakistan can be dry and cold, especially in the north, while indoor heating and air-conditioning strip moisture from the air. Skin that was comfortable in October may feel tight by December. This is a season for richer textures, not stronger actives.',
    sections: [
      {
        heading: 'Change the seal, not the whole routine',
        paragraphs: [
          'Keep your gentle cleanser and hydrating serum; switch the final moisturiser to a richer cream or add a sleeping mask two nights a week. Apply to slightly damp skin and press rather than rub. A balm on lips, cuticles and dry patches is more useful than another serum.',
        ],
      },
      {
        heading: 'Reduce exfoliation',
        paragraphs: [
          'Cut back on acids and scrubs if skin is flaking. Flaking in winter is often dryness, not dead skin that needs scrubbing. Use a cream mask instead, and give a retinoid a break if skin is uncomfortable. If you must exfoliate, use a gentle enzyme wash once a week.',
        ],
      },
      {
        heading: 'Support the environment',
        bullets: [
          'Use a humidifier in heated rooms if possible.',
          'Avoid long, hot showers.',
          'Wear a scarf over the face on cold, windy days.',
          'Drink water regularly and avoid excess caffeine.',
          'Keep lip balm in every bag and jacket pocket.',
        ],
      },
      {
        heading: 'Know the difference',
        paragraphs: [
          'Winter dryness usually improves with richer moisturiser and less stripping. Persistent redness, cracking, bleeding or itching may be a sign of a condition that needs clinical care. Stop new products if they sting and seek advice if symptoms do not settle.',
        ],
      },
    ],
    relatedProductSlugs: ['squalane-comfort-rich-cream', 'overnight-ceramide-sleeping-mask', 'ceramide-cholesterol-barrier-balm'],
    relatedGuideSlugs: ['dry-skin-layering', 'hydration-and-barrier-care', 'understanding-exfoliation'],
    seo: demoSeo('Winter Barrier Care', 'How to adjust a dry-weather routine with richer moisturisers, less exfoliation and practical steps for comfort indoors and out.'),
  },
  {
    slug: 'decoding-ingredient-labels',
    title: 'Decoding Ingredient Labels',
    subtitle: 'How to read a skincare label without a chemistry degree',
    topic: 'Ingredients',
    readTime: 6,
    image: '/images/guides/decoding-ingredient-labels.webp',
    imageAlt: 'Open notebook, botanical ingredients and serum bottles on a warm desk',
    publishedAt: '2026-03-10',
    intro:
      'An ingredient list is a practical document, not a marketing slogan. It tells you what is in a product in descending order of concentration (usually), and it can help you avoid ingredients you know you react to. It cannot tell you whether a product is effective for you.',
    sections: [
      {
        heading: 'The basics of order',
        paragraphs: [
          'In many markets, ingredients are listed in descending order until a threshold, after which they may be grouped. “Aqua” first usually means water is the main ingredient. A botanical extract at the end may be present at a very small amount, which is not automatically bad; it depends on what the extract is there to do.',
        ],
      },
      {
        heading: 'Words to treat carefully',
        bullets: [
          '“Clean” and “natural” are not regulated guarantees of safety or efficacy.',
          '“Dermatologist-tested” does not mean a product is right for every skin type.',
          '“Fragrance-free” can still contain masking agents or essential oils.',
          '“Hypoallergenic” is not a standardised promise.',
          '“Medical-grade” is marketing language in many cosmetic contexts.',
        ],
      },
      {
        heading: 'Look for what you need',
        paragraphs: [
          'If you want hydration, look for glycerin, hyaluronic acid and panthenol. If you want barrier support, look for ceramides, cholesterol, squalane and fatty alcohols. If you want brightening, look for vitamin C derivatives or niacinamide. If you have a known sensitivity, scan for the ingredient you react to rather than relying on the front of the bottle.',
        ],
      },
      {
        heading: 'A note on this catalogue',
        paragraphs: [
          'Ingredient lists on this demonstration site are proposed catalogue content, not approved formulations. They are illustrative of the product concept and require brand, formulation and regulatory approval before any commercial use. Do not use them to self-diagnose or treat a condition.',
        ],
      },
    ],
    relatedProductSlugs: ['barrier-restore-ceramide-cream', 'niacinamide-clarity-serum', 'gentle-amino-acid-cleansing-gel'],
    relatedGuideSlugs: ['understanding-active-ingredients', 'fragrance-in-skincare', 'caring-for-sensitive-skin'],
    seo: demoSeo('Decoding Ingredient Labels', 'How to read an ingredient list, what marketing terms mean, and which ingredients to look for based on your cosmetic goals.'),
  },
];

export const guideMap = Object.fromEntries(guides.map((guide) => [guide.slug, guide]));
export const getGuide = (slug: string) => guideMap[slug];
export const guideTopics = [...new Set(guides.map((guide) => guide.topic))];
