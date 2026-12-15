import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Edit3, Eye, EyeOff, Plus, Trash2 } from 'lucide-react';
import { useCatalogStore } from '../../stores/useCatalogStore';
import { useUIStore } from '../../stores/useUIStore';
import { usePageMeta } from '../../hooks/usePageMeta';
import { slugify } from '../../utils/format';
import { AdminCard, AdminChip, AdminEmpty, AdminPageHeader, AdminSearch, AdminToolbar } from '../../components/admin/AdminUI';
import { Modal, ConfirmDialog } from '../../components/ui/Overlay';
import { FormField } from '../../components/ui/FormBits';
import { SmartImage } from '../../components/ui/SmartImage';
import type { Banner } from '../../types';

const bannerImages = [
  '/images/campaign/hero-ritual.webp',
  '/images/campaign/barrier-ritual.webp',
  '/images/campaign/botanica-edit.webp',
  '/images/campaign/nocturne.webp',
  '/images/campaign/monsoon-skin.webp',
  '/images/campaign/new-arrivals.webp',
  '/images/campaign/cleanser-edit.webp',
  '/images/campaign/skin-guides.webp',
  '/images/campaign/gifting.webp',
  '/images/campaign/founders-note.webp',
];

const emptyBanner = {
  name: '',
  image: bannerImages[0],
  imageAlt: '',
  eyebrow: '',
  title: '',
  italicWord: '',
  body: '',
  primaryLabel: '',
  primaryHref: '/shop',
  secondaryLabel: '',
  secondaryHref: '',
  tone: 'light' as Banner['tone'],
  align: 'left' as Banner['align'],
  ratio: 'wide' as Banner['ratio'],
  placements: 'home-hero',
  active: true,
};

export const AdminBannersPage = () => {
  usePageMeta({ title: 'Banners | Glowvia Admin', description: 'Manage ten campaign visual concepts.', noIndex: true, path: '/admin/banners' });
  const banners = useCatalogStore((state) => state.banners);
  const updateBanner = useCatalogStore((state) => state.updateBanner);
  const createBanner = useCatalogStore((state) => state.createBanner);
  const deleteBanner = useCatalogStore((state) => state.deleteBanner);
  const addToast = useUIStore((state) => state.addToast);
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Banner | null>(null);
  const [form, setForm] = useState(emptyBanner);
  const [error, setError] = useState('');
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const filtered = banners.filter((banner) => `${banner.name} ${banner.title} ${banner.placement.join(' ')}`.toLowerCase().includes(query.toLowerCase()));

  const startNew = () => { setEditing(null); setForm(emptyBanner); setError(''); setOpen(true); };
  const startEdit = (banner: Banner) => {
    setEditing(banner);
    setForm({
      name: banner.name, image: banner.image, imageAlt: banner.imageAlt, eyebrow: banner.eyebrow, title: banner.title, italicWord: banner.italicWord ?? '',
      body: banner.body, primaryLabel: banner.primaryCta.label, primaryHref: banner.primaryCta.href, secondaryLabel: banner.secondaryCta?.label ?? '',
      secondaryHref: banner.secondaryCta?.href ?? '', tone: banner.tone, align: banner.align, ratio: banner.ratio, placements: banner.placement.join(', '), active: banner.active !== false,
    });
    setError('');
    setOpen(true);
  };

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!form.name.trim() || !form.title.trim() || !form.image.trim() || !form.body.trim()) { setError('Name, title, image and body copy are required.'); return; }
    const payload = {
      name: form.name.trim(),
      image: form.image.trim(),
      imageAlt: form.imageAlt.trim() || `${form.title} campaign image`,
      eyebrow: form.eyebrow.trim(),
      title: form.title.trim(),
      italicWord: form.italicWord.trim() || undefined,
      body: form.body.trim(),
      primaryCta: { label: form.primaryLabel.trim() || 'Explore', href: form.primaryHref.trim() || '/shop' },
      secondaryCta: form.secondaryLabel.trim() ? { label: form.secondaryLabel.trim(), href: form.secondaryHref.trim() || '/shop' } : undefined,
      tone: form.tone,
      align: form.align,
      ratio: form.ratio,
      placement: form.placements.split(',').map((entry) => entry.trim()).filter(Boolean) as Banner['placement'],
      active: form.active,
    };
    if (editing) { updateBanner(editing.id, payload); addToast({ tone: 'success', title: 'Banner updated', description: payload.name }); }
    else { createBanner(payload); addToast({ tone: 'success', title: 'Banner created', description: payload.name }); }
    setOpen(false);
  };

  return (
    <div className="admin-page">
      <AdminPageHeader
        eyebrow="Campaign visuals"
        title={<>Banners <em>({banners.length})</em></>}
        description="Ten distinct generated campaign concepts, with HTML copy layered over the image. Toggle visibility or edit copy and placement."
        actions={<button type="button" className="admin-btn admin-btn--primary" onClick={startNew}><Plus size={15} /> New banner</button>}
      />
      <AdminCard>
        <AdminToolbar end={<AdminChip tone="sage">{banners.filter((banner) => banner.active !== false).length} active</AdminChip>}>
          <AdminSearch value={query} onChange={setQuery} placeholder="Search banner name, title or placement…" />
        </AdminToolbar>
        {filtered.length === 0 ? (
          <AdminEmpty title="No banners match" description="Clear the search or create a new campaign visual." />
        ) : (
          <div className="admin-banner-grid">
            {filtered.map((banner) => (
              <article className={`admin-banner-card ${banner.active === false ? 'is-inactive' : ''}`} key={banner.id}>
                <div className="admin-banner-card__image">
                  <SmartImage src={banner.image} alt={banner.imageAlt} aspect="16 / 9" />
                  <span className={`admin-banner-card__tone admin-banner-card__tone--${banner.tone}`}>{banner.tone}</span>
                  {banner.active === false && <span className="admin-banner-card__inactive">Hidden</span>}
                </div>
                <div className="admin-banner-card__body">
                  <span className="admin-banner-card__id">{banner.id} · {banner.placement.join(', ')}</span>
                  <h2>{banner.title} {banner.italicWord && <em>{banner.italicWord}</em>}</h2>
                  <p>{banner.body}</p>
                  <div className="admin-banner-card__actions">
                    <button type="button" className="admin-text-btn" onClick={() => startEdit(banner)}><Edit3 size={13} /> Edit</button>
                    <button type="button" className="admin-text-btn" onClick={() => { updateBanner(banner.id, { active: banner.active === false }); addToast({ tone: 'success', title: `Banner ${banner.active === false ? 'shown' : 'hidden'}`, description: banner.name }); }}>
                      {banner.active === false ? <><Eye size={13} /> Show</> : <><EyeOff size={13} /> Hide</>}
                    </button>
                    <button type="button" className="admin-text-btn admin-text-btn--danger" onClick={() => setDeleteId(banner.id)}><Trash2 size={13} /> Delete</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </AdminCard>

      <Modal open={open} onClose={() => setOpen(false)} title={editing ? 'Edit banner' : 'Create banner'} eyebrow="Campaign copy & placement" size="lg">
        <form onSubmit={submit} className="form-grid">
          <div className="field-row">
            <FormField label="Internal name" htmlFor="banner-name" required><input id="banner-name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })}  placeholder="The Monsoon Reset ? seasonal campaign"/></FormField>
            <FormField label="Image path" htmlFor="banner-image" required><input id="banner-image" list="banner-images" value={form.image} onChange={(event) => setForm({ ...form, image: event.target.value })}  placeholder="/images/campaign/monsoon-skin.webp"/><datalist id="banner-images">{bannerImages.map((image) => <option key={image} value={image} />)}</datalist></FormField>
          </div>
          <FormField label="Image alt text" htmlFor="banner-alt" required><input id="banner-alt" value={form.imageAlt} onChange={(event) => setForm({ ...form, imageAlt: event.target.value })}  placeholder="Frosted cleanser on wet green slate"/></FormField>
          <div className="field-row">
            <FormField label="Eyebrow" htmlFor="banner-eyebrow"><input id="banner-eyebrow" value={form.eyebrow} onChange={(event) => setForm({ ...form, eyebrow: event.target.value })}  placeholder="Seasonal edit ? Humidity"/></FormField>
            <FormField label="Tone" htmlFor="banner-tone"><select id="banner-tone" value={form.tone} onChange={(event) => setForm({ ...form, tone: event.target.value as Banner['tone'] })}><option value="light">Light copy</option><option value="dark">Dark (light text)</option></select></FormField>
          </div>
          <div className="field-row">
            <FormField label="Title" htmlFor="banner-title" required><input id="banner-title" value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })}  placeholder="When the air changes,"/></FormField>
            <FormField label="Italic word(s)" htmlFor="banner-italic" optional><input id="banner-italic" value={form.italicWord} onChange={(event) => setForm({ ...form, italicWord: event.target.value })}  placeholder="so does skin."/></FormField>
          </div>
          <FormField label="Body copy" htmlFor="banner-body" required><textarea id="banner-body" rows={3} value={form.body} onChange={(event) => setForm({ ...form, body: event.target.value })}  placeholder="A lighter cleanse, a gel-textured cream and a weekly clay pause for humid months." /></FormField>
          <div className="field-row">
            <FormField label="Primary CTA label" htmlFor="banner-cta-label" required><input id="banner-cta-label" value={form.primaryLabel} onChange={(event) => setForm({ ...form, primaryLabel: event.target.value })}  placeholder="Shop the reset"/></FormField>
            <FormField label="Primary CTA href" htmlFor="banner-cta-href" required><input id="banner-cta-href" value={form.primaryHref} onChange={(event) => setForm({ ...form, primaryHref: event.target.value })}  placeholder="/collections/monsoon-reset"/></FormField>
          </div>
          <div className="field-row">
            <FormField label="Secondary CTA label" htmlFor="banner-secondary-label" optional><input id="banner-secondary-label" value={form.secondaryLabel} onChange={(event) => setForm({ ...form, secondaryLabel: event.target.value })}  placeholder="Read the guide"/></FormField>
            <FormField label="Secondary CTA href" htmlFor="banner-secondary-href" optional><input id="banner-secondary-href" value={form.secondaryHref} onChange={(event) => setForm({ ...form, secondaryHref: event.target.value })}  placeholder="/skincare-guides/pakistani-summer-skincare"/></FormField>
          </div>
          <div className="field-row">
            <FormField label="Placement" htmlFor="banner-placements" hint="home-hero, home-feature, category, guides…"><input id="banner-placements" value={form.placements} onChange={(event) => setForm({ ...form, placements: event.target.value })}  placeholder="home-campaign, category"/></FormField>
            <FormField label="Ratio" htmlFor="banner-ratio"><select id="banner-ratio" value={form.ratio} onChange={(event) => setForm({ ...form, ratio: event.target.value as Banner['ratio'] })}><option value="wide">Wide 16:9</option><option value="portrait">Portrait 4:5</option><option value="landscape">Landscape 3:2</option></select></FormField>
          </div>
          <div className="field-row">
            <FormField label="Alignment" htmlFor="banner-align"><select id="banner-align" value={form.align} onChange={(event) => setForm({ ...form, align: event.target.value as Banner['align'] })}><option value="left">Left</option><option value="right">Right</option><option value="center">Center</option></select></FormField>
            <label className="check-row" style={{ alignSelf: 'end' }}><input type="checkbox" checked={form.active} onChange={(event) => setForm({ ...form, active: event.target.checked })} /><span className="check-row__mark" aria-hidden="true" /><span>Active on storefront</span></label>
          </div>
          {error && <p className="field__error" role="alert">{error}</p>}
          <div className="form-actions"><button type="button" className="btn btn--outline" onClick={() => setOpen(false)}>Cancel</button><button type="submit" className="btn btn--solid">{editing ? 'Save banner' : 'Create banner'}</button></div>
        </form>
      </Modal>

      <ConfirmDialog open={Boolean(deleteId)} onClose={() => setDeleteId(null)} onConfirm={() => { if (deleteId) { deleteBanner(deleteId); addToast({ tone: 'info', title: 'Banner deleted' }); } }} title="Delete this banner?" description="Any page referencing this banner by id may lose its campaign visual. This is a demonstration change." confirmLabel="Delete banner" destructive />
    </div>
  );
};

/* ---------------------------------------------------------------- collections */
const emptyCollection = {
  name: '',
  slug: '',
  tagline: '',
  description: '',
  editorial: '',
  image: '/images/campaign/barrier-ritual.webp',
  bannerId: 'barrier-ritual',
  products: [] as string[],
};

export const AdminCollectionsPage = () => {
  usePageMeta({ title: 'Collections | Glowvia Admin', description: 'Manage editorial collections.', noIndex: true, path: '/admin/collections' });
  const collections = useCatalogStore((state) => state.collections);
  const products = useCatalogStore((state) => state.products);
  const banners = useCatalogStore((state) => state.banners);
  const createCollection = useCatalogStore((state) => state.createCollection);
  const updateCollection = useCatalogStore((state) => state.updateCollection);
  const deleteCollection = useCatalogStore((state) => state.deleteCollection);
  const addToast = useUIStore((state) => state.addToast);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<string | null>(null);
  const [form, setForm] = useState(emptyCollection);
  const [error, setError] = useState('');
  const [deleteSlug, setDeleteSlug] = useState<string | null>(null);
  const [productQuery, setProductQuery] = useState('');
  const editingCollection = collections.find((collection) => collection.slug === editing);

  const startNew = () => { setEditing(null); setForm(emptyCollection); setError(''); setProductQuery(''); setOpen(true); };
  const startEdit = (slug: string) => {
    const collection = collections.find((entry) => entry.slug === slug);
    if (!collection) return;
    setEditing(slug);
    setForm({ name: collection.name, slug: collection.slug, tagline: collection.tagline, description: collection.description, editorial: collection.editorial, image: collection.image, bannerId: collection.bannerId, products: collection.productSlugs });
    setError('');
    setProductQuery('');
    setOpen(true);
  };

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!form.name.trim() || !form.description.trim()) { setError('Name and description are required.'); return; }
    if (form.products.length === 0) { setError('Select at least one product.'); return; }
    const slug = (form.slug || slugify(form.name)).trim();
    if (collections.some((collection) => collection.slug === slug && collection.slug !== editing)) { setError('That slug is already in use.'); return; }
    const payload = {
      slug,
      name: form.name.trim(),
      index: editingCollection?.index ?? String(collections.length + 1).padStart(2, '0'),
      tagline: form.tagline.trim(),
      description: form.description.trim(),
      editorial: form.editorial.trim() || form.description.trim(),
      image: form.image.trim(),
      productSlugs: form.products,
      bannerId: form.bannerId,
    };
    if (editing) { updateCollection(editing, payload); addToast({ tone: 'success', title: 'Collection updated', description: payload.name }); }
    else { createCollection(payload); addToast({ tone: 'success', title: 'Collection created', description: payload.name }); }
    setOpen(false);
  };

  const filteredProducts = products.filter((product) => product.name.toLowerCase().includes(productQuery.toLowerCase()));

  return (
    <div className="admin-page">
      <AdminPageHeader
        eyebrow="Editorial commerce"
        title={<>Collections <em>({collections.length})</em></>}
        description="Build curated edits from the existing catalogue. Collections drive their storefront page, product selection and editorial notes."
        actions={<button type="button" className="admin-btn admin-btn--primary" onClick={startNew}><Plus size={15} /> New collection</button>}
      />
      <AdminCard>
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead><tr><th>Collection</th><th>Slug</th><th>Products</th><th>Banner</th><th>Tagline</th><th>Actions</th></tr></thead>
            <tbody>
              {collections.length === 0 && <tr><td colSpan={6}><AdminEmpty title="No collections" description="Create a curated edit to feature products together." /></td></tr>}
              {collections.map((collection) => (
                <tr key={collection.slug}>
                  <td><div className="admin-product-cell"><SmartImage src={collection.image} alt="" aspect="1 / 1" /><div><strong>{collection.name}</strong><span>Edit {collection.index}</span></div></div></td>
                  <td><code>{collection.slug}</code></td>
                  <td>{collection.productSlugs.length}</td>
                  <td>{collection.bannerId}</td>
                  <td>{collection.tagline}</td>
                  <td><div className="admin-row-actions"><Link to={`/collections/${collection.slug}`} className="admin-icon-btn" aria-label="View collection"><Eye size={14} /></Link><button type="button" className="admin-icon-btn" onClick={() => startEdit(collection.slug)} aria-label={`Edit ${collection.name}`}><Edit3 size={14} /></button><button type="button" className="admin-icon-btn is-danger" onClick={() => setDeleteSlug(collection.slug)} aria-label={`Delete ${collection.name}`}><Trash2 size={14} /></button></div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </AdminCard>

      <Modal open={open} onClose={() => setOpen(false)} title={editing ? 'Edit collection' : 'Create collection'} eyebrow="Curated edit" size="xl">
        <form onSubmit={submit} className="form-grid">
          <div className="field-row">
            <FormField label="Name" htmlFor="collection-name" required><input id="collection-name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })}  placeholder="The Barrier Ritual"/></FormField>
            <FormField label="Slug" htmlFor="collection-slug" required><input id="collection-slug" value={form.slug} onChange={(event) => setForm({ ...form, slug: slugify(event.target.value) })}  placeholder="the-barrier-ritual"/></FormField>
          </div>
          <FormField label="Tagline" htmlFor="collection-tagline" required><input id="collection-tagline" value={form.tagline} onChange={(event) => setForm({ ...form, tagline: event.target.value })}  placeholder="A quiet foundation for skin that feels too much"/></FormField>
          <FormField label="Description" htmlFor="collection-description" required><textarea id="collection-description" rows={2} value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })}  placeholder="A short edit of formulas designed to cleanse gently, hydrate and seal the barrier." /></FormField>
          <FormField label="Editorial note" htmlFor="collection-editorial" required><textarea id="collection-editorial" rows={4} value={form.editorial} onChange={(event) => setForm({ ...form, editorial: event.target.value })}  placeholder="Start with the amino-acid cleanser, press in the hyaluronic serum, then seal with the ceramide cream." /></FormField>
          <div className="field-row">
            <FormField label="Image path" htmlFor="collection-image" required><input id="collection-image" value={form.image} onChange={(event) => setForm({ ...form, image: event.target.value })}  placeholder="/images/campaign/barrier-ritual.webp"/></FormField>
            <FormField label="Linked banner" htmlFor="collection-banner"><select id="collection-banner" value={form.bannerId} onChange={(event) => setForm({ ...form, bannerId: event.target.value })}>{banners.map((banner) => <option key={banner.id} value={banner.id}>{banner.name}</option>)}</select></FormField>
          </div>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', gap: '1rem', marginBottom: '0.5rem' }}>
              <span className="field__label">Products ({form.products.length} selected)</span>
              <input className="form-input" style={{ maxWidth: '260px', minHeight: '38px' }} value={productQuery} onChange={(event) => setProductQuery(event.target.value)} placeholder="Search products…" aria-label="Search products for collection" />
            </div>
            <div className="admin-product-picker">
              {filteredProducts.map((product) => (
                <label className="admin-product-picker__item" key={product.id}>
                  <input type="checkbox" checked={form.products.includes(product.slug)} onChange={(event) => setForm({ ...form, products: event.target.checked ? [...form.products, product.slug] : form.products.filter((slug) => slug !== product.slug) })} />
                  <SmartImage src={product.gallery[0].src} alt="" aspect="1 / 1" />
                  <span>{product.name}<em>{product.category} · {product.size}</em></span>
                </label>
              ))}
            </div>
          </div>
          {error && <p className="field__error" role="alert">{error}</p>}
          <div className="form-actions"><button type="button" className="btn btn--outline" onClick={() => setOpen(false)}>Cancel</button><button type="submit" className="btn btn--solid">{editing ? 'Save collection' : 'Create collection'}</button></div>
        </form>
      </Modal>

      <ConfirmDialog open={Boolean(deleteSlug)} onClose={() => setDeleteSlug(null)} onConfirm={() => { if (deleteSlug) { deleteCollection(deleteSlug); addToast({ tone: 'info', title: 'Collection deleted' }); } }} title="Delete this collection?" description="The edit will be removed from the collections directory and any direct links will stop resolving. Products remain in the catalogue." confirmLabel="Delete collection" destructive />
    </div>
  );
};

/* --------------------------------------------------------------------- guides */
const parseGuideBody = (body: string) => {
  return body.split(/\n(?=##\s)/).map((block) => {
    const lines = block.trim().split('\n');
    const headingLine = lines[0]?.startsWith('##') ? lines.shift()?.replace(/^##\s*/, '') : 'Notes';
    const paragraphs: string[] = [];
    const bullets: string[] = [];
    let current = '';
    lines.forEach((line) => {
      if (line.trim().startsWith('- ')) {
        if (current.trim()) { paragraphs.push(current.trim()); current = ''; }
        bullets.push(line.trim().slice(2));
      } else if (!line.trim()) {
        if (current.trim()) { paragraphs.push(current.trim()); current = ''; }
      } else {
        current += `${line.trim()} `;
      }
    });
    if (current.trim()) paragraphs.push(current.trim());
    return { heading: headingLine?.trim() || 'Notes', paragraphs: paragraphs.length ? paragraphs : undefined, bullets: bullets.length ? bullets : undefined };
  });
};

const serializeGuideBody = (sections: Array<{ heading: string; paragraphs?: string[]; bullets?: string[] }>) =>
  sections.map((section) => [`## ${section.heading}`, ...(section.paragraphs ?? []), ...(section.bullets ?? []).map((bullet) => `- ${bullet}`)].join('\n\n')).join('\n\n');

const emptyGuide = {
  title: '',
  subtitle: '',
  topic: 'Foundations',
  readTime: 6,
  image: '/images/guides/understanding-your-skin-type.webp',
  imageAlt: '',
  intro: '',
  body: '',
  products: [] as string[],
  seoTitle: '',
  seoDescription: '',
};

export const AdminGuidesPage = () => {
  usePageMeta({ title: 'Skincare Guides | Glowvia Admin', description: 'Manage educational guides.', noIndex: true, path: '/admin/skincare-guides' });
  const guides = useCatalogStore((state) => state.guides);
  const products = useCatalogStore((state) => state.products);
  const createGuide = useCatalogStore((state) => state.createGuide);
  const updateGuide = useCatalogStore((state) => state.updateGuide);
  const deleteGuide = useCatalogStore((state) => state.deleteGuide);
  const addToast = useUIStore((state) => state.addToast);
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<string | null>(null);
  const [form, setForm] = useState(emptyGuide);
  const [error, setError] = useState('');
  const [deleteSlug, setDeleteSlug] = useState<string | null>(null);
  const [productQuery, setProductQuery] = useState('');
  const editingGuide = guides.find((guide) => guide.slug === editing);
  const filtered = guides.filter((guide) => `${guide.title} ${guide.topic}`.toLowerCase().includes(query.toLowerCase()));

  const startNew = () => { setEditing(null); setForm(emptyGuide); setError(''); setProductQuery(''); setOpen(true); };
  const startEdit = (slug: string) => {
    const guide = guides.find((entry) => entry.slug === slug);
    if (!guide) return;
    setEditing(slug);
    setForm({
      title: guide.title, subtitle: guide.subtitle, topic: guide.topic, readTime: guide.readTime, image: guide.image, imageAlt: guide.imageAlt,
      intro: guide.intro, body: serializeGuideBody(guide.sections), products: guide.relatedProductSlugs,
      seoTitle: guide.seo.title, seoDescription: guide.seo.description,
    });
    setError('');
    setProductQuery('');
    setOpen(true);
  };

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!form.title.trim() || !form.intro.trim() || !form.body.trim()) { setError('Title, introduction and content are required.'); return; }
    const slug = editing ? editing : slugify(form.title);
    if (!editing && guides.some((guide) => guide.slug === slug)) { setError('A guide with a similar title already exists. Edit the title.'); return; }
    const sections = parseGuideBody(form.body);
    const payload = {
      slug,
      title: form.title.trim(),
      subtitle: form.subtitle.trim() || form.intro.slice(0, 100),
      topic: form.topic.trim(),
      readTime: form.readTime,
      image: form.image.trim(),
      imageAlt: form.imageAlt.trim() || `${form.title} guide illustration`,
      publishedAt: editingGuide?.publishedAt ?? new Date().toISOString().slice(0, 10),
      intro: form.intro.trim(),
      sections,
      relatedProductSlugs: form.products,
      relatedGuideSlugs: editingGuide?.relatedGuideSlugs ?? guides.filter((guide) => guide.slug !== slug).slice(0, 3).map((guide) => guide.slug),
      seo: {
        title: form.seoTitle.trim() || `${form.title} | Glowvia Skin Studies`,
        description: form.seoDescription.trim() || form.intro.slice(0, 150),
      },
    };
    if (editing) { updateGuide(editing, payload); addToast({ tone: 'success', title: 'Guide updated', description: payload.title }); }
    else { createGuide(payload); addToast({ tone: 'success', title: 'Guide created', description: payload.title }); }
    setOpen(false);
  };

  const filteredProducts = products.filter((product) => product.name.toLowerCase().includes(productQuery.toLowerCase()));

  return (
    <div className="admin-page">
      <AdminPageHeader
        eyebrow="Education"
        title={<>Skincare guides <em>({guides.length})</em></>}
        description="Twenty-one educational studies. Content is clearly non-medical and requires editorial review before publication."
        actions={<button type="button" className="admin-btn admin-btn--primary" onClick={startNew}><Plus size={15} /> New guide</button>}
      />
      <AdminCard>
        <AdminToolbar end={<AdminChip>{filtered.length} guides</AdminChip>}>
          <AdminSearch value={query} onChange={setQuery} placeholder="Search title or topic…" />
        </AdminToolbar>
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead><tr><th>Guide</th><th>Topic</th><th>Read time</th><th>Products</th><th>Published</th><th>Actions</th></tr></thead>
            <tbody>
              {filtered.length === 0 && <tr><td colSpan={6}><AdminEmpty title="No guides match" description="Clear the search or create a new study." /></td></tr>}
              {filtered.map((guide) => (
                <tr key={guide.slug}>
                  <td><div className="admin-product-cell"><SmartImage src={guide.image} alt="" aspect="1 / 1" /><div><strong>{guide.title}</strong><span>{guide.subtitle}</span></div></div></td>
                  <td><AdminChip>{guide.topic}</AdminChip></td>
                  <td>{guide.readTime} min</td>
                  <td>{guide.relatedProductSlugs.length}</td>
                  <td>{guide.publishedAt}</td>
                  <td><div className="admin-row-actions"><Link to={`/skincare-guides/${guide.slug}`} className="admin-icon-btn" aria-label="View guide"><Eye size={14} /></Link><button type="button" className="admin-icon-btn" onClick={() => startEdit(guide.slug)} aria-label={`Edit ${guide.title}`}><Edit3 size={14} /></button><button type="button" className="admin-icon-btn is-danger" onClick={() => setDeleteSlug(guide.slug)} aria-label={`Delete ${guide.title}`}><Trash2 size={14} /></button></div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </AdminCard>

      <Modal open={open} onClose={() => setOpen(false)} title={editing ? 'Edit guide' : 'Create guide'} eyebrow="Educational content" size="xl">
        <form onSubmit={submit} className="form-grid">
          <FormField label="Title" htmlFor="guide-title" required><input id="guide-title" value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })}  placeholder="Understanding Your Skin Type"/></FormField>
          <div className="field-row">
            <FormField label="Subtitle" htmlFor="guide-subtitle" required><input id="guide-subtitle" value={form.subtitle} onChange={(event) => setForm({ ...form, subtitle: event.target.value })}  placeholder="A practical way to read what your skin is asking for"/></FormField>
            <FormField label="Topic" htmlFor="guide-topic" required><input id="guide-topic" value={form.topic} onChange={(event) => setForm({ ...form, topic: event.target.value })} placeholder="Foundations, Routines, Ingredients…" /></FormField>
          </div>
          <div className="field-row">
            <FormField label="Read time (minutes)" htmlFor="guide-read" required><input id="guide-read" type="number" min={1} max={30} value={form.readTime} onChange={(event) => setForm({ ...form, readTime: Number(event.target.value) })}  placeholder="6"/></FormField>
            <FormField label="Image path" htmlFor="guide-image" required><input id="guide-image" value={form.image} onChange={(event) => setForm({ ...form, image: event.target.value })}  placeholder="/images/guides/understanding-your-skin-type.webp"/></FormField>
          </div>
          <FormField label="Image alt" htmlFor="guide-alt" required><input id="guide-alt" value={form.imageAlt} onChange={(event) => setForm({ ...form, imageAlt: event.target.value })}  placeholder="Four dishes of different skincare textures on ivory linen"/></FormField>
          <FormField label="Introduction" htmlFor="guide-intro" required><textarea id="guide-intro" rows={3} value={form.intro} onChange={(event) => setForm({ ...form, intro: event.target.value })}  placeholder="Skin type is a description of how your skin behaves in a particular climate, season and routine." /></FormField>
          <FormField label="Content" htmlFor="guide-body" required hint="Use ## Heading; blank line between paragraphs; prefix bullets with -.">
            <textarea id="guide-body" rows={12} value={form.body} onChange={(event) => setForm({ ...form, body: event.target.value })} placeholder={'## Start with a clean slate\nWrite a paragraph of guidance.\n\n- A practical bullet\n- Another practical bullet\n\n## Next section\nMore content.'} />
          </FormField>
          <div className="field-row">
            <FormField label="SEO title" htmlFor="guide-seo-title" required><input id="guide-seo-title" value={form.seoTitle} onChange={(event) => setForm({ ...form, seoTitle: event.target.value })}  placeholder="Understanding Your Skin Type | Glowvia Skin Studies"/></FormField>
            <FormField label="SEO description" htmlFor="guide-seo-description" required><textarea id="guide-seo-description" rows={2} value={form.seoDescription} onChange={(event) => setForm({ ...form, seoDescription: event.target.value })}  placeholder="A practical guide to observing dry, oily, combination and sensitive skin, choosing textures and re-evaluating your routine each season." /></FormField>
          </div>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', gap: '1rem', marginBottom: '0.5rem' }}>
              <span className="field__label">Products mentioned ({form.products.length} selected)</span>
              <input className="form-input" style={{ maxWidth: '260px', minHeight: '38px' }} value={productQuery} onChange={(event) => setProductQuery(event.target.value)} placeholder="Search products…" aria-label="Search products for guide" />
            </div>
            <div className="admin-product-picker">
              {filteredProducts.map((product) => (
                <label className="admin-product-picker__item" key={product.id}>
                  <input type="checkbox" checked={form.products.includes(product.slug)} onChange={(event) => setForm({ ...form, products: event.target.checked ? [...form.products, product.slug] : form.products.filter((slug) => slug !== product.slug) })} />
                  <SmartImage src={product.gallery[0].src} alt="" aspect="1 / 1" />
                  <span>{product.name}<em>{product.category} · {product.size}</em></span>
                </label>
              ))}
            </div>
          </div>
          {error && <p className="field__error" role="alert">{error}</p>}
          <div className="form-actions"><button type="button" className="btn btn--outline" onClick={() => setOpen(false)}>Cancel</button><button type="submit" className="btn btn--solid">{editing ? 'Save guide' : 'Create guide'}</button></div>
        </form>
      </Modal>

      <ConfirmDialog open={Boolean(deleteSlug)} onClose={() => setDeleteSlug(null)} onConfirm={() => { if (deleteSlug) { deleteGuide(deleteSlug); addToast({ tone: 'info', title: 'Guide deleted' }); } }} title="Delete this guide?" description="The study will be removed from the guides directory and related links will no longer resolve. This is a demonstration change." confirmLabel="Delete guide" destructive />
    </div>
  );
};
