import React, { useRef, useState } from 'react';

interface IdentificationScreenProps {
  initialName: string;
  onBack: () => void;
  onComplete: (name: string) => void;
}

export function IdentificationScreen({
  initialName,
  onBack,
  onComplete,
}: IdentificationScreenProps) {
  const [name, setName] = useState(initialName);
  const [showError, setShowError] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    if (!cleanName) {
      setShowError(true);
      inputRef.current?.focus();
      return;
    }
    onComplete(cleanName);
  };

  return (
    <main className="min-h-screen flex flex-col justify-between px-page-margin py-gutter-lg max-w-md md:max-w-lg mx-auto">
      {/* Cabecera contextual sin navegación global */}
      <header className="flex items-center justify-between pt-gutter-xs">
        <button
          type="button"
          onClick={onBack}
          aria-label="Volver a la bienvenida"
          className="inline-flex items-center justify-center w-[44px] h-[44px] rounded-full bg-surface-container text-on-surface border border-outline-variant hover:bg-surface-container-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change ease-state-change"
        >
          <span className="material-symbols-outlined text-[20px]">arrow_back</span>
        </button>
        <span className="font-mono text-mono-xs text-on-surface-variant tabular-nums">
          Paso 2 de 2
        </span>
      </header>

      {/* Tarjeta de identificación obligatoria */}
      <section className="my-auto py-gutter-xl">
        <div className="bg-surface-container rounded-lg border border-outline-variant p-gutter-lg md:p-gutter-xl shadow-[0_8px_28px_rgba(97,35,66,0.06)] flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-mono text-mono-xs text-primary uppercase tracking-wider">
              Tu espacio personal
            </span>
            <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              ¿Cómo te llamas?
            </h1>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Queremos acompañarte en tu aprendizaje y personalizar tu experiencia.
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="user-name" className="flex items-center justify-between">
                <span className="font-label text-label-md text-on-surface">
                  Nombre o apodo
                </span>
                <span className="font-mono text-mono-xs text-primary">
                  Requerido
                </span>
              </label>

              <input
                ref={inputRef}
                id="user-name"
                name="userName"
                type="text"
                required
                autoComplete="given-name"
                maxLength={40}
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (e.target.value.trim().length > 0 && showError) {
                    setShowError(false);
                  }
                }}
                placeholder="Escribe tu nombre o apodo"
                aria-invalid={showError ? 'true' : undefined}
                aria-describedby="name-error name-privacy"
                className={`w-full min-h-[48px] px-gutter-md py-gutter-sm rounded-DEFAULT bg-surface text-on-surface placeholder:text-on-surface-variant/70 border focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition-colors duration-state-change font-body text-body-lg ${
                  showError
                    ? 'border-error ring-1 ring-error/30'
                    : 'border-outline-variant'
                }`}
              />

              {showError && (
                <p
                  id="name-error"
                  role="alert"
                  className="flex items-center gap-gutter-xs text-error pt-gutter-xs"
                >
                  <span
                    className="material-symbols-outlined text-[16px]"
                    aria-hidden="true"
                  >
                    error_outline
                  </span>
                  <span className="font-body text-body-sm">
                    Escribe tu nombre o apodo para poder comenzar.
                  </span>
                </p>
              )}
            </div>

            {/* Nota de privacidad local */}
            <div
              id="name-privacy"
              className="rounded-DEFAULT bg-surface-container-soft p-gutter-md border border-outline-variant flex items-start gap-gutter-sm"
            >
              <span
                className="material-symbols-outlined text-[18px] text-ciruela-oscuro shrink-0 mt-0.5"
                aria-hidden="true"
              >
                lock_open
              </span>
              <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                Tu nombre se guarda únicamente en este dispositivo. No pedimos correo, contraseña ni datos adicionales.
              </p>
            </div>

            {/* Botón principal (sin opción de omitir) */}
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-gutter-sm min-h-[48px] px-gutter-lg py-gutter-sm rounded-full bg-primary text-on-primary hover:bg-ciruela-oscuro active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface-container transition-all duration-state-change ease-state-change"
            >
              <span className="font-label text-label-lg whitespace-nowrap shrink-0">
                Comenzar mi experiencia
              </span>
            </button>
          </form>
        </div>
      </section>

      <footer className="pb-gutter-xs text-center">
        <p className="font-body text-body-sm text-on-surface-variant">
          Podrás cambiar tu nombre más adelante desde tu espacio personal.
        </p>
      </footer>
    </main>
  );
}
