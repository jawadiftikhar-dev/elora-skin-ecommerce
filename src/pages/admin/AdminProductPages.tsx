import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, Edit3, Eye, Plus, Power, Trash2 } from 'lucide-react';
import { useCatalogStore } from '../../stores/useCatalogStore';
import { useAccountStore } from '../../stores/useAccountStore';
import { useUIStore } from '../../stores/useUIStore';
import { usePageMeta } from '../../hooks/usePageMeta';
import { formatPrice } from '../../utils/format';
import { AdminCard, AdminChip, AdminEmpty, AdminPageHeader, AdminPagination, AdminSearch, AdminTableEmpty, AdminToolbar } from '../../components/admin/AdminUI';
import { SmartImage } from '../../components/ui/SmartImage';
import { ConfirmDialog } from '../../components/ui/Overlay';
import type { ProductStatus } from '../../types';

const PAGE_SIZE = 10;

export const AdminProductsPage = () => {
  usePageMeta({ title: 'Products | Glowvia Admin', description: 'Manage the Glowvia demonstration catalogue.', noIndex: true, path: '/admin/products' });
  const products = useCatalogStore((state) => state.products);
  const categories = useCatalogStore((state) => state.categories);
  const brands = useCatalogStore((state) => state.brands);
  const setProductStatus = useCatalogStore((state) => state.setProductStatus);
  const deleteProduct = useCatalogStore((state) => state.deleteProduct);
  const orders = useAccountStore((state) => state.orders);
  const addToast = useUIStore((state) => state.addToast);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [brand, setBrand] = useState('all');
  const [status, setStatusFilter] = useState('all');
  const [page, setPage] = useState(1);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return products.filter((product) => {
      if (category !== 'all' && product.category !== category) return false;
      if (brand !== 'all' && product.brandSlug !== brand) return false;
      if (status !== 'all' && product.status !== status) return false;
      const haystack = `${product.name} ${product.sku} ${product.subtitle}`.toLowerCase();
      return haystack.includes(query.toLowerCase());
    });
  }, [products, category, brand, status, query]);
  const pages = Math.ceil(filtered.length / PAGE_SIZE) || 1;
  const pageProducts = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const target = products.find((product) => product.id === deleteId);
  const soldIds = new Set(orders.flatMap((order) => order.items.map((item) => item.productId)));

  return (
    <div className="admin-page">
      <AdminPageHeader
        eyebrow="Catalogue management"
        title={<>Products <em>({products.length})</em></>}
        description="Create, edit, publish and price every formula in the demonstration catalogue. Changes update the storefront immediately through shared local state."
        actions={<Link to="/admin/products/create" className="admin-btn admin-btn--primary"><Plus size={15} /> New product</Link>}
      />

      <div className="admin-stats admin-stats--compact">
        <div className="admin-mini-stat"><span>Published</span><strong>{products.filter((product) => product.status === 'published').length}</strong></div>
        <div className="admin-mini-stat"><span>Draft</span><strong>{products.filter((product) => product.status === 'draft').length}</strong></div>
        <div className="admin-mini-stat"><span>Low stock</span><strong>{products.filter((product) => product.inventory <= 15).length}</strong></div>
        <div className="admin-mini-stat"><span>On sale</span><strong>{products.filter((product) => product.compareAtPrice).length}</strong></div>
        <div className="admin-mini-stat"><span>Out of stock</span><strong>{products.filter((product) => product.inventory <= 0).length}</strong></div>
      </div>

      <AdminCard>
        <AdminToolbar
          end={<><AdminChip>{filtered.length} results</AdminChip><AdminChip tone="sage">Local state</AdminChip></>}
        >
          <AdminSearch value={query} onChange={(value) => { setQuery(value); setPage(1); }} placeholder="Search name, SKU or subtitle…" />
          <select className="admin-select" value={category} onChange={(event) => { setCategory(event.target.value); setPage(1); }} aria-label="Filter by category">
            <option value="all">All categories</option>
            {categories.map((entry) => <option key={entry.slug} value={entry.slug}>{entry.name}</option>)}
          </select>
          <select className="admin-select" value={brand} onChange={(event) => { setBrand(event.target.value); setPage(1); }} aria-label="Filter by brand">
            <option value="all">All houses</option>
            {brands.map((entry) => <option key={entry.slug} value={entry.slug}>{entry.name}</option>)}
          </select>
          <select className="admin-select" value={status} onChange={(event) => { setStatusFilter(event.target.value); setPage(1); }} aria-label="Filter by status">
            <option value="all">All statuses</option>
            <option value="published">Published</option>
            <option value="draft">Draft</option>
            <option value="archived">Archived</option>
          </select>
        </AdminToolbar>

        <div className="admin-table-wrap">
          <table className="admin-table admin-table--products">
            <thead>
              <tr><th>Product</th><th>Category</th><th>House</th><th>Price</th><th>Stock</th><th>Status</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {pageProducts.length === 0 && <AdminTableEmpty colSpan={7} title="No products match." description="Clear the filters or create a new formula." />}
              {pageProducts.map((product) => (
                <tr key={product.id}>
                  <td>
                    <div className="admin-product-cell">
                      <SmartImage src={product.gallery[0]?.src ?? ''} alt="" aspect="1 / 1" />
                      <div>
                        <Link to={`/admin/products/${product.id}/edit`} className="admin-link">{product.name}</Link>
                        <span>{product.sku} · {product.size}</span>
                        <div className="admin-inline-flags">
                          {product.featured && <AdminChip tone="gold">Featured</AdminChip>}
                          {product.bestseller && <AdminChip tone="sage">Bestseller</AdminChip>}
                          {product.newArrival && <AdminChip tone="blush">New</AdminChip>}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td>{categories.find((entry) => entry.slug === product.category)?.name ?? product.category}</td>
                  <td>{brands.find((entry) => entry.slug === product.brandSlug)?.name ?? product.brandSlug}</td>
                  <td>
                    <strong>{formatPrice(product.price)}</strong>
                    {product.compareAtPrice && <span className="admin-table-sub">was {formatPrice(product.compareAtPrice)}</span>}
                  </td>
                  <td><span className={`admin-stock ${product.inventory <= 10 ? 'is-critical' : product.inventory <= 15 ? 'is-low' : ''}`}>{product.inventory}</span></td>
                  <td><AdminChip tone={product.status === 'published' ? 'sage' : product.status === 'draft' ? 'gold' : 'neutral'}>{product.status}</AdminChip></td>
                  <td>
                    <div className="admin-row-actions">
                      <Link to={`/product/${product.slug}`} className="admin-icon-btn" aria-label={`View ${product.name}`} title="View storefront"><Eye size={14} /></Link>
                      <Link to={`/admin/products/${product.id}/edit`} className="admin-icon-btn" aria-label={`Edit ${product.name}`} title="Edit"><Edit3 size={14} /></Link>
                      <button
                        type="button"
                        className="admin-icon-btn"
                        title={product.status === 'published' ? 'Move to draft' : 'Publish product'}
                        aria-label={product.status === 'published' ? `Unpublish ${product.name}` : `Publish ${product.name}`}
                        onClick={() => {
                          const next: ProductStatus = product.status === 'published' ? 'draft' : 'published';
                          setProductStatus(product.id, next);
                          addToast({ tone: 'success', title: `Product ${next}`, description: product.name });
                        }}
                      >
                        <Power size={14} />
                      </button>
                      <button type="button" className="admin-icon-btn is-danger" onClick={() => setDeleteId(product.id)} aria-label={`Delete ${product.name}`} title={soldIds.has(product.id) ? 'Sold in demo orders — deleting affects order references in storefront only' : 'Delete'}>
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <AdminPagination page={page} pages={pages} total={filtered.length} onChange={setPage} />
      </AdminCard>

      <ConfirmDialog
        open={Boolean(deleteId)}
        onClose={() => setDeleteId(null)}
        onConfirm={() => {
          if (deleteId) {
            deleteProduct(deleteId);
            addToast({ tone: 'info', title: 'Product deleted', description: target?.name });
          }
        }}
        title="Delete this product?"
        description={`${target?.name ?? 'This product'} will be removed from the demo catalogue. Existing demo orders keep their stored item snapshots. ${soldIds.has(deleteId ?? '') ? 'This product appears in demo orders; the storefront link will no longer resolve.' : ''}`}
        confirmLabel="Delete product"
        destructive
      />
    </div>
  );
};

/* ---------------------------------------------------------------- product form */
import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Save, X } from 'lucide-react';
import { FormField, CheckboxField } from '../../components/ui/FormBits';
import type { Product } from '../../types';

const productFormSchema = z.object({
  name: z.string().trim().min(4, 'Enter a meaningful product name.').max(90, 'Keep names under 90 characters.'),
  subtitle: z.string().trim().min(10, 'Add a descriptive subtitle.').max(140, 'Keep subtitles under 140 characters.'),
  category: z.string().min(1, 'Choose a category.'),
  brandSlug: z.string().min(1, 'Choose a house.'),
  price: z.number().min(100, 'Price must be at least Rs. 100.').max(500_000, 'That price looks too high.'),
  compareAtPrice: z.number().min(0).optional(),
  sku: z.string().trim().min(3, 'Enter a SKU.').regex(/^[A-Za-z0-9-]+$/, 'Use letters, numbers and hyphens only.'),
  inventory: z.number().int().min(0, 'Stock cannot be negative.').max(100_000),
  size: z.string().trim().min(1, 'Enter the size or volume.'),
  descriptionText: z.string().trim().min(60, 'Write at least 60 characters of real description.').max(3000),
  benefitsText: z.string().trim().min(10, 'List at least one key benefit.'),
  ingredientsText: z.string().trim().min(5, 'List key ingredients or notes.'),
  howToUse: z.string().trim().min(20, 'Add directions for use.'),
  texture: z.string().trim().min(2, 'Describe the texture.'),
  skinTypes: z.array(z.string()).min(1, 'Choose at least one skin type.'),
  image1: z.string().trim().min(1, 'Choose or paste a packshot path.'),
  image2: z.string().trim().optional(),
  featured: z.boolean(),
  bestseller: z.boolean(),
  newArrival: z.boolean(),
  status: z.enum(['published', 'draft', 'archived']),
  seoTitle: z.string().trim().min(10, 'Enter an SEO title.').max(70, 'Keep SEO titles under 70 characters.'),
  seoDescription: z.string().trim().min(50, 'Write a useful meta description of at least 50 characters.').max(180, 'Keep meta descriptions under 180 characters.'),
});
type ProductFormValues = z.infer<typeof productFormSchema>;

const skinOptions = ['all', 'dry', 'oily', 'combination', 'sensitive', 'normal'];

export const AdminProductFormPage = () => {
  const { id = '' } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const products = useCatalogStore((state) => state.products);
  const categories = useCatalogStore((state) => state.categories);
  const brands = useCatalogStore((state) => state.brands);
  const createProduct = useCatalogStore((state) => state.createProduct);
  const updateProduct = useCatalogStore((state) => state.updateProduct);
  const addToast = useUIStore((state) => state.addToast);
  const product = products.find((entry) => entry.id === id);
  usePageMeta({ title: isEdit ? 'Edit Product | Glowvia Admin' : 'Create Product | Glowvia Admin', description: 'Demonstration product editor.', noIndex: true, path: isEdit ? `/admin/products/${id}/edit` : '/admin/products/create' });

  const existingImages = products.flatMap((entry) => entry.gallery.map((image) => image.src));

  const defaults: ProductFormValues = product
    ? {
        name: product.name,
        subtitle: product.subtitle,
        category: product.category,
        brandSlug: product.brandSlug,
        price: product.price,
        compareAtPrice: product.compareAtPrice,
        sku: product.sku,
        inventory: product.inventory,
        size: product.size,
        descriptionText: product.description.join('\n\n'),
        benefitsText: product.benefits.join('\n'),
        ingredientsText: product.ingredients.join(', '),
        howToUse: product.howToUse,
        texture: product.texture,
        skinTypes: product.skinTypes,
        image1: product.gallery[0]?.src ?? '',
        image2: product.gallery[1]?.src ?? '',
        featured: product.featured,
        bestseller: product.bestseller,
        newArrival: product.newArrival,
        status: product.status,
        seoTitle: product.seo.title,
        seoDescription: product.seo.description,
      }
    : {
        name: '',
        subtitle: '',
        category: categories[0]?.slug ?? 'creams',
        brandSlug: brands[0]?.slug ?? 'glowvia-atelier',
        price: 0,
        compareAtPrice: undefined,
        sku: '',
        inventory: 0,
        size: '50 ml',
        descriptionText: '',
        benefitsText: '',
        ingredientsText: '',
        howToUse: '',
        texture: '',
        skinTypes: ['all'],
        image1: existingImages[0] ?? '',
        image2: '',
        featured: false,
        bestseller: false,
        newArrival: true,
        status: 'draft',
        seoTitle: '',
        seoDescription: '',
      };

  const { register, handleSubmit, watch, reset, formState: { errors, isSubmitting } } = useForm<ProductFormValues>({
    resolver: zodResolver(productFormSchema),
    defaultValues: defaults,
  });

  useEffect(() => {
    reset(defaults);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const image1 = watch('image1');
  const name = watch('name');
  const price = watch('price');
  const status = watch('status');

  const submit = handleSubmit((values) => {
    const input = {
      name: values.name,
      subtitle: values.subtitle,
      category: values.category,
      brandSlug: values.brandSlug,
      price: values.price,
      compareAtPrice: values.compareAtPrice,
      sku: values.sku,
      inventory: values.inventory,
      size: values.size,
      description: values.descriptionText.split(/\n\s*\n/).filter(Boolean),
      benefits: values.benefitsText.split(/\n/).map((entry) => entry.replace(/^[-•]\s*/, '').trim()).filter(Boolean),
      ingredients: values.ingredientsText.split(/[,\n]/).map((entry) => entry.trim()).filter(Boolean),
      howToUse: values.howToUse,
      texture: values.texture,
      skinTypes: values.skinTypes as Product['skinTypes'],
      image1: values.image1,
      image2: values.image2,
      featured: values.featured,
      bestseller: values.bestseller,
      newArrival: values.newArrival,
      status: values.status,
      seoTitle: values.seoTitle,
      seoDescription: values.seoDescription,
    };
    if (isEdit && product) {
      updateProduct(product.id, {
        ...input,
        gallery: [
          { src: values.image1, alt: `${values.name} — studio packshot`, label: 'Packshot' },
          { src: values.image2 || values.image1, alt: `${values.name} — detail view`, label: 'Detail' },
        ],
        seo: { title: values.seoTitle, description: values.seoDescription },
        skinTypes: values.skinTypes as Product['skinTypes'],
      });
      addToast({ tone: 'success', title: 'Product updated', description: values.name });
    } else {
      const created = createProduct(input);
      addToast({ tone: 'success', title: 'Product created', description: `${created.name} · ${created.slug}` });
    }
    navigate('/admin/products');
  });

  if (isEdit && !product) {
    return (
      <div className="admin-page">
        <AdminEmpty title="Product not found" description="This demonstration product may have been deleted." action={<Link to="/admin/products" className="admin-btn">Back to products</Link>} />
      </div>
    );
  }

  return (
    <div className="admin-page">
      <AdminPageHeader
        eyebrow={isEdit ? 'Edit formula' : 'New formula'}
        title={isEdit ? <>Edit <em>{product?.name.split(' ').slice(0, 3).join(' ')}…</em></> : <>Create a <em>product.</em></>}
        description="Fields are validated. Images use generated asset paths; in production, connect upload storage rather than storing image data in localStorage."
        actions={<Link to="/admin/products" className="admin-btn"><X size={15} /> Cancel</Link>}
      />
      <form onSubmit={submit} className="admin-form-layout" noValidate>
        <div className="admin-form-main">
          <AdminCard title="Product basics" subtitle="The name, subtitle and commercial position">
            <div className="admin-form-grid">
              <FormField label="Product name" htmlFor="product-name" required error={errors.name?.message}><input id="product-name" {...register('name')} placeholder="Barrier Restore Ceramide Moisturizing Cream" /></FormField>
              <FormField label="Subtitle" htmlFor="product-subtitle" required error={errors.subtitle?.message}><input id="product-subtitle" {...register('subtitle')} placeholder="A cushioning ceramide cream for dry or reactive skin" /></FormField>
              <div className="admin-form-row">
                <FormField label="Category" htmlFor="product-category" required error={errors.category?.message}>
                  <select id="product-category" {...register('category')}>{categories.map((entry) => <option key={entry.slug} value={entry.slug}>{entry.name}</option>)}</select>
                </FormField>
                <FormField label="House" htmlFor="product-brand" required error={errors.brandSlug?.message}>
                  <select id="product-brand" {...register('brandSlug')}>{brands.map((entry) => <option key={entry.slug} value={entry.slug}>{entry.name}</option>)}</select>
                </FormField>
                <FormField label="Status" htmlFor="product-status" required error={errors.status?.message}>
                  <select id="product-status" {...register('status')}><option value="published">Published</option><option value="draft">Draft</option><option value="archived">Archived</option></select>
                </FormField>
              </div>
              <FormField label="Short description / subtitle detail" htmlFor="product-description" required error={errors.descriptionText?.message} hint="Separate paragraphs with a blank line.">
                <textarea id="product-description" rows={7} {...register('descriptionText')} placeholder="Write two specific paragraphs about what the product is, how it feels and how it fits into a routine." />
              </FormField>
            </div>
          </AdminCard>

          <AdminCard title="Price, size and inventory" subtitle="All monetary values in PKR">
            <div className="admin-form-grid">
              <div className="admin-form-row">
                <FormField label="Price (PKR)" htmlFor="product-price" required error={errors.price?.message}><input id="product-price" type="number" min={0} step={100} {...register('price', { valueAsNumber: true })}  placeholder="6200"/></FormField>
                <FormField label="Compare-at price" htmlFor="product-compare" optional error={errors.compareAtPrice?.message} hint="For sale display"><input id="product-compare" type="number" min={0} step={100} {...register('compareAtPrice', { setValueAs: (value) => value === '' || value === null ? undefined : Number(value) })}  placeholder="6800"/></FormField>
                <FormField label="Inventory" htmlFor="product-inventory" required error={errors.inventory?.message}><input id="product-inventory" type="number" min={0} step={1} {...register('inventory', { valueAsNumber: true })}  placeholder="50"/></FormField>
              </div>
              <div className="admin-form-row">
                <FormField label="Size / volume" htmlFor="product-size" required error={errors.size?.message}><input id="product-size" {...register('size')} placeholder="50 ml" /></FormField>
                <FormField label="SKU" htmlFor="product-sku" required error={errors.sku?.message}><input id="product-sku" {...register('sku')} placeholder="GLV-CR-101" /></FormField>
                <FormField label="Texture / form" htmlFor="product-texture" required error={errors.texture?.message}><input id="product-texture" {...register('texture')} placeholder="Rich cream, satin finish" /></FormField>
              </div>
              <div>
                <span className="field__label">Skin-type suitability</span>
                <div className="admin-check-grid">
                  {skinOptions.map((type) => (
                    <label className="check-row" key={type}>
                      <input type="checkbox" value={type} {...register('skinTypes')} />
                      <span className="check-row__mark" aria-hidden="true" />
                      <span style={{ textTransform: 'capitalize' }}>{type === 'all' ? 'All skin types' : type}</span>
                    </label>
                  ))}
                </div>
                {errors.skinTypes && <p className="field__error" role="alert">{errors.skinTypes.message}</p>}
              </div>
            </div>
          </AdminCard>

          <AdminCard title="Content, ingredients and use" subtitle="Proposed catalogue content requiring approval">
            <div className="admin-form-grid">
              <FormField label="Key benefits" htmlFor="product-benefits" required error={errors.benefitsText?.message} hint="One per line"><textarea id="product-benefits" rows={4} {...register('benefitsText')} placeholder={'Supports a comfortable barrier\nLayers without pilling'} /></FormField>
              <FormField label="Key ingredients" htmlFor="product-ingredients" required error={errors.ingredientsText?.message} hint="Comma or line separated"><textarea id="product-ingredients" rows={3} {...register('ingredientsText')} placeholder="Aqua, Glycerin, Squalane, Ceramide NP…" /></FormField>
              <FormField label="How to use" htmlFor="product-how-to-use" required error={errors.howToUse?.message}><textarea id="product-how-to-use" rows={3} {...register('howToUse')} placeholder="Apply two to three drops to clean skin. Follow with moisturiser and SPF in the morning." /></FormField>
            </div>
          </AdminCard>

          <AdminCard title="Images" subtitle="Use generated asset paths or a valid URL">
            <div className="admin-form-grid">
              <FormField label="Primary packshot" htmlFor="product-image1" required error={errors.image1?.message}>
                <input id="product-image1" list="generated-product-images" {...register('image1')}  placeholder="/images/products/barrier-restore-ceramide-cream-01.webp"/>
                <datalist id="generated-product-images">{Array.from(new Set(existingImages)).map((src) => <option key={src} value={src} />)}</datalist>
              </FormField>
              <FormField label="Gallery detail image" htmlFor="product-image2" optional error={errors.image2?.message}>
                <input id="product-image2" list="generated-product-images-2" {...register('image2')}  placeholder="/images/products/barrier-restore-ceramide-cream-02.webp"/>
                <datalist id="generated-product-images-2">{Array.from(new Set(existingImages)).map((src) => <option key={src} value={src} />)}</datalist>
              </FormField>
              <p className="admin-note">In this demo, image paths are stored as strings. A production CMS should use object storage, image optimisation and explicit alt text fields.</p>
            </div>
          </AdminCard>

          <AdminCard title="Search metadata" subtitle="Unique page title and description">
            <div className="admin-form-grid">
              <FormField label="SEO title" htmlFor="product-seo-title" required error={errors.seoTitle?.message} hint={`${watch('seoTitle')?.length ?? 0}/70`}><input id="product-seo-title" {...register('seoTitle')}  placeholder="Product Name | Glowvia Skin"/></FormField>
              <FormField label="Meta description" htmlFor="product-seo-description" required error={errors.seoDescription?.message} hint={`${watch('seoDescription')?.length ?? 0}/180`}><textarea id="product-seo-description" rows={3} {...register('seoDescription')} placeholder="A specific description of the product, its intended use and what makes it useful in a routine." /></FormField>
            </div>
          </AdminCard>
        </div>

        <aside className="admin-form-aside">
          <AdminCard title="Preview" subtitle="How the primary image and price will read">
            {image1 ? <SmartImage src={image1} alt="Product preview" aspect="4 / 5" /> : <div className="admin-image-placeholder">Choose an image path</div>}
            <div className="admin-form-preview">
              <span>{categories.find((entry) => entry.slug === watch('category'))?.name} · {brands.find((entry) => entry.slug === watch('brandSlug'))?.name}</span>
              <h3>{name || 'Untitled product'}</h3>
              <strong>{formatPrice(Number(price) || 0)}</strong>
              <p>{status === 'published' ? 'Published — visible on the storefront' : status === 'draft' ? 'Draft — hidden from the storefront' : 'Archived — hidden from the storefront'}</p>
            </div>
            <div className="admin-form-flags">
              <CheckboxField label="Featured" checked={watch('featured')} onChange={() => {}} disabled />
              <CheckboxField label="Bestseller" checked={watch('bestseller')} onChange={() => {}} disabled />
              <CheckboxField label="New arrival" checked={watch('newArrival')} onChange={() => {}} disabled />
            </div>
            <p className="admin-note" style={{ marginTop: '0.8rem' }}>Set these flags below. The preview is read-only.</p>
            <div className="admin-form-grid" style={{ marginTop: '0.8rem' }}>
              <label className="check-row"><input type="checkbox" {...register('featured')} /><span className="check-row__mark" aria-hidden="true" /><span>Featured product</span></label>
              <label className="check-row"><input type="checkbox" {...register('bestseller')} /><span className="check-row__mark" aria-hidden="true" /><span>Bestseller</span></label>
              <label className="check-row"><input type="checkbox" {...register('newArrival')} /><span className="check-row__mark" aria-hidden="true" /><span>New arrival</span></label>
            </div>
          </AdminCard>
          <AdminCard title="Publish">
            <p className="admin-note">Validation checks all required fields. Saving writes to the demonstration catalogue in localStorage.</p>
            <button type="submit" className="admin-btn admin-btn--primary admin-btn--full" disabled={isSubmitting}><Save size={15} /> {isSubmitting ? 'Saving…' : isEdit ? 'Save product' : 'Create product'}</button>
            <Link to="/admin/products" className="admin-btn admin-btn--full" style={{ marginTop: '0.5rem' }}>Cancel</Link>
            <p className="admin-note" style={{ marginTop: '0.8rem' }}><AlertTriangle size={13} /> Ingredient and claim content requires brand, formulation and regulatory approval before publication.</p>
          </AdminCard>
        </aside>
      </form>
    </div>
  );
};
