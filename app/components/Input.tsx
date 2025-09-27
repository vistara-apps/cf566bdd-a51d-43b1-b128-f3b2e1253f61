'use client';

import { forwardRef } from 'react';
import { cn } from '@/lib/utils';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, ...props }, ref) => {
    return (
      <div className="space-y-2">
        {label && (
          <label className="block text-sm font-medium text-accent uppercase tracking-wide">
            {label}
          </label>
        )}
        <input
          className={cn(
            'cyber-border bg-surface text-fg px-4 py-3 w-full focus:neon-glow focus:outline-none transition-all duration-200',
            error && 'border-error',
            className
          )}
          ref={ref}
          {...props}
        />
        {error && (
          <p className="text-error text-xs font-medium">{error}</p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
