/**
 * Catálogo comercial y de contenido de OMEGA Landing.
 * Vocabulario único: Lectura, Diagnóstico, Respaldo; General, Desarrollo, Legal.
 */

export const WHATSAPP_NUMBER =
  (typeof import.meta !== 'undefined' && import.meta.env?.VITE_WHATSAPP_NUMBER) ||
  '573185602203';

export const WHATSAPP_DISPLAY = '+57 318 560 2203';

export const WHATSAPP_MESSAGES = {
  general: 'Hola, quiero conocer Omega.',
  plan: (planName) => `Hola, me interesa el plan ${planName} de Omega.`,
};

export function whatsappLink(mensaje) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensaje)}`;
}

export const LANDING_SECTIONS = [
  { id: 'espacios', label: 'Espacios' },
  { id: 'informe', label: 'Informe' },
  { id: 'privacidad', label: 'Privacidad' },
  { id: 'planes', label: 'Planes' },
];

export const HERO_CONTENT = {
  headline: 'Cada hallazgo, con su prueba.',
  headlineLines: ['Cada hallazgo,', 'con su prueba.'],
  subtitle: 'Revisa dispositivos, código y expedientes con citas exactas y sello verificable.',
  ctaPrimary: 'Hablar por WhatsApp',
  ctaSecondary: 'Ver informe de muestra',
  productRows: [
    { space: 'General', result: 'Equipo y celular sin amenazas' },
    { space: 'Desarrollo', result: 'Código y dependencias: 98 / 100' },
    { space: 'Legal', result: 'Contrato citado en página 14' },
  ],
};

export const DECLARATION_TEXT = 'No es un antivirus. Es un analista de evidencia.';

export const DECLARATION_STEPS = [
  {
    id: 'lectura',
    title: 'Lectura',
    description: 'Inspecciona el equipo, el repositorio o el expediente sin alterar los archivos.',
  },
  {
    id: 'diagnostico',
    title: 'Diagnóstico',
    description: 'Cruza cada señal con su fuente y calcula un puntaje explicable.',
  },
  {
    id: 'respaldo',
    title: 'Respaldo',
    description: 'Entrega citas exactas y un sello digital para verificar la integridad.',
  },
];

export const EDITORIAL_SPACES = [
  {
    id: 'GENERAL',
    label: 'General',
    title: 'Dispositivos y enlaces',
    description:
      'Inspecciona computadores, celulares por cable y enlaces sospechosos sin copiar archivos.',
    image: '/media/space-personal.png',
    imageAlt: 'Computador, teléfono celular y módulo Omega conectados por cable',
    imageWidth: 1376,
    imageHeight: 768,
    facts: [
      { label: 'Equipos', value: 'PC, Mac, Android y iPhone' },
      { label: 'Método', value: 'Solo lectura por cable' },
      { label: 'Entrega', value: 'Informe claro con sello' },
    ],
    modal: {
      targetsLine: 'PC, Mac, Android, iPhone y enlaces',
      whatProtects:
        'Computadores personales o de trabajo, teléfonos Android, respaldos de iPhone y enlaces expuestos a vigilancia comercial.',
      practices: [
        {
          title: 'Auditoría de solo lectura',
          detail:
            'Revisa procesos activos, defensas del equipo y conexiones salientes sin modificar tus archivos.',
        },
        {
          title: 'Inspección móvil por cable',
          detail:
            'Analiza teléfonos y copias encriptadas buscando señales de espionaje comercial.',
        },
        {
          title: 'Verificación de enlaces',
          detail:
            'Evalúa redirecciones ocultas y suplantación en un entorno aislado antes de abrirlos.',
        },
      ],
      deliverable:
        'Informe en PDF con diagnóstico comprensible, evidencia priorizada y sello digital de integridad.',
      trustNote: 'Revisión sin instalación permanente',
    },
  },
  {
    id: 'DEVELOPER',
    label: 'Desarrollo',
    title: 'Código y entregas',
    description:
      'Analiza repositorios y librerías externas antes de publicar para frenar riesgos a tiempo.',
    image: '/media/space-dev.png',
    imageAlt: 'Computador con editor de código y prisma metálico Omega para análisis de software',
    imageWidth: 1376,
    imageHeight: 768,
    facts: [
      { label: 'Alcance', value: 'Código y dependencias' },
      { label: 'Criterio', value: 'Puntaje explicable' },
      { label: 'Límite', value: 'Hasta 25 MiB por entrega' },
    ],
    modal: {
      targetsLine: 'Repositorios, librerías externas y políticas de entrega',
      whatProtects:
        'Repositorios de código fuente, librerías de terceros y entregas continuas de equipos de ingeniería.',
      practices: [
        {
          title: 'Escaneo automático explicable',
          detail:
            'Análisis por enlace o paquete comprimido hasta 25 MiB con puntaje transparente y trazabilidad.',
        },
        {
          title: 'Revisión de dependencias',
          detail:
            'Detecta vulnerabilidades en librerías externas con aislamiento por proyecto.',
        },
        {
          title: 'Reglas de publicación',
          detail:
            'Define políticas claras para decidir qué sale a producción sin frenar al equipo.',
        },
      ],
      deliverable:
        'Reporte de hallazgos, inventario de dependencias e informe PDF verificable para dirección y auditorías.',
      trustNote: 'Sin acceso de escritura al repositorio',
    },
  },
  {
    id: 'LEGAL',
    label: 'Legal',
    title: 'Expedientes y contratos',
    description:
      'Lee expedientes extensos y responde con la página exacta donde consta cada cláusula.',
    image: '/media/space-legal.png',
    imageAlt: 'Expedientes confidenciales, contratos y sello metálico Omega sobre superficie oscura',
    imageWidth: 1376,
    imageHeight: 768,
    facts: [
      { label: 'Capacidad', value: 'Hasta 1.000 páginas' },
      { label: 'Respaldo', value: 'Cita por página exacta' },
      { label: 'Aislamiento', value: 'Separado por expediente' },
    ],
    modal: {
      targetsLine: 'Expedientes, contratos y anexos escaneados',
      whatProtects:
        'Expedientes judiciales, contratos corporativos, anexos escaneados y documentos reservados de áreas jurídicas.',
      practices: [
        {
          title: 'Citas exactas por página',
          detail:
            'Respuestas respaldadas por documento y número de página, con abstención cuando un dato no consta.',
        },
        {
          title: 'Aislamiento por expediente',
          detail:
            'Control estricto por usuario y búsqueda interna sin mezclar información entre clientes.',
        },
        {
          title: 'Cronología automática',
          detail:
            'Construye la línea de tiempo del caso en documentos de hasta 1.000 páginas.',
        },
      ],
      deliverable:
        'Dossier del expediente en PDF con trazabilidad y firma digital que certifica su integridad.',
      trustNote: 'Abstención segura cuando un dato no existe',
    },
  },
];

// TODO: verificar contra backend antes de lanzamiento comercial.
export const DRIVE_PRIVACY_MODES = [
  {
    id: 'cloud',
    label: 'En la nube',
    headline: 'Opera en minutos con entorno aislado.',
    description:
      'Cada organización corre en un espacio separado con acceso restringido y consumo predecible.',
  },
  {
    id: 'private',
    label: 'En tu empresa',
    headline: 'Ningún dato sale de tu red.',
    description:
      'Despliega Omega dentro de tus propios servidores con modelos locales privados para despachos y sectores regulados.',
  },
];

export const PRIVACY_SPECS = [
  { value: 'Solo lectura', label: 'Sin alterar archivos' },
  { value: 'Sello digital', label: 'Integridad verificable' },
  { value: 'En tu empresa', label: 'Despliegue local opcional' },
];

export const PROFILE_ACCESS_NOTES = {
  GENERAL: 'El espacio General está disponible en Gratis, Pro y Ultra.',
  DEVELOPER: 'El espacio Desarrollo está disponible en Pro, Ultra y Enterprise.',
  LEGAL: 'El espacio Legal está disponible en Pro, Ultra y Enterprise.',
};

export const LANDING_FAQ = [
  {
    q: '¿Cómo empiezo a trabajar con Omega?',
    a: 'Escríbenos por WhatsApp, cuéntanos qué necesitas revisar y coordinamos la activación del plan para tu caso.',
  },
  {
    q: '¿Mis archivos o documentos quedan guardados en Omega?',
    a: 'No. Los archivos, respaldos de teléfonos y enlaces revisados se descartan al terminar el diagnóstico. Solo conservas tus resultados.',
  },
  {
    q: '¿Los informes en PDF tienen algún costo adicional?',
    a: 'No. Cada revisión incluye su informe en PDF sin costo adicional y con un sello digital único para comprobar su integridad.',
  },
  {
    q: '¿Puedo cancelar o cambiar mi plan cuando quiera?',
    a: 'Sí. Puedes cambiar de plan o cancelar la renovación al finalizar el período contratado, sin permanencias ni penalidades.',
  },
];

export function formatCop(amount) {
  if (amount === 0) return '$0';
  return `$${amount.toLocaleString('es-CO')}`;
}

export function getPlansForProfile(profileId, billingCycle) {
  const isAnnual = billingCycle === 'annual';
  const isGeneral = profileId === 'GENERAL';
  const isDev = profileId === 'DEVELOPER';
  const isLegal = profileId === 'LEGAL';

  // TODO: alinear precios diferenciados de Legal en omega_rag.billing_plans antes de activar cobros automáticos.
  const proMonthly = isLegal ? 89900 : 59900;
  const proAnnual = isLegal ? 899000 : 599000;
  const ultraMonthly = isLegal ? 169900 : 129900;
  const ultraAnnual = isLegal ? 1699000 : 1299000;
  const entMonthly = isLegal ? 399900 : 299900;
  const entAnnual = isLegal ? 3999000 : 2999000;

  // TODO: confirmar con el dueño si los 200 créditos del plan Gratis son únicos o mensuales.
  const freePlan = {
    id: 'FREE',
    name: 'Gratis',
    tagline: 'Para conocer Omega en el espacio General.',
    priceMonthly: 0,
    priceAnnual: null,
    displayPrice: '$0',
    numericPrice: 0,
    unitLabel: '',
    subtext: 'COP, sin costo para empezar',
    featured: false,
    ctaLabel: 'Consultar plan Gratis',
    ctaVariant: 'secondary',
    features: [
      { text: '200 créditos incluidos y 1 dispositivo vinculado', included: true },
      { text: 'Revisión de computador, celulares por cable y enlaces', included: true },
      { text: 'Sin espacios Desarrollo ni Legal', included: false },
    ],
  };

  const proFeaturesBySpace = {
    GENERAL: [
      { text: '500 créditos mensuales y hasta 5 dispositivos', included: true },
      { text: 'Auditoría de PC, celulares por cable y verificación de enlaces', included: true },
      { text: 'Sin puestos de equipo ni instalación privada en tu empresa', included: false },
    ],
    DEVELOPER: [
      { text: '500 créditos/mes para repositorios y librerías (hasta 25 MiB)', included: true },
      { text: 'Triaje de hallazgos, auditoría de estación y monitoreo cada 6 h', included: true },
      { text: 'Sin puestos de equipo, políticas de organización ni servidor propio', included: false },
    ],
    LEGAL: [
      { text: '500 créditos/mes para expedientes en PDF, Word e imágenes', included: true },
      { text: 'Citas exactas por página, cronología del caso y dossier con sello', included: true },
      { text: 'Sin puestos de despacho, permisos por caso ni servidor propio', included: false },
    ],
  };

  const ultraFeaturesBySpace = {
    GENERAL: [
      { text: '1.500 créditos mensuales para revisiones frecuentes', included: true },
      { text: 'PC, celulares por cable, exposición pública e informes con sello', included: true },
      { text: 'Sin puestos de equipo ni instalación privada en tu empresa', included: false },
    ],
    DEVELOPER: [
      { text: '1.500 créditos/mes para escaneos frecuentes e integración GitHub', included: true },
      { text: 'Inventario de dependencias, comparador entre entregas y reportes PDF', included: true },
      { text: 'Sin puestos de equipo ni instalación privada en tu empresa', included: false },
    ],
    LEGAL: [
      { text: '1.500 créditos/mes para expedientes extensos (hasta 1.000 págs.)', included: true },
      { text: 'Lectura de anexos escaneados, citas exactas y abstención segura', included: true },
      { text: 'Sin puestos de despacho ni instalación privada en tu empresa', included: false },
    ],
  };

  const enterpriseFeaturesBySpace = {
    DEVELOPER: [
      { text: '3.000 créditos/mes, 5 puestos de equipo y monitoreo cada hora', included: true },
      { text: 'Políticas por proyecto, permisos por rol e integración GitHub', included: true },
      { text: 'Opción de instalación privada dentro de tu empresa', included: true },
    ],
    LEGAL: [
      { text: '3.000 créditos/mes, 5 puestos de despacho y búsqueda por caso', included: true },
      { text: 'Permisos por expediente, trazabilidad y borrado en cascada', included: true },
      { text: 'Opción de instalación privada con IA local en tu red', included: true },
    ],
  };

  const proPlan = {
    id: 'PRO',
    name: 'Pro',
    badge: 'Recomendado',
    tagline: isGeneral
      ? 'Para proteger tus equipos personales y celulares.'
      : isDev
        ? 'Para desarrolladores independientes y consultores técnicos.'
        : 'Para abogados independientes y consultores jurídicos.',
    priceMonthly: proMonthly,
    priceAnnual: proAnnual,
    displayPrice: isAnnual ? formatCop(proAnnual) : formatCop(proMonthly),
    numericPrice: isAnnual ? proAnnual : proMonthly,
    unitLabel: isAnnual ? '/año' : '/mes',
    subtext: isAnnual
      ? `COP, equivale a ${formatCop(Math.round(proAnnual / 12))}/mes (ahorras 2 meses)`
      : `COP o ${formatCop(proAnnual)} al año`,
    featured: true,
    ctaLabel: 'Consultar plan Pro',
    ctaVariant: 'primary',
    features: proFeaturesBySpace[profileId] || proFeaturesBySpace.GENERAL,
  };

  const ultraPlan = {
    id: 'ULTRA',
    name: 'Ultra',
    tagline: isGeneral
      ? 'Para uso intensivo en múltiples equipos y enlaces.'
      : isDev
        ? 'Para alto volumen de entregas, repositorios y dependencias.'
        : 'Para alto volumen de expedientes extensos y anexos.',
    priceMonthly: ultraMonthly,
    priceAnnual: ultraAnnual,
    displayPrice: isAnnual ? formatCop(ultraAnnual) : formatCop(ultraMonthly),
    numericPrice: isAnnual ? ultraAnnual : ultraMonthly,
    unitLabel: isAnnual ? '/año' : '/mes',
    subtext: isAnnual
      ? `COP, equivale a ${formatCop(Math.round(ultraAnnual / 12))}/mes (ahorras 2 meses)`
      : `COP o ${formatCop(ultraAnnual)} al año`,
    featured: false,
    ctaLabel: 'Consultar plan Ultra',
    ctaVariant: 'secondary',
    features: ultraFeaturesBySpace[profileId] || ultraFeaturesBySpace.GENERAL,
  };

  const enterprisePlan = {
    id: 'ENTERPRISE',
    name: 'Enterprise',
    tagline: isDev
      ? 'Para equipos de ingeniería con políticas y auditoría central.'
      : 'Para firmas legales y áreas jurídicas con varios abogados.',
    priceMonthly: entMonthly,
    priceAnnual: entAnnual,
    displayPrice: isAnnual ? formatCop(entAnnual) : formatCop(entMonthly),
    numericPrice: isAnnual ? entAnnual : entMonthly,
    unitLabel: isAnnual ? '/año' : '/mes',
    subtext: isAnnual
      ? `COP, equivale a ${formatCop(Math.round(entAnnual / 12))}/mes (ahorras 2 meses)`
      : 'COP, facturación corporativa disponible',
    featured: false,
    ctaLabel: 'Consultar plan Enterprise',
    ctaVariant: 'secondary',
    features: enterpriseFeaturesBySpace[profileId] || enterpriseFeaturesBySpace.DEVELOPER,
  };

  return isGeneral ? [freePlan, proPlan, ultraPlan] : [proPlan, ultraPlan, enterprisePlan];
}
