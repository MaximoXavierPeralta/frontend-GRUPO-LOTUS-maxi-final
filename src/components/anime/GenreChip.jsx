import React from 'react';

const COLOR_CLASS_NAME = 'bg-kiroku-card-hover text-blue-300 border border-kiroku-border-light';
const VARIANTS = {
  catalog: 'px-1.5 py-0.2 rounded-md text-[9px] font-medium',
  detail: 'px-2.5 py-0.5 rounded-lg text-[11px] font-semibold',
  admin: 'px-2 py-0.5 rounded-md text-[10px]',
};

export default function GenreChip({ children, variant = 'catalog' }) {
  return (
    <span className={`${COLOR_CLASS_NAME} ${VARIANTS[variant] || VARIANTS.catalog}`}>
      {children}
    </span>
  );
}
