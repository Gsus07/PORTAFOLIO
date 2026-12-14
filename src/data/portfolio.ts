export type TechIconKey =
  | 'html5'
  | 'css3'
  | 'javascript'
  | 'typescript'
  | 'react'
  | 'reactnative'
  | 'nextjs'
  | 'astro'
  | 'tailwindcss'
  | 'vitejs'
  | 'nodejs'
  | 'python'
  | 'rust'
  | 'tauri'
  | 'sqlserver'
  | 'mongodb'
  | 'supabase'
  | 'firebase'
  | 'pandas'
  | 'powerbi'
  | 'excel'
  | 'git'
  | 'playwright';

export type ProjectCategory =
  | 'fullstack'
  | 'desktop'
  | 'data'
  | 'creative'
  | 'mobile';

export interface ProjectTag {
  label: string;
  icon?: TechIconKey;
}

export interface ProjectImage {
  src: string;
  alt: string;
  caption: string;
  fit?: 'cover' | 'contain';
  bg?: 'dark' | 'light';
}

export interface ProjectItem {
  index: string;
  name: string;
  subtitle: string;
  domain: string;
  categories: ProjectCategory[];
  featured: boolean;
  description: string;
  highlights: string[];
  architecture: string;
  status: 'Completado' | 'En desarrollo';
  tags: ProjectTag[];
  codeUrl?: string;
  webUrl?: string;
  images?: ProjectImage[];
  imageAspect?: '16/9' | '2/1';
}

export interface SkillItem {
  name: string;
  icon: TechIconKey;
  level: 'Avanzado' | 'Intermedio';
}

export interface SkillGroup {
  number: string;
  title: string;
  description: string;
  items: SkillItem[];
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  location: string;
  current?: boolean;
  tasks: string[];
  stack: string[];
}

export const PROFILE = {
  monogram: 'JCF',
  shortName: 'Jesús Cañaveral',
  fullName: 'Jesús Andrés Cañaveral Florez',
  role: 'Ingeniero de Datos & Desarrollador Full-Stack',
  location: 'Valledupar, Cesar, Colombia',
  coordinates: '10.4631° N, 73.2532° W',
  email: 'jesuscafo15@gmail.com',
  phoneDisplay: '+57 304 614 2863',
  phoneHref: 'tel:+573046142863',
  githubUrl: 'https://github.com/Gsus07',
  linkedinUrl: 'https://www.linkedin.com/in/jesus-cañaveral-gsus07',
  cvUrl: '/cv/CV_JESUS_CAÑAVERAL.pdf',
};

export const CATEGORY_LABELS: Record<'all' | ProjectCategory, string> = {
  all: 'Todos',
  fullstack: 'Web Full-Stack',
  desktop: 'Escritorio & Sistemas',
  data: 'Datos & Salud',
  creative: 'Audio & Creativo',
  mobile: 'Móvil',
};

export const PROJECTS: ProjectItem[] = [
  {
    index: '01',
    name: 'JebyDJ',
    subtitle: 'Estudio Web de DJ y Producción Musical (DAW)',
    domain: 'WEB AUDIO · IA EN NAVEGADOR',
    categories: ['creative', 'fullstack'],
    featured: true,
    description:
      'Estudio completo en el navegador que combina una consola DJ de doble deck con un entorno DAW multipista. Ejecuta separación de stems con IA localmente mediante ONNX Runtime, motor de visuales WebGL audio-reactivos y sincronización con controlador móvil por código QR.',
    highlights: [
      'Doble deck con waveforms, beatgrid, hotcues, EQ y separación de stems vía ONNX',
      'Modo DAW con piano roll, drum machine, sintetizadores propios y exportación MP3/WAV',
      'Motor WebGL con más de 12 escenas audio-reactivas y control remoto móvil por QR',
    ],
    architecture: 'Next.js 16 · Web Audio API · WebGL · ONNX Runtime · Zustand',
    status: 'Completado',
    imageAspect: '2/1',
    images: [
      {
        src: '/projectsimg/jebydj/dj-decks.jpg',
        alt: 'JebyDJ — Consola DJ de doble deck con mezclador, rueda Camelot, rack de efectos y sampler',
        caption: 'Modo DJ: doble deck A/B, mixer central, rueda Camelot, efectos y sampler',
      },
      {
        src: '/projectsimg/jebydj/daw-arrangement.jpg',
        alt: 'JebyDJ — Entorno DAW multipista con pistas Audio y MIDI y barra de transporte',
        caption: 'Modo DAW: vista Arrangement multipista Audio/MIDI, transporte y herramientas de producción',
        fit: 'contain',
      },
    ],
    tags: [
      { label: 'Next.js', icon: 'nextjs' },
      { label: 'TypeScript', icon: 'typescript' },
      { label: 'React', icon: 'react' },
      { label: 'Web Audio API' },
      { label: 'WebGL' },
      { label: 'ONNX Runtime' },
    ],
  },
  {
    index: '02',
    name: 'INVK Logística',
    subtitle: 'Automatización Multimodal de Pedidos e Inventario en Cava',
    domain: 'LOGÍSTICA · FULL-STACK',
    categories: ['fullstack', 'data'],
    featured: true,
    description:
      'Plataforma operativa para transformar órdenes de compra heterogéneas (PDF digitales, fotografías, capturas y hojas Excel) en datos estructurados listos para despacho. Homologa catálogos, consolida inventario en cava y genera rótulos físicos y archivos planos sin redigitación.',
    highlights: [
      'Extracción multimodal con unpdf, Excel, OCR (Tesseract.js) y soporte opcional de Visión IA',
      'Control de acceso por roles (RBAC), bitácora de auditoría y Modo Cava de alto contraste',
      'Generación de 6 plantillas de rótulos imprimibles y exportación por lotes en Excel, PDF y ZIP',
    ],
    architecture: 'Next.js 15 · Supabase RLS · OCR / Visión IA · ExcelJS & jsPDF',
    status: 'Completado',
    imageAspect: '2/1',
    images: [
      {
        src: '/projectsimg/invk/pedidos-nacionales.png',
        alt: 'INVK Logística — Workspace principal de carga multimodal de pedidos nacionales',
        caption: 'Carga multimodal de órdenes de compra (PDF, fotos, Excel) y flujo operativo',
      },
      {
        src: '/projectsimg/invk/configuracion-marca.png',
        alt: 'INVK Logística — Configuración de marca blanca, logo corporativo y tablero de lote activo',
        caption: 'Configuración multi-marca (logo, paleta y sellos) sobre tablero de lote activo',
      },
    ],
    tags: [
      { label: 'Next.js', icon: 'nextjs' },
      { label: 'TypeScript', icon: 'typescript' },
      { label: 'Supabase', icon: 'supabase' },
      { label: 'Tailwind CSS', icon: 'tailwindcss' },
      { label: 'OCR / Visión IA' },
      { label: 'ExcelJS' },
    ],
  },
  {
    index: '03',
    name: 'Automatización EPS',
    subtitle: 'Suite de Escritorio para Radicación de Facturas y RIPS',
    domain: 'ESCRITORIO · SECTOR SALUD',
    categories: ['desktop', 'data'],
    featured: true,
    description:
      'Aplicación nativa de escritorio en Tauri y Rust diseñada para automatizar la validación, renombrado, cruce con Excel y empaquetado de soportes FEV, RIPS y CUV ante más de 15 EPS, ARL y entidades de salud en Colombia, reduciendo horas de trabajo manual a segundos.',
    highlights: [
      'Procesamiento concurrente en Rust para más de 15 reglas específicas (ADRES, SURA, Sanitas, Nueva EPS, etc.)',
      'Utilidades integradas de compresión masiva, limpieza de caracteres y calculadora de horas extras',
      'Asistente conversacional IA (Gemini / Groq) y sistema de licenciamiento conectado a Supabase',
    ],
    architecture: 'Tauri v2 · Rust · Vite · Supabase · Gemini & Groq API',
    status: 'Completado',
    imageAspect: '2/1',
    images: [
      {
        src: '/projectsimg/automatizacion-eps/dashboard.jpg',
        alt: 'Automatización EPS — Panel principal nativo en Tauri con 21 scripts de EPS y utilidades',
        caption: 'Panel principal en Tauri con 21 módulos de EPS, utilidades y favoritos',
      },
      {
        src: '/projectsimg/automatizacion-eps/consola-validacion.jpg',
        alt: 'Automatización EPS — Consola en tiempo real con detección de inconsistencias contra Excel',
        caption: 'Consola de ejecución en vivo con validación de soportes contra Excel',
      },
      {
        src: '/projectsimg/automatizacion-eps/configuracion.jpg',
        alt: 'Automatización EPS — Panel de personalización visual, estilos y calibración de interfaz',
        caption: 'Personalización avanzada de estilos, acentos, consola y fondos temáticos',
      },
    ],
    tags: [
      { label: 'Tauri', icon: 'tauri' },
      { label: 'Rust', icon: 'rust' },
      { label: 'Vite', icon: 'vitejs' },
      { label: 'JavaScript', icon: 'javascript' },
      { label: 'Supabase', icon: 'supabase' },
      { label: 'IA (Gemini / Groq)' },
    ],
  },
  {
    index: '04',
    name: 'EPS Guardian',
    subtitle: 'Panel de Control Remoto, Licencias y Telemetría HWID',
    domain: 'ADMIN · SEGURIDAD & CONTROL',
    categories: ['fullstack', 'desktop'],
    featured: true,
    description:
      'Consola web administrativa complementaria a Automatización EPS. Permite supervisar en tiempo real los equipos donde se ejecuta el binario de escritorio, aplicar políticas de versión mínima obligatoria, gestionar exenciones VIP y enviar avisos operativos al instante.',
    highlights: [
      'Inventario automático de terminales por MachineGuid (HWID), hostname, versión y uso',
      'Control remoto de versión mínima obligatoria, lista blanca VIP y kill-switch por equipo',
      'Estudio de avisos (broadcasts) en vivo y panel de políticas de seguridad sobre Supabase',
    ],
    architecture: 'Next.js 15 · React 19 · TypeScript · Supabase · Tailwind CSS',
    status: 'Completado',
    imageAspect: '2/1',
    images: [
      {
        src: '/projectsimg/eps-guardian/dashboard.jpg',
        alt: 'EPS Guardian — Dashboard de telemetría HWID, lista blanca VIP y consola SemVer',
        caption: 'Telemetría de flota, lista blanca VIP y consola de políticas SemVer',
      },
      {
        src: '/projectsimg/eps-guardian/broadcast-studio.jpg',
        alt: 'EPS Guardian — Broadcast Studio para notificaciones y avisos en tiempo real',
        caption: 'Broadcast Studio con vista previa en vivo para terminales .exe',
      },
    ],
    tags: [
      { label: 'Next.js', icon: 'nextjs' },
      { label: 'TypeScript', icon: 'typescript' },
      { label: 'Supabase', icon: 'supabase' },
      { label: 'Tailwind CSS', icon: 'tailwindcss' },
    ],
  },
  {
    index: '05',
    name: 'REGQRAPP',
    subtitle: 'Control de Acceso QR/Barras — Línea 1 Metro de Bogotá',
    domain: 'OPERACIONES · CONTROL QR',
    categories: ['fullstack'],
    featured: true,
    description:
      'Sistema web full-stack para registrar ingresos, salidas e incidencias de bicicletas y personal en la Línea 1 del Metro de Bogotá. Emite tickets imprimibles con código QR y de barras que agilizan la verificación en portería mediante escáner en cámara.',
    highlights: [
      'Generación de tickets imprimibles con QR + código de barras y descarga en imagen',
      'Escáner integrado en navegador (ZXing) para validar propietario, ficha y registrar salidas',
      'Autenticación JWT con roles (superadmin, admin, diligenciador), incidencias y Firestore',
    ],
    architecture: 'Next.js 16 · Firebase Firestore · ZXing · JWT / bcrypt',
    status: 'Completado',
    imageAspect: '2/1',
    images: [
      {
        src: '/projectsimg/regqrapp/modal-qr.png',
        alt: 'REGQRAPP — Modal de ticket QR asignado listo para descargar o imprimir (datos de demostración)',
        caption: 'Generación y reimpresión de ticket QR vinculado al registro (datos demo)',
      },
      {
        src: '/projectsimg/regqrapp/ticket-registro.png',
        alt: 'REGQRAPP — Vista completa del ticket de registro con QR y código de barras (datos de demostración)',
        caption: 'Ticket digital con código QR, código de barras y control de entrada/salida',
        fit: 'contain',
      },
      {
        src: '/projectsimg/regqrapp/login.jpg',
        alt: 'REGQRAPP — Acceso seguro al panel de administración de bicicletas',
        caption: 'Acceso autenticado por roles al panel de administración y portería',
      },
    ],
    tags: [
      { label: 'Next.js', icon: 'nextjs' },
      { label: 'TypeScript', icon: 'typescript' },
      { label: 'Firebase', icon: 'firebase' },
      { label: 'Tailwind CSS', icon: 'tailwindcss' },
      { label: 'QR / Barcode' },
    ],
  },
  {
    index: '06',
    name: 'Validador CUVAPP',
    subtitle: 'Validación Masiva de Medicamentos y Registros INVIMA',
    domain: 'DATOS · SECTOR SALUD',
    categories: ['data', 'fullstack'],
    featured: true,
    description:
      'Suite institucional que combina un pipeline automatizado en Python para recopilar las bases oficiales del INVIMA en datos.gov.co con una aplicación web para cruzar miles de códigos CUM y registros sanitarios desde Excel, detectando inconsistencias al instante.',
    highlights: [
      'Descarga paralela con Playwright y unificación en streaming deduplicada de 5 datasets oficiales',
      'Validación masiva en cliente por CUM (EXPEDIENTE-CONSECUTIVO) y Registro Sanitario normalizado',
      'Filtros interactivos por estado e inconsistencias con exportación detallada a Excel y PDF',
    ],
    architecture: 'Next.js 16 · Python · Playwright · SheetJS & jsPDF',
    status: 'Completado',
    imageAspect: '2/1',
    images: [
      {
        src: '/projectsimg/validador-cuvapp/resumen-validacion.jpg',
        alt: 'Validador CUVAPP — Resumen de validación masiva contra 162.730 registros INVIMA',
        caption: 'Resumen de cruce masivo (162.730 registros INVIMA) con métricas de coincidencia',
      },
      {
        src: '/projectsimg/validador-cuvapp/resultados-analisis.jpg',
        alt: 'Validador CUVAPP — Resultados detallados, pestaña de inconsistentes/críticos y exportación',
        caption: 'Análisis detallado, alertas de estados críticos/inconsistentes y exportación',
      },
      {
        src: '/projectsimg/validador-cuvapp/inicio-carga.jpg',
        alt: 'Validador CUVAPP — Pantalla inicial con carga de base maestra INVIMA local o manual',
        caption: 'Carga de base maestra INVIMA (local compilada o archivo externo) y listado a validar',
      },
      {
        src: '/projectsimg/validador-cuvapp/base-cargada.jpg',
        alt: 'Validador CUVAPP — Base INVIMA cargada y opción de validación dual CUM + Registro Sanitario',
        caption: 'Base INVIMA cargada con opción de validación adicional por Registro Sanitario',
      },
      {
        src: '/projectsimg/validador-cuvapp/archivos-listos.jpg',
        alt: 'Validador CUVAPP — Base de referencia y archivo Excel de ejemplo listos para validar',
        caption: 'Confirmación previa al cruce masivo entre base INVIMA y archivo de entrada',
      },
    ],
    tags: [
      { label: 'Next.js', icon: 'nextjs' },
      { label: 'TypeScript', icon: 'typescript' },
      { label: 'Python', icon: 'python' },
      { label: 'Playwright', icon: 'playwright' },
      { label: 'Tailwind CSS', icon: 'tailwindcss' },
    ],
  },
  {
    index: '07',
    name: 'KENWA',
    subtitle: 'Gestión de Descansos y Bienestar Laboral',
    domain: 'WEB & MÓVIL · SALUD',
    categories: ['fullstack', 'mobile'],
    featured: false,
    description:
      'Plataforma web y app móvil para monitorear pausas activas y niveles de estrés laboral mediante cronómetros, indicadores y gráficas interactivas.',
    highlights: [],
    architecture: 'Astro · React · React Native · Supabase · Chart.js',
    status: 'Completado',
    imageAspect: '2/1',
    images: [
      {
        src: '/projectsimg/kenwa/hero.jpg',
        alt: 'KENWA — Landing page Salud y Armonía en el Trabajo con vista previa móvil',
        caption: 'Portada web y vista previa de la aplicación móvil de pausas activas',
      },
      {
        src: '/projectsimg/kenwa/sobre-kenwa.png',
        alt: 'KENWA — Sección Sobre Kenwa, propósito y pilares de bienestar laboral',
        caption: 'Presentación institucional y enfoque de salud y armonía laboral',
      },
      {
        src: '/projectsimg/kenwa/funcionalidades.png',
        alt: 'KENWA — Funcionalidades de la app móvil: estado anímico, estresómetro y recordatorios',
        caption: 'Estado anímico, estresómetro inteligente, pausas activas y reportes',
      },
    ],
    tags: [
      { label: 'Astro', icon: 'astro' },
      { label: 'React', icon: 'react' },
      { label: 'React Native', icon: 'reactnative' },
      { label: 'Supabase', icon: 'supabase' },
      { label: 'Tailwind CSS', icon: 'tailwindcss' },
    ],
    codeUrl: 'https://github.com/Gsus07/kenwa-pages',
    webUrl: 'https://kenwa.pages.dev/',
  },
  {
    index: '08',
    name: 'CEDISJ',
    subtitle: 'Repositorio Documental — Universidad Popular del Cesar',
    domain: 'ACADÉMICO · FULL-STACK',
    categories: ['fullstack'],
    featured: false,
    description:
      'Repositorio en tiempo real para proyectos, monografías, prácticas, informes y eventos de las carreras de Sociología, Psicología y Derecho en la UPC.',
    highlights: [],
    architecture: 'React · Node.js · AWS · MongoDB · Firebase',
    status: 'Completado',
    tags: [
      { label: 'React', icon: 'react' },
      { label: 'Node.js', icon: 'nodejs' },
      { label: 'MongoDB', icon: 'mongodb' },
      { label: 'Firebase', icon: 'firebase' },
      { label: 'AWS' },
    ],
  },
  {
    index: '09',
    name: 'GNEIS',
    subtitle: 'Gestión Hotelera Integral — Hotel Neruda Mar',
    domain: 'HOTELERÍA · FULL-STACK',
    categories: ['fullstack', 'data'],
    featured: false,
    description:
      'Plataforma web para administrar reservas, disponibilidad de habitaciones, procesos de check-in/check-out, inventario físico y facturación.',
    highlights: [],
    architecture: 'React · Node.js · Supabase · SQL Server',
    status: 'Completado',
    imageAspect: '2/1',
    images: [
      {
        src: '/projectsimg/gneis/panel-principal.jpg',
        alt: 'GNEIS — Panel principal con navegación de habitaciones, hospedaje, clientes, productos, reportes y facturación',
        caption: 'Panel principal autenticado con módulos de gestión hotelera',
      },
      {
        src: '/projectsimg/gneis/inicio.jpg',
        alt: 'GNEIS — Portada de acceso para empleados del Hotel Neruda',
        caption: 'Portada de acceso y presentación del sistema web hotelero',
      },
      {
        src: '/projectsimg/gneis/habitaciones.png',
        alt: 'GNEIS — Formulario de registro y tarifas de habitaciones',
        caption: 'Módulo de registro de habitaciones, categorías y tarifas',
        fit: 'contain',
        bg: 'light',
      },
      {
        src: '/projectsimg/gneis/clientes.png',
        alt: 'GNEIS — Formulario de registro y gestión de clientes',
        caption: 'Registro de huéspedes y datos de contacto del hotel',
        fit: 'contain',
        bg: 'light',
      },
      {
        src: '/projectsimg/gneis/usuarios.png',
        alt: 'GNEIS — Módulo de registro de usuarios y roles del personal',
        caption: 'Creación de usuarios con asignación de tipo y permisos',
        fit: 'contain',
        bg: 'light',
      },
    ],
    tags: [
      { label: 'React', icon: 'react' },
      { label: 'Node.js', icon: 'nodejs' },
      { label: 'Supabase', icon: 'supabase' },
      { label: 'SQL Server', icon: 'sqlserver' },
      { label: 'Tailwind CSS', icon: 'tailwindcss' },
    ],
  },
  {
    index: '10',
    name: 'Mr. Chofer',
    subtitle: 'App Móvil de Traslados y Encargos en Motocicleta',
    domain: 'MÓVIL · TIEMPO REAL',
    categories: ['mobile'],
    featured: false,
    description:
      'Aplicación móvil para solicitar motocicletas en encargos y traslados, con mapas interactivos, rutas en tiempo real y roles de Conductor, Usuario y Administrador.',
    highlights: [],
    architecture: 'React Native · Node.js · Maps API · Socket.io',
    status: 'Completado',
    tags: [
      { label: 'React Native', icon: 'reactnative' },
      { label: 'Node.js', icon: 'nodejs' },
      { label: 'Maps API' },
      { label: 'Socket.io' },
    ],
  },
  {
    index: '11',
    name: 'TINCHAT',
    subtitle: 'Red Social Privada de Videojuegos',
    domain: 'SOCIAL · WEB',
    categories: ['fullstack'],
    featured: false,
    description:
      'Comunidad privada enfocada en videojuegos con muro principal, submuros por categoría, comentarios, reacciones, temas personalizables y carga de imágenes.',
    highlights: [],
    architecture: 'React · Supabase · Supabase Storage · Tailwind CSS',
    status: 'Completado',
    tags: [
      { label: 'React', icon: 'react' },
      { label: 'Supabase', icon: 'supabase' },
      { label: 'Tailwind CSS', icon: 'tailwindcss' },
    ],
  },
  {
    index: '12',
    name: 'MERIAPP',
    subtitle: 'Control de Meriendas y Presupuesto de Oficina',
    domain: 'PRODUCTIVIDAD · WEB',
    categories: ['fullstack'],
    featured: false,
    description:
      'Aplicación web interna para administrar el inventario de meriendas de un equipo de oficina, registrar consumos diarios y controlar presupuestos.',
    highlights: [],
    architecture: 'React · Supabase · SQL · Tailwind CSS',
    status: 'Completado',
    tags: [
      { label: 'React', icon: 'react' },
      { label: 'Supabase', icon: 'supabase' },
      { label: 'Tailwind CSS', icon: 'tailwindcss' },
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    number: '01',
    title: 'Frontend & Interfaces',
    description: 'Arquitectura web moderna, tipado estricto y sistemas de diseño responsivos.',
    items: [
      { name: 'Next.js', icon: 'nextjs', level: 'Avanzado' },
      { name: 'React', icon: 'react', level: 'Avanzado' },
      { name: 'TypeScript', icon: 'typescript', level: 'Intermedio' },
      { name: 'JavaScript', icon: 'javascript', level: 'Avanzado' },
      { name: 'Astro', icon: 'astro', level: 'Avanzado' },
      { name: 'Tailwind CSS', icon: 'tailwindcss', level: 'Avanzado' },
      { name: 'HTML5', icon: 'html5', level: 'Avanzado' },
      { name: 'CSS3', icon: 'css3', level: 'Avanzado' },
    ],
  },
  {
    number: '02',
    title: 'Backend, Escritorio & Automatización',
    description: 'Binarios nativos de alto rendimiento, APIs y flujos automatizados de operación.',
    items: [
      { name: 'Python', icon: 'python', level: 'Avanzado' },
      { name: 'Node.js', icon: 'nodejs', level: 'Intermedio' },
      { name: 'Rust', icon: 'rust', level: 'Intermedio' },
      { name: 'Tauri', icon: 'tauri', level: 'Intermedio' },
      { name: 'Playwright', icon: 'playwright', level: 'Intermedio' },
      { name: 'Git', icon: 'git', level: 'Avanzado' },
    ],
  },
  {
    number: '03',
    title: 'Ingeniería de Datos & BI',
    description: 'Limpieza, modelado, validación masiva y reportería estratégica.',
    items: [
      { name: 'SQL Server', icon: 'sqlserver', level: 'Avanzado' },
      { name: 'Pandas', icon: 'pandas', level: 'Avanzado' },
      { name: 'Power BI', icon: 'powerbi', level: 'Intermedio' },
      { name: 'Excel', icon: 'excel', level: 'Avanzado' },
    ],
  },
  {
    number: '04',
    title: 'Bases de Datos & Cloud',
    description: 'Persistencia relacional y documental, autenticación y control de acceso.',
    items: [
      { name: 'Supabase', icon: 'supabase', level: 'Avanzado' },
      { name: 'Firebase', icon: 'firebase', level: 'Intermedio' },
      { name: 'MongoDB', icon: 'mongodb', level: 'Intermedio' },
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    period: '2025 — ACTUAL',
    role: 'Desarrollador de Software',
    company: 'OHI – Organización Humana Integral',
    location: 'Valledupar, Colombia',
    current: true,
    tasks: [
      'Desarrollo de herramientas de automatización para radicación de facturas y RIPS con Python, Rust y Tauri.',
      'Construcción de plataformas web operativas e institucionales con Next.js, React, Astro y Tailwind CSS.',
      'Integración de pipelines automatizados de validación de datos oficiales ante el INVIMA.',
    ],
    stack: ['Next.js', 'React', 'Rust', 'Tauri', 'Python', 'Astro'],
  },
  {
    period: '2024 — ACTUAL',
    role: 'Ingeniero de Datos',
    company: 'OHI – Organización Humana Integral',
    location: 'Valledupar, Colombia',
    current: true,
    tasks: [
      'Limpieza, extracción y transformación de grandes volúmenes de datos operativos y clínicos.',
      'Administración y modelado en SQL Server: consultas complejas, tablas y funciones.',
      'Diseño de tablas, funciones, políticas RLS y disparadores en Supabase.',
      'Procesamiento estadístico, automatización de reportes y tableros con Python, Pandas y Power BI.',
    ],
    stack: ['SQL Server', 'Supabase', 'Python', 'Pandas', 'Power BI', 'Excel'],
  },
  {
    period: '2023',
    role: 'Desarrollador Móvil Freelance',
    company: 'Proyecto Independiente — Mr. Chofer',
    location: 'Remoto',
    tasks: [
      'Desarrollo completo de aplicación móvil en React Native para solicitud de motocicletas en traslados y encargos.',
      'Integración de mapas interactivos y seguimiento de rutas en tiempo real con Socket.io.',
      'Diseño de arquitectura multi-rol diferenciada para Conductor, Usuario y Administrador.',
    ],
    stack: ['React Native', 'Node.js', 'Maps API', 'Socket.io'],
  },
  {
    period: '2022 — 2023',
    role: 'Desarrollador Full-Stack (Proyecto Universitario)',
    company: 'Universidad Popular del Cesar (UPC)',
    location: 'Valledupar, Colombia',
    tasks: [
      'Desarrollo de repositorio documental web (CEDISJ) para las facultades de Sociología, Psicología y Derecho.',
      'Integración de APIs de Google para seguridad, autenticación y gestión documental.',
      'Trabajo colaborativo bajo metodologías ágiles y entregas iterativas.',
    ],
    stack: ['React', 'Node.js', 'MongoDB', 'Firebase', 'AWS'],
  },
];
