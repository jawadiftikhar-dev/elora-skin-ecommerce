import { Link, useSearchParams } from 'react-router-dom';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowRight, ArrowUpRight, CheckCircle2, ChevronDown } from 'lucide-react';
import { brand } from '../../config/brand';
import { CITIES, POLICY_UPDATED_AT } from '../../config/site';
import { usePageMeta } from '../../hooks/usePageMeta';
import { useCatalogStore } from '../../stores/useCatalogStore';
import { useUIStore } from '../../stores/useUIStore';
import { Breadcrumbs, SectionHeading } from '../../components/ui/Editorial';
import { SmartImage } from '../../components/ui/SmartImage';
import { CampaignBanner } from '../../components/common/CampaignBanner';
import { FormField } from '../../components/ui/FormBits';
import { isValidPakistaniPhone } from '../../utils/format';

export const AboutPage = () => {
  usePageMeta({
    title: 'About Glowvia Skin',
    description: 'Glowvia Skin is a single-brand skincare house from Islamabad built around barrier health, botanical actives and quiet daily ritual. This is a demonstration storefront.',
    image: '/images/campaign/founders-note.webp',
    path: '/about',
  });
  const banners = useCatalogStore((state) => state.banners);
  const brands = useCatalogStore((state) => state.brands);
  const products = useCatalogStore((state) => state.products);
  const banner = banners.find((entry) => entry.id === 'founders-note' && entry.active !== false);

  return (
    <div className="page-shell">
      <header className="page-hero">
        <div className="container">
          <Breadcrumbs items={[{ label: 'About' }]} />
          <div className="page-hero__grid">
            <div>
              <p className="eyebrow">The studio · Islamabad</p>
              <h1>Skincare for real <em>mornings.</em></h1>
              <p className="page-hero__description">
                Glowvia is a single-brand skincare house built on a simple belief: skin behaves best when it is supported, not stripped. We formulate in small ranges for humidity, air-conditioning, commutes and the rest of an actual day.
              </p>
            </div>
            <div className="page-hero__aside">
              <span><strong>{products.length}</strong> formulas in the demonstration catalogue</span>
              <span><strong>{brands.length}</strong> internal houses</span>
              <span>Islamabad · Pakistan · PKR</span>
            </div>
          </div>
        </div>
      </header>

      {banner && (
        <div className="container" style={{ marginTop: 'clamp(2rem, 4vw, 3.5rem)' }}>
          <CampaignBanner banner={banner} size="wide" />
        </div>
      )}

      <section className="section">
        <div className="container about-intro">
          <div className="about-intro__media">
            <SmartImage src="/images/brands/glowvia-atelier.webp" alt="Ivory ceramic cream jars on limestone in soft light" aspect="4 / 5" />
            <span className="about-intro__stamp">The Atelier shelf · demo visual</span>
          </div>
          <div>
            <p className="eyebrow">The founding idea</p>
            <h2 style={{ fontSize: 'var(--step-4)', maxWidth: '16ch' }}>A shelf that asks for <em>less.</em></h2>
            <div className="prose" style={{ marginTop: '1.2rem' }}>
              <p>We began with a barrier cream, a gentle cleanser and a question: how many products does a routine really need? The answer, for most people, is fewer than the internet suggests.</p>
              <p>Our catalogue is organised around five textures — creams, face wash, masks, perfumes and serums — and six internal houses, each with a defined point of view. We do not present ourselves as a marketplace. These are our own lines, and every product belongs to one house.</p>
              <p>This website is a frontend demonstration. The business details, product specifications and ingredient lists are proposed content, not approved formulations. Payment, fulfilment and tracking require backend integrations before any of this can operate as a shop.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--tinted">
        <div className="container">
          <SectionHeading eyebrow="What we hold to" title={<>Three quiet <em>standards.</em></>} />
          <div className="about-values">
            <article className="about-value">
              <span>01</span>
              <h3>Barrier before actives</h3>
              <p>If skin is uncomfortable, more actives are rarely the answer. Start with cleansing and moisture, then add one targeted study.</p>
            </article>
            <article className="about-value">
              <span>02</span>
              <h3>Specific, not spectacular</h3>
              <p>We describe what a product is for and how it feels. We do not promise clinical outcomes, cures or transformations.</p>
            </article>
            <article className="about-value">
              <span>03</span>
              <h3>Climate-aware</h3>
              <p>Textures are chosen for Pakistani weather: lighter in humidity, richer in dry air-conditioning, always with sunscreen in mind.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="The structure" title={<>Six houses, one <em>bench.</em></>} action={{ label: 'Meet the houses', to: '/brands' }} />
          <div className="brand-list">
            {brands.map((house) => (
              <Link to={`/brands/${house.slug}`} className="brand-row" key={house.slug}>
                <span className="brand-row__number">{house.number}</span>
                <span className="brand-row__image"><SmartImage src={house.image} alt="" aspect="1 / 1" /></span>
                <span className="brand-row__name"><h2>{house.name}</h2><p>{house.label}</p></span>
                <span className="brand-row__tagline">{house.tagline}</span>
                <span className="brand-row__cats">{house.categories.join(' · ')}</span>
                <span className="text-link">Explore <ArrowUpRight size={13} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="newsletter-panel">
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', gap: '2rem', flexWrap: 'wrap' }}>
          <div>
            <p className="eyebrow">A note on this demonstration</p>
            <h2 style={{ maxWidth: '20ch' }}>A real interface, <em>not a live shop.</em></h2>
          </div>
          <p style={{ maxWidth: '46ch', fontSize: '0.82rem', lineHeight: 1.7, color: 'var(--ink-2)' }}>
            All products, reviews, orders, customers and business details are sample content. Images were generated with Recraft for this build. Connect authentication, payments, a database and fulfilment partners before launch.
          </p>
        </div>
      </section>
    </div>
  );
};

const contactSchema = z.object({
  name: z.string().trim().min(2, 'Enter your name.'),
  email: z.string().trim().min(1, 'Enter your email.').email('Enter a valid email.'),
  phone: z.string().trim().optional().refine((value) => !value || isValidPakistaniPhone(value), 'Enter a valid Pakistani mobile number.'),
  subject: z.string().min(1, 'Choose a subject.'),
  order: z.string().trim().optional(),
  message: z.string().trim().min(10, 'Tell us a little more (at least 10 characters).').max(1200, 'Keep this under 1,200 characters.'),
});

type ContactValues = z.infer<typeof contactSchema>;

export const ContactPage = () => {
  const [params] = useSearchParams();
  const product = params.get('product');
  usePageMeta({ title: 'Contact the Studio | Glowvia Skin', description: 'Contact the demonstration Glowvia Skin care team with a product question, order query or feedback.', path: '/contact' });
  const addToast = useUIStore((state) => state.addToast);
  const [sent, setSent] = useState(false);
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: '', email: '', phone: '', subject: product ? 'Product question' : 'Order support', order: '', message: product ? `I have a question about ${product}.` : '' },
  });

  const onSubmit = handleSubmit(async () => {
    await new Promise((resolve) => window.setTimeout(resolve, 600));
    setSent(true);
    reset();
    addToast({ tone: 'success', title: 'Demo message received', description: 'No email was sent. This form validates and confirms locally only.' });
  });

  return (
    <div className="page-shell">
      <header className="page-hero">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Contact' }]} />
          <div className="page-hero__grid">
            <div>
              <p className="eyebrow">Care team · demonstration</p>
              <h1>Talk to the <em>studio.</em></h1>
              <p className="page-hero__description">Questions about a formula, a demo order or an ingredient? Use the form or the contact details below. Real replies require a connected helpdesk or email service.</p>
            </div>
            <div className="page-hero__aside">
              <span>Response target would appear here</span>
              <span>{brand.supportHours} (PKT)</span>
              <span>Demo contact details require business approval</span>
            </div>
          </div>
        </div>
      </header>

      <section className="section">
        <div className="container contact-layout">
          <div>
            <h2 style={{ fontSize: 'var(--step-3)', marginBottom: '1rem' }}>The studio details</h2>
            <div className="contact-info">
              <div className="contact-info__item">
                <h2>Email</h2>
                <a href={`mailto:${brand.businessEmail}`}>{brand.businessEmail}</a>
              </div>
              <div className="contact-info__item">
                <h2>Phone / WhatsApp</h2>
                <a href={`tel:${brand.businessPhone.replace(/\s/g, '')}`}>{brand.businessPhone}</a>
                <p>{brand.whatsapp} · Pakistani mobile format</p>
              </div>
              <div className="contact-info__item">
                <h2>Hours</h2>
                <p>{brand.supportHours}<br />Time zone: {brand.timezone}</p>
              </div>
              <div className="contact-info__item">
                <h2>Studio</h2>
                <p>{brand.address}<br />Exact address intentionally not supplied in this demonstration.</p>
              </div>
              <div className="contact-info__item">
                <h2>Orders & delivery</h2>
                <p>Orders are simulated. See the <Link to="/faqs" className="inline-link">FAQs</Link> or <Link to="/order-tracking" className="inline-link">track a demo order</Link>.</p>
              </div>
            </div>
          </div>

          <div className="contact-form">
            {sent ? (
              <div className="empty-state" style={{ border: 0 }}>
                <span className="empty-state__icon" style={{ background: 'var(--success-soft)', color: 'var(--success)' }}><CheckCircle2 size={26} /></span>
                <h3>Message ready.</h3>
                <p>This demonstration validates the form and shows this confirmation. No message was emailed to a real care team.</p>
                <button type="button" className="btn btn--outline" onClick={() => setSent(false)}>Write another message</button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate>
                <div className="form-grid">
                  <div className="field-row">
                    <FormField label="Your name" htmlFor="contact-name" required error={errors.name?.message}><input id="contact-name" autoComplete="name" {...register('name')}  placeholder="Your full name"/></FormField>
                    <FormField label="Email" htmlFor="contact-email" required error={errors.email?.message}><input id="contact-email" type="email" autoComplete="email" {...register('email')}  placeholder="you@example.com"/></FormField>
                  </div>
                  <div className="field-row">
                    <FormField label="Mobile (optional)" htmlFor="contact-phone" error={errors.phone?.message}><input id="contact-phone" type="tel" autoComplete="tel" {...register('phone')}  placeholder="0300 1234567"/></FormField>
                    <FormField label="Reference (optional)" htmlFor="contact-order" error={errors.order?.message}><input id="contact-order" placeholder="GLV-…" {...register('order')} /></FormField>
                  </div>
                  <FormField label="Subject" htmlFor="contact-subject" required error={errors.subject?.message}>
                    <select id="contact-subject" {...register('subject')}>
                      <option>Order support</option>
                      <option>Product question</option>
                      <option>Ingredients & suitability</option>
                      <option>Returns (demo)</option>
                      <option>Press or collaboration</option>
                      <option>Website feedback</option>
                    </select>
                  </FormField>
                  <FormField label="Message" htmlFor="contact-message" required error={errors.message?.message}>
                    <textarea id="contact-message" rows={6} {...register('message')} placeholder="Tell us what you need, which product or order it relates to, and how we can help?" />
                  </FormField>
                  <button type="submit" className="btn btn--solid" disabled={isSubmitting}>{isSubmitting ? 'Sending…' : 'Send message'} <ArrowRight size={15} /></button>
                  <p style={{ fontSize: '0.6rem', color: 'var(--ink-3)', lineHeight: 1.55 }}>Demonstration form. No data is transmitted or stored by a backend. Do not include sensitive personal or payment information.</p>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

const faqs = [
  ['Is Glowvia Skin a real shop?', 'No. This is a complete frontend demonstration of a single-brand skincare storefront. It is not taking real orders or payments. Products, reviews, orders and customers are seeded sample content.'],
  ['Which cities do you deliver to?', `The demo checkout currently supports ${CITIES.slice(0, 9).map((city) => city.name).join(', ')} and an “Other city” option. Production delivery coverage would depend on a courier integration.`],
  ['How much is delivery?', 'In this demo, standard delivery is Rs. 350 and express is Rs. 650. Orders over Rs. 15,000 receive complimentary standard delivery. These values are editable in Admin → Settings.'],
  ['Is cash on delivery available?', 'COD is enabled in the demo configuration and adds a Rs. 100 handling fee. No courier is booked and no cash is collected. COD must be explicitly enabled by the business before launch.'],
  ['Can I pay by card?', 'Not yet. Card payment is shown as unavailable until a payment provider and secure backend are connected. No card details are requested or stored in this frontend.'],
  ['Are the products safe for sensitive skin?', 'The catalogue suggests skin types, but it is not medical advice. Ingredient lists are proposed demonstration content and require formulation approval. Patch test new products and consult a clinician for persistent symptoms.'],
  ['Do you test on animals?', 'No certification or animal-testing claim is made in this demonstration. This information must come from the actual business and be substantiated before publication.'],
  ['Are the reviews real?', 'No. Ratings, review counts and review text are clearly labelled demonstration content. Reviews placed through the account remain in demo state and require moderation.'],
  ['How do I track my order?', 'Use the order reference and email on the Order Tracking page. The timeline is simulated from demo order statuses; no carrier is contacted.'],
  ['How do returns work?', 'Unopened products can be returned within 14 days under the demo policy. Opened skincare and fragrance are excluded for hygiene reasons unless damaged or incorrect. No refunds are processed in the demo.'],
  ['Where are the products made?', 'This information has not been supplied. The business must add accurate manufacturing and origin details before launch.'],
  ['What happens to my demo data?', 'Cart, wishlist, theme, recently viewed, demo orders and admin changes are stored in this browser’s localStorage. No passwords or card details are stored. You can reset demo data from Account → Settings or Admin → Settings.'],
];

export const FAQPage = () => {
  usePageMeta({ title: 'FAQs | Glowvia Skin', description: 'Answers about the Glowvia Skin demonstration, delivery, COD, ingredients, reviews, returns and demo data.', path: '/faqs' });
  const [open, setOpen] = useState(0);
  return (
    <div className="page-shell">
      <header className="page-hero">
        <div className="container">
          <Breadcrumbs items={[{ label: 'FAQs' }]} />
          <div className="page-hero__grid">
            <div>
              <p className="eyebrow">Questions, answered plainly</p>
              <h1>Frequently asked <em>questions.</em></h1>
              <p className="page-hero__description">What this demonstration is, what it does and what still requires a real business and backend.</p>
            </div>
            <div className="page-hero__aside">
              <span><strong>{faqs.length}</strong> questions</span>
              <span>Contact the studio if something is missing</span>
            </div>
          </div>
        </div>
      </header>
      <section className="section">
        <div className="container" style={{ maxWidth: '980px' }}>
          <div className="faq-list">
            {faqs.map(([question, answer], index) => (
              <div className={`faq-item ${open === index ? 'is-open' : ''}`.trim()} key={question}>
                <button type="button" className="faq-item__question" aria-expanded={open === index} onClick={() => setOpen(open === index ? -1 : index)}>
                  <span>{question}</span>
                  <ChevronDown size={18} />
                </button>
                {open === index && <div className="faq-item__answer">{answer}</div>}
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', marginTop: '2.5rem' }}>
            <Link to="/contact" className="btn btn--solid">Ask something else <ArrowRight size={15} /></Link>
          </div>
        </div>
      </section>
    </div>
  );
};

const policyCopy = {
  shipping: {
    title: 'Shipping Policy',
    eyebrow: 'Delivery',
    description: 'How delivery is configured in this demonstration, and what would change with a real courier integration.',
    sections: [
      { heading: 'Delivery coverage', paragraphs: ['The demonstration checkout supports addresses in Islamabad, Rawalpindi, Lahore, Karachi, Faisalabad, Multan, Peshawar, Sialkot, Gujranwala and an “Other city” option. Coverage and remote-area surcharges must be confirmed with an actual courier partner before launch.'] },
      { heading: 'Rates and timelines', paragraphs: ['Standard delivery is configured at Rs. 350 with an estimated 3–5 working days. Express delivery is configured at Rs. 650 with an estimated 1–2 working days in major cities. Orders over Rs. 15,000 receive complimentary standard delivery. Estimates exclude public holidays and remote areas.'] },
      { heading: 'Processing', paragraphs: ['A live shop would need an order-processing window, cut-off times and a courier pickup schedule. None of these are operational here. Demo orders are stored locally and never dispatched.'] },
      { heading: 'Tracking', paragraphs: ['Order tracking on this site is simulated from demo status events. A production implementation would connect a carrier API or webhook and show verified tracking events.'] },
      { heading: 'Contact', paragraphs: [`For a real business, delivery questions would be handled at ${brand.businessEmail} or ${brand.businessPhone}. These are demonstration details requiring replacement.`] },
    ],
  },
  returns: {
    title: 'Return & Refund Policy',
    eyebrow: 'Returns',
    description: 'The demonstration return flow, hygiene restrictions and the limits of a frontend-only process.',
    sections: [
      { heading: 'Return window', paragraphs: ['Unopened, unused products can be requested for return within 14 days of delivery under this demo policy. Proof of purchase and original packaging would be required.'] },
      { heading: 'Hygiene exclusions', paragraphs: ['For hygiene reasons, opened skincare, masks and fragrance cannot be returned unless the item arrived damaged or incorrect. This restriction must be reviewed against local consumer law before launch.'] },
      { heading: 'Damaged or incorrect items', paragraphs: ['A real shop would ask for photographs and order details, then arrange a replacement or refund. In this demonstration, the request is recorded in local state and no replacement is sent.'] },
      { heading: 'Refunds', paragraphs: ['No payment is processed in this demonstration, so no refund can be issued. Refunds in production would return to the original payment method subject to provider timelines.'] },
      { heading: 'How to request a return', paragraphs: ['Sign in to the demo customer account and open a delivered order. The return request appears in the account and admin returns view with a clearly marked demo status.'] },
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    eyebrow: 'Privacy',
    description: 'What this frontend demonstration stores in your browser, and what a production policy would need to cover.',
    sections: [
      { heading: 'What this demo stores', paragraphs: ['The site stores cart contents, wishlist, comparison list, theme preference, recently viewed products, a demonstration session flag, demo orders, demo reviews and admin changes in your browser’s localStorage. It does not store passwords, access tokens or card details.'] },
      { heading: 'What is not collected', paragraphs: ['There is no production backend, payment processor, email service or analytics service connected in this build. Contact and newsletter forms validate locally and do not transmit data. Generated images are static assets served from this site.'] },
      { heading: 'Cookies and third parties', paragraphs: ['This demonstration does not set marketing cookies. Fonts are self-hosted. Image generation was performed at build time through the development environment, not from the browser.'] },
      { heading: 'Your choices', paragraphs: ['You can clear demo data from Account → Settings or Admin → Settings, or remove this site’s localStorage entries in your browser. Clearing data resets the demonstration.'] },
      { heading: 'Production requirements', paragraphs: ['A live business would need a lawful basis for processing, retention schedules, a data-subject request process, secure storage, access controls, processor agreements and a cookie-consent strategy. This page is sample content and not legal advice.'] },
    ],
  },
  terms: {
    title: 'Terms and Conditions',
    eyebrow: 'Terms',
    description: 'Terms for using this demonstration, with clear boundaries around products, prices and live services.',
    sections: [
      { heading: 'Demonstration use', paragraphs: ['This website is a frontend demonstration. It is not a live shop and does not form a contract of sale. No payment is collected, no order is fulfilled and no delivery is scheduled.'] },
      { heading: 'Product information', paragraphs: ['Products, formulations, sizes, SKUs, prices, benefits and ingredient lists are proposed catalogue content. They are not approved formulations, medical advice or a substitute for clinical care. Ingredient and suitability content requires formulation and regulatory review.'] },
      { heading: 'Pricing and availability', paragraphs: ['Prices shown in PKR are sample values. Inventory is local demonstration data. Prices, taxes, delivery and promotions would need to be verified by a production backend before any purchase.'] },
      { heading: 'Reviews and testimonials', paragraphs: ['All reviews, ratings and testimonials are clearly labelled sample content. They must not be represented as verified customer feedback.'] },
      { heading: 'Intellectual property', paragraphs: ['The Glowvia name, copy, visual direction and generated imagery are original demonstration content. Replace the brand and obtain appropriate licenses before commercial use.'] },
      { heading: 'Limitation', paragraphs: ['To the extent permitted by law, this demonstration is provided without warranties. A production agreement would need proper legal drafting.'] },
    ],
  },
};

export type PolicyKey = keyof typeof policyCopy;

export const PolicyPage = ({ policy }: { policy: PolicyKey }) => {
  const copy = policyCopy[policy];
  usePageMeta({ title: `${copy.title} | Glowvia Skin`, description: copy.description, path: `/${policy === 'returns' ? 'return-policy' : policy === 'privacy' ? 'privacy-policy' : policy === 'terms' ? 'terms' : 'shipping-policy'}` });
  const links: Array<{ key: PolicyKey; label: string; to: string }> = [
    { key: 'shipping', label: 'Shipping policy', to: '/shipping-policy' },
    { key: 'returns', label: 'Returns & refunds', to: '/return-policy' },
    { key: 'privacy', label: 'Privacy policy', to: '/privacy-policy' },
    { key: 'terms', label: 'Terms & conditions', to: '/terms' },
  ];
  return (
    <div className="page-shell">
      <div className="section">
        <div className="container">
          <Breadcrumbs items={[{ label: copy.title }]} />
          <div className="policy-layout" style={{ marginTop: '1.5rem' }}>
            <nav className="policy-nav" aria-label="Policies">
              {links.map((link) => (
                <Link key={link.key} to={link.to} className={link.key === policy ? 'is-active' : ''}>{link.label}</Link>
              ))}
            </nav>
            <div className="policy-content">
              <p className="eyebrow">{copy.eyebrow}</p>
              <h1>{copy.title}</h1>
              <p className="policy-updated">Last updated {POLICY_UPDATED_AT} · Demonstration policy</p>
              {copy.sections.map((section) => (
                <section key={section.heading}>
                  <h2>{section.heading}</h2>
                  {section.paragraphs.map((paragraph) => <p key={paragraph.slice(0, 40)}>{paragraph}</p>)}
                </section>
              ))}
              <div className="policy-notice">
                This policy is sample content created for the demonstration and is not legal advice. Business contact details, delivery coverage, retention periods and consumer-law obligations must be confirmed before publishing a live storefront. Questions: <a href={`mailto:${brand.businessEmail}`} style={{ textDecoration: 'underline' }}>{brand.businessEmail}</a>.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const NotFoundPage = () => {
  usePageMeta({ title: 'Page not found | Glowvia Skin', description: 'The page you were looking for could not be found.', noIndex: true });
  return (
    <div className="not-found">
      <div>
        <p className="eyebrow">404 · Not found</p>
        <div className="not-found__mark" aria-hidden="true">G</div>
        <h1>This page is not on the shelf.</h1>
        <p>The address may have changed, or the product or guide may have been edited in the demo admin. The catalogue is a good place to start again.</p>
        <div className="not-found__actions">
          <Link to="/" className="btn btn--solid">Return home <ArrowRight size={15} /></Link>
          <Link to="/shop" className="btn btn--outline">Shop the catalogue</Link>
          <Link to="/skincare-guides" className="btn btn--ghost">Read the studies</Link>
        </div>
      </div>
    </div>
  );
};
