export type ScreenId =
  | 'welcome'
  | 'identification'
  | 'home'
  | 'analyzer-intro'
  | 'analyzer-steps'
  | 'analyzer-summary'
  | 'results'
  | 'library'
  | 'schema-detail'
  | 'share-schema'
  | 'practice-home';

export type EyeCategoryKey =
  | 'forma'
  | 'parpado'
  | 'profundidad'
  | 'direccion'
  | 'espacio';

export type EyeProfile = Record<EyeCategoryKey, string[]>;

export interface DiagramHotspot {
  x: string;
  y: string;
  label: string;
  title: string;
  body: string;
}

export interface AnalyzerStepConfig {
  key: EyeCategoryKey;
  stepNumber: number;
  summaryLabel: string;
  title: string;
  desc: string;
  question: string;
  multiHint: string;
  diagramLabel: string;
  unsureOption: string;
  hotspots: DiagramHotspot[];
  options: string[];
}

export type TraitFilterKey =
  | 'almendrados'
  | 'encapotado'
  | 'profundos'
  | 'descendente';

export type NeedFilterKey = 'estructura' | 'difuminado' | 'parpado';

export interface LibraryAxisItem {
  axis: number;
  code: string;
  sheetsCountText: string;
  title: string;
  description: string;
  traits: TraitFilterKey[];
  needs: NeedFilterKey[];
  imageUrl?: string;
  imageAlt?: string;
  imageObjectPosition?: 'center' | 'top';
  svgVariant?: 'eje1' | 'eje3' | 'eje4' | 'eje5' | 'eje7';
}

export interface PracticeAreaItem {
  id: string;
  code: string;
  statusLabel: string;
  isInProgress: boolean;
  title: string;
  description: string;
  ctaLabel: string;
}

export interface PendingModuleInfo {
  title: string;
  description: string;
}
