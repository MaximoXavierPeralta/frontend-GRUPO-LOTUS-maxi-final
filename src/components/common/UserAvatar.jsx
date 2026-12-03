import React from 'react';

export default function UserAvatar({
  src,
  name,
  isAdmin = false,
  variant = 'regular',
  referrerPolicy,
}) {
  const isCompact = variant === 'compact';
  const imageSize = isCompact ? 'w-6 h-6' : 'w-10 h-10';
  const fallbackSize = isCompact
    ? 'w-6 h-6 text-[10px]'
    : 'w-10 h-10 text-xs';
  const imageStyle = isAdmin
    ? isCompact
      ? 'border-2 border-amber-400'
      : 'border-2 border-amber-400 ring-2 ring-amber-400/20'
    : 'border border-purple-500/40';
  const fallbackStyle = isAdmin
    ? isCompact
      ? 'bg-amber-400 text-slate-950 font-black'
      : 'bg-amber-400 text-slate-950 shadow-md shadow-amber-400/30'
    : isCompact
      ? 'bg-purple-900 text-purple-200'
      : 'bg-purple-900/60 border border-purple-500/40 text-purple-200';
  const initials = (name || 'U').substring(0, 2).toUpperCase();

  if (src) {
    return (
      <img
        src={src}
        alt={name || 'Avatar'}
        referrerPolicy={referrerPolicy}
        className={`${imageSize} rounded-full object-cover ${isCompact ? '' : 'shadow-md'} ${imageStyle}`}
        onError={(event) => {
          event.currentTarget.style.display = 'none';
        }}
      />
    );
  }

  return (
    <div className={`${fallbackSize} rounded-full flex items-center justify-center font-bold ${fallbackStyle}`}>
      {initials}
    </div>
  );
}
