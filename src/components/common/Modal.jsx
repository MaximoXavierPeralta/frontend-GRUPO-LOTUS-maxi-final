import React from 'react';

const VARIANTS = {
  animeForm: {
    overlay: 'p-4',
    panel: 'bg-kiroku-card border border-kiroku-border rounded-2xl max-w-lg w-full p-6 flex flex-col gap-5 shadow-2xl max-h-[90vh] overflow-y-auto',
  },
  genrePatch: {
    overlay: 'p-4',
    panel: 'bg-kiroku-card border border-amber-400/40 rounded-2xl max-w-md w-full p-6 flex flex-col gap-4 shadow-2xl',
  },
  detail: {
    overlay: 'p-3 sm:p-4',
    panel: 'bg-kiroku-card border border-kiroku-border-light rounded-3xl max-w-2xl w-full p-5 sm:p-6 flex flex-col gap-5 shadow-2xl relative max-h-[90vh] overflow-y-auto',
  },
};

export default function Modal({
  children,
  onClose,
  closeOnBackdrop = false,
  variant = 'animeForm',
}) {
  const styles = VARIANTS[variant] || VARIANTS.animeForm;

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm ${styles.overlay}`}
      onClick={closeOnBackdrop ? onClose : undefined}
    >
      <div
        className={styles.panel}
        onClick={closeOnBackdrop ? (event) => event.stopPropagation() : undefined}
      >
        {children}
      </div>
    </div>
  );
}
