export type ServiceCategory = 'pintura' | 'melamina' | 'aluminio' | 'combinado';
export type ObraCategory = 'pintura' | 'melamina' | 'aluminio';
export type EnvironmentType = 'hogar' | 'humedad' | 'comercial';
export type FinishTier = 'estandar' | 'tecnico' | 'premium';

export interface ServiceLine {
  id: ObraCategory;
  title: string;
  icon: string;
  description: string;
  unitLabel: string;
  minUnit: number;
  maxUnit: number;
  defaultUnit: number;
  baseRateMin: number;
  baseRateMax: number;
  highlights: string[];
}

export interface ObraCase {
  id: string;
  category: ObraCategory;
  categoryLabel: string;
  title: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  district: string;
  duration: string;
  specs: string[];
}

export interface CommunityPost {
  id: string;
  type: 'consulta' | 'proyecto';
  author: string;
  role: string;
  specialty: ObraCategory;
  title: string;
  content: string;
  district: string;
  createdAt: string;
  reply?: string;
}

export interface SavedQuote {
  id: string;
  code: string;
  specialty: ServiceCategory;
  environment: EnvironmentType;
  tier: FinishTier;
  quantity: number;
  district: string;
  estimateMin: number;
  estimateMax: number;
  clientName: string;
  phone: string;
  email: string;
  notes: string;
  createdAt: string;
}

export const HERO_IMAGE = {
  url: 'https://lh3.googleusercontent.com/aida/ALJJyrB3fmYkobkmoKr-F2q4AQSJBs8rTKgwh9wPXZbB469fqMRgD0i-ZYdNFRm6sFYQAQwV1KN_UyNrF68e7TSZc9jb_936cwexdrIzBfdVBvuzrLgZSd8iX0PByOcqPOC4Cslqz6-Gv-I56Vnh-YyLoGVuKAAIrnHrqE1qeeBZk02r3GAmITWgfyDIOd2TnxW9DIMcuB7f-Hx-xTcjg8-VzGgH1OTNZS_O4FL8G5_8EhPVS1NBvyUg',
  alt: 'Ambiente terminado con pintura mate, mobiliario en melamina y carpintería de aluminio por Decohonor EIRL',
};

export const SERVICE_LINES: ServiceLine[] = [
  {
    id: 'pintura',
    title: 'Pintura',
    icon: 'format_paint',
    description:
      'Aplicación profesional de pintura arquitectónica interior y exterior con preparación y resane de superficies. Protegemos pisos y mobiliario en espacios habitados o en obra.',
    unitLabel: 'Área aproximada (m²)',
    minUnit: 15,
    maxUnit: 600,
    defaultUnit: 80,
    baseRateMin: 24,
    baseRateMax: 36,
    highlights: [
      'Lijado, resane de fisuras y sellado de base',
      'Protección completa de pisos, zócalos y mobiliario',
      'Acabado mate, satinado o látex lavable antihongos',
    ],
  },
  {
    id: 'melamina',
    title: 'Melamina',
    icon: 'dresser',
    description:
      'Diseño, fabricación e instalación de mobiliario en melamina a medida para cocinas, closets y oficinas. Trabajamos tableros resistentes y herrajes funcionales.',
    unitLabel: 'Metros lineales de mueble (ml)',
    minUnit: 1,
    maxUnit: 30,
    defaultUnit: 4,
    baseRateMin: 680,
    baseRateMax: 980,
    highlights: [
      'Tableros estándar o RH resistente a la humedad (18 mm)',
      'Tapacanto grueso PVC en bordes expuestos al tránsito',
      'Bisagras de cierre suave y correderas telescópicas',
    ],
  },
  {
    id: 'aluminio',
    title: 'Carpintería de Aluminio',
    icon: 'window',
    description:
      'Fabricación y montaje de ventanas, mamparas, puertas y cerramientos en aluminio con vidrio templado o laminado. Sellado hermético y ajuste preciso en obra.',
    unitLabel: 'Superficie de vano (m²)',
    minUnit: 2,
    maxUnit: 80,
    defaultUnit: 8,
    baseRateMin: 340,
    baseRateMax: 520,
    highlights: [
      'Perfilería anodizada natural, negra o tono pizarra',
      'Vidrio templado de seguridad o laminado acústico',
      'Sellado neutro perimetral y rodamientos de alto tránsito',
    ],
  },
];

export const GUIDE_FACTORS = [
  {
    id: 'humedad',
    icon: 'water_drop',
    title: 'Humedad',
    description:
      'En baños, cocinas y lavanderías conviene pintura lavable antihongos, tableros RH resistentes a la humedad y perfilería de aluminio con sellado neutro.',
  },
  {
    id: 'transito',
    icon: 'directions_walk',
    title: 'Tránsito',
    description:
      'Pasadizos y locales comerciales requieren pinturas satinadas de alta lavabilidad, tapacantos gruesos en melamina y rieles reforzados en mamparas.',
  },
  {
    id: 'ventilacion',
    icon: 'air',
    title: 'Ventilación',
    description:
      'Ambientes cerrados necesitan pinturas de bajo olor y secado rápido, además de ventanas proyectantes o corredizas que faciliten la renovación de aire.',
  },
];

export const FAQ_ITEMS = [
  {
    id: 'faq-1',
    defaultOpen: true,
    question: '¿Qué debo tener listo para solicitar una cotización?',
    answer:
      'Ten a la mano las medidas referenciales (ancho, alto o área), fotos claras del espacio actual, el distrito de la obra y si necesitas el trabajo en pintura, melamina, aluminio o un paquete combinado.',
  },
  {
    id: 'faq-2',
    defaultOpen: false,
    question: '¿Cómo coordinan los trabajos en espacios ocupados o en remodelación?',
    answer:
      'Organizamos la ejecución por etapas y ambientes, cubriendo pisos y muebles existentes antes de intervenir. Respetamos los horarios de edificio, condominio o atención del local comercial.',
  },
  {
    id: 'faq-3',
    defaultOpen: false,
    question: '¿Qué cuidados básicos mantienen en buen estado la pintura, melamina y aluminio?',
    answer:
      'Limpia paredes pintadas y muebles de melamina con paño ligeramente húmedo sin solventes abrasivos, seca derrames en uniones y mantén los rieles de aluminio libres de polvo.',
  },
];

export const OBRA_CASES: ObraCase[] = [
  {
    id: 'caso-pintura',
    category: 'pintura',
    categoryLabel: 'Pintura',
    title: 'Renovación integral de departamento',
    description:
      'Empastado fino, sellado y acabado mate lavable en sala, comedor y dormitorios, ejecutado en ambiente amoblado con protección de pisos.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrB6GSsWuCkJ-oQOrUP-HJ6NmMHpH44IO_tB9EBQH_jb-h3mHzhb-crMqpoiYIz7Y9-lFNi-xllDFCq1DTGqYCsO3JVtX-MUdPx-nnj9PrrtUEDup7XLpFYG_0SuHx_Q01V3j_S-tVAifgusysU0C0b9VINXlKZOC8dJrgEEhktJ1i73Z-Ga6JAbi4axpMYrs7xmAlvwfm13z-gmnVOFDe6bhgzocRQSQ8WKxZJj13DJh5Mrgdw',
    imageAlt: 'Acabado de pintura mate interior en muro principal y zócalos',
    district: 'Miraflores, Lima',
    duration: '5 días hábiles',
    specs: [
      'Área intervenida: 135 m² de muros y cielorraso',
      'Sistema: Sellador acrílico + doble mano látex mate lavable',
      'Ejecución en vivienda habitada con encapsulado de polvo',
    ],
  },
  {
    id: 'caso-melamina',
    category: 'melamina',
    categoryLabel: 'Melamina',
    title: 'Closet empotrado y muebles de cocina',
    description:
      'Fabricación a medida en tablero resistente a la humedad con bisagras de cierre suave y distribución optimizada para almacenamiento diario.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBDy79PyvopmiWEgmGdOqqj-uIfer8xloaAY8yzhvJ5CjXYTtZRIdHTwE2I6RoaFtU_2EUrfdudC7lvH5oLlyo1LcJ7yKaNtcr85NkTW8o_SrlWvRCFsqRirHp_Jf_HgaWp7GRzM6FXj7Fxz-2VjaB5V0QpJUWh_3Nvz4991qXDsAoTRQ5uV146TWheNnH7OAKggLpaHgbdo3WpxiVbYNQax1ln6WL_5Xnh_5b-EXMbnEEKdYJOoA',
    imageAlt: 'Closet y mobiliario en melamina tono madera y acabado neutro',
    district: 'Santiago de Surco, Lima',
    duration: '7 días hábiles',
    specs: [
      'Tablero RH 18 mm para zonas húmedas + tono madera texturizado',
      'Tapacanto PVC de 2 mm en puertas y frentes de cajón',
      'Herrajes con sistema soft-close y nivelación láser en obra',
    ],
  },
  {
    id: 'caso-aluminio',
    category: 'aluminio',
    categoryLabel: 'Aluminio',
    title: 'Mampara corrediza para local y terraza',
    description:
      'Cerramiento con perfiles de aluminio anodizado en tono pizarra, vidrio templado de seguridad y rodamientos silenciosos de alto tránsito.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrAVqNyMgedkUuxr7FDhqR0H63synuyW6Gp0FCuR3L4v2ypCzha65cjUj1IsW0mFEIEf8rTZIitwYd4LSzLsOsspQ4ovyuWKSL0fFj61_TvljVBlbPftyvQlVKRTD-AV9grtECPiffmJEWRMCZ9QeVNZ0eY7qnPa_qd6SRF0LP5jhKza4lmA7JJavoyYtV-JJhkZAxg9Ar6pTQdI-CXbqWhcWqX1Xbz55wgP5cCiz8xHMVDF0Wz2',
    imageAlt: 'Mampara corrediza en carpintería de aluminio pizarra y vidrio templado',
    district: 'San Isidro, Lima',
    duration: '4 días hábiles',
    specs: [
      'Sistema corredizo Serie 25/35 en aluminio anodizado pizarra',
      'Vidrio templado transparente de 8 mm certificado',
      'Felpa perimetral acústica y sellado neutro anti-filtración',
    ],
  },
];

export const INITIAL_COMMUNITY_POSTS: CommunityPost[] = [
  {
    id: 'post-1',
    type: 'consulta',
    author: 'Carlos Mendoza',
    role: 'Propietario',
    specialty: 'melamina',
    title: '¿Qué tablero conviene para mueble bajo de lavadero?',
    content:
      'Estoy remodelando el área de lavandería y el mueble queda cerca a la terma y al caño. ¿Conviene melamina estándar o RH?',
    district: 'Magdalena del Mar',
    createdAt: '10/12/2026',
    reply:
      'Decohonor EIRL: Recomendamos tablero RH (resistente a la humedad) de 18 mm con tapacanto PVC de 2 mm sellado en todo el contorno inferior y zócalo elevado.',
  },
  {
    id: 'post-2',
    type: 'proyecto',
    author: 'Arq. Valeria Quispe',
    role: 'Arquitecta aliada',
    specialty: 'aluminio',
    title: 'Cerramiento de terraza con perfil pizarra y vidrio laminado',
    content:
      'Compartimos el resultado de nuestra última coordinación en obra: excelente alineación de rieles y sellado hermético frente a brisa costera.',
    district: 'Barranco',
    createdAt: '08/12/2026',
    reply:
      'Decohonor EIRL: Gracias por confiar en nuestro equipo técnico. El sellado neutro y los rodamientos de nylon garantizan apertura ligera sin corrosión.',
  },
  {
    id: 'post-3',
    type: 'consulta',
    author: 'Lucía Paredes',
    role: 'Administradora de local',
    specialty: 'pintura',
    title: 'Pintura de pasadizo comercial sin cerrar atención al público',
    content:
      'Necesitamos repintar 95 m² de muros con bastante roce diario. ¿Se puede trabajar en horario nocturno con bajo olor?',
    district: 'Jesús María',
    createdAt: '05/12/2026',
    reply:
      'Decohonor EIRL: Sí, ejecutamos por tramos fuera de horario de atención utilizando pintura satinada lavable de bajo VOC y secado rápido para reabrir al día siguiente.',
  },
];

export const LIMA_DISTRICTS = [
  'Miraflores',
  'San Isidro',
  'Santiago de Surco',
  'San Borja',
  'La Molina',
  'Barranco',
  'Jesús María',
  'Magdalena del Mar',
  'Lince',
  'Pueblo Libre',
  'San Miguel',
  'Los Olivos',
  'Otro distrito / Provincia',
];

export function calculateEstimate(
  specialty: ServiceCategory,
  environment: EnvironmentType,
  tier: FinishTier,
  quantity: number
): { min: number; max: number } {
  const envFactor = environment === 'humedad' ? 1.12 : environment === 'comercial' ? 1.15 : 1.0;
  const tierFactor = tier === 'tecnico' ? 1.18 : tier === 'premium' ? 1.35 : 1.0;

  if (specialty === 'combinado') {
    const baseMin = 120 * quantity;
    const baseMax = 185 * quantity;
    return {
      min: Math.round((baseMin * envFactor * tierFactor) / 10) * 10,
      max: Math.round((baseMax * envFactor * tierFactor) / 10) * 10,
    };
  }

  const line = SERVICE_LINES.find((s) => s.id === specialty) || SERVICE_LINES[0];
  return {
    min: Math.round((line.baseRateMin * quantity * envFactor * tierFactor) / 10) * 10,
    max: Math.round((line.baseRateMax * quantity * envFactor * tierFactor) / 10) * 10,
  };
}
