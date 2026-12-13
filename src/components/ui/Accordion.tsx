import { useId, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useReduced } from '../../hooks/useUI';

export interface AccordionItem {
  id?: string;
  title: string;
  content: React.ReactNode;
  meta?: string;
}

export const Accordion = ({
  items,
  defaultOpen = 0,
  className = '',
  allowMultiple = false,
}: {
  items: AccordionItem[];
  defaultOpen?: number;
  className?: string;
  allowMultiple?: boolean;
}) => {
  const [open, setOpen] = useState<number[]>(defaultOpen >= 0 ? [defaultOpen] : []);
  const baseId = useId();
  const reduced = useReduced();

  const toggle = (index: number) => {
    if (allowMultiple) {
      setOpen((current) => (current.includes(index) ? current.filter((value) => value !== index) : [...current, index]));
    } else {
      setOpen((current) => (current.includes(index) ? [] : [index]));
    }
  };

  return (
    <div className={`accordion ${className}`.trim()}>
      {items.map((item, index) => {
        const expanded = open.includes(index);
        const buttonId = `${baseId}-button-${index}`;
        const panelId = `${baseId}-panel-${index}`;
        return (
          <div className={`accordion__item ${expanded ? 'is-open' : ''}`} key={item.id ?? item.title}>
            <h3 className="accordion__heading">
              <button
                type="button"
                id={buttonId}
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() => toggle(index)}
                className="accordion__trigger"
              >
                <span>{item.title}</span>
                <span className="accordion__meta">
                  {item.meta && <span>{item.meta}</span>}
                  <ChevronDown size={17} aria-hidden="true" />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {expanded && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={reduced ? false : { height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={reduced ? undefined : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                  style={{ overflow: 'hidden' }}
                >
                  <div className="accordion__content">{item.content}</div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
};
