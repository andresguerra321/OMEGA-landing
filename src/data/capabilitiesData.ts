export interface CatalogMetricItem {
  readonly value: number;
  readonly suffix?: string;
  readonly label: string;
  readonly detail: string;
}

export const CATALOG_NUMBERS: readonly CatalogMetricItem[] = [
  {
    value: 3,
    label: 'Espacios especializados',
    detail: 'General, Desarrollo y Legal en una sola cuenta.',
  },
  {
    value: 30,
    label: 'Créditos de bienvenida',
    detail: 'Para probar análisis reales sin tarjeta de crédito.',
  },
  {
    value: 0,
    label: 'Créditos por informe PDF',
    detail: 'Descarga ilimitada con sello digital verificable.',
  },
  {
    value: 25,
    label: 'Dispositivos en Enterprise',
    detail: 'Cobertura inicial para equipos y despliegues propios.',
  },
];
