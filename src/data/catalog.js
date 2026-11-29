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
  const spaceNote = isGeneral
    ? 'Incluye espacio General'
    : 'Incluye General, Desarrollo y Legal';

  // TODO: confirmar con el dueño qué se ofrece sin costo en el plan Gratis de General.
  const freePlan = {
    id: 'FREE',
    name: 'Gratis',
    tagline: 'Para conocer Omega en el espacio General.',
    priceMonthly: 0,
    priceAnnual: null,
    displayPrice: '$0',
    numericPrice: 0,
    unitLabel: '/mes',
    subtext: 'COP, alcance sujeto a validación por WhatsApp',
    featured: false,
    ctaLabel: 'Consultar plan Gratis',
    ctaVariant: 'secondary',
    features: [
      '1 usuario y 1 dispositivo evaluado',
      'Revisión de computador y enlaces sospechosos',
      'Informe con hallazgos y sello digital',
    ],
  };

  const proPlan = {
    id: 'PRO',
    name: 'Pro',
    badge: 'Recomendado',
    tagline: 'Para profesionales, consultores y directivos.',
    priceMonthly: 59900,
    priceAnnual: 599000,
    displayPrice: isAnnual ? formatCop(599000) : formatCop(59900),
    numericPrice: isAnnual ? 599000 : 59900,
    unitLabel: isAnnual ? '/año' : '/mes',
    subtext: isAnnual
      ? 'COP, equivale a $49.917/mes (ahorras 2 meses)'
      : 'COP o $599.000 al año',
    featured: true,
    ctaLabel: 'Consultar plan Pro',
    ctaVariant: 'primary',
    features: [
      '500 créditos mensuales incluidos',
      '1 puesto y hasta 5 dispositivos vinculados',
      `${spaceNote} e informes PDF con sello`,
    ],
  };

  const ultraPlan = {
    id: 'ULTRA',
    name: 'Ultra',
    tagline: 'Para analistas y equipos con alto volumen de revisión.',
    priceMonthly: 99900,
    priceAnnual: 999000,
    displayPrice: isAnnual ? formatCop(999000) : formatCop(99900),
    numericPrice: isAnnual ? 999000 : 99900,
    unitLabel: isAnnual ? '/año' : '/mes',
    subtext: isAnnual
      ? 'COP, equivale a $83.250/mes (ahorras 2 meses)'
      : 'COP o $999.000 al año',
    featured: false,
    ctaLabel: 'Consultar plan Ultra',
    ctaVariant: 'secondary',
    features: [
      '1.500 créditos mensuales incluidos',
      'Mayor capacidad operativa para revisiones continuas',
      'Informes PDF con sello digital ilimitados',
    ],
  };

  const enterprisePlan = {
    id: 'ENTERPRISE',
    name: 'Enterprise',
    tagline: 'Para empresas, equipos técnicos y despachos.',
    priceMonthly: 299900,
    priceAnnual: 2999000,
    displayPrice: isAnnual ? formatCop(2999000) : formatCop(299900),
    numericPrice: isAnnual ? 2999000 : 299900,
    unitLabel: isAnnual ? '/año' : '/mes',
    subtext: isAnnual
      ? 'COP, equivale a $249.917/mes (ahorras 2 meses)'
      : 'COP, facturación corporativa disponible',
    featured: false,
    ctaLabel: 'Consultar plan Enterprise',
    ctaVariant: 'secondary',
    features: [
      '3.000 créditos mensuales compartidos',
      '5 puestos de equipo, 25 dispositivos e instalación privada',
      `${spaceNote} con gestión de permisos`,
    ],
  };

  return isGeneral ? [freePlan, proPlan, ultraPlan] : [proPlan, ultraPlan, enterprisePlan];
}
