import { useId } from 'react';
import { AlertCircle } from 'lucide-react';

export const FormField = ({
  label,
  htmlFor,
  error,
  hint,
  required,
  optional,
  children,
  className = '',
}: {
  label: string;
  htmlFor?: string;
  error?: string;
  hint?: string;
  required?: boolean;
  optional?: boolean;
  children: React.ReactNode;
  className?: string;
}) => (
  <div className={`field ${error ? 'has-error' : ''} ${className}`.trim()}>
    <div className="field__label-row">
      <label className="field__label" htmlFor={htmlFor}>
        {label}
        {required && <span aria-hidden="true"> *</span>}
        {optional && <span className="field__optional">optional</span>}
      </label>
      {hint && <span className="field__hint">{hint}</span>}
    </div>
    {children}
    {error && (
      <p className="field__error" role="alert">
        <AlertCircle size={13} aria-hidden="true" /> {error}
      </p>
    )}
  </div>
);

export const CheckboxField = ({
  label,
  description,
  checked,
  onChange,
  name,
  disabled,
}: {
  label: string;
  description?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  name?: string;
  disabled?: boolean;
}) => {
  const id = useId();
  return (
    <div className="checkbox-field">
      <input
        type="checkbox"
        id={id}
        name={name}
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        disabled={disabled}
      />
      <div>
        <label htmlFor={id}>{label}</label>
        {description && <p>{description}</p>}
      </div>
    </div>
  );
};

export const Toggle = ({
  checked,
  onChange,
  label,
  description,
  disabled,
}: {
  checked: boolean;
  onChange: (value: boolean) => void;
  label: string;
  description?: string;
  disabled?: boolean;
}) => {
  const id = useId();
  return (
    <div className="toggle-field">
      <div>
        <label htmlFor={id}>{label}</label>
        {description && <p>{description}</p>}
      </div>
      <button
        type="button"
        id={id}
        role="switch"
        aria-checked={checked}
        aria-label={label}
        className={`switch ${checked ? 'is-on' : ''}`.trim()}
        onClick={() => onChange(!checked)}
        disabled={disabled}
      >
        <span className="switch__thumb" aria-hidden="true" />
      </button>
    </div>
  );
};
