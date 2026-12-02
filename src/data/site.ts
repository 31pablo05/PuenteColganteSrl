// ─────────────────────────────────────────────────────────────
// Datos centrales del sitio. Editá acá y se actualiza toda la web.
// ─────────────────────────────────────────────────────────────

export const SITE = {
  nombre: 'Puente Colgante SRL',
  marca: 'Puente Colgante',
  slogan: 'El sabor de Trelew',
  fundacion: 2000,
  url: 'https://puente-colgante-srl.vercel.app',
  ubicacion: 'Trelew, Chubut, Argentina',
  instagram: 'puentecolgantesrl',
  instagramUrl: 'https://www.instagram.com/puentecolgantesrl/',
  instagramDM: 'https://ig.me/m/puentecolgantesrl',
  // TODO: completar con datos reales del cliente.
  // WhatsApp en formato internacional, sin "+" ni espacios. Ej: 5492804123456
  whatsapp: '',
  email: '',
  // Texto de temporada visible en la web (confirmar con el cliente)
  temporadaTexto: 'Diciembre a febrero',
  // Meses de temporada activa (0 = enero … 11 = diciembre)
  mesesTemporada: [10, 11, 0, 1],
} as const;

export const aniosTrayectoria = (fecha = new Date()) => fecha.getFullYear() - SITE.fundacion;

export const enTemporada = (fecha = new Date()) =>
  (SITE.mesesTemporada as readonly number[]).includes(fecha.getMonth());

export const etiquetaTemporada = (fecha = new Date()) => {
  const y = fecha.getFullYear();
  const m = fecha.getMonth();
  const inicio = m >= 6 ? y : y - 1;
  return `${inicio}/${String(inicio + 1).slice(-2)}`;
};

export const whatsappLink = (texto = '') =>
  SITE.whatsapp
    ? `https://wa.me/${SITE.whatsapp}${texto ? `?text=${encodeURIComponent(texto)}` : ''}`
    : '';

export const mapsLink = (consulta: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(consulta)}`;

// ── Navegación ────────────────────────────────────────────────
export const NAV = [
  { href: '/', label: 'Inicio' },
  { href: '/nosotros', label: 'Nosotros' },
  { href: '/#variedades', label: 'Variedades' },
  { href: '/#chococerezas', label: 'ChocoCerezas' },
  { href: '/#puntos-venta', label: 'Puntos de venta' },
];

// ── Puntos de venta (fuente: Instagram @puentecolgantesrl) ────
export interface PuntoVenta {
  ciudad: string;
  puntos: { nombre: string; detalle?: string; busqueda?: string }[];
}

export const PUNTOS_VENTA: PuntoVenta[] = [
  {
    ciudad: 'Trelew',
    puntos: [
      { nombre: 'Plaza Brown', busqueda: 'Plaza Brown, Trelew' },
      { nombre: 'Estación de Servicio Mica', detalle: 'Ruta 3', busqueda: 'Estación de servicio Mica Ruta 3 Trelew' },
    ],
  },
  {
    ciudad: 'Puerto Madryn',
    puntos: [
      { nombre: 'Estación El Tenaz', detalle: 'Ruta 3', busqueda: 'Estación El Tenaz Puerto Madryn' },
      { nombre: 'El Coral', detalle: 'Frente al mar, primera fila', busqueda: 'El Coral Puerto Madryn' },
      { nombre: 'Food truck Pizzería Halloween', detalle: 'Av. Roca 1355', busqueda: 'Av. Roca 1355, Puerto Madryn' },
    ],
  },
  {
    ciudad: 'Rada Tilly',
    puntos: [{ nombre: 'Restaurante IN', detalle: 'Primera fila', busqueda: 'Restaurante IN Rada Tilly' }],
  },
  {
    ciudad: 'Comodoro Rivadavia',
    puntos: [
      {
        nombre: 'Av. Hipólito Yrigoyen y Fortunato Carante',
        busqueda: 'Av. Hipólito Yrigoyen y Fortunato Carante, Comodoro Rivadavia',
      },
    ],
  },
  {
    ciudad: 'Playa Unión',
    puntos: [
      {
        nombre: 'Guillermo Rawson y Fortín Viejo',
        detalle: 'Primera fila',
        busqueda: 'Guillermo Rawson y Fortín Viejo, Playa Unión, Chubut',
      },
    ],
  },
  {
    ciudad: 'San Antonio Oeste',
    puntos: [{ nombre: 'YPF Full', detalle: 'Sobre Ruta 3', busqueda: 'YPF San Antonio Oeste Ruta 3' }],
  },
];

// ── Variedades (fuente: reel de Julio en la chacra) ───────────
// TODO: validar descripciones con Julio antes de publicar.
export const VARIEDADES = [
  {
    nombre: 'Santina',
    etiqueta: 'Abre la temporada',
    descripcion: 'La primera en cosecharse. Rojo profundo, pulpa firme y sabor dulce.',
    video: '/videos/variedad-santina.mp4',
    poster: '/videos/variedad-santina.jpg',
  },
  {
    nombre: 'Lapins',
    etiqueta: 'Gran calibre',
    descripcion: 'Cerezas grandes, firmes y con mucho azúcar. Una fruta que se luce sola.',
    video: '/videos/variedad-lapins.mp4',
    poster: '/videos/variedad-lapins.jpg',
  },
  {
    nombre: 'Sweetheart',
    etiqueta: 'Rojo intenso',
    descripcion: 'Color rojo brillante, textura firme y un sabor equilibrado.',
    video: '/videos/variedad-sweetheart.mp4',
    poster: '/videos/variedad-sweetheart.jpg',
  },
  {
    nombre: 'Sunburst',
    etiqueta: 'Jugosa y dulce',
    descripcion: 'Fruta grande y jugosa, de dulzor marcado. Lista para viajar.',
    video: '/videos/variedad-sunburst.mp4',
    poster: '/videos/variedad-sunburst.jpg',
  },
];

// ── Ciclo productivo ──────────────────────────────────────────
export type IconoEtapa = 'tierra' | 'raiz' | 'flor' | 'sun' | 'canasta';

export const ETAPAS: {
  id: string;
  meses: number[];
  rango: string;
  titulo: string;
  resumen: string;
  detalle: string;
  icono: IconoEtapa;
}[] = [
  {
    id: 'preparacion',
    meses: [2, 3, 4],
    rango: 'Mar – May',
    titulo: 'Preparación',
    resumen: 'La tierra se prepara para un nuevo ciclo.',
    detalle:
      'En marzo empieza un nuevo ciclo. Preparamos el suelo, nutrimos la tierra y acompañamos a cada árbol para que llegue fuerte al invierno.',
    icono: 'tierra',
  },
  {
    id: 'raices',
    meses: [5, 6, 7],
    rango: 'Jun – Ago',
    titulo: 'Raíces',
    resumen: 'Bajo tierra, la vida no se detiene.',
    detalle:
      'A simple vista el cerezal descansa, pero las raíces siguen trabajando en silencio. Lo que hoy nutre la tierra, mañana se transforma en sabor.',
    icono: 'raiz',
  },
  {
    id: 'floracion',
    meses: [8, 9],
    rango: 'Sep – Oct',
    titulo: 'Floración',
    resumen: 'Protegemos cada flor de las heladas.',
    detalle:
      'Cuando la helada amenaza, activamos el agua: el hielo que se forma protege la flor y la mantiene viva hasta que sale el sol.',
    icono: 'flor',
  },
  {
    id: 'maduracion',
    meses: [10],
    rango: 'Nov',
    titulo: 'Maduración',
    resumen: 'El Valle entrega su mejor fruto.',
    detalle:
      'Días soleados, noches frescas y el agua del Río Chubut: el clima del Valle le da a la fruta su color, su firmeza y su dulzor.',
    icono: 'sun',
  },
  {
    id: 'cosecha',
    meses: [11, 0, 1],
    rango: 'Dic – Feb',
    titulo: 'Cosecha',
    resumen: 'A mano, de la chacra a tu mesa.',
    detalle:
      'Cosechamos a mano y seleccionamos cada cereza. De ahí salen a nuestros puntos de venta en la Patagonia y a mercados de Europa, Asia y América.',
    icono: 'canasta',
  },
];

export const etapaActual = (fecha = new Date()) =>
  Math.max(0, ETAPAS.findIndex((e) => e.meses.includes(fecha.getMonth())));

// ── Preguntas frecuentes ──────────────────────────────────────
export const FAQS = [
  {
    pregunta: '¿Cuándo es la temporada de cerezas?',
    respuesta: `La cosecha va de ${SITE.temporadaTexto.toLowerCase()}. Durante la temporada publicamos en Instagram dónde están nuestros carros cada día.`,
  },
  {
    pregunta: '¿Dónde puedo comprar?',
    respuesta:
      'Tenemos puntos de venta y carros propios en Trelew, Puerto Madryn, Playa Unión, Rada Tilly, Comodoro Rivadavia y San Antonio Oeste. También estamos en Buenos Aires: escribinos y te contamos.',
  },
  {
    pregunta: '¿Venden por kilo?',
    respuesta: 'Sí. En Trelew, Puerto Madryn y Rada Tilly vendemos por kilo directamente en nuestros puntos de venta.',
  },
  {
    pregunta: '¿Trabajan con distribuidores y venta mayorista?',
    respuesta:
      'Sí. Completá el formulario de contacto indicando ciudad y volumen estimado y te respondemos con disponibilidad para la temporada.',
  },
  {
    pregunta: '¿Exportan?',
    respuesta:
      'Sí, nuestras cerezas llegan a mercados de Europa, Asia y América. Para consultas internacionales usá el formulario y elegí “Exportación”.',
  },
];
