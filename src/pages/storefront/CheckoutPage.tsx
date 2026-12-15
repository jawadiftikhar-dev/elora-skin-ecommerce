import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { AlertTriangle, ArrowRight, Check, Info, Lock, ShoppingBag, Tag, Truck } from 'lucide-react';
import { useCatalogStore } from '../../stores/useCatalogStore';
import { useShopStore } from '../../stores/useShopStore';
import { useAccountStore } from '../../stores/useAccountStore';
import { useUIStore } from '../../stores/useUIStore';
import { usePageMeta } from '../../hooks/usePageMeta';
import { CITIES, SHIPPING_METHODS } from '../../config/site';
import { PAYMENT_METHODS, COD_FEE } from '../../config/payments';
import { calculateTotals, formatPrice, isValidPakistaniPhone } from '../../utils/format';
import { validateCoupon } from '../../utils/commerce';
import { FormField, CheckboxField } from '../../components/ui/FormBits';
import { SmartImage } from '../../components/ui/SmartImage';
import { EmptyState, Breadcrumbs } from '../../components/ui/Editorial';
import type { Address, ShippingMethod } from '../../types';

const schema = z.object({
  fullName: z.string().trim().min(2, 'Enter the full name for delivery.'),
  email: z.string().trim().min(1, 'Enter an email address.').email('Enter a valid email address.'),
  phone: z
    .string()
    .trim()
    .min(1, 'Enter a phone number.')
    .refine((value) => isValidPakistaniPhone(value), 'Enter a valid Pakistani mobile number, e.g. 0300 1234567.'),
  city: z.string().min(1, 'Choose a city.'),
  area: z.string().trim().min(1, 'Enter your area or sector.'),
  street: z.string().trim().min(3, 'Enter a street address.'),
  building: z.string().trim().optional(),
  postalCode: z.string().trim().regex(/^\d{0,6}$/, 'Use up to six digits for a postal code.').optional(),
  instructions: z.string().trim().max(300, 'Keep delivery instructions under 300 characters.').optional(),
  notes: z.string().trim().max(300, 'Keep order notes under 300 characters.').optional(),
  terms: z.boolean().refine((value) => value, 'Please accept the demonstration terms to continue.'),
});

type FormValues = z.infer<typeof schema>;

export const CheckoutPage = () => {
  usePageMeta({ title: 'Checkout | Glowvia Skin', description: 'A validated demonstration checkout for Glowvia Skin. No payment is processed and no delivery is scheduled.', path: '/checkout' });
  const navigate = useNavigate();
  const cart = useShopStore((state) => state.cart);
  const couponCode = useShopStore((state) => state.couponCode);
  const setCoupon = useShopStore((state) => state.setCoupon);
  const clearCart = useShopStore((state) => state.clearCart);
  const lastShippingMethod = useShopStore((state) => state.lastShippingMethod);
  const setLastShippingMethod = useShopStore((state) => state.setShippingMethod);
  const addToast = useUIStore((state) => state.addToast);
  const products = useCatalogStore((state) => state.products);
  const coupons = useCatalogStore((state) => state.coupons);
  const settings = useCatalogStore((state) => state.settings);
  const session = useAccountStore((state) => state.session);
  const customers = useAccountStore((state) => state.customers);
  const addresses = useAccountStore((state) => state.addresses);
  const placeOrder = useAccountStore((state) => state.placeOrder);
  const [shipping, setShipping] = useState<ShippingMethod>(lastShippingMethod);
  const [payment, setPayment] = useState<'cod' | 'bank-transfer'>('cod');
  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState('');
  const [terms, setTerms] = useState(false);
  const [selectedAddress, setSelectedAddress] = useState<string>('');

  const items = cart
    .map((item) => ({ ...item, product: products.find((product) => product.id === item.productId) }))
    .filter((item): item is typeof item & { product: NonNullable<typeof item.product> } => Boolean(item.product));
  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const appliedCoupon = couponCode ? coupons.find((entry) => entry.code.toUpperCase() === couponCode) : null;
  const paymentLabel = PAYMENT_METHODS.find((method) => method.id === payment)?.label ?? 'Cash on delivery';
  const totals = calculateTotals({
    subtotal,
    coupon: appliedCoupon,
    shippingMethod: shipping,
    paymentMethod: payment,
    freeShippingThreshold: settings.freeShippingThreshold,
    codFee: settings.codFee || COD_FEE,
    shippingPrices: { standard: settings.standardShipping, express: settings.expressShipping },
  });

  const customer = customers.find((entry) => entry.id === session?.customerId);
  const savedAddresses = addresses.filter((address) => address.customerId === session?.customerId);
  const defaultAddress = savedAddresses.find((address) => address.isDefault) ?? savedAddresses[0];

  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      fullName: customer?.name ?? '',
      email: customer?.email ?? '',
      phone: customer?.phone ?? '',
      city: defaultAddress?.city ?? 'Islamabad',
      area: defaultAddress?.area ?? '',
      street: defaultAddress?.street ?? '',
      building: defaultAddress?.building ?? '',
      postalCode: defaultAddress?.postalCode ?? '',
      instructions: '',
      notes: '',
      terms: false,
    },
  });

  const city = useWatch({ control, name: 'city' });
  const areaOptions = useMemo(() => CITIES.find((entry) => entry.name === city)?.areas ?? [], [city]);

  useEffect(() => {
    if (defaultAddress) setSelectedAddress(defaultAddress.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const loadAddress = (addressId: string) => {
    setSelectedAddress(addressId);
    const address = savedAddresses.find((entry) => entry.id === addressId);
    if (!address) return;
    setValue('fullName', address.fullName);
    setValue('phone', address.phone);
    setValue('city', address.city);
    setValue('area', address.area);
    setValue('street', address.street);
    setValue('building', address.building ?? '');
    setValue('postalCode', address.postalCode ?? '');
    setValue('instructions', address.instructions ?? '');
  };

  const applyCoupon = (event?: React.FormEvent) => {
    event?.preventDefault();
    const result = validateCoupon(coupons, couponInput, subtotal);
    if (result.error) {
      setCouponError(result.error);
      return;
    }
    setCoupon(result.coupon!.code);
    setCouponError('');
    setCouponInput('');
    addToast({ tone: 'success', title: 'Coupon applied', description: result.coupon!.code });
  };

  const onSubmit = handleSubmit(async (values) => {
    const shippingAddress: Address = {
      id: `checkout-${Date.now()}`,
      label: selectedAddress ? 'Saved address' : 'Checkout address',
      fullName: values.fullName,
      phone: values.phone,
      city: values.city,
      area: values.area,
      street: values.street,
      building: values.building || '',
      postalCode: values.postalCode || '',
      instructions: values.instructions || '',
      isDefault: false,
    };
    const order = placeOrder({
      customerName: values.fullName,
      customerEmail: values.email,
      customerPhone: values.phone,
      shippingAddress,
      shippingMethod: shipping,
      paymentMethod: payment,
      couponCode,
      notes: [values.notes, values.instructions].filter(Boolean).join(' | '),
    });
    if (!order) {
      addToast({ tone: 'error', title: 'Could not place the demo order', description: 'Your bag appears to be empty.' });
      return;
    }
    clearCart();
    addToast({ tone: 'success', title: 'Demo order created', description: `Reference ${order.reference}` });
    navigate(`/order-confirmation/${order.reference}`);
  });

  if (items.length === 0) {
    return (
      <div className="checkout-page container">
        <Breadcrumbs items={[{ label: 'Checkout' }]} />
        <div style={{ marginTop: '2rem' }}>
          <EmptyState
            icon={<ShoppingBag size={28} />}
            title="Your bag is empty."
            description="Add a formula before moving to checkout. The demonstration store does not store payment details."
            action={{ label: 'Shop the catalogue', to: '/shop' }}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <div className="container">
        <Breadcrumbs items={[{ label: 'Bag', to: '/cart' }, { label: 'Checkout' }]} />
        <div className="page-title-row" style={{ marginTop: '1rem' }}>
          <div>
            <p className="eyebrow">Demonstration checkout</p>
            <h1>Complete your order.</h1>
          </div>
          <div className="checkout-steps" aria-label="Checkout progress">
            <span className="checkout-step">Bag</span>
            <span className="checkout-step is-active">Details</span>
            <span className="checkout-step">Confirmation</span>
          </div>
        </div>

        {!session && (
          <div className="checkout-login-note">
            <span>You can check out as a guest. To see this order in a customer dashboard, sign in with the demo customer.</span>
            <Link to="/login?redirect=/checkout" className="text-link">Sign in <ArrowRight size={13} /></Link>
          </div>
        )}

        <form onSubmit={onSubmit} noValidate className="checkout-layout">
          <div>
            <section className="checkout-section">
              <div className="checkout-section__head"><span>01</span><h2>Contact details</h2></div>
              <div className="checkout-form">
                <div className="field-row">
                  <FormField label="Full name" htmlFor="checkout-name" error={errors.fullName?.message} required>
                    <input id="checkout-name" autoComplete="name" aria-invalid={Boolean(errors.fullName)} {...register('fullName')}  placeholder="Ayesha Khan"/>
                  </FormField>
                  <FormField label="Email address" htmlFor="checkout-email" error={errors.email?.message} required>
                    <input id="checkout-email" type="email" autoComplete="email" aria-invalid={Boolean(errors.email)} {...register('email')}  placeholder="you@example.com"/>
                  </FormField>
                </div>
                <FormField label="Mobile number" htmlFor="checkout-phone" hint="Pakistani mobile, e.g. 0300 1234567" error={errors.phone?.message} required>
                  <input id="checkout-phone" type="tel" autoComplete="tel" inputMode="tel" aria-invalid={Boolean(errors.phone)} {...register('phone')}  placeholder="0300 1234567"/>
                </FormField>
              </div>
            </section>

            <section className="checkout-section">
              <div className="checkout-section__head"><span>02</span><h2>Delivery address</h2></div>
              {savedAddresses.length > 0 && (
                <div style={{ marginBottom: '1rem' }}>
                  <label htmlFor="saved-address" className="field__label">Use a saved address</label>
                  <select
                    id="saved-address"
                    className="form-input"
                    value={selectedAddress}
                    onChange={(event) => loadAddress(event.target.value)}
                    style={{ marginTop: '0.4rem' }}
                  >
                    <option value="">Enter a new address</option>
                    {savedAddresses.map((address) => (
                      <option key={address.id} value={address.id}>{address.label} — {address.area}, {address.city}</option>
                    ))}
                  </select>
                </div>
              )}
              <div className="checkout-form">
                <div className="field-row">
                  <FormField label="City" htmlFor="checkout-city" error={errors.city?.message} required>
                    <select id="checkout-city" autoComplete="address-level2" aria-invalid={Boolean(errors.city)} {...register('city')}>
                      {CITIES.map((cityConfig) => <option key={cityConfig.name} value={cityConfig.name}>{cityConfig.name}</option>)}
                    </select>
                  </FormField>
                  <FormField label="Area / sector" htmlFor="checkout-area" error={errors.area?.message} required>
                    <input id="checkout-area" list="area-options" autoComplete="address-level3" aria-invalid={Boolean(errors.area)} {...register('area')}  placeholder="F-7"/>
                    <datalist id="area-options">
                      {areaOptions.map((option) => <option key={option} value={option} />)}
                    </datalist>
                  </FormField>
                </div>
                <FormField label="Street address" htmlFor="checkout-street" error={errors.street?.message} required>
                  <input id="checkout-street" autoComplete="street-address" aria-invalid={Boolean(errors.street)} placeholder="House / street / block" {...register('street')} />
                </FormField>
                <div className="field-row">
                  <FormField label="Building / apartment" htmlFor="checkout-building" optional error={errors.building?.message}>
                    <input id="checkout-building" autoComplete="address-line2" {...register('building')}  placeholder="Apartment, floor, landmark"/>
                  </FormField>
                  <FormField label="Postal code" htmlFor="checkout-postal" optional error={errors.postalCode?.message}>
                    <input id="checkout-postal" inputMode="numeric" autoComplete="postal-code" {...register('postalCode')}  placeholder="44000"/>
                  </FormField>
                </div>
                <FormField label="Delivery instructions" htmlFor="checkout-instructions" optional error={errors.instructions?.message}>
                  <textarea id="checkout-instructions" rows={2} placeholder="Gate code, preferred time, landmark…" {...register('instructions')} />
                </FormField>
              </div>
            </section>

            <section className="checkout-section">
              <div className="checkout-section__head"><span>03</span><h2>Delivery method</h2></div>
              <div className="shipping-options">
                {SHIPPING_METHODS.map((method) => {
                  const rate = method.id === 'standard' ? settings.standardShipping : settings.expressShipping;
                  const free = subtotal - totals.discount >= settings.freeShippingThreshold;
                  return (
                    <label className="shipping-option" key={method.id}>
                      <input type="radio" name="shipping-method" checked={shipping === method.id} onChange={() => { setShipping(method.id); setLastShippingMethod(method.id); }} />
                      <span className="shipping-option__text"><strong>{method.label}</strong><span>{method.description} · {method.eta}</span></span>
                      <span className="shipping-option__price">{free ? 'Complimentary' : formatPrice(rate)}</span>
                    </label>
                  );
                })}
              </div>
            </section>

            <section className="checkout-section">
              <div className="checkout-section__head"><span>04</span><h2>Payment</h2></div>
              <div className="payment-options">
                {PAYMENT_METHODS.map((method) => {
                  const enabled =
                    method.enabled &&
                    ((method.id === 'cod' && settings.codEnabled) ||
                      (method.id === 'bank-transfer' && settings.bankTransferEnabled) ||
                      method.id === 'card');
                  return (
                    <label className={`payment-option ${!enabled ? 'payment-option--disabled' : ''}`.trim()} key={method.id}>
                      <input
                        type="radio"
                        name="payment-method"
                        value={method.id}
                        checked={payment === method.id}
                        disabled={!enabled || method.id === 'card'}
                        onChange={() => setPayment(method.id as 'cod' | 'bank-transfer')}
                      />
                      <span className="payment-option__text"><strong>{method.label}</strong><span>{method.description}</span></span>
                      {method.badge && <span className="badge badge--sand payment-option__badge">{method.badge}</span>}
                      {!enabled && <span className="badge badge--neutral">Unavailable</span>}
                    </label>
                  );
                })}
              </div>
              <div className="payment-demo-note">
                <strong>Demonstration only.</strong> {PAYMENT_METHODS.find((method) => method.id === payment)?.demoNote} Card payments remain disabled until a payment provider and backend are connected.
              </div>
            </section>

            <section className="checkout-section">
              <div className="checkout-section__head"><span>05</span><h2>Order notes</h2></div>
              <FormField label="Anything the studio should know?" htmlFor="checkout-notes" optional error={errors.notes?.message}>
                <textarea id="checkout-notes" rows={3} placeholder="Gift note, delivery preference, or a question about the formula…" {...register('notes')} />
              </FormField>
            </section>

            <section className="checkout-section">
              <CheckboxField
                label="I understand this is a demonstration checkout."
                description="No payment will be collected, no delivery will be scheduled and no email will be sent. My demo order will appear in the admin and, if signed in, my customer dashboard."
                checked={terms}
                onChange={(value) => {
                  setTerms(value);
                  setValue('terms', value, { shouldValidate: true });
                }}
              />
              {errors.terms && <p className="field__error" role="alert">{errors.terms.message}</p>}
            </section>
          </div>

          <aside className="summary-card checkout-summary-sticky" aria-label="Checkout summary">
            <h2>Order summary</h2>
            <div className="checkout-order-summary">
              <h3>{items.length} {items.length === 1 ? 'formula' : 'formulas'}</h3>
              {items.map((item) => (
                <div className="checkout-summary-item" key={item.product.id}>
                  <SmartImage src={item.product.gallery[0].src} alt="" aspect="1 / 1" />
                  <span>{item.product.name} × {item.quantity}<br /><span style={{ color: 'var(--ink-3)', fontSize: '0.6rem' }}>{item.product.size}</span></span>
                  <em>{formatPrice(item.product.price * item.quantity)}</em>
                </div>
              ))}
            </div>

            {couponCode ? (
              <div className="coupon-applied">
                <span><Tag size={13} /><strong>{couponCode}</strong></span>
                <button type="button" onClick={() => { setCoupon(null); setCouponError(''); }}>Remove</button>
              </div>
            ) : (
              <div className="coupon-form">
                <label htmlFor="checkout-coupon" className="sr-only">Coupon code</label>
                <input
                  id="checkout-coupon"
                  value={couponInput}
                  onChange={(event) => setCouponInput(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter') {
                      event.preventDefault();
                      applyCoupon();
                    }
                  }}
                  placeholder="Coupon code"
                  autoComplete="off"
                />
                <button type="button" onClick={() => applyCoupon()}>Apply</button>
              </div>
            )}
            {couponError && <p className="field__error" role="alert">{couponError}</p>}
            {appliedCoupon && totals.couponError && <p className="field__error" role="alert">{totals.couponError}</p>}

            <div className="summary-lines">
              <div className="summary-line"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
              {totals.discount > 0 && <div className="summary-line summary-line--discount"><span>Discount</span><span>−{formatPrice(totals.discount)}</span></div>}
              <div className="summary-line"><span>Delivery ({shipping === 'standard' ? 'Standard' : 'Express'})</span><span>{totals.shipping === 0 ? 'Complimentary' : formatPrice(totals.shipping)}</span></div>
              {totals.codFee > 0 && <div className="summary-line"><span>COD handling fee</span><span>{formatPrice(totals.codFee)}</span></div>}
            </div>
            <div className="checkout-total"><span>Total to pay</span><strong>{formatPrice(totals.total)}</strong></div>

            <button type="submit" className="btn btn--solid checkout-place" disabled={isSubmitting}>
              <Lock size={14} /> {isSubmitting ? 'Placing demo order…' : `Place demo order · ${formatPrice(totals.total)}`}
            </button>

            <div className="checkout-demo-notice">
              <AlertTriangle size={16} />
              <p><strong>Payment:</strong> {paymentLabel}. This is a simulated order. No payment is processed, no courier is booked and no confirmation email is sent. Demo orders persist in localStorage.</p>
            </div>

            <div className="summary-card__trust">
              <span><Truck size={13} /> Estimated delivery 3–5 working days</span>
              <span><Info size={13} /> Delivery, payment and tracking integrations are not connected</span>
              <span><Check size={13} /> Shared demo state for customer and admin views</span>
            </div>
          </aside>
        </form>
      </div>
    </div>
  );
};
