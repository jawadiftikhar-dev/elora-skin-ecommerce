import { brand } from './brand';
import { SHIPPING_METHODS } from './site';

export const shippingConfig = {
  origin: 'Islamabad, Pakistan',
  timezone: brand.timezone,
  methods: SHIPPING_METHODS,
  freeShippingThreshold: brand.freeShippingThreshold,
  estimateNote:
    'Delivery windows are estimates. Remote areas and public holidays can add 1–2 working days. Tracking is simulated in this demonstration.',
  returns: {
    windowDays: 14,
    note: 'Returns are accepted on unopened, unused products within 14 days of delivery. For hygiene reasons, opened skincare and fragrance cannot be returned unless the item arrived damaged or incorrect. This policy is sample content for the demonstration and requires business approval.',
  },
  courierPartners: 'Courier partner integrations are not connected in this demonstration.',
};
