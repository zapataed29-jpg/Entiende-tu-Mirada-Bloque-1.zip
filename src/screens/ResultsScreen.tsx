import { BottomNav } from '../components/ui/BottomNav';
import { EyeProfile, PendingModuleInfo, ScreenId } from '../types';
import { evaluateEyeProfile } from '../utils/eyeGuidance';

interface ResultsScreenProps {
  eyeProfile: EyeProfile;
  onBackToSummary: () => void;
  onEditStep: (stepIndex: number) => void;
  onNavigate: (screen: ScreenId) => void;
  onPendingModule: (info: PendingModuleInfo) => void;
}

export function ResultsScreen({
  eyeProfile,
  onBackToSummary,
  onEditStep,
  onNavigate,
  onPendingModule,
}: ResultsScreenProps) {
  const summary = evaluateEyeProfile(eyeProfile);

  // Estado 7b: Todo "No estoy segura" (sin definir)
  if (summary.mode === 'undefined') {
    return (
      <div className="min-h-screen flex flex-col max-w-md md:max-w-5xl mx-auto pb-24 md:pb-gutter-xl">
        <header className="flex items-center justify-between px-page-margin pt-gutter-lg pb-gutter-md border-b border-outline-variant bg-surface">
          <div className="flex items-center gap-gutter-sm">
            <button
              type="button"
              onClick={onBackToSummary}
              aria-label="Volver al resumen"
              className="inline-flex items-center justify-center w-[44px] h-[44px] rounded-full bg-surface-container text-on-surface border border-outline-variant hover:bg-surface-container-soft transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-[20px]">arrow_back</span>
            </button>
            <div className="flex flex-col">
              <span className="font-mono text-mono-xs text-primary uppercase tracking-wider">
                Orientación general
              </span>
              <span className="font-body text-body-sm text-on-surface-variant">
                Sin rasgos definidos todavía
              </span>
            </div>
          </div>
        </header>

        <main className="flex-1 px-page-margin pt-gutter-lg flex flex-col gap-gutter-xl">
          <section className="flex flex-col gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                Tu guía de maquillaje comienza aquí
              </h1>
              <p className="font-body text-body-md text-on-surface-variant text-pretty max-w-prose">
                Elegiste «No estoy segura» en todas las categorías, y eso es completamente válido. No vamos a suponer rasgos que no hayas observado todavía.
              </p>
            </div>

            <article className="bg-surface-container rounded-md border border-outline-variant p-gutter-lg shadow-[0_4px_20px_rgba(97,35,66,0.05)] flex flex-col gap-gutter-md">
              <div className="flex items-start gap-gutter-sm">
                <span
                  className="material-symbols-outlined text-[22px] text-primary shrink-0 mt-0.5"
                  aria-hidden="true"
                >
                  spa
                </span>
                <div className="flex flex-col gap-gutter-xs">
                  <h2 className="font-title text-title-lg text-on-surface">
                    Aprender a observar también lleva práctica
                  </h2>
                  <p className="font-body text-body-md text-on-surface-variant text-pretty">
                    Puedes empezar explorando esquemas básicos pensados para entender dónde apoyar el color y volver al analizador cuando te sientas más cómoda frente al espejo.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onEditStep(0)}
                className="w-full inline-flex items-center justify-center gap-gutter-xs min-h-[44px] px-gutter-lg py-gutter-sm rounded-full bg-primary text-on-primary hover:bg-ciruela-oscuro transition-colors duration-state-change font-label text-label-lg"
              >
                <span className="whitespace-nowrap shrink-0">
                  Volver a explorar mis ojos
                </span>
              </button>
            </article>
          </section>

          <section className="flex flex-col gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-headline text-headline-md text-on-surface">
                Qué puedes explorar para empezar
              </h2>
              <p className="font-body text-body-sm text-on-surface-variant">
                Fundamentos universales de observación para principiantes.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
              <button
                type="button"
                onClick={() => onNavigate('schema-detail')}
                className="text-left bg-surface-container rounded-md border border-outline-variant p-gutter-lg hover:border-primary transition-colors duration-state-change flex flex-col gap-gutter-xs"
              >
                <div className="flex items-center justify-between gap-gutter-sm w-full">
                  <h3 className="font-title text-title-lg text-on-surface">
                    Puntos de luz y apertura
                  </h3>
                  <span
                    className="material-symbols-outlined text-[20px] text-primary"
                    aria-hidden="true"
                  >
                    arrow_forward
                  </span>
                </div>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Podrías explorar cómo iluminar zonas clave sin depender de la forma exacta del pliegue.
                </p>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('practice-home')}
                className="text-left bg-surface-container rounded-md border border-outline-variant p-gutter-lg hover:border-primary transition-colors duration-state-change flex flex-col gap-gutter-xs"
              >
                <div className="flex items-center justify-between gap-gutter-sm w-full">
                  <h3 className="font-title text-title-lg text-on-surface">
                    Práctica interactiva inicial
                  </h3>
                  <span
                    className="material-symbols-outlined text-[20px] text-primary"
                    aria-hidden="true"
                  >
                    brush
                  </span>
                </div>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Familiarízate con las zonas del ojo practicando un difuminado suave de transición.
                </p>
              </button>
            </div>
          </section>
        </main>

        <BottomNav
          variant="four"
          activeTab="analizador"
          onNavigate={onNavigate}
          onPendingModule={onPendingModule}
        />
      </div>
    );
  }

  // Estado 7c: Selección parcial (1 a 4 rasgos definidos)
  if (summary.mode === 'partial') {
    return (
      <div className="min-h-screen flex flex-col max-w-md md:max-w-5xl mx-auto pb-24 md:pb-gutter-xl">
        <header className="flex items-center justify-between px-page-margin pt-gutter-lg pb-gutter-md border-b border-outline-variant bg-surface">
          <div className="flex items-center gap-gutter-sm">
            <button
              type="button"
              onClick={onBackToSummary}
              aria-label="Volver al resumen"
              className="inline-flex items-center justify-center w-[44px] h-[44px] rounded-full bg-surface-container text-on-surface border border-outline-variant hover:bg-surface-container-soft transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-[20px]">arrow_back</span>
            </button>
            <div className="flex flex-col">
              <span className="font-mono text-mono-xs text-primary uppercase tracking-wider">
                Orientación parcial
              </span>
              <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
                {summary.definedCategoryCount} de 5 rasgos identificados
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onEditStep(summary.firstUndefinedStep - 1)}
            className="inline-flex items-center gap-gutter-xs min-h-[36px] px-gutter-md py-gutter-xs rounded-full bg-surface-container border border-outline-variant text-primary font-label text-label-md hover:bg-surface-container-soft transition-colors duration-state-change"
          >
            <span className="whitespace-nowrap shrink-0">Completar</span>
          </button>
        </header>

        <main className="flex-1 px-page-margin pt-gutter-lg flex flex-col gap-gutter-xl">
          <section className="flex flex-col gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                Tu guía de maquillaje comienza aquí
              </h1>
              <p className="font-body text-body-md text-on-surface-variant text-pretty max-w-prose">
                Trabajaremos únicamente con los rasgos que ya identificaste, sin suponer los que dejaste en «No estoy segura».
              </p>
            </div>

            <article className="bg-surface-container rounded-md border border-outline-variant p-gutter-lg shadow-[0_4px_20px_rgba(97,35,66,0.05)] flex flex-col gap-gutter-md">
              <span className="font-mono text-mono-xs text-ciruela-oscuro uppercase tracking-wider">
                Rasgos identificados hasta ahora
              </span>
              <div className="flex flex-wrap gap-gutter-xs">
                {summary.definedChips.map((chip) => (
                  <span
                    key={chip}
                    className="inline-flex items-center px-gutter-md py-gutter-xs rounded-full bg-surface-container-soft text-ciruela-oscuro border border-outline-variant font-label text-label-sm"
                  >
                    {chip}
                  </span>
                ))}
                <span className="inline-flex items-center px-gutter-md py-gutter-xs rounded-full bg-surface text-on-surface-variant border border-outline-variant font-label text-label-sm tabular-nums">
                  {summary.remainingCount}{' '}
                  {summary.remainingCount === 1
                    ? 'rasgo por definir cuando quieras'
                    : 'rasgos por definir cuando quieras'}
                </span>
              </div>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                {summary.partialGuidance}
              </p>
            </article>
          </section>

          <section className="flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-md text-on-surface">
              Qué puedes explorar ahora
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
              <button
                type="button"
                onClick={() => onNavigate('schema-detail')}
                className="text-left bg-surface-container rounded-md border border-outline-variant p-gutter-lg hover:border-primary transition-colors duration-state-change flex flex-col gap-gutter-xs"
              >
                <div className="flex items-center justify-between gap-gutter-sm w-full">
                  <h3 className="font-title text-title-lg text-on-surface">
                    Sombra en V suave
                  </h3>
                  <span
                    className="material-symbols-outlined text-[20px] text-primary"
                    aria-hidden="true"
                  >
                    arrow_forward
                  </span>
                </div>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Te puede resultar útil observar cómo aporta dirección horizontal sin perder naturalidad.
                </p>
              </button>

              <button
                type="button"
                onClick={() => onEditStep(summary.firstUndefinedStep - 1)}
                className="text-left bg-surface-container-soft rounded-md border border-outline-variant p-gutter-lg hover:border-primary transition-colors duration-state-change flex flex-col gap-gutter-xs"
              >
                <div className="flex items-center justify-between gap-gutter-sm w-full">
                  <h3 className="font-title text-title-lg text-on-surface">
                    Completar rasgos pendientes
                  </h3>
                  <span
                    className="material-symbols-outlined text-[20px] text-ciruela-oscuro"
                    aria-hidden="true"
                  >
                    edit
                  </span>
                </div>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Si quieres afinar la orientación, puedes volver a profundidad, dirección o espacio.
                </p>
              </button>
            </div>
          </section>
        </main>

        <BottomNav
          variant="four"
          activeTab="analizador"
          onNavigate={onNavigate}
          onPendingModule={onPendingModule}
        />
      </div>
    );
  }

  // Estado 7: Resultados y orientación completa
  return (
    <div className="min-h-screen flex flex-col max-w-md md:max-w-5xl mx-auto pb-24 md:pb-gutter-xl">
      <header className="flex items-center justify-between px-page-margin pt-gutter-lg pb-gutter-md border-b border-outline-variant bg-surface">
        <div className="flex items-center gap-gutter-sm">
          <button
            type="button"
            onClick={onBackToSummary}
            aria-label="Volver al resumen del analizador"
            className="inline-flex items-center justify-center w-[44px] h-[44px] rounded-full bg-surface-container text-on-surface border border-outline-variant hover:bg-surface-container-soft transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-[20px]">arrow_back</span>
          </button>
          <div className="flex flex-col">
            <span className="font-mono text-mono-xs text-primary uppercase tracking-wider">
              Resultados y orientación
            </span>
            <span className="font-body text-body-sm text-on-surface-variant">
              Basado en tu observación
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onEditStep(0)}
          className="inline-flex items-center gap-gutter-xs min-h-[36px] px-gutter-md py-gutter-xs rounded-full bg-surface-container border border-outline-variant text-primary font-label text-label-md hover:bg-surface-container-soft transition-colors duration-state-change"
        >
          <span className="whitespace-nowrap shrink-0">Ajustar</span>
        </button>
      </header>

      <main className="flex-1 px-page-margin pt-gutter-lg flex flex-col gap-gutter-xl">
        {/* 1. Título y resumen visual de características */}
        <section className="flex flex-col gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              Tu guía de maquillaje comienza aquí
            </h1>
            <p className="font-body text-body-md text-on-surface-variant text-pretty max-w-prose">
              Esta orientación parte exclusivamente de lo que observaste. Las características pueden coexistir y sirven como punto de partida flexible, nunca como una regla fija.
            </p>
          </div>

          <article className="bg-surface-container rounded-md border border-outline-variant p-gutter-lg shadow-[0_4px_20px_rgba(97,35,66,0.05)] flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="font-mono text-mono-xs text-ciruela-oscuro uppercase tracking-wider">
                Representación orientativa
              </span>
              <span className="font-body text-body-sm text-on-surface-variant">
                Combinación compatible
              </span>
            </div>

            <div className="w-full aspect-[16/8] rounded-DEFAULT bg-surface-container-soft border border-outline-variant flex items-center justify-center p-gutter-sm">
              <svg viewBox="0 0 360 170" className="w-full h-full" aria-hidden="true">
                <path
                  d="M58 46 Q155 18 298 44"
                  fill="none"
                  className="stroke-outline"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  opacity="0.55"
                />
                <path
                  d="M72 74 Q180 68 286 90"
                  fill="none"
                  className="stroke-rosa-frambuesa"
                  strokeWidth="2"
                  strokeDasharray="4 3"
                />
                <path
                  d="M72 102 Q178 60 288 94 Q178 134 72 102 Z"
                  className="fill-blanco stroke-ciruela-oscuro"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                />
                <circle
                  cx="178"
                  cy="98"
                  r="21"
                  className="fill-champagne stroke-ciruela-oscuro"
                  strokeWidth="1.5"
                  opacity="0.7"
                />
                <circle cx="178" cy="98" r="9" className="fill-ciruela-oscuro" />
                <path
                  d="M126 60 Q186 42 252 62"
                  fill="none"
                  className="stroke-primary"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <div className="flex flex-wrap gap-gutter-xs">
              {summary.definedChips.map((label) => (
                <span
                  key={label}
                  className="inline-flex items-center px-gutter-md py-gutter-xs rounded-full bg-surface-container-soft text-ciruela-oscuro border border-outline-variant font-label text-label-sm"
                >
                  {label}
                </span>
              ))}
            </div>
          </article>
        </section>

        {/* 2. Qué significan tus características */}
        <section className="flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-md text-on-surface">
            Qué significan tus características
          </h2>

          <div className="rounded-md bg-surface-container-soft border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex items-start gap-gutter-sm">
              <span
                className="material-symbols-outlined text-[20px] text-primary shrink-0 mt-0.5"
                aria-hidden="true"
              >
                auto_awesome
              </span>
              <p className="font-body text-body-md text-on-surface text-pretty">
                {summary.meaningPrimary}
              </p>
            </div>
            <div className="flex items-start gap-gutter-sm">
              <span
                className="material-symbols-outlined text-[20px] text-ciruela-oscuro shrink-0 mt-0.5"
                aria-hidden="true"
              >
                visibility
              </span>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                {summary.meaningSecondary}
              </p>
            </div>
          </div>
        </section>

        {/* 3. Qué puedes explorar */}
        <section className="flex flex-col gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-headline text-headline-md text-on-surface">
              Qué puedes explorar
            </h2>
            <p className="font-body text-body-sm text-on-surface-variant">
              Esquemas de la biblioteca que dialogan bien con tus observaciones.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
            <button
              type="button"
              onClick={() => onNavigate('schema-detail')}
              className="text-left bg-surface-container rounded-md border border-outline-variant p-gutter-lg hover:border-primary hover:bg-surface-container-soft/40 transition-colors duration-state-change flex flex-col gap-gutter-md"
            >
              <div className="w-full h-24 rounded-DEFAULT bg-surface-container-soft border border-outline-variant flex items-center justify-center">
                <svg viewBox="0 0 200 80" className="w-40 h-16" aria-hidden="true">
                  <path
                    d="M24 46 Q100 20 176 46 Q100 68 24 46 Z"
                    className="fill-blanco stroke-ciruela-oscuro"
                    strokeWidth="2"
                  />
                  <path
                    d="M46 28 Q100 14 154 28"
                    fill="none"
                    className="stroke-primary"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <div className="flex flex-col gap-gutter-xs w-full">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <h3 className="font-title text-title-lg text-on-surface">
                    Equilibrio del pliegue
                  </h3>
                  <span
                    className="material-symbols-outlined text-[20px] text-primary"
                    aria-hidden="true"
                  >
                    arrow_forward
                  </span>
                </div>
                <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                  Podrías explorar cómo ubicar la transición un poco más arriba para que siga visible con el ojo abierto.
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('library')}
              className="text-left bg-surface-container rounded-md border border-outline-variant p-gutter-lg hover:border-primary hover:bg-surface-container-soft/40 transition-colors duration-state-change flex flex-col gap-gutter-md"
            >
              <div className="w-full h-24 rounded-DEFAULT bg-surface-container-soft border border-outline-variant flex items-center justify-center">
                <svg viewBox="0 0 200 80" className="w-40 h-16" aria-hidden="true">
                  <path
                    d="M24 46 Q100 20 176 44 Q100 68 24 46 Z"
                    className="fill-blanco stroke-ciruela-oscuro"
                    strokeWidth="2"
                  />
                  <path
                    d="M138 40 L178 32"
                    fill="none"
                    className="stroke-primary"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <div className="flex flex-col gap-gutter-xs w-full">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <h3 className="font-title text-title-lg text-on-surface">
                    Delineado adaptable
                  </h3>
                  <span
                    className="material-symbols-outlined text-[20px] text-primary"
                    aria-hidden="true"
                  >
                    arrow_forward
                  </span>
                </div>
                <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                  Esta técnica puede ser una alternativa para practicar trazos finos que respeten el espacio disponible.
                </p>
              </div>
            </button>
          </div>
        </section>

        {/* 4. Qué puedes practicar */}
        <section className="flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-md text-on-surface">
            Qué puedes practicar
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
            <button
              type="button"
              onClick={() => onNavigate('practice-home')}
              className="text-left bg-surface-container rounded-md border border-outline-variant p-gutter-lg hover:border-primary transition-colors duration-state-change flex items-start justify-between gap-gutter-md"
            >
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-mono text-mono-xs text-primary uppercase">
                  Práctica interactiva
                </span>
                <h3 className="font-title text-title-lg text-on-surface">
                  Transición con mirada al frente
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Practica dónde apoyar la brocha antes de difuminar sobre párpado encapotado.
                </p>
              </div>
              <span
                className="material-symbols-outlined text-[22px] text-primary shrink-0"
                aria-hidden="true"
              >
                brush
              </span>
            </button>

            <button
              type="button"
              onClick={() =>
                onPendingModule({
                  title: 'Practicar los errores',
                  description:
                    'Las pantallas de «Practicar los errores» se incorporarán en un próximo bloque de transferencia desde Google Stitch.',
                })
              }
              className="text-left bg-surface-container rounded-md border border-outline-variant p-gutter-lg hover:border-primary transition-colors duration-state-change flex items-start justify-between gap-gutter-md"
            >
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-mono text-mono-xs text-ciruela-oscuro uppercase">
                  Practicar los errores
                </span>
                <h3 className="font-title text-title-lg text-on-surface">
                  Evitar el corte en el pliegue
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Observa qué pasa al trazar con el ojo cerrado y cómo corregirlo con criterio.
                </p>
              </div>
              <span
                className="material-symbols-outlined text-[22px] text-ciruela-oscuro shrink-0"
                aria-hidden="true"
              >
                compare
              </span>
            </button>
          </div>
        </section>

        {/* 5. Tus siguientes pasos */}
        <section className="flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-md text-on-surface">
            Tus siguientes pasos
          </h2>

          <div className="bg-surface-container rounded-md border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
            <button
              type="button"
              onClick={() => onEditStep(1)}
              className="flex items-center justify-between gap-gutter-md py-gutter-xs border-b border-outline-variant hover:text-primary transition-colors duration-state-change text-left"
            >
              <div className="flex items-center gap-gutter-sm">
                <span className="font-mono text-mono-sm text-primary tabular-nums">
                  01
                </span>
                <span className="font-body text-body-md text-on-surface">
                  Comprender una característica en el analizador
                </span>
              </div>
              <span
                className="material-symbols-outlined text-[18px] text-primary shrink-0"
                aria-hidden="true"
              >
                chevron_right
              </span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('library')}
              className="flex items-center justify-between gap-gutter-md py-gutter-xs border-b border-outline-variant hover:text-primary transition-colors duration-state-change text-left"
            >
              <div className="flex items-center gap-gutter-sm">
                <span className="font-mono text-mono-sm text-primary tabular-nums">
                  02
                </span>
                <span className="font-body text-body-md text-on-surface">
                  Explorar un esquema relacionado en la biblioteca
                </span>
              </div>
              <span
                className="material-symbols-outlined text-[18px] text-primary shrink-0"
                aria-hidden="true"
              >
                chevron_right
              </span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('practice-home')}
              className="flex items-center justify-between gap-gutter-md py-gutter-xs hover:text-primary transition-colors duration-state-change text-left"
            >
              <div className="flex items-center gap-gutter-sm">
                <span className="font-mono text-mono-sm text-primary tabular-nums">
                  03
                </span>
                <span className="font-body text-body-md text-on-surface">
                  Practicar y observar el resultado frente al espejo
                </span>
              </div>
              <span
                className="material-symbols-outlined text-[18px] text-primary shrink-0"
                aria-hidden="true"
              >
                chevron_right
              </span>
            </button>
          </div>
        </section>
      </main>

      <BottomNav
        variant="four"
        activeTab="analizador"
        onNavigate={onNavigate}
        onPendingModule={onPendingModule}
      />
    </div>
  );
}
