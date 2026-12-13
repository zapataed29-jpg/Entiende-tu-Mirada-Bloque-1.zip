import React, { useRef, useState } from 'react';
import { BottomNav } from '../components/ui/BottomNav';
import { InfoModal } from '../components/ui/InfoModal';
import { PendingModuleInfo, ScreenId } from '../types';

interface HomeScreenProps {
  userName: string;
  onUpdateName: (nextName: string) => void;
  onNavigate: (screen: ScreenId) => void;
  onPendingModule: (info: PendingModuleInfo) => void;
}

export function HomeScreen({
  userName,
  onUpdateName,
  onNavigate,
  onPendingModule,
}: HomeScreenProps) {
  const [isNameModalOpen, setIsNameModalOpen] = useState(false);
  const [isHelpModalOpen, setIsHelpModalOpen] = useState(false);
  const [modalNameInput, setModalNameInput] = useState(userName);
  const [modalNameError, setModalNameError] = useState(false);
  const modalInputRef = useRef<HTMLInputElement>(null);

  const openNameModal = () => {
    setModalNameInput(userName);
    setModalNameError(false);
    setIsNameModalOpen(true);
    setTimeout(() => modalInputRef.current?.focus(), 40);
  };

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = modalNameInput.trim();
    if (!cleaned) {
      setModalNameError(true);
      modalInputRef.current?.focus();
      return;
    }
    onUpdateName(cleaned);
    setIsNameModalOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col max-w-md md:max-w-5xl mx-auto pb-24 md:pb-gutter-xl">
      {/* Encabezado global */}
      <header className="flex items-center justify-between px-page-margin pt-gutter-lg pb-gutter-md border-b border-outline-variant bg-surface">
        <div className="flex flex-col">
          <span className="font-headline text-headline-md text-on-surface whitespace-nowrap">
            Entiende tu Mirada
          </span>
          <span className="font-mono text-mono-xs text-primary uppercase tracking-wider">
            Automaquillaje sin Error
          </span>
        </div>

        <div className="flex items-center gap-gutter-sm shrink-0">
          <button
            type="button"
            onClick={openNameModal}
            className="inline-flex items-center gap-gutter-xs min-h-[36px] px-gutter-md py-gutter-xs rounded-full bg-surface-container border border-outline-variant text-on-surface hover:bg-surface-container-soft transition-colors duration-state-change"
          >
            <span
              className="material-symbols-outlined text-[16px] text-primary"
              aria-hidden="true"
            >
              person
            </span>
            <span className="font-label text-label-md max-w-[120px] truncate">
              {userName}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setIsHelpModalOpen(true)}
            aria-label="Guía de uso"
            className="inline-flex items-center justify-center w-[44px] h-[44px] rounded-full bg-surface-container text-on-surface border border-outline-variant hover:bg-surface-container-soft transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-[20px]">
              help_outline
            </span>
          </button>
        </div>
      </header>

      {/* Contenido principal */}
      <main className="flex-1 px-page-margin pt-gutter-lg flex flex-col gap-gutter-lg">
        {/* Saludo personalizado */}
        <section className="flex flex-col gap-gutter-xs">
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            ¡Hola, {userName}! ¿Qué te gustaría aprender hoy?
          </h1>
          <p className="font-body text-body-md text-on-surface-variant max-w-prose text-pretty">
            Aprende a comprender tus características y adaptar el maquillaje a ti, con criterio y sin reglas universales.
          </p>
        </section>

        {/* Tarjeta principal: Analizador educativo de ojos */}
        <article className="bg-surface-container rounded-md border border-outline-variant p-gutter-lg shadow-[0_4px_20px_rgba(97,35,66,0.05)] flex flex-col gap-gutter-md">
          <header className="flex items-start justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-mono text-mono-xs text-ciruela-oscuro bg-champagne px-gutter-sm py-gutter-xs rounded-sm self-start">
                Primer paso recomendado
              </span>
              <h2 className="font-title text-title-lg text-on-surface">
                Analizador educativo de ojos
              </h2>
              <p className="font-body text-body-sm text-on-surface-variant">
                Identifica cómo es tu párpado, pliegue e inclinación con diagramas interactivos.
              </p>
            </div>
            <span
              className="material-symbols-outlined text-[28px] text-primary shrink-0"
              aria-hidden="true"
            >
              visibility
            </span>
          </header>

          <footer className="pt-gutter-sm border-t border-outline-variant flex items-center justify-between gap-gutter-md">
            <span className="font-body text-body-sm text-on-surface-variant">
              Sin reglas rígidas
            </span>
            <button
              type="button"
              onClick={() => onNavigate('analyzer-intro')}
              className="inline-flex items-center justify-center gap-gutter-xs min-h-[44px] px-gutter-lg py-gutter-sm rounded-full bg-primary text-on-primary hover:bg-ciruela-oscuro transition-colors duration-state-change"
            >
              <span className="font-label text-label-lg whitespace-nowrap shrink-0">
                Explorar mis ojos
              </span>
            </button>
          </footer>
        </article>

        {/* Accesos a las áreas del recorrido */}
        <section className="flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-md text-on-surface">
            Tu recorrido de aprendizaje
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md items-stretch">
            {/* Mi ruta de aprendizaje */}
            <button
              type="button"
              onClick={() =>
                onPendingModule({
                  title: 'Mi ruta de aprendizaje',
                  description:
                    'Las pantallas de «Mi ruta de aprendizaje» se integrarán en un próximo bloque de transferencia desde Google Stitch.',
                })
              }
              className="text-left bg-surface-container rounded-md border border-outline-variant p-gutter-lg hover:border-primary hover:bg-surface-container-soft/40 transition-colors duration-state-change flex flex-col justify-between gap-gutter-sm"
            >
              <header className="w-full flex items-center justify-between gap-gutter-sm">
                <div className="flex items-center gap-gutter-sm">
                  <span
                    className="material-symbols-outlined text-[22px] text-primary"
                    aria-hidden="true"
                  >
                    route
                  </span>
                  <h3 className="font-title text-title-lg text-on-surface">
                    Mi ruta de aprendizaje
                  </h3>
                </div>
                <span
                  className="material-symbols-outlined text-[20px] text-primary"
                  aria-hidden="true"
                >
                  arrow_forward
                </span>
              </header>
              <p className="font-body text-body-md text-on-surface-variant">
                Retoma tus conceptos comprendidos y consulta el siguiente paso sugerido.
              </p>
            </button>

            {/* Biblioteca de esquemas */}
            <button
              type="button"
              onClick={() => onNavigate('library')}
              className="text-left bg-surface-container rounded-md border border-outline-variant p-gutter-lg hover:border-primary hover:bg-surface-container-soft/40 transition-colors duration-state-change flex flex-col justify-between gap-gutter-sm"
            >
              <header className="w-full flex items-center justify-between gap-gutter-sm">
                <div className="flex items-center gap-gutter-sm">
                  <span
                    className="material-symbols-outlined text-[22px] text-primary"
                    aria-hidden="true"
                  >
                    menu_book
                  </span>
                  <h3 className="font-title text-title-lg text-on-surface">
                    Biblioteca de esquemas
                  </h3>
                </div>
                <span
                  className="material-symbols-outlined text-[20px] text-primary"
                  aria-hidden="true"
                >
                  arrow_forward
                </span>
              </header>
              <p className="font-body text-body-md text-on-surface-variant">
                Diagramas interactivos para entender dónde colocar cada tono y por qué.
              </p>
            </button>

            {/* Practicar los errores */}
            <button
              type="button"
              onClick={() =>
                onPendingModule({
                  title: 'Practicar los errores',
                  description:
                    'Las pantallas de «Practicar los errores» se incorporarán en la siguiente entrega de diseños desde Google Stitch.',
                })
              }
              className="text-left bg-surface-container rounded-md border border-outline-variant p-gutter-lg hover:border-primary hover:bg-surface-container-soft/40 transition-colors duration-state-change flex flex-col justify-between gap-gutter-sm"
            >
              <header className="w-full flex items-center justify-between gap-gutter-sm">
                <div className="flex items-center gap-gutter-sm">
                  <span
                    className="material-symbols-outlined text-[22px] text-primary"
                    aria-hidden="true"
                  >
                    compare
                  </span>
                  <h3 className="font-title text-title-lg text-on-surface">
                    Practicar los errores
                  </h3>
                </div>
                <span
                  className="material-symbols-outlined text-[20px] text-primary"
                  aria-hidden="true"
                >
                  arrow_forward
                </span>
              </header>
              <p className="font-body text-body-md text-on-surface-variant">
                Compara errores frecuentes con su corrección adaptada a tu ojo.
              </p>
            </button>

            {/* Asistente educativo */}
            <button
              type="button"
              onClick={() =>
                onPendingModule({
                  title: 'Asistente educativo',
                  description:
                    'El módulo de «Asistente educativo» llegará en un próximo bloque de diseños desde Google Stitch.',
                })
              }
              className="text-left bg-surface-container rounded-md border border-outline-variant p-gutter-lg hover:border-primary hover:bg-surface-container-soft/40 transition-colors duration-state-change flex flex-col justify-between gap-gutter-sm"
            >
              <header className="w-full flex items-center justify-between gap-gutter-sm">
                <div className="flex items-center gap-gutter-sm">
                  <span
                    className="material-symbols-outlined text-[22px] text-primary"
                    aria-hidden="true"
                  >
                    chat_bubble_outline
                  </span>
                  <h3 className="font-title text-title-lg text-on-surface">
                    Asistente educativo
                  </h3>
                </div>
                <span
                  className="material-symbols-outlined text-[20px] text-primary"
                  aria-hidden="true"
                >
                  arrow_forward
                </span>
              </header>
              <p className="font-body text-body-md text-on-surface-variant">
                Resuelve dudas puntuales sobre técnica, brochas y colocación.
              </p>
            </button>
          </div>
        </section>
      </main>

      <BottomNav
        variant="four"
        activeTab="inicio"
        onNavigate={onNavigate}
        onPendingModule={onPendingModule}
      />

      {/* Diálogo discreto para editar nombre localmente */}
      <InfoModal
        isOpen={isNameModalOpen}
        title="Actualizar tu nombre"
        onClose={() => setIsNameModalOpen(false)}
      >
        <form onSubmit={handleSaveName} noValidate className="flex flex-col gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <label
              htmlFor="modal-name-input"
              className="font-label text-label-md text-on-surface"
            >
              Nombre o apodo
            </label>
            <input
              ref={modalInputRef}
              id="modal-name-input"
              type="text"
              required
              maxLength={40}
              value={modalNameInput}
              onChange={(e) => {
                setModalNameInput(e.target.value);
                if (e.target.value.trim().length > 0) setModalNameError(false);
              }}
              placeholder="Escribe tu nombre o apodo"
              className="w-full min-h-[44px] px-gutter-md py-gutter-sm rounded-DEFAULT bg-surface text-on-surface border border-outline-variant focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none font-body text-body-md"
            />
            {modalNameError && (
              <p className="text-error font-body text-body-sm">
                El nombre no puede quedar vacío.
              </p>
            )}
          </div>

          <div className="flex items-center justify-end gap-gutter-sm">
            <button
              type="button"
              onClick={() => setIsNameModalOpen(false)}
              className="min-h-[44px] px-gutter-md py-gutter-xs rounded-full border border-outline-variant text-on-surface font-label text-label-md hover:bg-surface-container-soft"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="min-h-[44px] px-gutter-lg py-gutter-xs rounded-full bg-primary text-on-primary font-label text-label-md hover:bg-ciruela-oscuro"
            >
              Guardar
            </button>
          </div>
        </form>
      </InfoModal>

      {/* Guía de uso rápida */}
      <InfoModal
        isOpen={isHelpModalOpen}
        eyebrow="Cómo empezar"
        title="Guía de uso"
        onClose={() => setIsHelpModalOpen(false)}
      >
        <div className="flex flex-col gap-gutter-sm font-body text-body-sm text-on-surface-variant">
          <p>
            <strong className="text-on-surface">1. Analizador educativo:</strong>{' '}
            recorre cinco diagramas con calma para observar forma, párpado, profundidad, dirección y separación. Puedes elegir «No estoy segura» en cualquier paso.
          </p>
          <p>
            <strong className="text-on-surface">2. Biblioteca de esquemas:</strong>{' '}
            filtra los 8 ejes según tus características o necesidades para explorar fichas anatómicas paso a paso.
          </p>
          <p>
            <strong className="text-on-surface">3. Práctica interactiva:</strong>{' '}
            accede a las áreas de práctica para seguir tu aprendizaje a tu ritmo.
          </p>
        </div>
        <div className="flex justify-end pt-gutter-xs">
          <button
            type="button"
            onClick={() => setIsHelpModalOpen(false)}
            className="min-h-[44px] px-gutter-lg py-gutter-xs rounded-full bg-primary text-on-primary font-label text-label-md hover:bg-ciruela-oscuro"
          >
            Entendido
          </button>
        </div>
      </InfoModal>
    </div>
  );
}
