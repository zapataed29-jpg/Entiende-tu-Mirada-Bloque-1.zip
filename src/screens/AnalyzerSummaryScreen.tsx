import { ANALYZER_STEPS } from '../data/analyzerSteps';
import { EyeProfile } from '../types';

interface AnalyzerSummaryScreenProps {
  eyeProfile: EyeProfile;
  onBackToLastStep: () => void;
  onEditStep: (stepIndex: number) => void;
  onViewResults: () => void;
}

export function AnalyzerSummaryScreen({
  eyeProfile,
  onBackToLastStep,
  onEditStep,
  onViewResults,
}: AnalyzerSummaryScreenProps) {
  return (
    <div className="min-h-screen flex flex-col max-w-md md:max-w-3xl mx-auto px-page-margin py-gutter-lg gap-gutter-lg">
      {/* Cabecera contextual */}
      <header className="flex items-center justify-between gap-gutter-md">
        <button
          type="button"
          onClick={onBackToLastStep}
          aria-label="Volver al último paso"
          className="inline-flex items-center justify-center w-[44px] h-[44px] rounded-full bg-surface-container text-on-surface border border-outline-variant hover:bg-surface-container-soft transition-colors duration-state-change"
        >
          <span className="material-symbols-outlined text-[20px]">arrow_back</span>
        </button>

        <span className="font-mono text-mono-xs text-primary uppercase tracking-wider">
          Resumen de observación
        </span>
      </header>

      {/* Título */}
      <section className="flex flex-col gap-gutter-xs">
        <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
          Así has identificado tus ojos
        </h1>
        <p className="font-body text-body-md text-on-surface-variant text-pretty">
          Puedes revisar o ajustar cualquiera de tus selecciones antes de pasar a tu orientación.
        </p>
      </section>

      {/* Resumen visual de las 5 categorías */}
      <section className="grid grid-cols-1 gap-gutter-sm">
        {ANALYZER_STEPS.map((step, index) => {
          const vals = eyeProfile[step.key] || [];
          const formatted = vals.join(' · ');
          return (
            <article
              key={step.key}
              className="bg-surface-container rounded-DEFAULT border border-outline-variant p-gutter-md flex items-center justify-between gap-gutter-md"
            >
              <div className="flex flex-col gap-gutter-xs min-w-0">
                <span className="font-mono text-mono-xs text-on-surface-variant uppercase">
                  {step.summaryLabel}
                </span>
                <p className="font-title text-title-lg text-on-surface">
                  {formatted}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onEditStep(index)}
                className="inline-flex items-center gap-gutter-xs min-h-[36px] px-gutter-md py-gutter-xs rounded-full border border-outline-variant text-primary font-label text-label-md hover:bg-surface-container-soft transition-colors duration-state-change shrink-0"
              >
                <span className="whitespace-nowrap shrink-0">Editar</span>
              </button>
            </article>
          );
        })}
      </section>

      {/* Recordatorio orientativo (no diagnóstico) */}
      <section className="rounded-md bg-surface-container-soft border border-outline-variant p-gutter-md flex items-start gap-gutter-sm">
        <span
          className="material-symbols-outlined text-[18px] text-ciruela-oscuro shrink-0 mt-0.5"
          aria-hidden="true"
        >
          lightbulb
        </span>
        <p className="font-body text-body-sm text-on-surface-variant text-pretty">
          Esta es una orientación basada en tu propia observación, no un diagnóstico ni una clasificación definitiva. Algunas características pueden coexistir.
        </p>
      </section>

      {/* Acción principal hacia Resultados */}
      <footer className="mt-auto pt-gutter-xs">
        <button
          type="button"
          onClick={onViewResults}
          className="w-full inline-flex items-center justify-center gap-gutter-sm min-h-[48px] px-gutter-xl py-gutter-sm rounded-full bg-primary text-on-primary hover:bg-ciruela-oscuro active:scale-[0.98] transition-all duration-state-change"
        >
          <span className="font-label text-label-lg whitespace-nowrap shrink-0">
            Ver mi orientación
          </span>
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            arrow_forward
          </span>
        </button>
      </footer>
    </div>
  );
}
