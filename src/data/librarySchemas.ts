import { LibraryAxisItem, TraitFilterKey } from '../types';

export const TRAIT_FILTERS: { key: TraitFilterKey; label: string }[] = [
  { key: 'almendrados', label: 'Ojos almendrados' },
  { key: 'encapotado', label: 'Párpado encapotado' },
  { key: 'profundos', label: 'Ojos profundos' },
  { key: 'descendente', label: 'Dirección descendente' },
];

export const TOPIC_OPTIONS = [
  { value: 'all', label: 'Todos los temas' },
  { value: '1', label: 'Anatomía y zonas del ojo' },
  { value: '2', label: 'Zonas de aplicación de sombras' },
  { value: '3', label: 'Distribución de luces y sombras' },
  { value: '4', label: 'Profundidad visual' },
  { value: '5', label: 'Transiciones' },
  { value: '6', label: 'Integración de colores' },
  { value: '7', label: 'Técnicas de aplicación' },
  { value: '8', label: 'Adaptaciones según características' },
];

export const NEED_OPTIONS = [
  { value: 'all', label: 'Cualquier necesidad' },
  { value: 'estructura', label: 'Comprender estructura' },
  { value: 'difuminado', label: 'Mejorar difuminado' },
  { value: 'parpado', label: 'Adaptar a mi párpado' },
];

export const LIBRARY_AXES: LibraryAxisItem[] = [
  {
    axis: 1,
    code: 'Eje 01',
    sheetsCountText: '3 fichas',
    title: 'Anatomía y zonas del ojo',
    description:
      'Reconoce tus referencias reales antes de aplicar color (incluye Ficha 01, Esquema 02 y Esquema 03).',
    traits: ['almendrados', 'encapotado', 'profundos', 'descendente'],
    needs: ['estructura', 'parpado'],
    svgVariant: 'eje1',
  },
  {
    axis: 2,
    code: 'Eje 02',
    sheetsCountText: '3 fichas',
    title: 'Zonas de aplicación de sombras',
    description:
      'Espacios preparados para ubicar tonos base y profundidad (Esquema 04, Esquema 05 y Esquema 06).',
    traits: ['almendrados', 'encapotado'],
    needs: ['estructura', 'parpado'],
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrA0r-hEL1QdInnx1YG6BsH-kl-BAQk7pL0HTAq9q0Mttrn0EinjVYrBlMjgSAIKKM-abaWZKfsMWgWSik9noySZQxvUMDQYzQB3XdfODgMWs2UFzwCG3iH6garOLGAMnjzrHQ39W-j45KV5pKh1M69h-jhNd7CRCv-_B1Nci5V5rjfP2yE6oZzgDcnuBMYrUPwdmFm9v-42-0VHxFg6Au_hWkB32ROUEnEj2SydXWOEHpOyN4bAjXPUbkXCvHX3',
    imageAlt: 'Aplicación natural de sombras sobre piel real',
    imageObjectPosition: 'center',
  },
  {
    axis: 3,
    code: 'Eje 03',
    sheetsCountText: '3 fichas',
    title: 'Distribución de luces y sombras',
    description:
      'Equilibrio entre zonas iluminadas y recogidas (Esquema 07, Esquema 08 y Esquema 09).',
    traits: ['profundos', 'almendrados'],
    needs: ['estructura'],
    svgVariant: 'eje3',
  },
  {
    axis: 4,
    code: 'Eje 04',
    sheetsCountText: '3 fichas',
    title: 'Profundidad visual',
    description:
      'Cómo suavizar o proyectar el volumen orbital (Esquema 10, Esquema 11 y Esquema 12).',
    traits: ['profundos'],
    needs: ['estructura', 'parpado'],
    svgVariant: 'eje4',
  },
  {
    axis: 5,
    code: 'Eje 05',
    sheetsCountText: '3 fichas',
    title: 'Transiciones',
    description:
      'Degradados suaves sin cortes visibles al abrir el ojo (Esquema 13, Esquema 14 y Esquema 15).',
    traits: ['encapotado', 'almendrados'],
    needs: ['difuminado', 'parpado'],
    svgVariant: 'eje5',
  },
  {
    axis: 6,
    code: 'Eje 06',
    sheetsCountText: '2 fichas',
    title: 'Integración de colores',
    description:
      'Armonía entre matices sin saturar el párpado (Esquema 16 y Esquema 17).',
    traits: ['almendrados', 'profundos'],
    needs: ['difuminado'],
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrCHCc7LO_uvuQh99rvnfFA6uWbYy4owkfgad2cPVij1BTtmikAhWLOPBs2JSZHJodGw8XEGrfgHfDONuML88ZuirJe65Sy6uRACS_10YXE5zc9ktWiYicoYYEbPCVIHSMLqI3ROM1B6wA7XSeQjQowMDtFWFWhiZvjfOYZtPHlaGXnIeoOBnMX5jjD_fIWJ2TiqlnL_XZW-oU0Zyqfed_7jBOnvis9iQdjsfWekxyKz710Xx2w2su-FI0QK04Hw',
    imageAlt: 'Integración de tonos naturales en piel madura',
    imageObjectPosition: 'top',
  },
  {
    axis: 7,
    code: 'Eje 07',
    sheetsCountText: '3 fichas',
    title: 'Técnicas de aplicación',
    description:
      'Dirección del pincel, presión y control de producto (Esquema 18, Esquema 19 y Esquema 20).',
    traits: ['encapotado', 'descendente'],
    needs: ['difuminado'],
    svgVariant: 'eje7',
  },
  {
    axis: 8,
    code: 'Eje 08',
    sheetsCountText: '3 fichas',
    title: 'Adaptaciones según características',
    description:
      'Ajustes prácticos para párpados y extremos concretos (Esquema 21, Esquema 22 y Esquema 23).',
    traits: ['encapotado', 'descendente', 'profundos'],
    needs: ['parpado'],
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrCLSl1FAlR6fpemgy6c_cQCaOr7XqBnG2f-bSnAqC8aBR26idt40CFrdgkVpITc1rSuVqmJpYsQX2AJ-kdkBsvdNuvxUWUcj-3vx0sWXOdeBvINlbp7ALR_ZFQxGtp7Xek425TTnJP5yW-Gfvx4wdwUzY3ALsoPKgn7czyZdyTsqluuIK2ME9iKSIqIiqeVBk0zT72s28gYewoDDo0HzB718QuigTaPoupJrCPy-tdG70rqA9AKkz3xCWe_FDAFSV3y10nK',
    imageAlt: 'Adaptación realista de maquillaje para párpado encapotado',
    imageObjectPosition: 'center',
  },
];

export const FEATURED_SCHEMA_DETAIL = {
  axisBadge: 'Eje 1 — Anatomía y zonas',
  sheetCounter: 'Ficha 01 / 23',
  title: 'Anatomía y zonas de referencia del ojo',
  subtitle: 'Lectura de zonas antes de aplicar pigmento',
  explanation:
    'Antes de elegir un color o una brocha, necesitas ubicar tus propias zonas de referencia con los ojos abiertos mirando al frente. No todos los párpados muestran la misma superficie ni tienen el pliegue a la misma altura.',
  involvedZones: [
    { label: 'Párpado móvil:', text: 'base de luz o color principal.' },
    { label: 'Cuenca o pliegue natural:', text: 'referencia de profundidad.' },
    { label: 'Párpado fijo y arco superciliar:', text: 'espacio de transición.' },
    { label: 'Lagrimal y extremo exterior:', text: 'equilibrio y dirección.' },
  ],
  relatedTechnique: 'Mapeo con ojo abierto',
  steps: [
    {
      num: 1,
      title: 'Observa al frente en un espejo neutro.',
      description:
        'Relaja las cejas y ubica cuánto espacio del párpado móvil queda visible al mirar recto.',
    },
    {
      num: 2,
      title: 'Palpa suavemente el hueso orbital.',
      description:
        'Reconoce dónde termina el globo ocular para definir el límite superior de tu transición.',
    },
    {
      num: 3,
      title: 'Traza la línea imaginaria lagrimal-extremo.',
      description:
        'Comprueba si tu extremo exterior sube, se mantiene recto o desciende ligeramente.',
    },
  ],
  adaptationTip:
    'Si tu párpado cubre total o parcialmente el pliegue al abrir el ojo, tu referencia de transición se ubica un poco más arriba sobre el párpado fijo, nunca escondida dentro del doblez.',
  shareSummaryText:
    'Ubica tus propias zonas de referencia con los ojos abiertos mirando al frente antes de elegir color o brocha.',
  shareZonesLine:
    'Párpado móvil · Cuenca natural · Párpado fijo · Lagrimal y extremo exterior',
  shareQuote:
    '«Las técnicas de maquillaje pueden necesitar adaptaciones según las características de cada persona. No existen reglas universales.»',
};
