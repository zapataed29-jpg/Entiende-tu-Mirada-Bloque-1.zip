import { BottomNav } from '../components/ui/BottomNav';
import { PRACTICE_AREAS } from '../data/practiceAreas';
import { PendingModuleInfo, ScreenId } from '../types';

interface PracticeHomeScreenProps {
  onNavigate: (screen: ScreenId) => void;
  onPendingModule: (info: PendingModuleInfo) => void;
}

export function PracticeHomeScreen({
  onNavigate,
  onPendingModule,
}: PracticeHomeScreenProps) {
  return (
    <div className="min-h-screen flex flex-col max-w-md md:max-w-5xl mx-auto pb-24 md:pb-gutter-xl">
      {/* Encabezado */}
      <header className="px-page-margin pt-gutter-lg pb-gutter-md border-b border-outline-variant bg-surface flex flex-col gap-gutter-xs">
        <span className="font-mono text-mono-xs text-primary uppercase tracking-wider">
          Módulo de práctica
        </span>
        <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
          Práctica interactiva
        </h1>
        <p className="font-body text-body-md text-on-surface-variant text-pretty">
          Aprende observando y decidiendo
        </p>
      </header>

      <main className="flex-1 px-page-margin pt-gutter-lg flex flex-col gap-gutter-lg">
        {/* Nota de pistas sin penalización + avance de sesión */}
        <section className="rounded-md bg-surface-container-soft border border-outline-variant p-gutter-md flex flex-col gap-gutter-sm">
          <div className="flex items-start gap-gutter-sm">
            <span
              className="material-symbols-outlined text-[20px] text-ciruela-oscuro shrink-0 mt-0.5"
              aria-hidden="true"
            >
              tips_and_updates
            </span>
            <p className="font-body text-body-sm text-on-surface text-pretty">
              Puedes solicitar hasta 3 pistas progresivas sin penalización en tu avance de sesión.
            </p>
          </div>

          <div className="pt-gutter-xs border-t border-outline-variant flex items-center justify-between gap-gutter-sm">
            <span className="font-mono text-mono-xs text-on-surface-variant tabular-nums">
              Avance de sesión: 1 de 4 áreas iniciadas
            </span>
            <span className="font-mono text-mono-xs text-primary tabular-nums">
              3 por explorar
            </span>
          </div>
        </section>

        {/* Las 4 áreas originales de aprendizaje */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
          {PRACTICE_AREAS.map((area) => (
            <article
              key={area.id}
              className="bg-surface-container rounded-md border border-outline-variant p-gutter-lg shadow-[0_4px_20px_rgba(97,35,66,0.05)] flex flex-col justify-between gap-gutter-md"
            >
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="font-mono text-mono-xs text-primary uppercase">
                    {area.code}
                  </span>
                  <span
                    className={`font-mono text-mono-xs px-gutter-sm py-gutter-xs rounded-sm tabular-nums ${
                      area.isInProgress
                        ? 'text-on-champagne bg-champagne'
                        : 'text-on-surface-variant bg-surface-container-soft'
                    }`}
                  >
                    {area.statusLabel}
                  </span>
                </div>
                <h2 className="font-title text-title-lg text-on-surface">
                  {area.title}
                </h2>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {area.description}
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  onPendingModule({
                    title: `Práctica: ${area.title}`,
                    description:
                      'La pantalla interactiva de ejercicios («Práctica ejercicio») pertenece al siguiente bloque de transferencia desde Google Stitch y se conectará directamente desde estas 4 áreas.',
                  })
                }
                className={`inline-flex items-center justify-between min-h-[44px] px-gutter-md py-gutter-xs rounded-full font-label text-label-md transition-colors duration-state-change ${
                  area.isInProgress
                    ? 'bg-primary text-on-primary hover:bg-ciruela-oscuro'
                    : 'bg-surface-container-soft text-primary hover:bg-primary hover:text-on-primary'
                }`}
              >
                <span className="whitespace-nowrap shrink-0">
                  {area.ctaLabel}
                </span>
                <span
                  className="material-symbols-outlined text-[18px]"
                  aria-hidden="true"
                >
                  arrow_forward
                </span>
              </button>
            </article>
          ))}
        </section>
      </main>

      <BottomNav
        variant="five"
        activeTab="practica"
        fifthItemMode="errores"
        onNavigate={onNavigate}
        onPendingModule={onPendingModule}
      />
    </div>
  );
}
