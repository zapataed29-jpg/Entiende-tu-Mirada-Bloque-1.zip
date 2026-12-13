import { useEffect, useState } from 'react';
import { AnalyzerStepSvg } from '../components/analyzer/EyeDiagramSvg';
import { ANALYZER_STEPS } from '../data/analyzerSteps';
import { EyeCategoryKey, EyeProfile } from '../types';

interface AnalyzerStepsScreenProps {
  currentStepIndex: number; // 0..4
  eyeProfile: EyeProfile;
  onChangeStepIndex: (index: number) => void;
  onUpdateCategory: (key: EyeCategoryKey, values: string[]) => void;
  onBackToIntro: () => void;
  onFinishToSummary: () => void;
}

export function AnalyzerStepsScreen({
  currentStepIndex,
  eyeProfile,
  onChangeStepIndex,
  onUpdateCategory,
  onBackToIntro,
  onFinishToSummary,
}: AnalyzerStepsScreenProps) {
  const [activeHotspotIndex, setActiveHotspotIndex] = useState<number | null>(
    null
  );

  const step = ANALYZER_STEPS[currentStepIndex] ?? ANALYZER_STEPS[0];
  const stepNum = currentStepIndex + 1;
  const selectedArr = eyeProfile[step.key] || [];
  const activeHotspot =
    activeHotspotIndex !== null ? step.hotspots[activeHotspotIndex] : null;

  useEffect(() => {
    setActiveHotspotIndex(null);
  }, [currentStepIndex]);

  const handleToggleOption = (opt: string) => {
    if (opt === step.unsureOption) {
      onUpdateCategory(step.key, [opt]);
      return;
    }

    const withoutUnsure = selectedArr.filter(
      (item) => item !== step.unsureOption
    );
    const exists = withoutUnsure.includes(opt);
    if (exists) {
      const next = withoutUnsure.filter((item) => item !== opt);
      onUpdateCategory(step.key, next.length > 0 ? next : [step.unsureOption]);
    } else {
      onUpdateCategory(step.key, [...withoutUnsure, opt]);
    }
  };

  const handleGoBack = () => {
    if (currentStepIndex > 0) {
      onChangeStepIndex(currentStepIndex - 1);
    } else {
      onBackToIntro();
    }
  };

  const handleGoNext = () => {
    if (currentStepIndex < ANALYZER_STEPS.length - 1) {
      onChangeStepIndex(currentStepIndex + 1);
    } else {
      onFinishToSummary();
    }
  };

  return (
    <div className="min-h-screen flex flex-col max-w-md md:max-w-3xl mx-auto px-page-margin py-gutter-lg gap-gutter-md">
      {/* Cabecera con progreso */}
      <header className="flex flex-col gap-gutter-sm">
        <div className="flex items-center justify-between gap-gutter-md">
          <button
            type="button"
            onClick={handleGoBack}
            aria-label="Volver al paso anterior"
            className="inline-flex items-center justify-center w-[44px] h-[44px] rounded-full bg-surface-container text-on-surface border border-outline-variant hover:bg-surface-container-soft transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-[20px]">arrow_back</span>
          </button>

          <span className="font-mono text-mono-sm text-primary tabular-nums">
            Paso {stepNum} de 5
          </span>
        </div>

        <div
          className="w-full h-1.5 bg-outline-variant rounded-full overflow-hidden"
          role="progressbar"
          aria-valuemin={1}
          aria-valuemax={5}
          aria-valuenow={stepNum}
        >
          <div
            className="h-full bg-primary rounded-full transition-all duration-surface-enter"
            style={{ width: `${stepNum * 20}%` }}
          />
        </div>
      </header>

      {/* Título y explicación del paso */}
      <section className="flex flex-col gap-gutter-xs">
        <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
          {step.title}
        </h1>
        <p className="font-body text-body-md text-on-surface-variant text-pretty">
          {step.desc}
        </p>
      </section>

      {/* Diagrama educativo interactivo con hotspots (incluye estado activo 5b) */}
      <section className="bg-surface-container rounded-md border border-outline-variant p-gutter-md shadow-[0_4px_20px_rgba(97,35,66,0.05)] flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between gap-gutter-sm">
          <span className="font-mono text-mono-xs text-ciruela-oscuro uppercase tracking-wider">
            {step.diagramLabel}
          </span>
          <span
            className={`font-body text-body-sm ${
              activeHotspot ? 'text-primary font-bold' : 'text-on-surface-variant'
            }`}
          >
            {activeHotspot ? 'Punto activo' : 'Toca un punto'}
          </span>
        </div>

        <div className="relative w-full aspect-[16/9] rounded-DEFAULT bg-surface-container-soft border border-outline-variant overflow-hidden flex items-center justify-center">
          <AnalyzerStepSvg stepKey={step.key} />

          <div className="absolute inset-0">
            {step.hotspots.map((hs, idx) => {
              const isActive = activeHotspotIndex === idx;
              return (
                <button
                  key={hs.label}
                  type="button"
                  aria-label={hs.label}
                  aria-pressed={isActive}
                  onClick={() =>
                    setActiveHotspotIndex(isActive ? null : idx)
                  }
                  className="absolute -translate-x-1/2 -translate-y-1/2 w-[44px] h-[44px] flex items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  style={{ left: hs.x, top: hs.y }}
                >
                  <span
                    className={`rounded-full border-2 shadow-sm transition-transform duration-state-change ${
                      isActive
                        ? 'w-6 h-6 bg-champagne border-ciruela-oscuro scale-110'
                        : 'w-5 h-5 bg-primary border-blanco'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Tarjeta breve de explicación del hotspot */}
        <div
          className={`rounded-DEFAULT bg-surface-container-soft border p-gutter-md flex items-start gap-gutter-sm transition-colors duration-callout-reveal ${
            activeHotspot ? 'border-primary/40' : 'border-outline-variant'
          }`}
        >
          <span
            className="material-symbols-outlined text-[18px] text-primary shrink-0 mt-0.5"
            aria-hidden="true"
          >
            {activeHotspot ? 'info' : 'touch_app'}
          </span>
          <div className="flex flex-col gap-gutter-xs">
            <p className="font-label text-label-md text-on-surface">
              {activeHotspot
                ? activeHotspot.title
                : 'Explora los puntos del diagrama'}
            </p>
            <p className="font-body text-body-sm text-on-surface-variant text-pretty">
              {activeHotspot
                ? activeHotspot.body
                : 'Toca cualquiera de los círculos para ver una guía rápida sobre qué observar en esa zona.'}
            </p>
          </div>
        </div>
      </section>

      {/* Selección de características */}
      <section className="flex flex-col gap-gutter-sm">
        <div className="flex items-baseline justify-between gap-gutter-sm">
          <h2 className="font-title text-title-lg text-on-surface">
            {step.question}
          </h2>
          <span className="font-body text-body-sm text-on-surface-variant text-right">
            {step.multiHint}
          </span>
        </div>

        <div
          className="grid grid-cols-1 gap-gutter-sm"
          role="group"
          aria-label="Opciones del paso actual"
        >
          {step.options.map((opt) => {
            const isSelected = selectedArr.includes(opt);
            const isUnsure = opt === step.unsureOption;
            const iconName = isUnsure
              ? isSelected
                ? 'radio_button_checked'
                : 'radio_button_unchecked'
              : isSelected
              ? 'check_box'
              : 'check_box_outline_blank';

            return (
              <button
                key={opt}
                type="button"
                aria-pressed={isSelected}
                onClick={() => handleToggleOption(opt)}
                className={`w-full min-h-[48px] px-gutter-md py-gutter-sm rounded-DEFAULT border text-left flex items-center justify-between gap-gutter-sm transition-colors duration-state-change ${
                  isSelected
                    ? 'bg-surface-container-soft border-primary text-on-surface'
                    : 'bg-surface-container border-outline-variant text-on-surface hover:bg-surface-container-soft/50'
                }`}
              >
                <span
                  className={`font-body text-body-md ${
                    isSelected ? 'font-bold' : ''
                  }`}
                >
                  {opt}
                </span>
                <span
                  className={`material-symbols-outlined text-[20px] shrink-0 ${
                    isSelected ? 'text-primary' : 'text-outline'
                  }`}
                  aria-hidden="true"
                >
                  {iconName}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Botones de navegación del flujo */}
      <footer className="mt-auto pt-gutter-sm grid grid-cols-2 gap-gutter-md">
        <button
          type="button"
          onClick={handleGoBack}
          className="inline-flex items-center justify-center gap-gutter-xs min-h-[48px] px-gutter-md py-gutter-sm rounded-full bg-surface-container text-primary border border-outline-variant hover:bg-surface-container-soft transition-colors duration-state-change"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            arrow_back
          </span>
          <span className="font-label text-label-lg whitespace-nowrap shrink-0">
            Anterior
          </span>
        </button>

        <button
          type="button"
          onClick={handleGoNext}
          className="inline-flex items-center justify-center gap-gutter-xs min-h-[48px] px-gutter-md py-gutter-sm rounded-full bg-primary text-on-primary hover:bg-ciruela-oscuro transition-colors duration-state-change"
        >
          <span className="font-label text-label-lg whitespace-nowrap shrink-0">
            {stepNum === 5 ? 'Ver resumen' : 'Continuar'}
          </span>
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            arrow_forward
          </span>
        </button>
      </footer>
    </div>
  );
}
