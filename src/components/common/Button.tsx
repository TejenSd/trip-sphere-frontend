import React from 'react';
import { cn } from '@/utils/cn';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'gradient';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  asChild?: boolean;
}

const variants: Record<ButtonVariant, string> = {
  primary: 'bg-primary-600 text-white hover:bg-primary-700 focus:ring-primary-500 shadow-lg shadow-primary-200',
  secondary: 'bg-slate-900 text-white hover:bg-slate-800 focus:ring-slate-500 shadow-lg shadow-slate-200',
  outline: 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 focus:ring-slate-500 shadow-sm',
  ghost: 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 focus:ring-slate-500',
  danger: 'bg-rose-600 text-white hover:bg-rose-700 focus:ring-rose-500 shadow-lg shadow-rose-200',
  gradient: 'btn-gradient hover:from-primary-500 hover:to-primary-600',
};

const sizes: Record<ButtonSize, string> = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2.5 text-sm font-medium',
  lg: 'px-6 py-3 text-base font-medium',
};

export const Button = React.forwardRef<
  HTMLElement,
  ButtonProps & React.ButtonHTMLAttributes<HTMLButtonElement> & { asChild?: boolean }
>(
  ({ className, variant = 'primary', size = 'md', isLoading, disabled, asChild, children, ...props }, ref) => {
    const Comp = asChild ? React.Fragment : 'button';

    return (
      <Comp
        ref={ref as any}
        {...(!asChild && {
          className: cn(
            'inline-flex items-center justify-center rounded-2xl font-medium transition-all duration-300 disabled:opacity-50 disabled:pointer-events-none active:scale-95',
            variants[variant],
            sizes[size],
            className
          ),
          disabled: disabled || isLoading,
          ...props,
        })}
        {...(asChild && props)}
      >
        {isLoading && !asChild && (
          <svg className="animate-spin -ml-1 mr-2 h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
        )}
        {children}
      </Comp>
    );
  }
);

Button.displayName = 'Button';