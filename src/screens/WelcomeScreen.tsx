import { EditorialImage } from '../components/ui/EditorialImage';

interface WelcomeScreenProps {
  onStart: () => void;
}

const WELCOME_PHOTO_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrCJ_ldweumW04Mwa-DG6XZDJB2GrFceqwkaPysT-ufX2IWD6Yaol0fJaF0tnfKdrVgwNI9M697lbyIG3k1Ls3-7gOiwAyopaeyFGG0fbzMvXYS00RxViZAFNceT17U0jPQql_hVnoJFdtKAAvxI40zW_gcW88cbjGsEgpeGQrcskGbl9u6_vkuhw9r0hQMT2YErrXJyMvIe2PQuJuRikl9g5GckWGFtBcj5lJQ8mvkTfrQCiHZMmTkXYWS5Sjjfbvno9sE';

export function WelcomeScreen({ onStart }: WelcomeScreenProps) {
  return (
    <main className="min-h-screen flex flex-col justify-between px-page-margin py-gutter-lg max-w-md md:max-w-4xl mx-auto">
      {/* Marca superior discreta */}
      <header className="flex items-center justify-between pt-gutter-xs">
        <span className="font-mono text-mono-xs text-primary uppercase tracking-wider">
          Maquillaje con criterio
        </span>
        <span className="font-mono text-mono-xs text-on-surface-variant tabular-nums">
          Paso 1 de 2
        </span>
      </header>

      {/* Contenido editorial central */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg md:gap-gutter-xl items-center my-auto py-gutter-lg">
        {/* Fotografía editorial de belleza */}
        <div className="md:col-span-6">
          <div className="relative rounded-lg overflow-hidden border border-outline-variant bg-surface-container shadow-[0_8px_28px_rgba(97,35,66,0.08)]">
            <EditorialImage
              src={WELCOME_PHOTO_URL}
              alt="Retrato editorial de belleza con piel natural y textura real"
              className="w-full aspect-[4/5] object-cover object-top"
              fallbackTitle="Entiende tu Mirada"
              fallbackIcon="face_retouching_natural"
            />
          </div>
        </div>

        {/* Título, frase de bienvenida y acción principal */}
        <div className="md:col-span-6 flex flex-col gap-gutter-md text-left">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-mono text-mono-xs text-primary uppercase tracking-wider">
              Automaquillaje sin Error
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              Entiende tu Mirada
            </h1>
            <p className="font-body text-body-lg text-on-surface-variant text-pretty max-w-prose">
              Aprende a comprender tus características y adaptar el maquillaje a ti, con criterio propio y sin reglas universales.
            </p>
          </div>

          <div className="pt-gutter-sm">
            <button
              type="button"
              onClick={onStart}
              className="w-full md:w-auto inline-flex items-center justify-center gap-gutter-sm min-h-[48px] px-gutter-xl py-gutter-sm rounded-full bg-primary text-on-primary hover:bg-ciruela-oscuro active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface transition-all duration-state-change ease-state-change"
            >
              <span className="font-label text-label-lg whitespace-nowrap shrink-0">
                Comenzar
              </span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Pie minimalista */}
      <footer className="pb-gutter-xs text-center md:text-left">
        <p className="font-body text-body-sm text-on-surface-variant">
          Aprendizaje guiado a tu ritmo · Experiencia personalizada
        </p>
      </footer>
    </main>
  );
}
