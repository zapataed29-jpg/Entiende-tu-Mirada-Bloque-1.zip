import { PendingModuleInfo, ScreenId } from '../../types';

interface BottomNavProps {
  variant: 'four' | 'five';
  activeTab: 'inicio' | 'analizador' | 'aprender' | 'esquemas' | 'practica';
  fifthItemMode?: 'tutor' | 'errores';
  onNavigate: (screen: ScreenId) => void;
  onPendingModule: (info: PendingModuleInfo) => void;
}

export function BottomNav({
  variant,
  activeTab,
  fifthItemMode = 'tutor',
  onNavigate,
  onPendingModule,
}: BottomNavProps) {
  if (variant === 'four') {
    return (
      <nav
        aria-label="Navegación principal"
        className="fixed bottom-0 inset-x-0 z-20 bg-surface-container border-t border-outline-variant md:static md:mt-gutter-xl md:mx-page-margin md:rounded-full md:border"
      >
        <div className="max-w-md md:max-w-none mx-auto grid grid-cols-4 gap-gutter-xs px-gutter-sm py-gutter-xs">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            aria-current={activeTab === 'inicio' ? 'page' : undefined}
            className={`flex flex-col items-center justify-center min-h-[48px] py-gutter-xs transition-colors duration-state-change ${
              activeTab === 'inicio'
                ? 'text-primary'
                : 'text-on-surface-variant hover:text-primary'
            }`}
          >
            <span
              className="material-symbols-outlined text-[22px]"
              style={
                activeTab === 'inicio'
                  ? { fontVariationSettings: "'FILL' 1" }
                  : undefined
              }
              aria-hidden="true"
            >
              home
            </span>
            <span className="font-label text-label-sm whitespace-nowrap shrink-0">
              Inicio
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('analyzer-intro')}
            aria-current={activeTab === 'analizador' ? 'page' : undefined}
            className={`flex flex-col items-center justify-center min-h-[48px] py-gutter-xs transition-colors duration-state-change ${
              activeTab === 'analizador'
                ? 'text-primary'
                : 'text-on-surface-variant hover:text-primary'
            }`}
          >
            <span
              className="material-symbols-outlined text-[22px]"
              style={
                activeTab === 'analizador'
                  ? { fontVariationSettings: "'FILL' 1" }
                  : undefined
              }
              aria-hidden="true"
            >
              visibility
            </span>
            <span className="font-label text-label-sm whitespace-nowrap shrink-0">
              Analizador
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('library')}
            aria-current={activeTab === 'aprender' ? 'page' : undefined}
            className={`flex flex-col items-center justify-center min-h-[48px] py-gutter-xs transition-colors duration-state-change ${
              activeTab === 'aprender'
                ? 'text-primary'
                : 'text-on-surface-variant hover:text-primary'
            }`}
          >
            <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
              brush
            </span>
            <span className="font-label text-label-sm whitespace-nowrap shrink-0">
              Aprender
            </span>
          </button>

          <button
            type="button"
            onClick={() =>
              onPendingModule({
                title: 'Looks',
                description:
                  'Esta sección aún no ha sido transferida desde Google Stitch. Podrás integrarla en la siguiente entrega de pantallas sin perder tu progreso actual.',
              })
            }
            className="flex flex-col items-center justify-center min-h-[48px] py-gutter-xs text-on-surface-variant hover:text-primary transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
              auto_awesome
            </span>
            <span className="font-label text-label-sm whitespace-nowrap shrink-0">
              Looks
            </span>
          </button>
        </div>
      </nav>
    );
  }

  return (
    <nav
      aria-label="Navegación principal"
      className="fixed bottom-0 inset-x-0 z-20 bg-surface-container border-t border-outline-variant md:static md:mt-gutter-xl md:mx-page-margin md:rounded-full md:border"
    >
      <div className="max-w-md md:max-w-none mx-auto grid grid-cols-5 gap-gutter-xs px-gutter-xs py-gutter-xs">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          aria-current={activeTab === 'inicio' ? 'page' : undefined}
          className={`flex flex-col items-center justify-center min-h-[48px] py-gutter-xs transition-colors duration-state-change ${
            activeTab === 'inicio'
              ? 'text-primary'
              : 'text-on-surface-variant hover:text-primary'
          }`}
        >
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
            home
          </span>
          <span className="font-label text-label-sm whitespace-nowrap shrink-0">
            Inicio
          </span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('analyzer-intro')}
          aria-current={activeTab === 'analizador' ? 'page' : undefined}
          className={`flex flex-col items-center justify-center min-h-[48px] py-gutter-xs transition-colors duration-state-change ${
            activeTab === 'analizador'
              ? 'text-primary'
              : 'text-on-surface-variant hover:text-primary'
          }`}
        >
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
            visibility
          </span>
          <span className="font-label text-label-sm whitespace-nowrap shrink-0">
            Analizador
          </span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('library')}
          aria-current={activeTab === 'esquemas' ? 'page' : undefined}
          className={`flex flex-col items-center justify-center min-h-[48px] py-gutter-xs transition-colors duration-state-change ${
            activeTab === 'esquemas'
              ? 'text-primary'
              : 'text-on-surface-variant hover:text-primary'
          }`}
        >
          <span
            className="material-symbols-outlined text-[20px]"
            style={
              activeTab === 'esquemas'
                ? { fontVariationSettings: "'FILL' 1" }
                : undefined
            }
            aria-hidden="true"
          >
            menu_book
          </span>
          <span className="font-label text-label-sm whitespace-nowrap shrink-0">
            Esquemas
          </span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('practice-home')}
          aria-current={activeTab === 'practica' ? 'page' : undefined}
          className={`flex flex-col items-center justify-center min-h-[48px] py-gutter-xs transition-colors duration-state-change ${
            activeTab === 'practica'
              ? 'text-primary'
              : 'text-on-surface-variant hover:text-primary'
          }`}
        >
          <span
            className="material-symbols-outlined text-[20px]"
            style={
              activeTab === 'practica'
                ? { fontVariationSettings: "'FILL' 1" }
                : undefined
            }
            aria-hidden="true"
          >
            brush
          </span>
          <span className="font-label text-label-sm whitespace-nowrap shrink-0">
            Práctica
          </span>
        </button>

        {fifthItemMode === 'errores' ? (
          <button
            type="button"
            onClick={() =>
              onPendingModule({
                title: 'Practicar los errores',
                description:
                  'Las pantallas de «Errores frecuentes y su corrección» forman parte del siguiente bloque de transferencia desde Google Stitch.',
              })
            }
            className="flex flex-col items-center justify-center min-h-[48px] py-gutter-xs text-on-surface-variant hover:text-primary transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              compare
            </span>
            <span className="font-label text-label-sm whitespace-nowrap shrink-0">
              Errores
            </span>
          </button>
        ) : (
          <button
            type="button"
            onClick={() =>
              onPendingModule({
                title: 'Tutor educativo',
                description:
                  'Las pantallas del «Asistente / Tutor educativo» se incorporarán en un próximo bloque de transferencia desde Google Stitch.',
              })
            }
            className="flex flex-col items-center justify-center min-h-[48px] py-gutter-xs text-on-surface-variant hover:text-primary transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              chat_bubble_outline
            </span>
            <span className="font-label text-label-sm whitespace-nowrap shrink-0">
              Tutor
            </span>
          </button>
        )}
      </div>
    </nav>
  );
}
