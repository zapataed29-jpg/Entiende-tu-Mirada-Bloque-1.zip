import { useMemo, useState } from 'react';
import { LibraryAxisSvg } from '../components/analyzer/EyeDiagramSvg';
import { BottomNav } from '../components/ui/BottomNav';
import { EditorialImage } from '../components/ui/EditorialImage';
import {
  LIBRARY_AXES,
  NEED_OPTIONS,
  TOPIC_OPTIONS,
  TRAIT_FILTERS,
} from '../data/librarySchemas';
import {
  EyeProfile,
  NeedFilterKey,
  PendingModuleInfo,
  ScreenId,
  TraitFilterKey,
} from '../types';
import { extractTraitFiltersFromProfile } from '../utils/eyeGuidance';

interface SchemaLibraryScreenProps {
  eyeProfile: EyeProfile;
  onNavigate: (screen: ScreenId) => void;
  onOpenAxisDetail: (axis: number) => void;
  onPendingModule: (info: PendingModuleInfo) => void;
}

export function SchemaLibraryScreen({
  eyeProfile,
  onNavigate,
  onOpenAxisDetail,
  onPendingModule,
}: SchemaLibraryScreenProps) {
  const [selectedTraits, setSelectedTraits] = useState<TraitFilterKey[]>([]);
  const [topicFilter, setTopicFilter] = useState<string>('all');
  const [needFilter, setNeedFilter] = useState<string>('all');
  const [myAnalysisActive, setMyAnalysisActive] = useState(false);

  const filteredAxes = useMemo(() => {
    return LIBRARY_AXES.filter((item) => {
      const matchesTraits =
        selectedTraits.length === 0 ||
        selectedTraits.some((t) => item.traits.includes(t));
      const matchesTopic =
        topicFilter === 'all' || String(item.axis) === topicFilter;
      const matchesNeed =
        needFilter === 'all' || item.needs.includes(needFilter as NeedFilterKey);

      return matchesTraits && matchesTopic && matchesNeed;
    });
  }, [selectedTraits, topicFilter, needFilter]);

  const toggleTrait = (trait: TraitFilterKey) => {
    setMyAnalysisActive(false);
    setSelectedTraits((prev) =>
      prev.includes(trait) ? prev.filter((t) => t !== trait) : [...prev, trait]
    );
  };

  const resetAll = () => {
    setSelectedTraits([]);
    setTopicFilter('all');
    setNeedFilter('all');
    setMyAnalysisActive(false);
  };

  const handleToggleMyAnalysis = () => {
    if (myAnalysisActive) {
      resetAll();
      return;
    }
    setMyAnalysisActive(true);
    setSelectedTraits(extractTraitFiltersFromProfile(eyeProfile));
  };

  return (
    <div className="min-h-screen flex flex-col max-w-md md:max-w-5xl mx-auto pb-24 md:pb-gutter-xl">
      {/* Encabezado */}
      <header className="px-page-margin pt-gutter-lg pb-gutter-md border-b border-outline-variant bg-surface flex flex-col gap-gutter-sm">
        <div className="flex items-center justify-between gap-gutter-sm flex-wrap">
          <span className="font-mono text-mono-xs text-primary uppercase tracking-wider tabular-nums">
            23 espacios de aprendizaje
          </span>
          <button
            type="button"
            onClick={handleToggleMyAnalysis}
            aria-pressed={myAnalysisActive}
            className={`inline-flex items-center gap-gutter-xs min-h-[36px] px-gutter-md py-gutter-xs rounded-full border transition-colors duration-state-change font-label text-label-sm ${
              myAnalysisActive
                ? 'bg-primary text-on-primary border-primary'
                : 'bg-surface-container border-outline-variant text-ciruela-oscuro hover:border-primary'
            }`}
          >
            <span
              className="material-symbols-outlined text-[16px]"
              aria-hidden="true"
            >
              auto_awesome
            </span>
            <span className="whitespace-nowrap shrink-0">
              Mostrar relacionados con mi análisis
            </span>
          </button>
        </div>

        <div className="flex flex-col gap-gutter-xs">
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            Biblioteca de esquemas
          </h1>
          <p className="font-body text-body-md text-on-surface-variant text-pretty">
            Explora, comprende y adapta las técnicas a tus ojos
          </p>
        </div>
      </header>

      <main className="flex-1 px-page-margin pt-gutter-lg flex flex-col gap-gutter-lg">
        {/* Panel de filtros */}
        <section
          className="bg-surface-container rounded-md border border-outline-variant p-gutter-md flex flex-col gap-gutter-md"
          aria-label="Filtros de la biblioteca"
        >
          <div className="flex items-center justify-between gap-gutter-sm">
            <span className="font-label text-label-md text-on-surface">
              Filtrar aprendizaje
            </span>
            <button
              type="button"
              onClick={resetAll}
              className="font-label text-label-sm text-primary hover:underline"
            >
              Limpiar filtros
            </button>
          </div>

          {/* Filtro 1: Características de los ojos (lógica O) */}
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-mono-xs text-on-surface-variant uppercase">
              Características (lógica O)
            </span>
            <div className="flex flex-wrap gap-gutter-xs">
              {TRAIT_FILTERS.map((trait) => {
                const active = selectedTraits.includes(trait.key);
                return (
                  <button
                    key={trait.key}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleTrait(trait.key)}
                    className={`min-h-[36px] px-gutter-md py-gutter-xs rounded-full border font-label text-label-sm transition-colors duration-state-change whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-primary text-on-primary border-primary'
                        : 'bg-surface border-outline-variant text-on-surface hover:border-primary'
                    }`}
                  >
                    {trait.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Filtros 2 y 3 (lógica Y) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-sm">
            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="filter-topic"
                className="font-mono text-mono-xs text-on-surface-variant uppercase"
              >
                Tema educativo
              </label>
              <select
                id="filter-topic"
                value={topicFilter}
                onChange={(e) => setTopicFilter(e.target.value)}
                className="w-full min-h-[44px] px-gutter-md py-gutter-xs rounded-DEFAULT bg-surface border border-outline-variant text-on-surface font-body text-body-sm focus:border-primary focus:ring-2 focus:ring-primary/20"
              >
                {TOPIC_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="filter-need"
                className="font-mono text-mono-xs text-on-surface-variant uppercase"
              >
                Necesidad de aprendizaje
              </label>
              <select
                id="filter-need"
                value={needFilter}
                onChange={(e) => setNeedFilter(e.target.value)}
                className="w-full min-h-[44px] px-gutter-md py-gutter-xs rounded-DEFAULT bg-surface border border-outline-variant text-on-surface font-body text-body-sm focus:border-primary focus:ring-2 focus:ring-primary/20"
              >
                {NEED_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </section>

        {/* Estado vacío cuando no hay resultados */}
        {filteredAxes.length === 0 ? (
          <section className="bg-surface-container rounded-md border border-outline-variant p-gutter-xl text-center flex flex-col items-center gap-gutter-md">
            <span
              className="material-symbols-outlined text-[36px] text-primary"
              aria-hidden="true"
            >
              search_off
            </span>
            <div className="flex flex-col gap-gutter-xs max-w-sm">
              <h2 className="font-headline text-headline-md text-on-surface">
                No hay esquemas con esa combinación
              </h2>
              <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                Prueba quitando alguno de los filtros de tema, necesidad o características para volver a ver los 23 espacios de aprendizaje.
              </p>
            </div>
            <button
              type="button"
              onClick={resetAll}
              className="min-h-[44px] px-gutter-lg py-gutter-xs rounded-full bg-primary text-on-primary font-label text-label-md hover:bg-ciruela-oscuro transition-colors duration-state-change"
            >
              Restablecer filtros
            </button>
          </section>
        ) : (
          /* Lista de los 8 ejes (23 fichas) */
          <section className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
            {filteredAxes.map((item) => (
              <article
                key={item.axis}
                className="bg-surface-container rounded-md border border-outline-variant p-gutter-lg shadow-[0_4px_20px_rgba(97,35,66,0.05)] flex flex-col justify-between gap-gutter-md"
              >
                <div className="flex flex-col gap-gutter-md">
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <span className="font-mono text-mono-xs text-primary uppercase">
                      {item.code}
                    </span>
                    <span className="font-mono text-mono-xs text-ciruela-oscuro bg-champagne px-gutter-sm py-gutter-xs rounded-sm tabular-nums">
                      {item.sheetsCountText}
                    </span>
                  </div>

                  {item.imageUrl ? (
                    <div className="w-full aspect-[16/9] rounded-DEFAULT overflow-hidden border border-outline-variant bg-surface-container-soft">
                      <EditorialImage
                        src={item.imageUrl}
                        alt={item.imageAlt || item.title}
                        className={`w-full h-full object-cover ${
                          item.imageObjectPosition === 'top'
                            ? 'object-top'
                            : 'object-center'
                        }`}
                        fallbackTitle={item.title}
                        fallbackIcon="menu_book"
                      />
                    </div>
                  ) : (
                    <div className="w-full aspect-[16/9] rounded-DEFAULT bg-surface-container-soft border border-outline-variant flex items-center justify-center p-gutter-sm">
                      {item.svgVariant && (
                        <LibraryAxisSvg variant={item.svgVariant} />
                      )}
                    </div>
                  )}

                  <div className="flex flex-col gap-gutter-xs">
                    <h2 className="font-title text-title-lg text-on-surface">
                      {item.title}
                    </h2>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      {item.description}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenAxisDetail(item.axis)}
                  className="inline-flex items-center justify-between min-h-[44px] px-gutter-md py-gutter-xs rounded-full bg-surface-container-soft text-primary font-label text-label-md hover:bg-primary hover:text-on-primary transition-colors duration-state-change"
                >
                  <span className="whitespace-nowrap shrink-0">
                    Explorar esquemas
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
        )}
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
