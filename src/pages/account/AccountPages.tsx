import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  ArrowRight,
  CheckCircle2,
  Download,
  LifeBuoy,
  Lock,
  MapPin,
  Package,
  Plus,
  RefreshCw,
  RotateCcw,
  ShieldCheck,
  Star,
  Wallet,
} from 'lucide-react';
import { useAccountStore } from '../../stores/useAccountStore';
import { useCatalogStore } from '../../stores/useCatalogStore';
import { useShopStore } from '../../stores/useShopStore';
import { useUIStore } from '../../stores/useUIStore';
import { usePageMeta } from '../../hooks/usePageMeta';
import { CITIES } from '../../config/site';
import { formatDate, formatPrice, isValidPakistaniPhone } from '../../utils/format';
import { FormField, Toggle } from '../../components/ui/FormBits';
import { Badge } from '../../components/ui/ProductBits';
import { EmptyState } from '../../components/ui/Editorial';
import { Modal, ConfirmDialog } from '../../components/ui/Overlay';
import { SmartImage } from '../../components/ui/SmartImage';
import { OrderTracker } from '../../components/orders/OrderTracker';

/* ----------------------------------------------------------------- addresses */
const addressSchema = z.object({
  label: z.string().trim().min(1, 'Name this address, e.g. Home or Office.'),
  fullName: z.string().trim().min(2, 'Enter the recipient name.'),
  phone: z.string().trim().min(1, 'Enter a phone number.').refine((value) => isValidPakistaniPhone(value), 'Enter a valid Pakistani mobile number.'),
  city: z.string().min(1, 'Choose a city.'),
  area: z.string().trim().min(1, 'Enter the area.'),
  street: z.string().trim().min(3, 'Enter the street address.'),
  building: z.string().trim().optional(),
  postalCode: z.string().trim().regex(/^\d{0,6}$/, 'Use up to six digits.').optional(),
  instructions: z.string().trim().max(300, 'Keep instructions under 300 characters.').optional(),
  isDefault: z.boolean(),
});
type AddressValues = z.infer<typeof addressSchema>;

export const AddressesPage = () => {
  usePageMeta({ title: 'Addresses | Glowvia Skin', description: 'Manage demonstration delivery addresses.', noIndex: true, path: '/account/addresses' });
  const session = useAccountStore((state) => state.session)!;
  const addresses = useAccountStore((state) => state.addresses);
  const addAddress = useAccountStore((state) => state.addAddress);
  const updateAddress = useAccountStore((state) => state.updateAddress);
  const deleteAddress = useAccountStore((state) => state.deleteAddress);
  const setDefault = useAccountStore((state) => state.setDefaultAddress);
  const addToast = useUIStore((state) => state.addToast);
  const myAddresses = addresses.filter((address) => address.customerId === session.customerId);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const editing = myAddresses.find((address) => address.id === editingId);
  const { register, handleSubmit, reset, watch, formState: { errors } } = useForm<AddressValues>({
    resolver: zodResolver(addressSchema),
    defaultValues: { label: 'Home', fullName: session.name, phone: '', city: 'Islamabad', area: '', street: '', building: '', postalCode: '', instructions: '', isDefault: myAddresses.length === 0 },
  });
  const city = watch('city');
  const areas = CITIES.find((entry) => entry.name === city)?.areas ?? [];

  const openNew = () => {
    setEditingId(null);
    reset({ label: 'Home', fullName: session.name, phone: '', city: 'Islamabad', area: '', street: '', building: '', postalCode: '', instructions: '', isDefault: myAddresses.length === 0 });
    setModalOpen(true);
  };

  const openEdit = (id: string) => {
    const address = myAddresses.find((entry) => entry.id === id);
    if (!address) return;
    setEditingId(id);
    reset({ label: address.label, fullName: address.fullName, phone: address.phone, city: address.city, area: address.area, street: address.street, building: address.building ?? '', postalCode: address.postalCode ?? '', instructions: address.instructions ?? '', isDefault: address.isDefault });
    setModalOpen(true);
  };

  const submit = handleSubmit((values) => {
    if (editing) {
      updateAddress(editing.id, values);
      addToast({ tone: 'success', title: 'Address updated' });
    } else {
      addAddress(values);
      addToast({ tone: 'success', title: 'Address added' });
    }
    setModalOpen(false);
  });

  return (
    <div className="account-page">
      <header className="account-page-head">
        <div>
          <p className="eyebrow">Delivery book</p>
          <h1>Your <em>addresses.</em></h1>
          <p>Add or edit addresses saved in this browser. Checkout can use a saved address or a new one.</p>
        </div>
        <button type="button" className="btn btn--solid" onClick={openNew}><Plus size={15} /> Add address</button>
      </header>

      {myAddresses.length === 0 ? (
        <EmptyState icon={<MapPin size={26} />} title="No addresses saved." description="Add a home or office address to speed up demonstration checkout.">
          <button type="button" className="btn btn--solid" onClick={openNew}>Add an address</button>
        </EmptyState>
      ) : (
        <div className="address-grid">
          {myAddresses.map((address) => (
            <article className="address-card" key={address.id}>
              <div className="address-card__head">
                <h2>{address.label}</h2>
                {address.isDefault && <Badge tone="sage">Default</Badge>}
              </div>
              <p>
                <strong>{address.fullName}</strong><br />
                {address.building ? `${address.building}, ` : ''}{address.street}<br />
                {address.area}, {address.city} {address.postalCode}<br />
                {address.phone}
              </p>
              {address.instructions && <p className="address-card__instructions">“{address.instructions}”</p>}
              <div className="address-card__actions">
                <button type="button" className="text-link" onClick={() => openEdit(address.id)}>Edit</button>
                {!address.isDefault && <button type="button" className="text-link" onClick={() => { setDefault(address.id); addToast({ tone: 'success', title: 'Default address updated' }); }}>Set default</button>}
                <button type="button" className="text-link" onClick={() => setDeleteId(address.id)}>Delete</button>
              </div>
            </article>
          ))}
        </div>
      )}

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit address' : 'Add a delivery address'} eyebrow="Demo address book" size="md">
        <form onSubmit={submit} className="form-grid">
          <div className="field-row">
            <FormField label="Label" htmlFor="address-label" required error={errors.label?.message}><input id="address-label" placeholder="Home, Office, Studio…" {...register('label')} /></FormField>
            <FormField label="Full name" htmlFor="address-name" required error={errors.fullName?.message}><input id="address-name" autoComplete="name" {...register('fullName')}  placeholder="Ayesha Khan"/></FormField>
          </div>
          <FormField label="Phone" htmlFor="address-phone" required error={errors.phone?.message} hint="Pakistani mobile, e.g. 0300 1234567"><input id="address-phone" type="tel" autoComplete="tel" {...register('phone')}  placeholder="0300 1234567"/></FormField>
          <div className="field-row">
            <FormField label="City" htmlFor="address-city" required error={errors.city?.message}>
              <select id="address-city" {...register('city')}>{CITIES.map((entry) => <option key={entry.name}>{entry.name}</option>)}</select>
            </FormField>
            <FormField label="Area / sector" htmlFor="address-area" required error={errors.area?.message}>
              <input id="address-area" list="address-areas" {...register('area')}  placeholder="F-7"/>
              <datalist id="address-areas">{areas.map((area) => <option key={area} value={area} />)}</datalist>
            </FormField>
          </div>
          <FormField label="Street address" htmlFor="address-street" required error={errors.street?.message}><input id="address-street" autoComplete="street-address" {...register('street')}  placeholder="Street 18, House 24"/></FormField>
          <div className="field-row">
            <FormField label="Building / apartment" htmlFor="address-building" optional error={errors.building?.message}><input id="address-building" {...register('building')}  placeholder="Ground floor, apartment 3B"/></FormField>
            <FormField label="Postal code" htmlFor="address-postal" optional error={errors.postalCode?.message}><input id="address-postal" inputMode="numeric" {...register('postalCode')}  placeholder="44000"/></FormField>
          </div>
          <FormField label="Delivery instructions" htmlFor="address-instructions" optional error={errors.instructions?.message}><textarea id="address-instructions" rows={2} {...register('instructions')} placeholder="Gate code, landmark, preferred delivery time?" /></FormField>
          <label className="check-row"><input type="checkbox" {...register('isDefault')} /><span className="check-row__mark" aria-hidden="true" /><span>Use as my default address</span></label>
          <div className="form-actions">
            <button type="button" className="btn btn--outline" onClick={() => setModalOpen(false)}>Cancel</button>
            <button type="submit" className="btn btn--solid">{editing ? 'Save address' : 'Add address'}</button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={Boolean(deleteId)}
        onClose={() => setDeleteId(null)}
        onConfirm={() => { if (deleteId) { deleteAddress(deleteId); addToast({ tone: 'info', title: 'Address deleted' }); } }}
        title="Delete this address?"
        description="The address will be removed from this browser’s demo data. Existing orders keep the address snapshot attached to them."
        confirmLabel="Delete address"
        destructive
      />
    </div>
  );
};

/* ------------------------------------------------------------- payment options */
export const AccountPaymentMethodsPage = () => {
  usePageMeta({ title: 'Payment Methods | Glowvia Skin', description: 'Demonstration payment preferences. No card details are stored.', noIndex: true, path: '/account/payment-methods' });
  const preference = useAccountStore((state) => state.paymentPreference);
  const setPreference = useAccountStore((state) => state.setPaymentPreference);
  const addToast = useUIStore((state) => state.addToast);
  const options = [
    { id: 'cod' as const, label: 'Cash on delivery', description: 'A Rs. 100 handling fee is added at checkout in the demo configuration.', badge: 'Enabled' },
    { id: 'bank-transfer' as const, label: 'Bank transfer (manual)', description: 'No account details are shown until a real business configures them.', badge: 'Demo' },
  ];
  return (
    <div className="account-page">
      <header className="account-page-head">
        <div>
          <p className="eyebrow">Payment preferences</p>
          <h1>Payment <em>methods.</em></h1>
          <p>Choose a demonstration preference. No card number, CVV, bank credential or payment token is stored on this site.</p>
        </div>
        <Badge tone="gold">Demo only</Badge>
      </header>
      <div className="account-note">
        <ShieldCheck size={16} />
        <p>This is not a secure payment vault. Card payments are unavailable until a provider and server-side integration are connected. Do not enter real payment details anywhere in this demo.</p>
      </div>
      <div className="account-card">
        <div className="account-card__head"><div><p className="eyebrow">Checkout preference</p><h2>How you would like to pay.</h2></div></div>
        <div className="payment-options">
          {options.map((option) => (
            <label key={option.id} className="payment-option">
              <input type="radio" name="payment-pref" checked={preference === option.id} onChange={() => { setPreference(option.id); addToast({ tone: 'success', title: 'Payment preference saved', description: 'Stored as a non-sensitive demo preference.' }); }} />
              <span className="payment-option__text"><strong>{option.label}</strong><span>{option.description}</span></span>
              <Badge tone={option.id === 'cod' ? 'sage' : 'gold'}>{option.badge}</Badge>
            </label>
          ))}
          <div className="payment-option payment-option--disabled">
            <input type="radio" disabled />
            <span className="payment-option__text"><strong>Debit / credit card</strong><span>Requires a payment provider and a secure backend. Not available here.</span></span>
            <Badge tone="neutral">Unavailable</Badge>
          </div>
        </div>
        <div className="account-card__foot">
          <Wallet size={16} />
          <p>Saved cards: none. In production, tokenised payment methods should be held by the payment provider, never in localStorage.</p>
        </div>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ wishlist */
export const AccountWishlistPage = () => {
  usePageMeta({ title: 'My Wishlist | Glowvia Skin', description: 'Your saved Glowvia Skin formulas.', noIndex: true, path: '/account/wishlist' });
  const products = useCatalogStore((state) => state.products);
  const wishlist = useShopStore((state) => state.wishlist);
  const addToCart = useShopStore((state) => state.addToCart);
  const addToast = useUIStore((state) => state.addToast);
  const saved = wishlist.map((id) => products.find((product) => product.id === id)).filter((product): product is NonNullable<typeof product> => Boolean(product));
  return (
    <div className="account-page">
      <header className="account-page-head">
        <div>
          <p className="eyebrow">Saved</p>
          <h1>Your <em>wishlist.</em></h1>
          <p>Saved formulas are kept in this browser. They are not synced to a production account.</p>
        </div>
        <Link to="/wishlist" className="btn btn--outline">Open full wishlist</Link>
      </header>
      {saved.length === 0 ? (
        <EmptyState icon={<Star size={26} />} title="No saved formulas." description="Use the heart on a product card to keep it here." action={{ label: 'Browse the catalogue', to: '/shop' }} />
      ) : (
        <div className="account-wishlist-grid">
          {saved.map((product) => (
            <div className="account-wishlist-item" key={product.id}>
              <Link to={`/product/${product.slug}`}><SmartImage src={product.gallery[0].src} alt={product.name} aspect="4 / 5" /></Link>
              <div>
                <h2><Link to={`/product/${product.slug}`}>{product.name}</Link></h2>
                <span>{formatPrice(product.price)}</span>
                <button type="button" className="btn btn--outline btn--small" disabled={product.inventory <= 0} onClick={() => { addToCart(product.id, 1); addToast({ tone: 'success', title: 'Added to bag', description: product.name }); }}>Add to bag</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

/* ------------------------------------------------------------------- reviews */
export const AccountReviewsPage = () => {
  usePageMeta({ title: 'My Reviews | Glowvia Skin', description: 'Your demonstration product reviews.', noIndex: true, path: '/account/reviews' });
  const session = useAccountStore((state) => state.session)!;
  const reviews = useAccountStore((state) => state.reviews);
  const myReviews = reviews.filter((review) => review.customerName === session.name);
  return (
    <div className="account-page">
      <header className="account-page-head">
        <div>
          <p className="eyebrow">Feedback</p>
          <h1>Your <em>reviews.</em></h1>
          <p>Reviews are submitted from delivered orders. They are held for demonstration moderation and labelled as sample content.</p>
        </div>
        <Link to="/account/orders" className="btn btn--outline">Review a delivered order</Link>
      </header>
      {myReviews.length === 0 ? (
        <EmptyState icon={<Star size={26} />} title="No reviews yet." description="Open a delivered demo order and choose “Write a review” on an item." action={{ label: 'View my orders', to: '/account/orders' }} />
      ) : (
        <div className="account-card">
          <div className="account-card__head"><div><p className="eyebrow">Submitted by you</p><h2>{myReviews.length} sample review{myReviews.length === 1 ? '' : 's'}.</h2></div></div>
          <div className="reviews-list">
            {myReviews.map((review) => (
              <article className="review-card" key={review.id}>
                <div className="review-card__head">
                  <div>
                    <p className="review-card__name">{review.productName}</p>
                    <p className="review-card__date">{formatDate(review.createdAt)}</p>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Badge tone={review.status === 'published' ? 'sage' : review.status === 'pending' ? 'gold' : 'neutral'}>{review.status}</Badge>
                    <span className="review-card__demo">Demo</span>
                  </div>
                </div>
                <h4>{review.title}</h4>
                <p>{review.body}</p>
              </article>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

/* ------------------------------------------------------------------- profile */
const profileSchema = z.object({
  name: z.string().trim().min(2, 'Enter your full name.'),
  email: z.string().trim().min(1, 'Enter your email.').email('Enter a valid email.'),
  phone: z.string().trim().min(1, 'Enter a phone number.').refine((value) => isValidPakistaniPhone(value), 'Enter a valid Pakistani mobile number.'),
  city: z.string().min(1, 'Choose a city.'),
});
type ProfileValues = z.infer<typeof profileSchema>;

export const AccountProfilePage = () => {
  usePageMeta({ title: 'Profile | Glowvia Skin', description: 'Edit your demonstration profile.', noIndex: true, path: '/account/profile' });
  const session = useAccountStore((state) => state.session)!;
  const customers = useAccountStore((state) => state.customers);
  const updateProfile = useAccountStore((state) => state.updateProfile);
  const addToast = useUIStore((state) => state.addToast);
  const customer = customers.find((entry) => entry.id === session.customerId);
  const [error, setError] = useState('');
  const { register, handleSubmit, reset, formState: { errors } } = useForm<ProfileValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: { name: customer?.name ?? '', email: customer?.email ?? '', phone: customer?.phone ?? '', city: customer?.city ?? 'Islamabad' },
  });
  useEffect(() => {
    if (customer) reset({ name: customer.name, email: customer.email, phone: customer.phone, city: customer.city });
  }, [customer?.id, customer?.name, customer?.email, customer?.phone, customer?.city, reset]);
  const submit = handleSubmit((values) => {
    const result = updateProfile(values);
    if (!result.ok) { setError(result.error ?? 'Could not update profile.'); return; }
    setError('');
    addToast({ tone: 'success', title: 'Profile updated', description: 'Changes are stored in this browser for the demo.' });
  });
  return (
    <div className="account-page">
      <header className="account-page-head">
        <div>
          <p className="eyebrow">Personal details</p>
          <h1>The <em>basics.</em></h1>
          <p>Keep your profile tidy for faster demonstration checkout. Your email change does not affect the demo login credentials.</p>
        </div>
      </header>
      <div className="account-columns">
        <section className="account-card">
          <div className="account-card__head"><div><p className="eyebrow">Profile</p><h2>Edit your details.</h2></div></div>
          <form onSubmit={submit} className="form-grid" noValidate>
            <FormField label="Full name" htmlFor="profile-name" required error={errors.name?.message}><input id="profile-name" autoComplete="name" {...register('name')}  placeholder="Your full name"/></FormField>
            <FormField label="Email address" htmlFor="profile-email" required error={errors.email?.message}><input id="profile-email" type="email" autoComplete="email" {...register('email')}  placeholder="you@example.com"/></FormField>
            <div className="field-row">
              <FormField label="Mobile number" htmlFor="profile-phone" required error={errors.phone?.message}><input id="profile-phone" type="tel" autoComplete="tel" {...register('phone')}  placeholder="0300 1234567"/></FormField>
              <FormField label="City" htmlFor="profile-city" required error={errors.city?.message}>
                <select id="profile-city" {...register('city')}>{CITIES.map((entry) => <option key={entry.name}>{entry.name}</option>)}</select>
              </FormField>
            </div>
            {error && <p className="field__error" role="alert">{error}</p>}
            <div className="form-actions"><button type="submit" className="btn btn--solid">Save profile</button></div>
          </form>
        </section>
        <aside className="account-card account-card--profile">
          <div className="account-card__head"><div><p className="eyebrow">Membership</p><h2>Account notes.</h2></div></div>
          <dl>
            <div><dt>Customer ID</dt><dd>{customer?.id}</dd></div>
            <div><dt>Joined</dt><dd>{customer ? formatDate(customer.joinedAt) : '—'}</dd></div>
            <div><dt>Role</dt><dd>Demo {session.role}</dd></div>
            <div><dt>Orders</dt><dd>{customer?.ordersCount ?? 0}</dd></div>
          </dl>
          <p className="account-muted" style={{ marginTop: '1rem' }}>Production profile changes require authenticated API calls and email verification.</p>
          <Link to="/account/security" className="text-link" style={{ marginTop: '1rem' }}>Security settings <ArrowRight size={13} /></Link>
        </aside>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ security */
const passwordSchema = z.object({
  current: z.string().min(1, 'Enter the current demo password.'),
  next: z.string().min(8, 'Use at least eight characters.'),
  confirm: z.string().min(1, 'Confirm the new password.'),
}).refine((values) => values.next === values.confirm, { message: 'The new passwords do not match.', path: ['confirm'] });
type PasswordValues = z.infer<typeof passwordSchema>;

export const AccountSecurityPage = () => {
  usePageMeta({ title: 'Security | Glowvia Skin', description: 'Demonstration security settings and session information.', noIndex: true, path: '/account/security' });
  const session = useAccountStore((state) => state.session)!;
  const changePassword = useAccountStore((state) => state.changePasswordDemo);
  const logout = useAccountStore((state) => state.logout);
  const addToast = useUIStore((state) => state.addToast);
  const navigate = useNavigate();
  const [message, setMessage] = useState('');
  const { register, handleSubmit, reset, formState: { errors } } = useForm<PasswordValues>({ resolver: zodResolver(passwordSchema), defaultValues: { current: '', next: '', confirm: '' } });
  const submit = handleSubmit(() => {
    const result = changePassword();
    setMessage(result.message);
    reset();
    addToast({ tone: 'info', title: 'Password interface is a demo', description: 'No password was changed or stored.' });
  });
  return (
    <div className="account-page">
      <header className="account-page-head">
        <div>
          <p className="eyebrow">Security</p>
          <h1>Access & <em>sessions.</em></h1>
          <p>This is a demonstration security interface. No password, token or sensitive credential is stored in localStorage.</p>
        </div>
        <Badge tone="gold">Frontend demo</Badge>
      </header>
      <div className="account-columns">
        <section className="account-card">
          <div className="account-card__head"><div><p className="eyebrow">Password</p><h2>Update password.</h2></div></div>
          <div className="account-note" style={{ marginBottom: '1rem' }}>
            <Lock size={15} />
            <p>Password changes are intentionally disabled. A production flow requires a secure backend, email verification and a session invalidation strategy.</p>
          </div>
          <form onSubmit={submit} className="form-grid" noValidate>
            <FormField label="Current password" htmlFor="security-current" required error={errors.current?.message}><input id="security-current" type="password" autoComplete="current-password" {...register('current')}  placeholder="Current demo password"/></FormField>
            <div className="field-row">
              <FormField label="New password" htmlFor="security-new" required error={errors.next?.message}><input id="security-new" type="password" autoComplete="new-password" {...register('next')}  placeholder="At least 8 characters"/></FormField>
              <FormField label="Confirm new password" htmlFor="security-confirm" required error={errors.confirm?.message}><input id="security-confirm" type="password" autoComplete="new-password" {...register('confirm')}  placeholder="Repeat the new password"/></FormField>
            </div>
            {message && <p className="field__error" style={{ color: 'var(--ink-3)' }} role="status">{message}</p>}
            <div className="form-actions"><button type="submit" className="btn btn--solid">Update password (demo)</button></div>
          </form>
        </section>
        <aside className="account-card account-card--profile">
          <div className="account-card__head"><div><p className="eyebrow">Current session</p><h2>This browser.</h2></div></div>
          <dl>
            <div><dt>Identity</dt><dd>{session.email}</dd></div>
            <div><dt>Role</dt><dd>Demo {session.role}</dd></div>
            <div><dt>Storage</dt><dd>localStorage (demo flag)</dd></div>
            <div><dt>Password</dt><dd>Not stored</dd></div>
            <div><dt>2-factor</dt><dd>Not available in demo</dd></div>
          </dl>
          <div className="account-actions" style={{ marginTop: '1rem' }}>
            <button type="button" className="btn btn--outline btn--small btn--full" onClick={() => { logout(); navigate('/login'); }}>Sign out of this browser</button>
            <p className="account-muted">“Sign out all sessions” requires server-side session management and is not available here.</p>
          </div>
        </aside>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------- returns */
export const AccountReturnsPage = () => {
  usePageMeta({ title: 'Returns | Glowvia Skin', description: 'Demonstration return requests.', noIndex: true, path: '/account/returns' });
  const session = useAccountStore((state) => state.session)!;
  const returns = useAccountStore((state) => state.returns);
  const orders = useAccountStore((state) => state.orders);
  const myReturns = returns.filter((request) => request.customerId === session.customerId);
  return (
    <div className="account-page">
      <header className="account-page-head">
        <div>
          <p className="eyebrow">Aftercare</p>
          <h1>Returns & <em>requests.</em></h1>
          <p>Request a return from a delivered order. Demo requests are visible here and in the admin panel; no refund or pickup is processed.</p>
        </div>
        <Link to="/return-policy" className="btn btn--outline">Read the policy</Link>
      </header>
      {myReturns.length === 0 ? (
        <EmptyState icon={<RotateCcw size={26} />} title="No return requests." description="Open a delivered order to request a demonstration return. Unopened products only, within 14 days." action={{ label: 'View my orders', to: '/account/orders' }} />
      ) : (
        <div className="account-card">
          <div className="account-card__head"><div><p className="eyebrow">Your requests</p><h2>{myReturns.length} demo request{myReturns.length === 1 ? '' : 's'}.</h2></div></div>
          <div className="returns-list">
            {myReturns.map((request) => {
              const order = orders.find((entry) => entry.id === request.orderId);
              return (
                <div className="return-row" key={request.id}>
                  <div>
                    <span>{formatDate(request.createdAt)}</span>
                    <h3>{order?.reference ?? request.orderId}</h3>
                    <p>{request.reason}{request.note ? ` — ${request.note}` : ''}</p>
                  </div>
                  <Badge tone={request.status === 'requested' ? 'gold' : request.status === 'approved' ? 'sage' : 'neutral'}>{request.status}</Badge>
                </div>
              );
            })}
          </div>
          <p className="account-muted" style={{ marginTop: '1rem' }}>Returns require a real logistics and refund process. No payment was collected in this demo.</p>
        </div>
      )}
    </div>
  );
};

/* ------------------------------------------------------------------- support */
const supportSchema = z.object({
  subject: z.string().min(1, 'Choose a subject.'),
  message: z.string().trim().min(10, 'Write at least 10 characters.').max(1000, 'Keep this under 1,000 characters.'),
});
type SupportValues = z.infer<typeof supportSchema>;

export const AccountSupportPage = () => {
  usePageMeta({ title: 'Support | Glowvia Skin', description: 'Contact the demo care team.', noIndex: true, path: '/account/support' });
  const session = useAccountStore((state) => state.session)!;
  const addToast = useUIStore((state) => state.addToast);
  const [sent, setSent] = useState(false);
  const { register, handleSubmit, reset, formState: { errors } } = useForm<SupportValues>({ resolver: zodResolver(supportSchema), defaultValues: { subject: 'Order support', message: '' } });
  const submit = handleSubmit(() => { setSent(true); reset(); addToast({ tone: 'success', title: 'Demo message ready', description: 'No message was emailed.' }); });
  return (
    <div className="account-page">
      <header className="account-page-head">
        <div>
          <p className="eyebrow">Care team</p>
          <h1>We are <em>listening.</em></h1>
          <p>Send a demonstration message or use the help links. No email is sent from this frontend.</p>
        </div>
      </header>
      <div className="account-columns">
        <section className="account-card">
          <div className="account-card__head"><div><p className="eyebrow">Write to the studio</p><h2>How can we help, {session.name.split(' ')[0]}?</h2></div></div>
          {sent ? (
            <div className="empty-state" style={{ border: 0, padding: '2rem 0' }}>
              <span className="empty-state__icon" style={{ background: 'var(--success-soft)', color: 'var(--success)' }}><CheckCircle2 size={24} /></span>
              <h3>Message validated.</h3>
              <p>This is a frontend demonstration. No support ticket or email was created.</p>
              <button type="button" className="btn btn--outline" onClick={() => setSent(false)}>Write another</button>
            </div>
          ) : (
            <form onSubmit={submit} className="form-grid" noValidate>
              <FormField label="Subject" htmlFor="support-subject" required error={errors.subject?.message}>
                <select id="support-subject" {...register('subject')}><option>Order support</option><option>Product question</option><option>Return request</option><option>Website feedback</option></select>
              </FormField>
              <FormField label="Message" htmlFor="support-message" required error={errors.message?.message}><textarea id="support-message" rows={5} placeholder="Include your order reference if relevant…" {...register('message')} /></FormField>
              <div className="form-actions"><button type="submit" className="btn btn--solid">Send demo message</button></div>
            </form>
          )}
        </section>
        <aside className="account-card account-card--profile">
          <div className="account-card__head"><div><p className="eyebrow">Useful links</p><h2>Help, quickly.</h2></div></div>
          <div className="quick-actions" style={{ gridTemplateColumns: '1fr' }}>
            <Link to="/faqs"><LifeBuoy size={17} /><span>FAQs<em>Delivery, COD, reviews and demo limits</em></span></Link>
            <Link to="/account/track-order"><Package size={17} /><span>Track an order<em>Simulated demo timeline</em></span></Link>
            <Link to="/account/returns"><RotateCcw size={17} /><span>Returns<em>14-day unopened policy</em></span></Link>
            <Link to="/contact"><ArrowRight size={17} /><span>Public contact page<em>Studio details & form</em></span></Link>
          </div>
          <p className="account-muted" style={{ marginTop: '1rem' }}>Response times and support channels require a real helpdesk integration. This account area does not send emails.</p>
        </aside>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------- settings */
export const AccountSettingsPage = () => {
  usePageMeta({ title: 'Settings | Glowvia Skin', description: 'Theme, notification and demo data settings.', noIndex: true, path: '/account/settings' });
  const session = useAccountStore((state) => state.session)!;
  const preferences = useAccountStore((state) => state.notificationPreferences);
  const updatePreferences = useAccountStore((state) => state.updatePreferences);
  const orders = useAccountStore((state) => state.orders);
  const theme = useShopStore((state) => state.theme);
  const setTheme = useShopStore((state) => state.setTheme);
  const addToast = useUIStore((state) => state.addToast);
  const [resetOpen, setResetOpen] = useState(false);
  const myOrders = orders.filter((order) => order.customerId === session.customerId);

  const exportData = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      note: 'Glowvia Skin demonstration customer data. No passwords or payment details are included.',
      customer: session,
      orders: myOrders,
      preferences,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'glowvia-demo-account.json';
    anchor.click();
    URL.revokeObjectURL(url);
    addToast({ tone: 'success', title: 'Demo data exported', description: 'A JSON file was downloaded locally.' });
  };

  const resetDemo = () => {
    ['glowvia-shop-v1', 'glowvia-account-v2', 'glowvia-catalog-v3', 'glowvia-recent-searches', 'glowvia-announcement-closed'].forEach((key) => {
      try { window.localStorage.removeItem(key); } catch { /* ignore */ }
    });
    window.location.href = '/';
  };

  return (
    <div className="account-page">
      <header className="account-page-head">
        <div>
          <p className="eyebrow">Preferences</p>
          <h1>Make it <em>yours.</em></h1>
          <p>Theme, notifications and local demo data. No settings here require a password.</p>
        </div>
      </header>
      <div className="account-columns">
        <div>
          <section className="account-card" style={{ marginBottom: '1.2rem' }}>
            <div className="account-card__head"><div><p className="eyebrow">Appearance</p><h2>Theme.</h2></div></div>
            <div className="theme-options">
              {[
                { id: 'light' as const, label: 'Light', desc: 'Warm ivory and charcoal' },
                { id: 'dark' as const, label: 'Dark', desc: 'Deep forest and gold' },
                { id: 'system' as const, label: 'System', desc: 'Follow this device' },
              ].map((option) => (
                <button key={option.id} type="button" className={`theme-option ${theme === option.id ? 'is-active' : ''}`.trim()} onClick={() => { setTheme(option.id); addToast({ tone: 'info', title: `${option.label} theme selected` }); }}>
                  <span className={`theme-option__swatch theme-option__swatch--${option.id}`} aria-hidden="true" />
                  <strong>{option.label}</strong>
                  <span>{option.desc}</span>
                </button>
              ))}
            </div>
            <p className="account-muted">The theme is saved in this browser. “System” follows your device preference until you choose light or dark explicitly.</p>
          </section>

          <section className="account-card">
            <div className="account-card__head"><div><p className="eyebrow">Notifications</p><h2>What would you like to hear?</h2></div></div>
            <Toggle label="Order updates" description="Demo preference only. No emails or SMS are sent." checked={preferences.orderUpdates} onChange={(value) => updatePreferences({ orderUpdates: value })} />
            <Toggle label="New arrivals" description="A short note when the catalogue changes." checked={preferences.newArrivals} onChange={(value) => updatePreferences({ newArrivals: value })} />
            <Toggle label="Skin Studies" description="Occasional educational guides and routine notes." checked={preferences.guides} onChange={(value) => updatePreferences({ guides: value })} />
            <Toggle label="Offers and edits" description="Sale edits and limited collections; no urgency language." checked={preferences.offers} onChange={(value) => updatePreferences({ offers: value })} />
            <Toggle label="WhatsApp updates" description="Requires a verified business WhatsApp integration, not connected here." checked={preferences.whatsapp} onChange={(value) => updatePreferences({ whatsapp: value })} />
            <p className="account-muted" style={{ marginTop: '0.8rem' }}>Preferences are stored in localStorage. Email and SMS delivery require a provider integration.</p>
          </section>
        </div>

        <aside>
          <section className="account-card account-card--profile" style={{ marginBottom: '1.2rem' }}>
            <div className="account-card__head"><div><p className="eyebrow">Demo data</p><h2>Your browser.</h2></div></div>
            <p className="account-muted">This demonstration stores cart, wishlist, orders, reviews and admin changes locally. No password or payment data is included.</p>
            <div className="account-actions" style={{ marginTop: '1rem' }}>
              <button type="button" className="btn btn--outline btn--small btn--full" onClick={exportData}><Download size={14} /> Export my demo data</button>
              <button type="button" className="btn btn--outline btn--small btn--full" onClick={() => setResetOpen(true)}><RefreshCw size={14} /> Reset all demo data</button>
            </div>
            <p className="account-muted" style={{ marginTop: '0.8rem' }}>Resetting clears shop, account and admin localStorage and reloads the site.</p>
          </section>

          <section className="account-card account-card--profile">
            <div className="account-card__head"><div><p className="eyebrow">Session</p><h2>Signed in.</h2></div></div>
            <dl>
              <div><dt>Email</dt><dd>{session.email}</dd></div>
              <div><dt>Role</dt><dd>Demo {session.role}</dd></div>
              <div><dt>Orders</dt><dd>{myOrders.length}</dd></div>
              <div><dt>Storage</dt><dd>Browser only</dd></div>
            </dl>
            <Link to="/account/security" className="text-link" style={{ marginTop: '1rem' }}>Manage security <ArrowRight size={13} /></Link>
          </section>
        </aside>
      </div>

      <ConfirmDialog
        open={resetOpen}
        onClose={() => setResetOpen(false)}
        onConfirm={resetDemo}
        title="Reset all demonstration data?"
        description="This removes the cart, wishlist, demo orders, reviews, addresses, admin changes, theme and search history from this browser. It cannot be undone."
        confirmLabel="Reset everything"
        destructive
      />
    </div>
  );
};

export const AccountTrackOrderPage = () => {
  usePageMeta({ title: 'Track an Order | Glowvia Skin', description: 'Track your demonstration orders.', noIndex: true, path: '/account/track-order' });
  return (
    <div className="account-page">
      <header className="account-page-head">
        <div>
          <p className="eyebrow">Tracking</p>
          <h1>Where is my <em>parcel?</em></h1>
          <p>Use a reference and email to view the simulated timeline. You can also choose from your own demo orders.</p>
        </div>
        <Link to="/account/orders" className="btn btn--outline">All orders</Link>
      </header>
      <OrderTracker />
    </div>
  );
};
