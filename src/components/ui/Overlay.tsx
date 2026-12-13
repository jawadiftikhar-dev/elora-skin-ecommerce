import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertTriangle, CheckCircle2, Info, X, XCircle } from 'lucide-react';
import { useRef } from 'react';
import { useEscape, useFocusTrap, useLockBody } from '../../hooks/useUI';
import { useUIStore } from '../../stores/useUIStore';

export const Modal = ({
  open,
  onClose,
  title,
  eyebrow,
  children,
  footer,
  size = 'md',
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  eyebrow?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}) => {
  const panelRef = useRef<HTMLDivElement>(null);
  useLockBody(open);
  useEscape(open, onClose);
  useFocusTrap(open, panelRef);
  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <motion.div
            ref={panelRef}
            className={`modal modal--${size}`}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            initial={{ opacity: 0, y: 18, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.99 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="modal__head">
              <div>
                {eyebrow && <p className="eyebrow">{eyebrow}</p>}
                <h2 id="modal-title" className="modal__title">{title}</h2>
              </div>
              <button type="button" className="icon-btn" onClick={onClose} aria-label="Close dialog">
                <X size={19} />
              </button>
            </div>
            <div className="modal__body">{children}</div>
            {footer && <div className="modal__footer">{footer}</div>}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
};

export const Drawer = ({
  open,
  onClose,
  title,
  side = 'right',
  children,
  footer,
  width = 'standard',
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  side?: 'left' | 'right';
  children: React.ReactNode;
  footer?: React.ReactNode;
  width?: 'standard' | 'wide';
}) => {
  const panelRef = useRef<HTMLDivElement>(null);
  useLockBody(open);
  useEscape(open, onClose);
  useFocusTrap(open, panelRef);
  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="overlay overlay--drawer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <motion.aside
            ref={panelRef}
            className={`drawer drawer--${side} drawer--${width}`}
            role="dialog"
            aria-modal="true"
            aria-labelledby="drawer-title"
            initial={{ x: side === 'right' ? '100%' : '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: side === 'right' ? '100%' : '-100%' }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="drawer__head">
              <h2 id="drawer-title" className="drawer__title">{title}</h2>
              <button type="button" className="icon-btn" onClick={onClose} aria-label={`Close ${title}`}>
                <X size={20} />
              </button>
            </div>
            <div className="drawer__body">{children}</div>
            {footer && <div className="drawer__footer">{footer}</div>}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
};

export const ConfirmDialog = ({
  open,
  onClose,
  onConfirm,
  title,
  description,
  confirmLabel = 'Confirm',
  destructive = false,
}: {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  description: string;
  confirmLabel?: string;
  destructive?: boolean;
}) => (
  <Modal
    open={open}
    onClose={onClose}
    title={title}
    eyebrow="Please confirm"
    size="sm"
    footer={
      <>
        <button type="button" className="btn btn--outline" onClick={onClose}>Cancel</button>
        <button
          type="button"
          className={`btn ${destructive ? 'btn--danger' : 'btn--solid'}`}
          onClick={() => {
            onConfirm();
            onClose();
          }}
        >
          {confirmLabel}
        </button>
      </>
    }
  >
    <div className="confirm-body">
      <span className={`confirm-body__icon ${destructive ? 'is-danger' : ''}`} aria-hidden="true">
        <AlertTriangle size={22} />
      </span>
      <p>{description}</p>
    </div>
  </Modal>
);

export const Toasts = () => {
  const toasts = useUIStore((state) => state.toasts);
  const dismiss = useUIStore((state) => state.dismissToast);
  if (typeof document === 'undefined') return null;

  return createPortal(
    <div className="toasts" aria-live="polite" aria-atomic="false">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            className={`toast toast--${toast.tone}`}
            initial={{ opacity: 0, x: 30, y: 10 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.24 }}
          >
            <span className="toast__icon" aria-hidden="true">
              {toast.tone === 'success' ? <CheckCircle2 size={18} /> : toast.tone === 'error' ? <XCircle size={18} /> : <Info size={18} />}
            </span>
            <div>
              <strong>{toast.title}</strong>
              {toast.description && <p>{toast.description}</p>}
            </div>
            <button type="button" className="toast__close" onClick={() => dismiss(toast.id)} aria-label="Dismiss message">
              <X size={15} />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>,
    document.body,
  );
};
