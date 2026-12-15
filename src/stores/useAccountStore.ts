import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { DEMO_CREDENTIALS } from '../config/site';
import { seedAddresses, seedCustomers, seedOrders, seedReturns, seedReviews } from '../data/seed';
import type {
  Address,
  Customer,
  Order,
  OrderStatus,
  PaymentStatus,
  ReturnRequest,
  Review,
  ShippingMethod,
} from '../types';
import { calculateTotals, generateOrderReference, makeId } from '../utils/format';
import { useCatalogStore } from './useCatalogStore';
import { useShopStore } from './useShopStore';

export type OrderPaymentStatus = 'unpaid' | 'paid-demo' | 'refunded-demo';

interface DemoSession {
  customerId: string;
  role: 'customer' | 'admin';
  name: string;
  email: string;
  demo: true;
}

export interface NotificationPreferences {
  orderUpdates: boolean;
  newArrivals: boolean;
  guides: boolean;
  offers: boolean;
  whatsapp: boolean;
}

interface AccountState {
  session: DemoSession | null;
  customers: Customer[];
  addresses: Address[];
  orders: Order[];
  reviews: Review[];
  returns: ReturnRequest[];
  notificationPreferences: NotificationPreferences;
  paymentPreference: 'cod' | 'bank-transfer' | null;
  login: (email: string, password: string) => { ok: boolean; error?: string; role?: 'customer' | 'admin' };
  loginDemo: (role: 'customer' | 'admin') => void;
  logout: () => void;
  register: (input: { name: string; email: string; phone: string; city: string }) => { ok: boolean; error?: string };
  updateProfile: (patch: Partial<Pick<Customer, 'name' | 'email' | 'phone' | 'city'>>) => { ok: boolean; error?: string };
  addAddress: (input: Omit<Address, 'id' | 'customerId'>) => void;
  updateAddress: (id: string, patch: Partial<Address>) => void;
  deleteAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;
  placeOrder: (input: {
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    shippingAddress: Address;
    shippingMethod: ShippingMethod;
    paymentMethod: 'cod' | 'bank-transfer';
    couponCode?: string | null;
    notes?: string;
  }) => Order | null;
  updateOrderStatus: (orderId: string, status: OrderStatus, note?: string) => void;
  updatePaymentStatus: (orderId: string, paymentStatus: PaymentStatus) => void;
  cancelOrder: (orderId: string) => void;
  requestReturn: (orderId: string, reason: string, note: string) => void;
  updateReturnStatus: (returnId: string, status: ReturnRequest['status']) => void;
  addReview: (input: { productId: string; productName: string; rating: number; title: string; body: string }) => void;
  updateReviewStatus: (reviewId: string, status: Review['status']) => void;
  deleteReview: (reviewId: string) => void;
  updatePreferences: (patch: Partial<NotificationPreferences>) => void;
  setPaymentPreference: (preference: 'cod' | 'bank-transfer' | null) => void;
  updateCustomerAdmin: (id: string, patch: Partial<Customer>) => void;
  changePasswordDemo: () => { ok: boolean; message: string };
}

const currentCustomerId = (session: DemoSession | null) => session?.customerId;

export const useAccountStore = create<AccountState>()(
  persist(
    (set, get) => ({
      session: null,
      customers: seedCustomers,
      addresses: seedAddresses,
      orders: seedOrders,
      reviews: seedReviews,
      returns: seedReturns,
      notificationPreferences: {
        orderUpdates: true,
        newArrivals: true,
        guides: false,
        offers: true,
        whatsapp: false,
      },
      paymentPreference: 'cod',
      login: (email, password) => {
        const normalized = email.trim().toLowerCase();
        if (password !== DEMO_CREDENTIALS.customer.password) {
          return { ok: false, error: 'That password does not match the demo credentials shown on this page.' };
        }
        if (normalized === DEMO_CREDENTIALS.admin.email) {
          const admin = get().customers.find((customer) => customer.email === normalized);
          if (!admin) return { ok: false, error: 'Demo admin not found.' };
          set({
            session: { customerId: admin.id, role: 'admin', name: admin.name, email: admin.email, demo: true },
          });
          return { ok: true, role: 'admin' };
        }
        if (normalized === DEMO_CREDENTIALS.customer.email) {
          const customer = get().customers.find((entry) => entry.email === normalized);
          if (!customer) return { ok: false, error: 'Demo customer not found.' };
          set({
            session: { customerId: customer.id, role: 'customer', name: customer.name, email: customer.email, demo: true },
          });
          return { ok: true, role: 'customer' };
        }
        return {
          ok: false,
          error: 'Use one of the two demo accounts shown below, or create a new demo account.',
        };
      },
      loginDemo: (role) => {
        const email = role === 'admin' ? DEMO_CREDENTIALS.admin.email : DEMO_CREDENTIALS.customer.email;
        get().login(email, DEMO_CREDENTIALS.customer.password);
      },
      logout: () => set({ session: null }),
      register: ({ name, email, phone, city }) => {
        const normalized = email.trim().toLowerCase();
        if (get().customers.some((customer) => customer.email === normalized)) {
          return { ok: false, error: 'An account with this email already exists in the demo data.' };
        }
        const customer: Customer = {
          id: makeId('customer'),
          name,
          email: normalized,
          phone,
          city,
          joinedAt: new Date().toISOString().slice(0, 10),
          status: 'active',
          ordersCount: 0,
          totalSpent: 0,
          role: 'customer',
          notes: 'Demo account created in the browser. No password is stored.',
        };
        set((state) => ({
          customers: [...state.customers, customer],
          session: { customerId: customer.id, role: 'customer', name: customer.name, email: customer.email, demo: true },
        }));
        return { ok: true };
      },
      updateProfile: (patch) => {
        const { session } = get();
        if (!session) return { ok: false, error: 'Sign in to update your profile.' };
        if (patch.email) {
          const normalized = patch.email.trim().toLowerCase();
          const duplicate = get().customers.some(
            (customer) => customer.email === normalized && customer.id !== session.customerId,
          );
          if (duplicate) return { ok: false, error: 'That email is already used by another demo account.' };
        }
        set((state) => ({
          customers: state.customers.map((customer) =>
            customer.id === session.customerId
              ? {
                  ...customer,
                  ...patch,
                  email: patch.email ? patch.email.trim().toLowerCase() : customer.email,
                }
              : customer,
          ),
          session: {
            ...session,
            name: patch.name ?? session.name,
            email: patch.email ? patch.email.trim().toLowerCase() : session.email,
          },
        }));
        return { ok: true };
      },
      addAddress: (input) =>
        set((state) => {
          const customerId = currentCustomerId(state.session);
          const existing = state.addresses.filter((address) => address.customerId === customerId);
          const shouldDefault = input.isDefault || existing.length === 0;
          return {
            addresses: [
              ...state.addresses.map((address) =>
                shouldDefault && address.customerId === customerId ? { ...address, isDefault: false } : address,
              ),
              { ...input, id: makeId('address'), customerId, isDefault: shouldDefault },
            ],
          };
        }),
      updateAddress: (id, patch) =>
        set((state) => ({
          addresses: state.addresses.map((address) => (address.id === id ? { ...address, ...patch } : address)),
        })),
      deleteAddress: (id) =>
        set((state) => ({ addresses: state.addresses.filter((address) => address.id !== id) })),
      setDefaultAddress: (id) =>
        set((state) => {
          const address = state.addresses.find((entry) => entry.id === id);
          return {
            addresses: state.addresses.map((entry) =>
              entry.customerId === address?.customerId ? { ...entry, isDefault: entry.id === id } : entry,
            ),
          };
        }),
      placeOrder: ({ customerName, customerEmail, customerPhone, shippingAddress, shippingMethod, paymentMethod, couponCode, notes }) => {
        const cart = useShopStore.getState().cart;
        const catalog = useCatalogStore.getState();
        const items = cart
          .map((item) => {
            const product = catalog.products.find((entry) => entry.id === item.productId);
            if (!product) return null;
            return {
              productId: product.id,
              name: product.name,
              slug: product.slug,
              image: product.gallery[0]?.src ?? '',
              price: product.price,
              quantity: item.quantity,
              size: product.size,
            };
          })
          .filter((item): item is NonNullable<typeof item> => Boolean(item));
        if (items.length === 0) return null;
        const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
        const coupon = couponCode
          ? catalog.coupons.find((entry) => entry.code.toUpperCase() === couponCode.toUpperCase())
          : undefined;
        const totals = calculateTotals({
          subtotal,
          coupon,
          shippingMethod,
          paymentMethod,
          freeShippingThreshold: catalog.settings.freeShippingThreshold,
          codFee: catalog.settings.codFee,
          shippingPrices: {
            standard: catalog.settings.standardShipping,
            express: catalog.settings.expressShipping,
          },
        });

        const state = get();
        const session = state.session;
        const normalizedEmail = customerEmail.trim().toLowerCase();
        let customer = state.customers.find((entry) => entry.id === session?.customerId);
        let customers = state.customers;

        if (!customer) {
          const existing = state.customers.find((entry) => entry.email === normalizedEmail);
          if (existing) {
            customer = existing;
          } else {
            customer = {
              id: makeId('guest'),
              name: customerName,
              email: normalizedEmail,
              phone: customerPhone,
              city: shippingAddress.city,
              joinedAt: new Date().toISOString().slice(0, 10),
              status: 'active',
              ordersCount: 0,
              totalSpent: 0,
              role: 'customer',
              notes: 'Demo guest order. No account was created at checkout.',
            };
            customers = [...customers, customer];
          }
        }

        const now = new Date().toISOString();
        const reference = generateOrderReference();
        const order: Order = {
          id: makeId('order'),
          reference,
          customerId: customer.id,
          customerName,
          customerEmail: normalizedEmail,
          customerPhone,
          items,
          subtotal: totals.subtotal,
          discount: totals.discount,
          shipping: totals.shipping,
          codFee: totals.codFee,
          total: totals.total,
          couponCode: couponCode ?? undefined,
          paymentMethod: paymentMethod === 'cod' ? 'Cash on delivery' : 'Bank transfer (manual confirmation)',
          paymentStatus: 'unpaid',
          status: 'pending',
          shippingAddress: { ...shippingAddress, customerId: customer.id },
          shippingMethod,
          createdAt: now,
          timeline: [
            {
              status: 'pending',
              at: now,
              note:
                paymentMethod === 'cod'
                  ? 'Order placed in demonstration mode. No delivery has been scheduled and no payment is collected.'
                  : 'Order placed in demonstration mode. Bank transfer details would be shared by the care team; no payment is verified here.',
            },
          ],
          notes,
          isDemo: true,
        };

        customers = customers.map((entry) =>
          entry.id === customer.id
            ? {
                ...entry,
                ordersCount: entry.ordersCount + 1,
                totalSpent: entry.totalSpent + totals.total,
                name: customerName,
                phone: customerPhone,
                email: normalizedEmail,
                city: shippingAddress.city,
              }
            : entry,
        );

        set({ orders: [order, ...state.orders], customers });
        useCatalogStore.getState().decrementStock(items);
        return order;
      },
      updateOrderStatus: (orderId, status, note) =>
        set((state) => ({
          orders: state.orders.map((order) =>
            order.id === orderId
              ? {
                  ...order,
                  status,
                  timeline: [
                    ...order.timeline,
                    {
                      status,
                      at: new Date().toISOString(),
                      note: note || `Status updated to ${status} in the demo admin.`,
                    },
                  ],
                }
              : order,
          ),
        })),
      updatePaymentStatus: (orderId, paymentStatus) =>
        set((state) => ({
          orders: state.orders.map((order) => (order.id === orderId ? { ...order, paymentStatus } : order)),
        })),
      cancelOrder: (orderId) =>
        set((state) => ({
          orders: state.orders.map((order) =>
            order.id === orderId
              ? {
                  ...order,
                  status: 'cancelled',
                  timeline: [
                    ...order.timeline,
                    { status: 'cancelled', at: new Date().toISOString(), note: 'Order cancelled in the demo dashboard.' },
                  ],
                }
              : order,
          ),
        })),
      requestReturn: (orderId, reason, note) => {
        const { session, orders } = get();
        const order = orders.find((entry) => entry.id === orderId);
        if (!session || !order) return;
        const request: ReturnRequest = {
          id: makeId('return'),
          orderId,
          customerId: session.customerId,
          reason,
          note,
          status: 'requested',
          createdAt: new Date().toISOString(),
        };
        set((state) => ({
          returns: [request, ...state.returns],
          orders: state.orders.map((entry) =>
            entry.id === orderId
              ? {
                  ...entry,
                  status: 'return-requested',
                  timeline: [
                    ...entry.timeline,
                    {
                      status: 'return-requested',
                      at: new Date().toISOString(),
                      note: `Return requested: ${reason}. This is a demonstration request.`,
                    },
                  ],
                }
              : entry,
          ),
        }));
      },
      updateReturnStatus: (returnId, status) =>
        set((state) => ({
          returns: state.returns.map((request) => (request.id === returnId ? { ...request, status } : request)),
        })),
      addReview: ({ productId, productName, rating, title, body }) => {
        const { session } = get();
        if (!session) return;
        const review: Review = {
          id: makeId('review'),
          productId,
          productName,
          customerName: session.name,
          rating,
          title,
          body,
          createdAt: new Date().toISOString().slice(0, 10),
          status: 'pending',
          isDemo: true,
        };
        set((state) => ({ reviews: [review, ...state.reviews] }));
      },
      updateReviewStatus: (reviewId, status) =>
        set((state) => ({
          reviews: state.reviews.map((review) => (review.id === reviewId ? { ...review, status } : review)),
        })),
      deleteReview: (reviewId) =>
        set((state) => ({ reviews: state.reviews.filter((review) => review.id !== reviewId) })),
      updatePreferences: (patch) =>
        set((state) => ({ notificationPreferences: { ...state.notificationPreferences, ...patch } })),
      setPaymentPreference: (preference) => set({ paymentPreference: preference }),
      updateCustomerAdmin: (id, patch) =>
        set((state) => ({
          customers: state.customers.map((customer) => (customer.id === id ? { ...customer, ...patch } : customer)),
        })),
      changePasswordDemo: () => ({
        ok: true,
        message: 'Password changes are disabled in this frontend demonstration. No password or token is stored.',
      }),
    }),
    {
      name: 'glowvia-account-v2',
      partialize: (state) => ({
        session: state.session,
        customers: state.customers,
        addresses: state.addresses,
        orders: state.orders,
        reviews: state.reviews,
        returns: state.returns,
        notificationPreferences: state.notificationPreferences,
        paymentPreference: state.paymentPreference,
      }),
    },
  ),
);
