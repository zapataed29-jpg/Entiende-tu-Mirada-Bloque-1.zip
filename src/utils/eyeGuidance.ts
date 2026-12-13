import { ANALYZER_STEPS } from '../data/analyzerSteps';
import { EyeCategoryKey, EyeProfile, TraitFilterKey } from '../types';

export type ResultsMode = 'complete' | 'undefined' | 'partial';

export interface AnalyzedResultsSummary {
  mode: ResultsMode;
  definedCategoryCount: number;
  remainingCount: number;
  firstUndefinedStep: number;
  definedChips: string[];
  meaningPrimary: string;
  meaningSecondary: string;
  partialGuidance: string;
}

function isUnsureValue(categoryKey: EyeCategoryKey, values: string[]): boolean {
  const step = ANALYZER_STEPS.find((s) => s.key === categoryKey);
  if (!step || values.length === 0) return true;
  return values.every(
    (v) =>
      v === step.unsureOption ||
      v.toLowerCase().includes('no estoy segura')
  );
}

export function evaluateEyeProfile(profile: EyeProfile): AnalyzedResultsSummary {
  const orderedKeys: EyeCategoryKey[] = [
    'forma',
    'parpado',
    'profundidad',
    'direccion',
    'espacio',
  ];

  let definedCategoryCount = 0;
  let firstUndefinedStep = 1;
  let foundUndefined = false;
  const definedChips: string[] = [];

  orderedKeys.forEach((key, index) => {
    const vals = profile[key] || [];
    if (isUnsureValue(key, vals)) {
      if (!foundUndefined) {
        firstUndefinedStep = index + 1;
        foundUndefined = true;
      }
    } else {
      definedCategoryCount += 1;
      vals.forEach((item) => {
        if (!item.toLowerCase().includes('no estoy segura')) {
          definedChips.push(item);
        }
      });
    }
  });

  const remainingCount = 5 - definedCategoryCount;

  let mode: ResultsMode = 'complete';
  if (definedCategoryCount === 0) {
    mode = 'undefined';
  } else if (definedCategoryCount < 5) {
    mode = 'partial';
  }

  // Deterministic educational guidance matching Stitch designs 7 and 7c
  const parpados = profile.parpado || [];
  const formas = profile.forma || [];
  const direcciones = profile.direccion || [];
  const profundidades = profile.profundidad || [];

  const hasEncapotado = parpados.some((p) => p.includes('encapotado'));
  const hasPocoEspacio = parpados.some((p) => p.includes('Poco espacio'));
  const hasMonolido = parpados.some((p) => p.includes('monólido'));
  const hasRedondo = formas.some((f) => f === 'Redondo');
  const hasAlmendrado = formas.some((f) => f === 'Almendrado');
  const hasAscendente = direcciones.some((d) => d.includes('ascendentes'));
  const hasDescendente = direcciones.some((d) => d.includes('descendentes'));
  const hasProfundos = profundidades.some((p) => p.includes('profundos'));

  let meaningPrimary =
    'Al combinar una forma almendrada con párpado encapotado y poco espacio visible, el color aplicado solo en el pliegue natural puede ocultarse al mirar al frente.';
  let meaningSecondary =
    'Te puede resultar útil observar dónde queda la sombra con el ojo abierto: elevar ligeramente la transición y acompañar la dirección natural de tus extremos suele aportar equilibrio sin recargar el párpado móvil.';

  if (hasEncapotado || hasPocoEspacio || hasMonolido) {
    meaningPrimary = `Al observar ${definedChips.slice(0, 3).join(', ').toLowerCase()}, el color aplicado únicamente dentro del pliegue natural puede ocultarse al mirar al frente.`;
    meaningSecondary =
      'Te puede resultar útil observar dónde queda la sombra con el ojo abierto: elevar ligeramente la transición sobre el párpado fijo suele aportar equilibrio sin recargar el párpado móvil.';
  } else if (hasRedondo && hasDescendente) {
    meaningPrimary =
      'Al combinar una silueta más abierta con extremos ligeramente descendentes, el tercio externo define la dirección visual de la mirada.';
    meaningSecondary =
      'Concentrar la suavidad de la sombra hacia el extremo exterior con trazos ligeros hacia la sien ayuda a equilibrar el contorno sin endurecer el lagrimal.';
  } else if (hasProfundos) {
    meaningPrimary =
      'En ojos con mayor profundidad visual, el hueso orbital ya proyecta una sombra natural sobre la cuenca.';
    meaningSecondary =
      'Priorizar tonos luminosos suaves en el párpado móvil y difuminar la transición por encima del hundimiento natural evita oscurecer en exceso el centro del ojo.';
  } else if (hasAlmendrado && !hasEncapotado) {
    meaningPrimary =
      'Tus rasgos permiten leer con claridad el párpado móvil y el pliegue natural al mirar al frente.';
    meaningSecondary =
      'Puedes explorar tanto transiciones centradas en la cuenca como variaciones de intensidad en el extremo exterior manteniendo transiciones limpias.';
  }

  if (hasAscendente) {
    meaningSecondary =
      'Te puede resultar útil observar dónde queda la sombra con el ojo abierto: elevar ligeramente la transición y acompañar la dirección natural ascendente de tus extremos suele aportar equilibrio sin recargar el párpado móvil.';
  }

  let partialGuidance =
    'Con los rasgos que ya observaste, puedes empezar explorando dónde apoyar el color manteniendo las transiciones suaves y volver cuando quieras a completar los demás pasos.';

  if (hasRedondo) {
    partialGuidance =
      'Con un ojo redondo y los rasgos seleccionados, podrías explorar cómo alargar suavemente el tercio externo o probar qué ocurre al concentrar la intensidad cerca de la raíz de las pestañas.';
  } else if (hasEncapotado || hasPocoEspacio) {
    partialGuidance =
      'Con el comportamiento de párpado que identificaste, resulta especialmente útil ubicar tus referencias con el ojo abierto mirando al frente antes de difuminar.';
  } else if (definedChips.length > 0) {
    partialGuidance = `A partir de ${definedChips.join(' y ').toLowerCase()}, puedes explorar esquemas básicos de colocación sin asumir todavía los rasgos pendientes.`;
  }

  return {
    mode,
    definedCategoryCount,
    remainingCount,
    firstUndefinedStep,
    definedChips,
    meaningPrimary,
    meaningSecondary,
    partialGuidance,
  };
}

export function extractTraitFiltersFromProfile(profile: EyeProfile): TraitFilterKey[] {
  const traits: TraitFilterKey[] = [];
  if (profile.forma.some((f) => f === 'Almendrado')) traits.push('almendrados');
  if (profile.parpado.some((p) => p.includes('encapotado') || p.includes('Poco espacio'))) {
    traits.push('encapotado');
  }
  if (profile.profundidad.some((p) => p.includes('profundos'))) traits.push('profundos');
  if (profile.direccion.some((d) => d.includes('descendentes'))) traits.push('descendente');
  return traits.length > 0 ? traits : ['almendrados', 'encapotado'];
}
