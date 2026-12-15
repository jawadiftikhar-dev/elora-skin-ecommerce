import { Link, isRouteErrorResponse, useRouteError } from 'react-router-dom';
import { AlertTriangle, ArrowRight, RefreshCw } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';

export const RouteErrorPage = () => {
  const error = useRouteError();
  const status = isRouteErrorResponse(error) ? error.status : null;
  usePageMeta({
    title: 'Something went wrong | Glowvia Skin',
    description: 'An unexpected client-side error occurred in this demonstration storefront.',
    noIndex: true,
  });

  return (
    <div className="not-found">
      <div style={{ maxWidth: '620px' }}>
        <p className="eyebrow">Unexpected error</p>
        <div className="not-found__mark" aria-hidden="true" style={{ fontSize: 'clamp(4rem, 10vw, 8rem)' }}>!</div>
        <h1>{status === 404 ? 'This page is not on the shelf.' : 'The shelf needs a moment.'}</h1>
        <p>
          Something went wrong while rendering this page. This is a frontend demonstration; your local cart, wishlist and demo orders are stored separately and have not been removed.
        </p>
        <div className="not-found__actions">
          <button type="button" className="btn btn--solid" onClick={() => window.location.reload()}><RefreshCw size={15} /> Reload the page</button>
          <Link to="/" className="btn btn--outline">Return home <ArrowRight size={15} /></Link>
          <Link to="/shop" className="btn btn--ghost">Shop the catalogue</Link>
        </div>
        <p className="account-muted" style={{ marginTop: '1.5rem' }}>
          <AlertTriangle size={13} style={{ display: 'inline', marginRight: '0.3rem' }} />
          If this happens repeatedly, reset demo data from Account → Settings or Admin → Settings.
        </p>
      </div>
    </div>
  );
};
