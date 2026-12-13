import { Link } from 'react-router-dom';
import { brand } from '../../config/brand';

export const Logo = ({ tone = 'default' }: { tone?: 'default' | 'light' }) => (
  <Link to="/" className={`logo logo--${tone}`.trim()} aria-label={`${brand.name} — home`}>
    <span className="logo__mark" aria-hidden="true">
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1">
        <path d="M12 1.5c.6 6.2 4.3 9.9 10.5 10.5-6.2.6-9.9 4.3-10.5 10.5C11.4 16.3 7.7 12.6 1.5 12 7.7 11.4 11.4 7.7 12 1.5Z" />
      </svg>
    </span>
    <span className="logo__word">{brand.wordmark}</span>
    <span className="logo__suffix">{brand.suffix}</span>
  </Link>
);
