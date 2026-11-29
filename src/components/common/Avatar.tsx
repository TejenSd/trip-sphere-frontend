import React from 'react';
import { User } from 'lucide-react';
import { cn } from '@/utils/cn';

interface AvatarProps {
  src?: string | null;
  alt?: string;
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'xs';
}

export const Avatar: React.FC<AvatarProps> = ({ src, alt, className, size = 'md' }) => {
  const sizes = {
    xs: 'w-6 h-6',
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16',
  };

  return (
    <div className={cn('relative flex-shrink-0 overflow-hidden rounded-full border border-slate-200 bg-slate-100 shadow-sm', sizes[size], className)}>
      {src ? (
        <img
          src={src}
          alt={alt || 'Avatar'}
          className="h-full w-full object-cover"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center text-slate-400">
          <User className="h-full w-full" />
        </div>
      )}
    </div>
  );
};