import { Star } from 'lucide-react';
import { formatPrice } from '../../utils/format';

export const Price = ({
  price,
  compareAt,
  className = '',
}: {
  price: number;
  compareAt?: number;
  className?: string;
}) => (
  <span className={`price ${className}`.trim()}>
    <span className="price__current">{formatPrice(price)}</span>
    {compareAt && compareAt > price ? <s className="price__was">{formatPrice(compareAt)}</s> : null}
  </span>
);

export const Stars = ({
  rating,
  count,
  size = 13,
  showValue = true,
  className = '',
}: {
  rating: number;
  count?: number;
  size?: number;
  showValue?: boolean;
  className?: string;
}) => {
  if (!rating) {
    return <span className={`stars stars--empty ${className}`.trim()}>New formula</span>;
  }
  return (
    <span className={`stars ${className}`.trim()} aria-label={`Rated ${rating} out of 5`}>
      <span className="stars__icons" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            size={size}
            fill={rating >= star - 0.25 ? 'currentColor' : 'none'}
            strokeWidth={1.4}
            className={rating >= star - 0.25 ? 'is-filled' : ''}
          />
        ))}
      </span>
      {showValue && <span className="stars__value">{rating.toFixed(1)}{count ? ` (${count})` : ''}</span>}
    </span>
  );
};

export const Badge = ({
  children,
  tone = 'neutral',
  className = '',
}: {
  children: React.ReactNode;
  tone?: 'neutral' | 'sage' | 'blush' | 'sand' | 'danger' | 'gold' | 'ink';
  className?: string;
}) => <span className={`badge badge--${tone} ${className}`.trim()}>{children}</span>;

export const QuantityStepper = ({
  value,
  onChange,
  min = 1,
  max = 20,
  label = 'Quantity',
}: {
  value: number;
  onChange: (next: number) => void;
  min?: number;
  max?: number;
  label?: string;
}) => (
  <div className="quantity" role="group" aria-label={label}>
    <button
      type="button"
      onClick={() => onChange(Math.max(min, value - 1))}
      disabled={value <= min}
      aria-label="Decrease quantity"
    >
      −
    </button>
    <input
      type="number"
      inputMode="numeric"
      min={min}
      max={max}
      value={value}
      aria-label={label}
      placeholder="1"
      onChange={(event) => {
        const next = Number(event.target.value);
        if (Number.isFinite(next)) onChange(Math.min(max, Math.max(min, next)));
      }}
    />
    <button
      type="button"
      onClick={() => onChange(Math.min(max, value + 1))}
      disabled={value >= max}
      aria-label="Increase quantity"
    >
      +
    </button>
  </div>
);
