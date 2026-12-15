import { useState } from 'react';
import { Edit3, Plus, Trash2 } from 'lucide-react';
import { useCatalogStore } from '../../stores/useCatalogStore';
import { useUIStore } from '../../stores/useUIStore';
import { usePageMeta } from '../../hooks/usePageMeta';
import { formatPrice } from '../../utils/format';
import { AdminCard, AdminChip, AdminPageHeader, AdminSearch, AdminTableEmpty, AdminToolbar } from '../../components/admin/AdminUI';
import { Modal, ConfirmDialog } from '../../components/ui/Overlay';
import { FormField } from '../../components/ui/FormBits';
import type { Coupon, Discount } from '../../types';

type CouponForm = {
  code: string;
  description: string;
  type: Coupon['type'];
  value: number;
  minimumSubtotal: number;
  expiresAt: string;
  usageLimit: number;
  active: boolean;
};

const emptyCoupon: CouponForm = {
  code: '',
  description: '',
  type: 'percent',
  value: 10,
  minimumSubtotal: 0,
  expiresAt: '2027-12-31',
  usageLimit: 100,
  active: true,
};

export const AdminCouponsPage = () => {
  usePageMeta({ title: 'Coupons | Glowvia Admin', description: 'Manage demonstration coupon codes.', noIndex: true, path: '/admin/coupons' });
  const coupons = useCatalogStore((state) => state.coupons);
  const createCoupon = useCatalogStore((state) => state.createCoupon);
  const updateCoupon = useCatalogStore((state) => state.updateCoupon);
  const deleteCoupon = useCatalogStore((state) => state.deleteCoupon);
  const addToast = useUIStore((state) => state.addToast);
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Coupon | null>(null);
  const [form, setForm] = useState<CouponForm>(emptyCoupon);
  const [error, setError] = useState('');
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const filtered = coupons.filter((coupon) => `${coupon.code} ${coupon.description}`.toLowerCase().includes(query.toLowerCase()));

  const startNew = () => { setEditing(null); setForm(emptyCoupon); setError(''); setOpen(true); };
  const startEdit = (coupon: Coupon) => {
    setEditing(coupon);
    setForm({ code: coupon.code, description: coupon.description, type: coupon.type, value: coupon.value, minimumSubtotal: coupon.minimumSubtotal, expiresAt: coupon.expiresAt, usageLimit: coupon.usageLimit, active: coupon.active });
    setError('');
    setOpen(true);
  };

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const code = form.code.trim().toUpperCase();
    if (!code || !form.description.trim()) { setError('Code and description are required.'); return; }
    if (!/^[A-Z0-9-]+$/.test(code)) { setError('Use letters, numbers and hyphens only for the code.'); return; }
    if (coupons.some((coupon) => coupon.code.toUpperCase() === code && coupon.id !== editing?.id)) { setError('That coupon code already exists.'); return; }
    if (form.type === 'percent' && (form.value < 1 || form.value > 90)) { setError('Percentage discounts must be between 1 and 90.'); return; }
    if (form.type === 'fixed' && form.value < 1) { setError('Fixed discounts must be greater than zero.'); return; }
    if (!form.expiresAt) { setError('Choose an expiry date.'); return; }
    if (editing) {
      updateCoupon(editing.id, { code, description: form.description.trim(), type: form.type, value: form.type === 'shipping' ? 0 : form.value, minimumSubtotal: form.minimumSubtotal, expiresAt: form.expiresAt, usageLimit: form.usageLimit, active: form.active });
      addToast({ tone: 'success', title: 'Coupon updated', description: code });
    } else {
      createCoupon({ code, description: form.description.trim(), type: form.type, value: form.type === 'shipping' ? 0 : form.value, minimumSubtotal: form.minimumSubtotal, expiresAt: form.expiresAt, usageLimit: form.usageLimit, active: form.active });
      addToast({ tone: 'success', title: 'Coupon created', description: code });
    }
    setOpen(false);
  };

  return (
    <div className="admin-page">
      <AdminPageHeader
        eyebrow="Promotions"
        title={<>Coupons <em>({coupons.length})</em></>}
        description="Create and manage demonstration discount codes. Coupons are validated in the cart and checkout; no payment provider is involved."
        actions={<button type="button" className="admin-btn admin-btn--primary" onClick={startNew}><Plus size={15} /> New coupon</button>}
      />
      <AdminCard>
        <AdminToolbar end={<AdminChip tone="sage">{coupons.filter((coupon) => coupon.active).length} active</AdminChip>}>
          <AdminSearch value={query} onChange={setQuery} placeholder="Search coupon code…" />
        </AdminToolbar>
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead><tr><th>Code</th><th>Discount</th><th>Minimum</th><th>Usage</th><th>Expires</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              {filtered.length === 0 && <AdminTableEmpty colSpan={7} title="No coupons" description="Create a coupon to test the cart and checkout flow." />}
              {filtered.map((coupon) => (
                <tr key={coupon.id}>
                  <td><strong><code>{coupon.code}</code></strong><span className="admin-table-sub">{coupon.description}</span></td>
                  <td>{coupon.type === 'percent' ? `${coupon.value}% off` : coupon.type === 'fixed' ? `${formatPrice(coupon.value)} off` : 'Free delivery'}</td>
                  <td>{coupon.minimumSubtotal === 0 ? 'None' : formatPrice(coupon.minimumSubtotal)}</td>
                  <td>{coupon.used} / {coupon.usageLimit}</td>
                  <td>{coupon.expiresAt}</td>
                  <td><button type="button" className="admin-status-toggle" onClick={() => { updateCoupon(coupon.id, { active: !coupon.active }); addToast({ tone: 'success', title: `Coupon ${coupon.active ? 'paused' : 'activated'}`, description: coupon.code }); }}><AdminChip tone={coupon.active ? 'sage' : 'neutral'}>{coupon.active ? 'Active' : 'Paused'}</AdminChip></button></td>
                  <td><div className="admin-row-actions"><button type="button" className="admin-icon-btn" onClick={() => startEdit(coupon)} aria-label={`Edit ${coupon.code}`}><Edit3 size={14} /></button><button type="button" className="admin-icon-btn is-danger" onClick={() => setDeleteId(coupon.id)} aria-label={`Delete ${coupon.code}`}><Trash2 size={14} /></button></div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </AdminCard>

      <Modal open={open} onClose={() => setOpen(false)} title={editing ? 'Edit coupon' : 'Create coupon'} eyebrow="Demonstration discount" size="md">
        <form onSubmit={submit} className="form-grid">
          <div className="field-row">
            <FormField label="Code" htmlFor="coupon-code" required><input id="coupon-code" value={form.code} onChange={(event) => setForm({ ...form, code: event.target.value.toUpperCase().replace(/[^A-Z0-9-]/g, '') })}  placeholder="GLOWVIA10"/></FormField>
            <FormField label="Type" htmlFor="coupon-type" required><select id="coupon-type" value={form.type} onChange={(event) => setForm({ ...form, type: event.target.value as Coupon['type'] })}><option value="percent">Percentage</option><option value="fixed">Fixed amount</option><option value="shipping">Free delivery</option></select></FormField>
          </div>
          <FormField label="Description" htmlFor="coupon-description" required><input id="coupon-description" value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} placeholder="10% off your order" /></FormField>
          <div className="field-row">
            <FormField label={form.type === 'percent' ? 'Percentage' : form.type === 'fixed' ? 'Amount (PKR)' : 'Value'} htmlFor="coupon-value" required hint={form.type === 'shipping' ? 'Ignored for free delivery' : undefined}><input id="coupon-value" type="number" min={0} value={form.value} disabled={form.type === 'shipping'} onChange={(event) => setForm({ ...form, value: Number(event.target.value) })}  placeholder="10"/></FormField>
            <FormField label="Minimum subtotal" htmlFor="coupon-min" required><input id="coupon-min" type="number" min={0} value={form.minimumSubtotal} onChange={(event) => setForm({ ...form, minimumSubtotal: Number(event.target.value) })}  placeholder="12000"/></FormField>
          </div>
          <div className="field-row">
            <FormField label="Expiry date" htmlFor="coupon-expiry" required><input id="coupon-expiry" type="date" value={form.expiresAt} onChange={(event) => setForm({ ...form, expiresAt: event.target.value })}  placeholder="2027-12-31"/></FormField>
            <FormField label="Usage limit" htmlFor="coupon-limit" required><input id="coupon-limit" type="number" min={1} value={form.usageLimit} onChange={(event) => setForm({ ...form, usageLimit: Number(event.target.value) })}  placeholder="500"/></FormField>
          </div>
          <label className="check-row"><input type="checkbox" checked={form.active} onChange={(event) => setForm({ ...form, active: event.target.checked })} /><span className="check-row__mark" aria-hidden="true" /><span>Active</span></label>
          {error && <p className="field__error" role="alert">{error}</p>}
          <div className="form-actions"><button type="button" className="btn btn--outline" onClick={() => setOpen(false)}>Cancel</button><button type="submit" className="btn btn--solid">{editing ? 'Save coupon' : 'Create coupon'}</button></div>
        </form>
      </Modal>

      <ConfirmDialog open={Boolean(deleteId)} onClose={() => setDeleteId(null)} onConfirm={() => { if (deleteId) { deleteCoupon(deleteId); addToast({ tone: 'info', title: 'Coupon deleted' }); } }} title="Delete this coupon?" description="The code will stop working in the cart and checkout. Existing demo orders keep their recorded discount." confirmLabel="Delete coupon" destructive />
    </div>
  );
};

type DiscountForm = {
  name: string;
  type: Discount['type'];
  target: string;
  percentage: number;
  active: boolean;
  startsAt: string;
  endsAt: string;
};

const emptyDiscount: DiscountForm = { name: '', type: 'category', target: 'creams', percentage: 10, active: true, startsAt: '2026-12-01', endsAt: '2026-12-31' };

export const AdminDiscountsPage = () => {
  usePageMeta({ title: 'Discounts | Glowvia Admin', description: 'Manage demonstration discount rules.', noIndex: true, path: '/admin/discounts' });
  const discounts = useCatalogStore((state) => state.discounts);
  const categories = useCatalogStore((state) => state.categories);
  const brands = useCatalogStore((state) => state.brands);
  const collections = useCatalogStore((state) => state.collections);
  const products = useCatalogStore((state) => state.products);
  const createDiscount = useCatalogStore((state) => state.createDiscount);
  const updateDiscount = useCatalogStore((state) => state.updateDiscount);
  const deleteDiscount = useCatalogStore((state) => state.deleteDiscount);
  const addToast = useUIStore((state) => state.addToast);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Discount | null>(null);
  const [form, setForm] = useState<DiscountForm>(emptyDiscount);
  const [error, setError] = useState('');
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const targets = form.type === 'category' ? categories.map((entry) => entry.slug) : form.type === 'brand' ? brands.map((entry) => entry.slug) : form.type === 'collection' ? collections.map((entry) => entry.slug) : products.map((entry) => entry.slug);

  const startNew = () => { setEditing(null); setForm(emptyDiscount); setError(''); setOpen(true); };
  const startEdit = (discount: Discount) => {
    setEditing(discount);
    setForm({ name: discount.name, type: discount.type, target: discount.target, percentage: discount.percentage, active: discount.active, startsAt: discount.startsAt, endsAt: discount.endsAt });
    setError('');
    setOpen(true);
  };

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!form.name.trim() || !form.target) { setError('Name and target are required.'); return; }
    if (form.percentage < 1 || form.percentage > 90) { setError('Percentage must be between 1 and 90.'); return; }
    if (form.endsAt < form.startsAt) { setError('The end date must be after the start date.'); return; }
    if (editing) { updateDiscount(editing.id, form); addToast({ tone: 'success', title: 'Discount updated', description: form.name }); }
    else { createDiscount(form); addToast({ tone: 'success', title: 'Discount created', description: form.name }); }
    setOpen(false);
  };

  return (
    <div className="admin-page">
      <AdminPageHeader eyebrow="Promotions" title={<>Discounts <em>({discounts.length})</em></>} description="Schedule demonstration discount rules. These are management records and do not automatically recalculate prices on the storefront." actions={<button type="button" className="admin-btn admin-btn--primary" onClick={startNew}><Plus size={15} /> New discount</button>} />
      <AdminCard>
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead><tr><th>Name</th><th>Scope</th><th>Target</th><th>Discount</th><th>Dates</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              {discounts.length === 0 && <AdminTableEmpty colSpan={7} title="No discounts" description="Create a discount rule for the demo calendar." />}
              {discounts.map((discount) => (
                <tr key={discount.id}>
                  <td><strong>{discount.name}</strong></td>
                  <td><AdminChip>{discount.type}</AdminChip></td>
                  <td><code>{discount.target}</code></td>
                  <td>{discount.percentage}%</td>
                  <td>{discount.startsAt} → {discount.endsAt}</td>
                  <td><button type="button" className="admin-status-toggle" onClick={() => { updateDiscount(discount.id, { active: !discount.active }); addToast({ tone: 'success', title: `Discount ${discount.active ? 'paused' : 'activated'}` }); }}><AdminChip tone={discount.active ? 'sage' : 'neutral'}>{discount.active ? 'Active' : 'Paused'}</AdminChip></button></td>
                  <td><div className="admin-row-actions"><button type="button" className="admin-icon-btn" onClick={() => startEdit(discount)} aria-label={`Edit ${discount.name}`}><Edit3 size={14} /></button><button type="button" className="admin-icon-btn is-danger" onClick={() => setDeleteId(discount.id)} aria-label={`Delete ${discount.name}`}><Trash2 size={14} /></button></div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </AdminCard>

      <Modal open={open} onClose={() => setOpen(false)} title={editing ? 'Edit discount' : 'Create discount'} eyebrow="Promotion rule" size="md">
        <form onSubmit={submit} className="form-grid">
          <FormField label="Name" htmlFor="discount-name" required><input id="discount-name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })}  placeholder="The New Edit launch"/></FormField>
          <div className="field-row">
            <FormField label="Scope" htmlFor="discount-type" required><select id="discount-type" value={form.type} onChange={(event) => setForm({ ...form, type: event.target.value as Discount['type'], target: '' })}><option value="category">Category</option><option value="brand">Brand</option><option value="collection">Collection</option><option value="product">Product</option></select></FormField>
            <FormField label="Target" htmlFor="discount-target" required><select id="discount-target" value={form.target} onChange={(event) => setForm({ ...form, target: event.target.value })}><option value="">Choose a target</option>{targets.map((target) => <option key={target} value={target}>{target}</option>)}</select></FormField>
          </div>
          <FormField label="Percentage off" htmlFor="discount-percent" required><input id="discount-percent" type="number" min={1} max={90} value={form.percentage} onChange={(event) => setForm({ ...form, percentage: Number(event.target.value) })}  placeholder="10"/></FormField>
          <div className="field-row">
            <FormField label="Starts" htmlFor="discount-start" required><input id="discount-start" type="date" value={form.startsAt} onChange={(event) => setForm({ ...form, startsAt: event.target.value })}  placeholder="2026-12-01"/></FormField>
            <FormField label="Ends" htmlFor="discount-end" required><input id="discount-end" type="date" value={form.endsAt} onChange={(event) => setForm({ ...form, endsAt: event.target.value })}  placeholder="2026-12-31"/></FormField>
          </div>
          <label className="check-row"><input type="checkbox" checked={form.active} onChange={(event) => setForm({ ...form, active: event.target.checked })} /><span className="check-row__mark" aria-hidden="true" /><span>Active</span></label>
          {error && <p className="field__error" role="alert">{error}</p>}
          <div className="form-actions"><button type="button" className="btn btn--outline" onClick={() => setOpen(false)}>Cancel</button><button type="submit" className="btn btn--solid">{editing ? 'Save discount' : 'Create discount'}</button></div>
        </form>
      </Modal>

      <ConfirmDialog open={Boolean(deleteId)} onClose={() => setDeleteId(null)} onConfirm={() => { if (deleteId) { deleteDiscount(deleteId); addToast({ tone: 'info', title: 'Discount deleted' }); } }} title="Delete this discount?" description="This removes the demonstration discount record. No storefront prices recalculate automatically." confirmLabel="Delete discount" destructive />
    </div>
  );
};
