import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronRight, Minus } from 'lucide-react';
import { useReduced } from '../../hooks/useUI';

export const Reveal = ({
  children,
  delay = 0,
  y = 22,
  className = '',
  as = 'div',
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: 'div' | 'section' | 'li' | 'article';
}) => {
  const reduced = useReduced();
  const Component = motion[as];
  if (reduced) return <div className={className}>{children}</div>;
  return (
    <Component
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </Component>
  );
};

export const SectionHeading = ({
  index,
  eyebrow,
  title,
  description,
  action,
  align = 'left',
  tone = 'default',
}: {
  index?: string;
  eyebrow?: string;
  title: React.ReactNode;
  description?: string;
  action?: { label: string; to: string };
  align?: 'left' | 'center';
  tone?: 'default' | 'light';
}) => (
  <header className={`section-head section-head--${align} section-head--${tone}`}>
    <div className="section-head__topline">
      {index && <span className="section-head__index">{index}</span>}
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <span className="section-head__rule" aria-hidden="true" />
    </div>
    <div className="section-head__row">
      <h2 className="section-head__title">{title}</h2>
      {action && (
        <Link to={action.to} className="text-link section-head__action">
          {action.label} <ArrowRight size={14} aria-hidden="true" />
        </Link>
      )}
    </div>
    {description && <p className="section-head__description">{description}</p>}
  </header>
);

export const Breadcrumbs = ({ items }: { items: Array<{ label: string; to?: string }> }) => (
  <nav aria-label="Breadcrumb" className="breadcrumbs">
    <ol>
      <li>
        <Link to="/">Home</Link>
      </li>
      {items.map((item) => (
        <li key={`${item.label}-${item.to ?? ''}`}>
          {item.to ? <Link to={item.to}>{item.label}</Link> : <span aria-current="page">{item.label}</span>}
        </li>
      ))}
    </ol>
  </nav>
);

export const EmptyState = ({
  icon,
  title,
  description,
  action,
  children,
  compact = false,
}: {
  icon?: React.ReactNode;
  title: string;
  description: string;
  action?: { label: string; to: string };
  children?: React.ReactNode;
  compact?: boolean;
}) => (
  <div className={`empty-state ${compact ? 'empty-state--compact' : ''}`.trim()}>
    {icon && <div className="empty-state__icon" aria-hidden="true">{icon}</div>}
    <h3>{title}</h3>
    <p>{description}</p>
    {action && (
      <Link to={action.to} className="btn btn--solid">
        {action.label} <ArrowRight size={15} aria-hidden="true" />
      </Link>
    )}
    {children}
  </div>
);

export const Skeleton = ({ className = '' }: { className?: string }) => (
  <span className={`skeleton ${className}`.trim()} aria-hidden="true" />
);

export const KeyValue = ({ label, value }: { label: string; value: React.ReactNode }) => (
  <div className="key-value">
    <dt>{label}</dt>
    <dd>{value}</dd>
  </div>
);

export const RuleList = ({ items }: { items: string[] }) => (
  <ul className="rule-list">
    {items.map((item) => (
      <li key={item}>
        <Minus size={14} aria-hidden="true" />
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

export const InlineLink = ({ to, children }: { to: string; children: React.ReactNode }) => (
  <Link to={to} className="inline-link">
    {children} <ChevronRight size={13} aria-hidden="true" />
  </Link>
);
