import React from 'react';

const VARIANTS = {
  primary: 'bg-purple-600 hover:bg-purple-500 text-white',
  warning: 'bg-amber-400 hover:bg-amber-300 text-slate-950',
  success: 'bg-lime-400 text-slate-950',
};

export default function Button({
  variant = 'primary',
  className = '',
  children,
  ...props
}) {
  return (
    <button
      className={`${VARIANTS[variant] || VARIANTS.primary} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
