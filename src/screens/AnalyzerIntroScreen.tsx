import { EditorialImage } from '../components/ui/EditorialImage';

interface AnalyzerIntroScreenProps {
  onBack: () => void;
  onStartSteps: () => void;
}

const ANALYZER_PHOTO_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrCNX5m1W615QDU9Gjs5Gr1FYpGBzpJkqgvIFw42UbJuWrJbe_ZDXQZq_-efPedrpY47OHw3IXSAGFNBfE2v6eIT6j23o5h1NKxByeT3-FCLh-HPuJgYeDsrOuepEhhaSO3kFSZJyb1T8EgDm9AanM0eRIZ06UmzmnKvn20tUhvaFzStNAmLFnKLrnxMx7UgthgyhPTSvvJ4GnyRyt2p5cqOR_mE8K3Usw1BcVntfUw_q-oTt_wEgRkKEQnKGvGitsoJ8w';

export function AnalyzerIntroScreen({
  onBack,
  onStartSteps,
}: AnalyzerIntroScreenProps) {
  return (
    <div className="min-h-screen flex flex-col justify-between max-w-md md:max-w-3xl mx-auto px-page-margin py-gutter-lg">
      {/* Cabecera contextual */}
      <header className="flex items-center justify-between gap-gutter-md">
        <button
          type="button"
          onClick={onBack}
          aria-label="Volver a Inicio"
          className="inline-flex items-center justify-center w-[44px] h-[44px] rounded-full bg-surface-container text-on-surface border border-outline-variant hover:bg-surface-container-soft transition-colors duration-state-change"
        >
          <span className="material-symbols-outlined text-[20px]">arrow_back</span>
        </button>

        <span className="font-mono text-mono-xs text-primary uppercase tracking-wider">
          Analizador educativo
        </span>
      </header>

      {/* Contenido principal */}
      <main className="my-auto py-gutter-lg flex flex-col gap-gutter-lg">
        {/* Fotografía editorial */}
        <figure className="flex flex-col gap-gutter-xs">
          <div className="rounded-lg overflow-hidden border border-outline-variant bg-surface-container shadow-[0_8px_28px_rgba(97,35,66,0.06)]">
            <EditorialImage
              src={ANALYZER_PHOTO_URL}
              alt="Primer plano editorial de ojos con piel natural y textura real"
              className="w-full aspect-[16/10] object-cover object-center"
              fallbackTitle="Fotografía editorial · Piel y mirada natural"
              fallbackIcon="visibility"
            />
          </div>
          <figcaption className="font-mono text-mono-xs text-on-surface-variant">
            Fotografía editorial de referencia · Piel y mirada natural
          </figcaption>
        </figure>

        {/* Título y explicación breve */}
        <section className="flex flex-col gap-gutter-sm">
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            Conocer tus ojos es el primer paso para adaptar el maquillaje a ti
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant text-pretty max-w-prose">
            Recorrerás cinco diagramas sencillos para observar la forma, el párpado y la dirección de tus ojos a tu ritmo.
          </p>
        </section>

        {/* Aviso de accesibilidad para principiantes */}
        <section className="rounded-md bg-surface-container-soft border border-outline-variant p-gutter-md flex items-start gap-gutter-sm">
          <span
            className="material-symbols-outlined text-[20px] text-ciruela-oscuro shrink-0 mt-0.5"
            aria-hidden="true"
          >
            spa
          </span>
          <div className="flex flex-col gap-gutter-xs">
            <p className="font-label text-label-md text-on-surface">
              No necesitas conocimientos previos
            </p>
            <p className="font-body text-body-sm text-on-surface-variant text-pretty">
              Es una guía de observación personal, no un diagnóstico automático. Si en algún rasgo tienes dudas, podrás elegir «No estoy segura».
            </p>
          </div>
        </section>
      </main>

      {/* Acción principal */}
      <footer className="pt-gutter-sm">
        <button
          type="button"
          onClick={onStartSteps}
          className="w-full inline-flex items-center justify-center gap-gutter-sm min-h-[48px] px-gutter-xl py-gutter-sm rounded-full bg-primary text-on-primary hover:bg-ciruela-oscuro active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface transition-all duration-state-change"
        >
          <span className="font-label text-label-lg whitespace-nowrap shrink-0">
            Comenzar a explorar mis ojos
          </span>
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            arrow_forward
          </span>
        </button>
      </footer>
    </div>
  );
}
