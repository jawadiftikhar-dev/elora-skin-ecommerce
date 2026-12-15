import { ArrowRight, X } from 'lucide-react';
import type { ReactNode } from 'react';

export const AdminPageHeader = ({
  eyebrow,
  title,
  description,
  actions,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  actions?: ReactNode;
}) => (
  <header className="admin-page-head">
    <div>
      <p className="admin-eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      {description && <p>{description}</p>}
    </div>
    {actions && <div className="admin-page-head__actions">{actions}</div>}
  </header>
);

export const AdminCard = ({
  title,
  subtitle,
  action,
  children,
  className = '',
  padded = true,
}: {
  title?: ReactNode;
  subtitle?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
  padded?: boolean;
}) => (
  <section className={`admin-card ${className}`.trim()}>
    {(title || action) && (
      <div className="admin-card__head">
        <div>
          {title && <h2>{title}</h2>}
          {subtitle && <p>{subtitle}</p>}
        </div>
        {action}
      </div>
    )}
    <div className={padded ? 'admin-card__body' : ''}>{children}</div>
  </section>
);

export const AdminStat = ({
  label,
  value,
  meta,
  icon,
  tone = 'default',
}: {
  label: string;
  value: ReactNode;
  meta?: ReactNode;
  icon?: ReactNode;
  tone?: 'default' | 'sage' | 'gold' | 'blush' | 'forest';
}) => (
  <div className={`admin-stat admin-stat--${tone}`}>
    <div className="admin-stat__top">
      <span>{label}</span>
      {icon && <span className="admin-stat__icon" aria-hidden="true">{icon}</span>}
    </div>
    <strong>{value}</strong>
    {meta && <div className="admin-stat__meta">{meta}</div>}
  </div>
);

export const AdminToolbar = ({ children, end }: { children: ReactNode; end?: ReactNode }) => (
  <div className="admin-toolbar">
    <div className="admin-toolbar__start">{children}</div>
    {end && <div className="admin-toolbar__end">{end}</div>}
  </div>
);

export const AdminSearch = ({ value, onChange, placeholder = 'Search…', label = 'Search' }: { value: string; onChange: (value: string) => void; placeholder?: string; label?: string }) => (
  <label className="admin-search">
    <span className="sr-only">{label}</span>
    <input type="search" value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} />
  </label>
);

export const AdminEmpty = ({ title, description, action }: { title: string; description: string; action?: ReactNode }) => (
  <div className="admin-empty">
    <span className="admin-empty__mark" aria-hidden="true">G</span>
    <h3>{title}</h3>
    <p>{description}</p>
    {action}
  </div>
);

export const AdminNote = ({ children, tone = 'neutral' }: { children: ReactNode; tone?: 'neutral' | 'warning' | 'sage' }) => (
  <div className={`admin-note admin-note--${tone}`}>{children}</div>
);

export const AdminChip = ({ children, tone = 'neutral' }: { children: ReactNode; tone?: 'neutral' | 'sage' | 'gold' | 'danger' | 'blush' }) => (
  <span className={`admin-chip admin-chip--${tone}`}>{children}</span>
);

export const AdminTableEmpty = ({ colSpan, title, description }: { colSpan: number; title: string; description: string }) => (
  <tr>
    <td colSpan={colSpan}>
      <div className="admin-table-empty">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </td>
  </tr>
);

export const InlineEditActions = ({ onEdit, onDelete, extra }: { onEdit?: () => void; onDelete?: () => void; extra?: ReactNode }) => (
  <div className="admin-row-actions">
    {extra}
    {onEdit && <button type="button" className="admin-text-btn" onClick={onEdit}>Edit</button>}
    {onDelete && <button type="button" className="admin-text-btn admin-text-btn--danger" onClick={onDelete}>Delete</button>}
  </div>
);

export const AdminPagination = ({ page, pages, onChange, total }: { page: number; pages: number; onChange: (page: number) => void; total: number }) => (
  <div className="admin-pagination">
    <span>{total} records · page {page} of {Math.max(1, pages)}</span>
    <div>
      <button type="button" className="admin-page-btn" disabled={page <= 1} onClick={() => onChange(page - 1)} aria-label="Previous page">
        <ArrowRight size={13} style={{ transform: 'rotate(180deg)' }} />
      </button>
      {Array.from({ length: Math.min(pages, 5) }, (_, index) => {
        const pageNumber = index + 1;
        return <button key={pageNumber} type="button" className={`admin-page-btn ${page === pageNumber ? 'is-active' : ''}`} onClick={() => onChange(pageNumber)}>{pageNumber}</button>;
      })}
      <button type="button" className="admin-page-btn" disabled={page >= pages} onClick={() => onChange(page + 1)} aria-label="Next page">
        <ArrowRight size={13} />
      </button>
    </div>
  </div>
);

export const AdminModalClose = ({ onClick }: { onClick: () => void }) => (
  <button type="button" className="icon-btn" onClick={onClick} aria-label="Close"><X size={18} /></button>
);
