import { useState } from 'react';
import { FEATURED_SCHEMA_DETAIL } from '../data/librarySchemas';

interface ShareSchemaScreenProps {
  onClose: () => void;
}

export function ShareSchemaScreen({ onClose }: ShareSchemaScreenProps) {
  const [selectedFormat, setSelectedFormat] = useState<'none' | 'png' | 'pdf'>(
    'none'
  );

  const feedbackText =
    selectedFormat === 'png'
      ? 'Vista previa en formato Imagen PNG seleccionada (prototipo visual; la descarga real se conectará en una etapa posterior). No incluye datos personales ni resultados.'
      : selectedFormat === 'pdf'
      ? 'Vista previa en formato Documento PDF seleccionada (prototipo visual; la descarga real se conectará en una etapa posterior). No incluye datos personales ni resultados.'
      : 'El material compartido no incluye fotografías personales, resultados del analizador, progreso ni conversaciones del tutor. (Vista previa visual lista para exportación).';

  return (
    <div className="min-h-screen flex flex-col justify-between max-w-md md:max-w-xl mx-auto px-page-margin py-gutter-lg gap-gutter-lg">
      {/* Cabecera de panel */}
      <header className="flex items-center justify-between gap-gutter-md">
        <div className="flex flex-col">
          <span className="font-mono text-mono-xs text-primary uppercase tracking-wider">
            Vista previa para compartir
          </span>
          <h1 className="font-headline text-headline-md text-on-surface">
            Compartir esquema
          </h1>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar vista de compartir"
          className="inline-flex items-center justify-center w-[44px] h-[44px] rounded-full bg-surface-container text-on-surface border border-outline-variant hover:bg-surface-container-soft transition-colors duration-state-change"
        >
          <span className="material-symbols-outlined text-[20px]">close</span>
        </button>
      </header>

      {/* Tarjeta editorial compartible */}
      <section className="bg-surface-container rounded-lg border border-outline-variant p-gutter-lg shadow-[0_8px_28px_rgba(97,35,66,0.08)] flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between border-b border-outline-variant pb-gutter-sm gap-gutter-sm">
          <span className="font-mono text-mono-xs text-primary uppercase tracking-wider">
            Entiende tu Mirada · Automaquillaje sin Error
          </span>
          <span className="font-mono text-mono-xs text-on-surface-variant tabular-nums shrink-0">
            {FEATURED_SCHEMA_DETAIL.sheetCounter}
          </span>
        </div>

        <div className="flex flex-col gap-gutter-xs">
          <h2 className="font-headline text-headline-md text-on-surface">
            {FEATURED_SCHEMA_DETAIL.title}
          </h2>
          <p className="font-body text-body-sm text-on-surface-variant text-pretty">
            {FEATURED_SCHEMA_DETAIL.shareSummaryText}
          </p>
        </div>

        <div className="rounded-DEFAULT bg-surface-container-soft border border-outline-variant p-gutter-md flex flex-col gap-gutter-xs">
          <span className="font-mono text-mono-xs text-ciruela-oscuro uppercase">
            Zonas y técnica relacionada
          </span>
          <p className="font-body text-body-sm text-on-surface">
            {FEATURED_SCHEMA_DETAIL.shareZonesLine}
          </p>
          <p className="font-label text-label-md text-primary">
            Técnica: {FEATURED_SCHEMA_DETAIL.relatedTechnique}
          </p>
        </div>

        <div className="rounded-DEFAULT bg-champagne/40 border border-outline-variant p-gutter-md flex flex-col gap-gutter-xs">
          <span className="font-label text-label-sm text-on-champagne uppercase">
            Consejo de adaptación
          </span>
          <p className="font-body text-body-sm text-on-champagne text-pretty">
            {FEATURED_SCHEMA_DETAIL.adaptationTip}
          </p>
        </div>

        <p className="font-body text-body-sm text-on-surface-variant italic border-t border-outline-variant pt-gutter-sm">
          {FEATURED_SCHEMA_DETAIL.shareQuote}
        </p>
      </section>

      {/* Opciones de formato (prototipo visual) y privacidad */}
      <section className="flex flex-col gap-gutter-md">
        <div className="grid grid-cols-2 gap-gutter-md">
          <button
            type="button"
            onClick={() => setSelectedFormat('png')}
            aria-pressed={selectedFormat === 'png'}
            className={`min-h-[48px] px-gutter-md py-gutter-sm rounded-full transition-colors duration-state-change inline-flex items-center justify-center gap-gutter-xs font-label text-label-md ${
              selectedFormat === 'png' || selectedFormat === 'none'
                ? 'bg-primary text-on-primary hover:bg-ciruela-oscuro'
                : 'bg-surface-container border border-outline-variant text-primary hover:bg-surface-container-soft'
            }`}
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              image
            </span>
            <span className="whitespace-nowrap shrink-0">Imagen PNG</span>
          </button>

          <button
            type="button"
            onClick={() => setSelectedFormat('pdf')}
            aria-pressed={selectedFormat === 'pdf'}
            className={`min-h-[48px] px-gutter-md py-gutter-sm rounded-full transition-colors duration-state-change inline-flex items-center justify-center gap-gutter-xs font-label text-label-md ${
              selectedFormat === 'pdf'
                ? 'bg-primary text-on-primary hover:bg-ciruela-oscuro'
                : 'bg-surface-container border border-outline-variant text-primary hover:bg-surface-container-soft'
            }`}
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              picture_as_pdf
            </span>
            <span className="whitespace-nowrap shrink-0">Documento PDF</span>
          </button>
        </div>

        <div className="rounded-DEFAULT bg-surface-container-soft border border-outline-variant p-gutter-md flex items-start gap-gutter-sm">
          <span
            className="material-symbols-outlined text-[18px] text-ciruela-oscuro shrink-0 mt-0.5"
            aria-hidden="true"
          >
            shield
          </span>
          <p className="font-body text-body-sm text-on-surface-variant text-pretty">
            {feedbackText}
          </p>
        </div>
      </section>
    </div>
  );
}
