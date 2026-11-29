export type SpaceId = 'GENERAL' | 'DEVELOPER' | 'LEGAL';

export interface StageMetricItem {
  readonly value: string;
  readonly label: string;
}

export interface ProductStageItem {
  readonly id: SpaceId;
  readonly stepCounter: string;
  readonly indexCode: string;
  readonly shortName: string;
  readonly title: string;
  readonly description: string;
  readonly image: string;
  readonly imageAlt: string;
  readonly screenHeader: string;
  readonly screenBadge: string;
  readonly screenPrimaryLabel: string;
  readonly screenPrimaryValue: string;
  readonly screenSecondaryLabel: string;
  readonly screenSecondaryValue: string;
  readonly metrics: readonly StageMetricItem[];
  readonly ctaLabel: string;
}

export const ANALYZE_TARGETS: readonly string[] = [
  'Windows',
  'Android',
  'iOS (USB)',
  'Enlaces y SMS',
  'Repositorios GitHub',
  'Dependencias',
  'Expedientes PDF',
];

export const DECLARATION_SEGMENTS: readonly {
  readonly text: string;
  readonly emphasis?: boolean;
}[] = [
  { text: 'No es un antivirus.', emphasis: false },
  { text: 'Es un analista de evidencia.', emphasis: true },
];

export const PRODUCT_STAGES: readonly ProductStageItem[] = [
  {
    id: 'GENERAL',
    stepCounter: '01 / 03',
    indexCode: '00.01',
    shortName: 'General · Dispositivos',
    title: 'Dispositivos y enlaces',
    description:
      'Revisa si tu computador o celular tiene programas espía ocultos y analiza enlaces sospechosos antes de abrirlos.',
    image: '/media/space-personal.jpg',
    imageAlt: 'Computador y teléfono celular sobre superficie oscura listos para revisión',
    screenHeader: 'Revisión de equipo y celular',
    screenBadge: 'LISTO',
    screenPrimaryLabel: 'Estado',
    screenPrimaryValue: 'Sin amenazas',
    screenSecondaryLabel: 'Enlaces',
    screenSecondaryValue: 'Seguro',
    metrics: [
      { value: 'PC y celular', label: 'Equipos' },
      { value: 'Sin instalar', label: 'Revisión' },
      { value: 'Informe claro', label: 'Resultado' },
    ],
    ctaLabel: 'Ver qué incluye',
  },
  {
    id: 'DEVELOPER',
    stepCounter: '02 / 03',
    indexCode: '00.02',
    shortName: 'Desarrollo · Código',
    title: 'Código y librerías',
    description:
      'Analiza el código de tu empresa antes de publicar para detectar fallos de seguridad y librerías riesgosas a tiempo.',
    image: '/media/space-dev.jpg',
    imageAlt: 'Capas de vidrio y metal con luz azul rey representando análisis de software',
    screenHeader: 'Revisión de proyecto web',
    screenBadge: 'APROBADO',
    screenPrimaryLabel: 'Calificación',
    screenPrimaryValue: '98 / 100',
    screenSecondaryLabel: 'Riesgos altos',
    screenSecondaryValue: '0',
    metrics: [
      { value: 'Tu código', label: 'Alcance' },
      { value: 'Nota clara', label: 'Criterio' },
      { value: 'Sin frenos', label: 'Publicación' },
    ],
    ctaLabel: 'Ver qué incluye',
  },
  {
    id: 'LEGAL',
    stepCounter: '03 / 03',
    indexCode: '00.03',
    shortName: 'Legal · Expedientes',
    title: 'Expedientes y contratos',
    description:
      'Lee cientos de páginas en minutos y responde con la página exacta donde está cada cláusula, sin inventar datos.',
    image: '/media/space-legal.jpg',
    imageAlt: 'Expedientes confidenciales y prisma de cristal sobre piedra negra',
    screenHeader: 'Contrato de servicios',
    screenBadge: 'CITADO',
    screenPrimaryLabel: 'Ubicación',
    screenPrimaryValue: 'Página 14',
    screenSecondaryLabel: 'Respaldo',
    screenSecondaryValue: 'Cláusula 8.2',
    metrics: [
      { value: '1.000 págs.', label: 'Por archivo' },
      { value: 'Cita exacta', label: 'Respaldo' },
      { value: 'Privado', label: 'Por caso' },
    ],
    ctaLabel: 'Ver qué incluye',
  },
];
