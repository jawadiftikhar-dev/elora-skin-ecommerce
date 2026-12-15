import { useSearchParams } from 'react-router-dom';
import { usePageMeta } from '../../hooks/usePageMeta';
import { OrderTracker } from '../../components/orders/OrderTracker';
import { Breadcrumbs } from '../../components/ui/Editorial';

export const OrderTrackingPage = () => {
  const [params] = useSearchParams();
  const reference = params.get('ref') ?? '';
  usePageMeta({ title: 'Track an Order | Glowvia Skin', description: 'Track a demonstration Glowvia Skin order using its reference and email. Tracking is simulated from demo order statuses.', path: '/order-tracking' });
  return (
    <div className="tracking-page">
      <div className="container">
        <Breadcrumbs items={[{ label: 'Order tracking' }]} />
        <div className="page-title-row" style={{ marginTop: '1rem' }}>
          <div>
            <p className="eyebrow">Demo order tracking</p>
            <h1>Where is my parcel?</h1>
          </div>
          <p className="page-title-row__meta">
            Tracking in this build is a frontend simulation. A production integration with a courier would replace this timeline with live carrier events.
          </p>
        </div>
        <div style={{ maxWidth: '820px' }}>
          <OrderTracker />
          {reference && (
            <p style={{ fontSize: '0.65rem', color: 'var(--ink-3)', marginTop: '1rem' }}>
              Reference from your confirmation: <strong>{reference}</strong>. Enter the email used at checkout to load the order.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
