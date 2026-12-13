export interface PaymentMethodConfig {
  id: 'cod' | 'bank-transfer' | 'card';
  label: string;
  shortLabel: string;
  enabled: boolean;
  description: string;
  badge?: string;
  demoNote: string;
}

/**
 * Payment options are configuration only. This demonstration does not process,
 * capture or authorise any payment. COD must be enabled by the business before launch.
 */
export const PAYMENT_METHODS: PaymentMethodConfig[] = [
  {
    id: 'cod',
    label: 'Cash on delivery',
    shortLabel: 'COD',
    enabled: true,
    description: 'Pay the courier in cash when your parcel is delivered. A small COD handling fee applies.',
    badge: 'Most selected',
    demoNote: 'Demonstration option — no delivery is scheduled and no payment is collected.',
  },
  {
    id: 'bank-transfer',
    label: 'Bank transfer (manual confirmation)',
    shortLabel: 'Bank transfer',
    enabled: true,
    description: 'Place your order, then transfer the total using the account details that would be shared by the care team.',
    demoNote: 'Demonstration option — bank details are intentionally not shown and no transfer is verified.',
  },
  {
    id: 'card',
    label: 'Debit / credit card',
    shortLabel: 'Card',
    enabled: false,
    description: 'Secure card processing requires a connected payment provider and backend integration.',
    demoNote: 'Not available until a payment provider is connected.',
  },
];

export const COD_FEE = 100;
