import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { Banner } from '../../types';
import { SmartImage } from '../ui/SmartImage';

export const CampaignBanner = ({
  banner,
  className = '',
  priority = false,
  size = 'wide',
}: {
  banner: Banner;
  className?: string;
  priority?: boolean;
  size?: 'wide' | 'portrait' | 'tall' | 'compact';
}) => (
  <section className={`campaign campaign--${size} campaign--${banner.tone} campaign--align-${banner.align} ${className}`.trim()}>
    <div className="campaign__media">
      <SmartImage src={banner.image} alt={banner.imageAlt} aspect={size === 'portrait' ? '4 / 5' : size === 'tall' ? '3 / 4' : '16 / 9'} priority={priority} />
    </div>
    <div className="campaign__content">
      <p className="eyebrow">{banner.eyebrow}</p>
      <h2>
        {banner.title} {banner.italicWord && <em>{banner.italicWord}</em>}
      </h2>
      <p className="campaign__body">{banner.body}</p>
      <div className="campaign__ctas">
        <Link to={banner.primaryCta.href} className={`btn ${banner.tone === 'dark' ? 'btn--light' : 'btn--solid'}`}>
          {banner.primaryCta.label} <ArrowRight size={15} aria-hidden="true" />
        </Link>
        {banner.secondaryCta && (
          <Link to={banner.secondaryCta.href} className={`btn btn--ghost ${banner.tone === 'dark' ? 'btn--ghost-light' : ''}`}>
            {banner.secondaryCta.label}
          </Link>
        )}
      </div>
    </div>
    <span className="campaign__index" aria-hidden="true">G / {banner.id.slice(0, 2).toUpperCase()}</span>
  </section>
);
