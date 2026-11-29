import React from 'react';

interface CheckboxProps {
  label?: string;
  error?: string;
  checked?: boolean;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
  id?: string;
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, label, error, checked, onChange, id, ...props }, ref) => {
    const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');

    return (
      <div className="mb-4 flex items-start">
        <input
          ref={ref}
          id={inputId}
          type="checkbox"
          className={`
            w-4 h-4 rounded border-slate-300 text-primary-600
            focus:ring-primary-500 focus:ring-2
            ${error ? 'border-rose-500' : ''}
            transition-all duration-200
          `}
          checked={checked}
          onChange={onChange}
          {...props}
        />
        {label && (
          <label
            htmlFor={inputId}
            className="ml-2 text-sm text-slate-700 cursor-pointer"
          >
            {label}
          </label>
        )}
        {error && (
          <p className="ml-6 mt-1 text-xs text-rose-600">{error}</p>
        )}
      </div>
    );
  }
);

Checkbox.displayName = 'Checkbox';