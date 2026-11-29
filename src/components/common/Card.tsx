import React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverable?: boolean;
}

export const Card: React.FC<CardProps> = ({ children, hoverable = false, className, ...props }) => {
  return (
    <div
      className={`
        bg-white rounded-3xl border border-slate-100 shadow-soft transition-all duration-300
        ${hoverable ? 'card-premium hover:border-primary-100' : ''}
        ${className || ''}
      `}
      {...props}
    >
      {children}
    </div>
  );
};

interface CardHeaderProps extends React.HTMLAttributes<HTMLDivElement> {}
export const CardHeader: React.FC<CardHeaderProps> = ({ children, className }) => (
  <div className={`p-6 border-b border-slate-50 ${className || ''}`}>{children}</div>
);

interface CardContentProps extends React.HTMLAttributes<HTMLDivElement> {}
export const CardContent: React.FC<CardContentProps> = ({ children, className }) => (
  <div className={`p-6 ${className || ''}`}>{children}</div>
);

interface CardFooterProps extends React.HTMLAttributes<HTMLDivElement> {}
export const CardFooter: React.FC<CardFooterProps> = ({ children, className }) => (
  <div className={`p-6 border-t border-slate-50 ${className || ''}`}>{children}</div>
);