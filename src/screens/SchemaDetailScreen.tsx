import { SchemaAnatomySvg } from '../components/analyzer/EyeDiagramSvg';
import { BottomNav } from '../components/ui/BottomNav';
import { FEATURED_SCHEMA_DETAIL, LIBRARY_AXES } from '../data/librarySchemas';
import { PendingModuleInfo, ScreenId } from '../types';

interface SchemaDetailScreenProps {
  selectedAxis: number;
  onBackToLibrary: () => void;
  onShare: () => void;
  onNavigate: (screen: ScreenId) => void;
  onPendingModule: (info: PendingModuleInfo) => void;
}

export function SchemaDetailScreen({
  selectedAxis,
  onBackToLibrary,
  onShare,
  onNavigate,
  onPendingModule,
}: SchemaDetailScreenProps) {
  const axisObj = LIBRARY_AXES.find((a) => a.axis === selectedAxis);
  const isDefaultAxis = selectedAxis === 1;

  return (
    <div className="min-h-screen flex flex-col max-w-md md:max-w-4xl mx-auto pb-24 md:pb-gutter-xl">
      {/* Cabecera contextual */}
      <header className="flex items-center justify-between px-page-margin pt-gutter-lg pb-gutter-md border-b border-outline-variant bg-surface">
        <div className="flex items-center gap-gutter-sm">
          <button
            type="button"
            onClick={onBackToLibrary}
            aria-label="Volver a la biblioteca de esquemas"
            className="inline-flex items-center justify-center w-[44px] h-[44px] rounded-full bg-surface-container text-on-surface border border-outline-variant hover:bg-surface-container-soft transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-[20px]">arrow_back</span>
          </button>
          <div className="flex flex-col">
            <span className="font-mono text-mono-xs text-primary uppercase tracking-wider">
              {FEATURED_SCHEMA_DETAIL.axisBadge}
            </span>
            <span className="font-mono text-mono-xs text-on-surface-variant tabular-nums">
              {FEATURED_SCHEMA_DETAIL.sheetCounter}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={onShare}
          className="inline-flex items-center gap-gutter-xs min-h-[44px] px-gutter-md py-gutter-xs rounded-full bg-surface-container border border-outline-variant text-primary font-label text-label-md hover:bg-surface-container-soft transition-colors duration-state-change"
        >
          <span
            className="material-symbols-outlined text-[18px]"
            aria-hidden="true"
          >
            share
          </span>
          <span className="whitespace-nowrap shrink-0">Compartir</span>
        </button>
      </header>

      <main className="flex-1 px-page-margin pt-gutter-lg flex flex-col gap-gutter-xl">
        {/* Aviso discreto si el usuario entró desde otro eje pendiente de fichas individuales */}
        {!isDefaultAxis && axisObj && (
          <div className="rounded-DEFAULT bg-surface-container-soft border border-outline-variant p-gutter-md flex items-start gap-gutter-sm">
            <span
              className="material-symbols-outlined text-[18px] text-primary shrink-0 mt-0.5"
              aria-hidden="true"
            >
              info
            </span>
            <p className="font-body text-body-sm text-on-surface-variant text-pretty">
              Seleccionaste <strong className="text-on-surface">{axisObj.code} · {axisObj.title}</strong>. Las fichas específicas de ese eje se añadirán en las siguientes entregas; aquí tienes la ficha base aprobada (<strong className="text-on-surface">Ficha 01 / 23</strong>).
            </p>
          </div>
        )}

        {/* Título y subtítulo */}
        <section className="flex flex-col gap-gutter-xs">
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            {FEATURED_SCHEMA_DETAIL.title}
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant text-pretty">
            {FEATURED_SCHEMA_DETAIL.subtitle}
          </p>
        </section>

        {/* Ilustración educativa principal con líneas indicadoras y etiquetas */}
        <section className="bg-surface-container rounded-md border border-outline-variant p-gutter-md shadow-[0_4px_20px_rgba(97,35,66,0.05)] flex flex-col gap-gutter-sm">
          <div className="flex items-center justify-between">
            <span className="font-mono text-mono-xs text-ciruela-oscuro uppercase tracking-wider">
              Ilustración educativa principal
            </span>
            <span className="font-body text-body-sm text-on-surface-variant">
              5 zonas clave
            </span>
          </div>

          <div className="w-full rounded-DEFAULT bg-surface-container-soft border border-outline-variant p-gutter-sm">
            <SchemaAnatomySvg />
          </div>
        </section>

        {/* Explicación */}
        <section className="flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-md text-on-surface">
            Explicación
          </h2>
          <p className="font-body text-body-lg text-on-surface-variant text-pretty max-w-prose">
            {FEATURED_SCHEMA_DETAIL.explanation}
          </p>
        </section>

        {/* Zonas del ojo involucradas + Técnica relacionada */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-gutter-md">
          <div className="md:col-span-8 bg-surface-container rounded-md border border-outline-variant p-gutter-lg flex flex-col gap-gutter-sm">
            <h2 className="font-title text-title-lg text-on-surface">
              Zonas del ojo involucradas
            </h2>
            <ul className="flex flex-col gap-gutter-xs text-body-md text-on-surface-variant">
              {FEATURED_SCHEMA_DETAIL.involvedZones.map((zone) => (
                <li key={zone.label}>
                  <strong className="text-on-surface">{zone.label}</strong>{' '}
                  {zone.text}
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 bg-surface-container-soft rounded-md border border-outline-variant p-gutter-lg flex flex-col justify-center gap-gutter-xs">
            <span className="font-mono text-mono-xs text-primary uppercase tracking-wider">
              Técnica relacionada
            </span>
            <p className="font-headline text-headline-md text-on-surface">
              {FEATURED_SCHEMA_DETAIL.relatedTechnique}
            </p>
          </div>
        </section>

        {/* Aprende paso a paso */}
        <section className="flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-md text-on-surface">
            Aprende paso a paso
          </h2>

          <div className="grid grid-cols-1 gap-gutter-sm">
            {FEATURED_SCHEMA_DETAIL.steps.map((step) => (
              <article
                key={step.num}
                className="bg-surface-container rounded-DEFAULT border border-outline-variant p-gutter-md flex items-start gap-gutter-md"
              >
                <span className="font-mono text-mono-sm text-on-primary bg-primary w-7 h-7 rounded-full flex items-center justify-center shrink-0 tabular-nums">
                  {step.num}
                </span>
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-title text-title-lg text-on-surface">
                    {step.title}
                  </h3>
                  <p className="font-body text-body-md text-on-surface-variant">
                    {step.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Consejo de adaptación */}
        <section className="rounded-md bg-champagne/45 border border-outline-variant p-gutter-lg flex items-start gap-gutter-sm">
          <span
            className="material-symbols-outlined text-[22px] text-ciruela-oscuro shrink-0 mt-0.5"
            aria-hidden="true"
          >
            lightbulb
          </span>
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-label text-label-lg text-on-champagne">
              Consejo de adaptación
            </h2>
            <p className="font-body text-body-md text-on-champagne text-pretty">
              {FEATURED_SCHEMA_DETAIL.adaptationTip}
            </p>
          </div>
        </section>

        {/* Continuar aprendiendo */}
        <section className="flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-md text-on-surface">
            Continuar aprendiendo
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
                  Practicar estas zonas
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Aprenderás a ubicar sobre tu propio ojo cada punto de referencia antes de tomar la brocha.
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
                    'Las pantallas de «Errores relacionados» se integrarán en un próximo bloque de transferencia desde Google Stitch.',
                })
              }
              className="text-left bg-surface-container rounded-md border border-outline-variant p-gutter-lg hover:border-primary transition-colors duration-state-change flex items-start justify-between gap-gutter-md"
            >
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-mono text-mono-xs text-ciruela-oscuro uppercase">
                  Practicar los errores
                </span>
                <h3 className="font-title text-title-lg text-on-surface">
                  Ver errores relacionados
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Aprenderás por qué se pierde el color cuando marcas el pliegue con el ojo cerrado y cómo evitarlo.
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
      </main>

      <BottomNav
        variant="five"
        activeTab="esquemas"
        fifthItemMode="tutor"
        onNavigate={onNavigate}
        onPendingModule={onPendingModule}
      />
    </div>
  );
}
