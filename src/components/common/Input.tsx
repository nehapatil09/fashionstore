import React, { InputHTMLAttributes } from 'react';
import { clsx } from 'clsx';

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export default function Input({
  label,
  error,
  hint,
  leftIcon,
  rightIcon,
  className,
  id,
  ...props
}: Props) {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');

  return (
    <div className="w-full">
      {label && (
        <label htmlFor={inputId} className="block text-xs font-sans font-medium text-neutral-600 mb-1.5 tracking-wide uppercase">
          {label}
        </label>
      )}
      <div className="relative">
        {leftIcon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400">
            {leftIcon}
          </div>
        )}
        <input
          id={inputId}
          className={clsx(
            'w-full border rounded-lg font-sans text-sm text-neutral-900 placeholder-neutral-400 outline-none transition-all duration-200',
            'focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500',
            error ? 'border-red-400 bg-red-50' : 'border-neutral-200 bg-white hover:border-neutral-300',
            leftIcon ? 'pl-10' : 'pl-3.5',
            rightIcon ? 'pr-10' : 'pr-3.5',
            'py-2.5',
            className
          )}
          {...props}
        />
        {rightIcon && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400">
            {rightIcon}
          </div>
        )}
      </div>
      {error && <p className="mt-1.5 text-xs text-red-500 font-sans">{error}</p>}
      {hint && !error && <p className="mt-1.5 text-xs text-neutral-400 font-sans">{hint}</p>}
    </div>
  );
}
