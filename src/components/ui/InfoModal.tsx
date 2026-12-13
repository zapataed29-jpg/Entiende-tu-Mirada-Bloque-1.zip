import React, { useEffect } from 'react';

interface InfoModalProps {
  isOpen: boolean;
  title: string;
  eyebrow?: string;
  onClose: () => void;
  children: React.ReactNode;
}

export function InfoModal({
  isOpen,
  title,
  eyebrow,
  onClose,
  children,
}: InfoModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-30 bg-on-surface/40 flex items-center justify-center p-page-margin"
      role="dialog"
      aria-modal="true"
      aria-labelledby="info-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-surface-container rounded-lg border border-outline-variant p-gutter-lg w-full max-w-sm shadow-[0_12px_36px_rgba(97,35,66,0.16)] flex flex-col gap-gutter-md">
        <div className="flex items-start justify-between gap-gutter-sm">
          <div className="flex flex-col gap-gutter-xs">
            {eyebrow && (
              <span className="font-mono text-mono-xs text-primary uppercase tracking-wider">
                {eyebrow}
              </span>
            )}
            <h2
              id="info-modal-title"
              className="font-headline text-headline-md text-on-surface"
            >
              {title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar diálogo"
            className="inline-flex items-center justify-center w-[40px] h-[40px] rounded-full bg-surface text-on-surface border border-outline-variant hover:bg-surface-container-soft transition-colors duration-state-change shrink-0"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>

        {children}
      </div>
    </div>
  );
}
