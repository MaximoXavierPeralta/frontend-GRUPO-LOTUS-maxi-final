import React from 'react';
import { Star } from 'lucide-react';

const STAR_CLASS_NAME = 'w-3.5 h-3.5 text-slate-300 fill-slate-300';
const RATING_VALUE_CLASS_NAME = 'text-slate-300';

export default function RatingDisplay({
  value,
  max,
  className = '',
}) {
  return (
    <span className={`inline-flex items-center gap-1 ${className}`}>
      <Star className={STAR_CLASS_NAME} aria-hidden="true" />
      <span className={RATING_VALUE_CLASS_NAME}>
        {value || 0}{max !== undefined ? ` / ${max}` : ''}
      </span>
    </span>
  );
}
