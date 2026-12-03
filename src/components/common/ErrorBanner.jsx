import React from 'react';
import { AlertTriangle } from 'lucide-react';

const ERROR_COLOR_CLASS_NAME = 'bg-rose-950/40 border border-rose-800/40 text-rose-300';
const VARIANTS = {
  catalog: 'p-4 rounded-2xl flex items-center gap-3',
  profile: 'p-3 rounded-xl flex items-center justify-center gap-2 text-center',
  admin: 'p-3.5 rounded-xl flex items-center gap-2',
  users: 'p-4 rounded-xl flex items-center gap-2',
};

export default function ErrorBanner({ message, variant = 'admin' }) {
  if (!message) return null;

  return (
    <div
      role="alert"
      className={`text-xs ${ERROR_COLOR_CLASS_NAME} ${VARIANTS[variant] || VARIANTS.admin}`}
    >
      <AlertTriangle className="w-4 h-4 flex-shrink-0" />
      <span>{message}</span>
    </div>
  );
}
