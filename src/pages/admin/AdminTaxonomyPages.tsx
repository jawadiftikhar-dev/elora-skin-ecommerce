import { useState } from 'react';
import { Edit3, Plus, Trash2 } from 'lucide-react';
import { useCatalogStore } from '../../stores/useCatalogStore';
import { useUIStore } from '../../stores/useUIStore';
import { usePageMeta } from '../../hooks/usePageMeta';
import { slugify } from '../../utils/format';
import { AdminCard, AdminChip, AdminPageHeader, AdminSearch, AdminTableEmpty, AdminToolbar } from '../../components/admin/AdminUI';
import { Modal, ConfirmDialog } from '../../components/ui/Overlay';
import { FormField } from '../../components/ui/FormBits';
import { SmartImage } from '../../components/ui/SmartImage';
import type { Brand, Category } from '../../types';

/* ----------------------------------------------------------------- categories */
const emptyCategory = {
  name: '',
  slug: '',
  tagline: '',
  description: '',
  longDescription: '',
  image: '/images/categories/creams.webp',
  imageAlt: '',
  accent: 'sand' as Category['accent'],
  concerns: '',
};

export const AdminCategoriesPage = () => {
  usePageMeta({ title: 'Categories | Glowvia Admin', description: 'Manage storefront categories.', noIndex: true, path: '/admin/categories' });
  const categories = useCatalogStore((state) => state.categories);
  const products = useCatalogStore((state) => state.products);
  const createCategory = useCatalogStore((state) => state.createCategory);
  const updateCategory = useCatalogStore((state) => state.updateCategory);
  const deleteCategory = useCatalogStore((state) => state.deleteCategory);
  const addToast = useUIStore((state) => state.addToast);
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Category | null>(null);
  const [form, setForm] = useState(emptyCategory);
  const [error, setError] = useState('');
  const [deleteSlug, setDeleteSlug] = useState<string | null>(null);
  const imageOptions = Array.from(new Set([...products.map((product) => product.gallery[0]?.src), ...categories.map((category) => category.image)]));
  const filtered = categories.filter((category) => `${category.name} ${category.tagline}`.toLowerCase().includes(query.toLowerCase()));

  const startNew = () => {
    setEditing(null);
    setForm(emptyCategory);
    setError('');
    setOpen(true);
  };

  const startEdit = (category: Category) => {
    setEditing(category);
    setForm({
      name: category.name,
      slug: category.slug,
      tagline: category.tagline,
      description: category.description,
      longDescription: category.longDescription,
      image: category.image,
      imageAlt: category.imageAlt,
      accent: category.accent,
      concerns: category.skinConcerns.join(', '),
    });
    setError('');
    setOpen(true);
  };

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!form.name.trim() || !form.image.trim() || !form.description.trim()) {
      setError('Name, image path and description are required.');
      return;
    }
    const slug = (form.slug || slugify(form.name)).trim();
    if (categories.some((category) => category.slug === slug && category.slug !== editing?.slug)) {
      setError('That slug is already in use.');
      return;
    }
    const payload = {
      slug,
      name: form.name.trim(),
      tagline: form.tagline.trim(),
      description: form.description.trim(),
      longDescription: form.longDescription.trim() || form.description.trim(),
      image: form.image.trim(),
      imageAlt: form.imageAlt.trim() || `${form.name} category image`,
      accent: form.accent,
      skinConcerns: form.concerns.split(',').map((entry) => entry.trim()).filter(Boolean),
    };
    if (editing) {
      updateCategory(editing.slug, payload);
      addToast({ tone: 'success', title: 'Category updated', description: payload.name });
    } else {
      createCategory(payload);
      addToast({ tone: 'success', title: 'Category created', description: payload.name });
    }
    setOpen(false);
  };

  return (
    <div className="admin-page">
      <AdminPageHeader
        eyebrow="Catalogue structure"
        title={<>Categories <em>({categories.length})</em></>}
        description="These five categories organise the storefront catalogue. Editing a category changes its navigational page immediately; products keep their category slug."
        actions={<button type="button" className="admin-btn admin-btn--primary" onClick={startNew}><Plus size={15} /> New category</button>}
      />
      <AdminCard>
        <AdminToolbar end={<AdminChip>{filtered.length} categories</AdminChip>}>
          <AdminSearch value={query} onChange={setQuery} placeholder="Search categories…" />
        </AdminToolbar>
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead><tr><th>Category</th><th>Slug</th><th>Products</th><th>Tagline</th><th>Accent</th><th>Actions</th></tr></thead>
            <tbody>
              {filtered.length === 0 && <AdminTableEmpty colSpan={6} title="No categories" description="Create a category to organise products." />}
              {filtered.map((category) => {
                const count = products.filter((product) => product.category === category.slug).length;
                return (
                  <tr key={category.slug}>
                    <td>
                      <div className="admin-product-cell">
                        <SmartImage src={category.image} alt="" aspect="1 / 1" />
                        <div><strong>{category.name}</strong><span>{category.index} · {category.description.slice(0, 60)}…</span></div>
                      </div>
                    </td>
                    <td><code>{category.slug}</code></td>
                    <td><AdminChip tone={count > 0 ? 'sage' : 'neutral'}>{count}</AdminChip></td>
                    <td>{category.tagline}</td>
                    <td><AdminChip>{category.accent}</AdminChip></td>
                    <td>
                      <div className="admin-row-actions">
                        <button type="button" className="admin-icon-btn" onClick={() => startEdit(category)} aria-label={`Edit ${category.name}`}><Edit3 size={14} /></button>
                        <button type="button" className="admin-icon-btn is-danger" onClick={() => setDeleteSlug(category.slug)} aria-label={`Delete ${category.name}`}><Trash2 size={14} /></button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </AdminCard>

      <Modal open={open} onClose={() => setOpen(false)} title={editing ? 'Edit category' : 'Create category'} eyebrow="Storefront taxonomy" size="lg">
        <form onSubmit={submit} className="form-grid">
          <div className="field-row">
            <FormField label="Name" htmlFor="category-name" required><input id="category-name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })}  placeholder="Creams"/></FormField>
            <FormField label="Slug" htmlFor="category-slug" hint="Used in /category/…"><input id="category-slug" value={form.slug} onChange={(event) => setForm({ ...form, slug: slugify(event.target.value) })} placeholder={slugify(form.name) || 'category-slug'} /></FormField>
          </div>
          <FormField label="Tagline" htmlFor="category-tagline" required><input id="category-tagline" value={form.tagline} onChange={(event) => setForm({ ...form, tagline: event.target.value })}  placeholder="Cushion, seal, repeat."/></FormField>
          <FormField label="Short description" htmlFor="category-description" required><textarea id="category-description" rows={2} value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })}  placeholder="Barrier-first moisturisers and balms in textures from cloud-light gel to rich overnight cushion." /></FormField>
          <FormField label="Long description" htmlFor="category-long" required><textarea id="category-long" rows={4} value={form.longDescription} onChange={(event) => setForm({ ...form, longDescription: event.target.value })}  placeholder="A moisturiser is the architecture of comfortable skin. Choose a texture for your climate and skin behaviour." /></FormField>
          <div className="field-row">
            <FormField label="Image path" htmlFor="category-image" required><input id="category-image" list="category-images" value={form.image} onChange={(event) => setForm({ ...form, image: event.target.value })}  placeholder="/images/categories/creams.webp"/><datalist id="category-images">{imageOptions.map((image) => <option key={image} value={image} />)}</datalist></FormField>
            <FormField label="Image alt text" htmlFor="category-image-alt" required><input id="category-image-alt" value={form.imageAlt} onChange={(event) => setForm({ ...form, imageAlt: event.target.value })}  placeholder="Three ceramic moisturiser jars on a travertine plinth"/></FormField>
          </div>
          <div className="field-row">
            <FormField label="Accent" htmlFor="category-accent"><select id="category-accent" value={form.accent} onChange={(event) => setForm({ ...form, accent: event.target.value as Category['accent'] })}><option value="sage">Sage</option><option value="blush">Blush</option><option value="sand">Sand</option><option value="forest">Forest</option><option value="paper">Paper</option></select></FormField>
            <FormField label="Skin concerns" htmlFor="category-concerns" hint="Comma separated"><input id="category-concerns" value={form.concerns} onChange={(event) => setForm({ ...form, concerns: event.target.value })}  placeholder="Barrier support, Dryness, Dehydration"/></FormField>
          </div>
          {error && <p className="field__error" role="alert">{error}</p>}
          <div className="form-actions"><button type="button" className="btn btn--outline" onClick={() => setOpen(false)}>Cancel</button><button type="submit" className="btn btn--solid">{editing ? 'Save changes' : 'Create category'}</button></div>
        </form>
      </Modal>

      <ConfirmDialog
        open={Boolean(deleteSlug)}
        onClose={() => setDeleteSlug(null)}
        onConfirm={() => { if (deleteSlug) { deleteCategory(deleteSlug); addToast({ tone: 'info', title: 'Category deleted' }); } }}
        title="Delete this category?"
        description="Products keep their category slug. If products still reference this category, their catalogue filter and category page will no longer resolve. This is a demonstration change."
        confirmLabel="Delete category"
        destructive
      />
    </div>
  );
};

/* ---------------------------------------------------------------------- brands */
const emptyBrand = {
  name: '',
  slug: '',
  label: '',
  tagline: '',
  description: '',
  story: '',
  image: '/images/brands/glowvia-atelier.webp',
  imageAlt: '',
  categories: 'creams',
  ingredients: '',
  philosophy: '',
  featured: '',
  accent: '#b8a98f',
};

export const AdminBrandsPage = () => {
  usePageMeta({ title: 'Brands | Glowvia Admin', description: 'Manage the six internal houses.', noIndex: true, path: '/admin/brands' });
  const brands = useCatalogStore((state) => state.brands);
  const products = useCatalogStore((state) => state.products);
  const createBrand = useCatalogStore((state) => state.createBrand);
  const updateBrand = useCatalogStore((state) => state.updateBrand);
  const deleteBrand = useCatalogStore((state) => state.deleteBrand);
  const addToast = useUIStore((state) => state.addToast);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Brand | null>(null);
  const [form, setForm] = useState(emptyBrand);
  const [error, setError] = useState('');
  const [deleteSlug, setDeleteSlug] = useState<string | null>(null);

  const startNew = () => { setEditing(null); setForm(emptyBrand); setError(''); setOpen(true); };
  const startEdit = (brand: Brand) => {
    setEditing(brand);
    setForm({
      name: brand.name, slug: brand.slug, label: brand.label, tagline: brand.tagline, description: brand.description,
      story: brand.story.join('\n\n'), image: brand.image, imageAlt: brand.imageAlt, categories: brand.categories.join(', '),
      ingredients: brand.signatureIngredients.join(', '), philosophy: brand.philosophy, featured: brand.featuredProductSlugs.join(', '), accent: brand.accent,
    });
    setError('');
    setOpen(true);
  };

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!form.name.trim() || !form.description.trim() || !form.image.trim()) { setError('Name, description and image are required.'); return; }
    const slug = (form.slug || slugify(form.name)).trim();
    if (brands.some((brand) => brand.slug === slug && brand.slug !== editing?.slug)) { setError('That slug is already in use.'); return; }
    const payload = {
      slug,
      name: form.name.trim(),
      label: form.label.trim() || 'HOUSE',
      tagline: form.tagline.trim(),
      description: form.description.trim(),
      story: form.story.split(/\n\s*\n/).map((entry) => entry.trim()).filter(Boolean),
      image: form.image.trim(),
      imageAlt: form.imageAlt.trim() || `${form.name} house image`,
      categories: form.categories.split(',').map((entry) => entry.trim()).filter(Boolean),
      signatureIngredients: form.ingredients.split(',').map((entry) => entry.trim()).filter(Boolean),
      philosophy: form.philosophy.trim(),
      featuredProductSlugs: form.featured.split(',').map((entry) => entry.trim()).filter(Boolean),
      accent: form.accent,
    };
    if (editing) { updateBrand(editing.slug, payload); addToast({ tone: 'success', title: 'House updated', description: payload.name }); }
    else { createBrand(payload); addToast({ tone: 'success', title: 'House created', description: payload.name }); }
    setOpen(false);
  };

  return (
    <div className="admin-page">
      <AdminPageHeader
        eyebrow="Brand architecture"
        title={<>The six <em>houses.</em></>}
        description="These are internal Glowvia product lines, not third-party brands. Editing them updates the brand directory, mega menu and product associations."
        actions={<button type="button" className="admin-btn admin-btn--primary" onClick={startNew}><Plus size={15} /> New house</button>}
      />
      <AdminCard>
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead><tr><th>House</th><th>Slug</th><th>Products</th><th>Categories</th><th>Featured</th><th>Actions</th></tr></thead>
            <tbody>
              {brands.map((brand) => (
                <tr key={brand.slug}>
                  <td>
                    <div className="admin-product-cell">
                      <SmartImage src={brand.image} alt="" aspect="1 / 1" />
                      <div><strong>{brand.name}</strong><span>{brand.number} · {brand.label}</span><em>{brand.tagline}</em></div>
                    </div>
                  </td>
                  <td><code>{brand.slug}</code></td>
                  <td><AdminChip tone="sage">{products.filter((product) => product.brandSlug === brand.slug).length}</AdminChip></td>
                  <td>{brand.categories.join(', ')}</td>
                  <td>{brand.featuredProductSlugs.length}</td>
                  <td>
                    <div className="admin-row-actions">
                      <button type="button" className="admin-icon-btn" onClick={() => startEdit(brand)} aria-label={`Edit ${brand.name}`}><Edit3 size={14} /></button>
                      <button type="button" className="admin-icon-btn is-danger" onClick={() => setDeleteSlug(brand.slug)} aria-label={`Delete ${brand.name}`}><Trash2 size={14} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </AdminCard>

      <Modal open={open} onClose={() => setOpen(false)} title={editing ? 'Edit house' : 'Create house'} eyebrow="Brand directory" size="lg">
        <form onSubmit={submit} className="form-grid">
          <div className="field-row">
            <FormField label="Name" htmlFor="brand-name" required><input id="brand-name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })}  placeholder="Glowvia Atelier"/></FormField>
            <FormField label="Slug" htmlFor="brand-slug" required><input id="brand-slug" value={form.slug} onChange={(event) => setForm({ ...form, slug: slugify(event.target.value) })} placeholder={slugify(form.name)} /></FormField>
          </div>
          <div className="field-row">
            <FormField label="Label" htmlFor="brand-label" required><input id="brand-label" value={form.label} onChange={(event) => setForm({ ...form, label: event.target.value.toUpperCase() })} placeholder="BARRIER ATELIER" /></FormField>
            <FormField label="Tagline" htmlFor="brand-tagline" required><input id="brand-tagline" value={form.tagline} onChange={(event) => setForm({ ...form, tagline: event.target.value })}  placeholder="Architecture for the skin you live in."/></FormField>
          </div>
          <FormField label="Description" htmlFor="brand-description" required><textarea id="brand-description" rows={2} value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })}  placeholder="The founding house: creams and balms built around ceramides, cholesterol and plant lipids." /></FormField>
          <FormField label="Story" htmlFor="brand-story" hint="Blank line between paragraphs"><textarea id="brand-story" rows={5} value={form.story} onChange={(event) => setForm({ ...form, story: event.target.value })}  placeholder="Write the brand story. Separate paragraphs with a blank line." /></FormField>
          <div className="field-row">
            <FormField label="Image path" htmlFor="brand-image" required><input id="brand-image" value={form.image} onChange={(event) => setForm({ ...form, image: event.target.value })}  placeholder="/images/brands/glowvia-atelier.webp"/></FormField>
            <FormField label="Image alt" htmlFor="brand-image-alt" required><input id="brand-image-alt" value={form.imageAlt} onChange={(event) => setForm({ ...form, imageAlt: event.target.value })}  placeholder="Ivory ceramic cream jars on limestone"/></FormField>
          </div>
          <div className="field-row">
            <FormField label="Category slugs" htmlFor="brand-categories" hint="Comma separated"><input id="brand-categories" value={form.categories} onChange={(event) => setForm({ ...form, categories: event.target.value })}  placeholder="creams, serums"/></FormField>
            <FormField label="Signature ingredients" htmlFor="brand-ingredients" hint="Comma separated"><input id="brand-ingredients" value={form.ingredients} onChange={(event) => setForm({ ...form, ingredients: event.target.value })}  placeholder="Ceramide NP, Squalane, Panthenol"/></FormField>
          </div>
          <FormField label="Philosophy" htmlFor="brand-philosophy" required><input id="brand-philosophy" value={form.philosophy} onChange={(event) => setForm({ ...form, philosophy: event.target.value })}  placeholder="The best barrier care is the one you repeat twice a day."/></FormField>
          <FormField label="Featured product slugs" htmlFor="brand-featured" hint="Comma separated; used on brand detail"><input id="brand-featured" value={form.featured} onChange={(event) => setForm({ ...form, featured: event.target.value })}  placeholder="barrier-restore-ceramide-cream, cloud-veil-peptide-night-cream"/></FormField>
          {error && <p className="field__error" role="alert">{error}</p>}
          <div className="form-actions"><button type="button" className="btn btn--outline" onClick={() => setOpen(false)}>Cancel</button><button type="submit" className="btn btn--solid">{editing ? 'Save house' : 'Create house'}</button></div>
        </form>
      </Modal>

      <ConfirmDialog
        open={Boolean(deleteSlug)}
        onClose={() => setDeleteSlug(null)}
        onConfirm={() => { if (deleteSlug) { deleteBrand(deleteSlug); addToast({ tone: 'info', title: 'House deleted' }); } }}
        title="Delete this house?"
        description="Products keep their house slug, but brand pages and directory links for this house will no longer resolve. This is a demonstration change."
        confirmLabel="Delete house"
        destructive
      />
    </div>
  );
};
