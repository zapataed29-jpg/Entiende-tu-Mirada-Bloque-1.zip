import { PracticeAreaItem } from '../types';

export const PRACTICE_AREAS: PracticeAreaItem[] = [
  {
    id: 'zonas-del-ojo',
    code: 'Área 01',
    statusLabel: 'En curso · 1/3',
    isInProgress: true,
    title: 'Zonas del ojo',
    description:
      'Ubica párpado móvil, cuenca, párpado fijo y lagrimal sobre diagramas anatómicos antes de aplicar color.',
    ctaLabel: 'Continuar práctica',
  },
  {
    id: 'luz-y-profundidad',
    code: 'Área 02',
    statusLabel: 'Por explorar',
    isInProgress: false,
    title: 'Luz y profundidad',
    description:
      'Decide dónde iluminar y dónde recoger volumen según la forma y profundidad observada.',
    ctaLabel: 'Explorar área',
  },
  {
    id: 'transiciones',
    code: 'Área 03',
    statusLabel: 'Por explorar',
    isInProgress: false,
    title: 'Transiciones',
    description:
      'Identifica el punto de partida y la dirección de difuminado para evitar cortes visibles.',
    ctaLabel: 'Explorar área',
  },
  {
    id: 'adaptacion',
    code: 'Área 04',
    statusLabel: 'Por explorar',
    isInProgress: false,
    title: 'Adaptación',
    description:
      'Ajusta una técnica cuando cambia el espacio del párpado o la dirección de los extremos.',
    ctaLabel: 'Explorar área',
  },
];
