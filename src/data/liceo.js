/**
 * ============================================================================
 * FUENTE ÚNICA DE VERDAD — LICEO BICENTENARIO POLIVALENTE MANUEL RODRÍGUEZ
 * ============================================================================
 *
 * Guía rápida de mantenimiento:
 * - Edita únicamente este archivo para actualizar textos, correos, horarios,
 *   enlaces a redes sociales, documentos oficiales o rutas de imágenes reales.
 * - Los campos marcados como [VERIFICADO] cuentan con información oficial base.
 * - Los campos marcados como [POR COMPLETAR / POR CONFIRMAR] tienen fallbacks
 *   limpios en la interfaz para evitar enlaces rotos o bloques vacíos.
 */

const whatsappNumeroLimpio = '56981268966'
const whatsappMensaje =
  'Hola, me comunico con el Liceo Bicentenario Polivalente Manuel Rodríguez de Tiltil para realizar una consulta.'

export const liceoData = {
  // --------------------------------------------------------------------------
  // 1. ACTIVOS VISUALES REALES
  // --------------------------------------------------------------------------
  // Coloca los archivos en la carpeta /public. Si /escudo.png aún no existe,
  // EscudoBadge muestra automáticamente el emblema de respaldo "LMR".
  assets: {
    escudoUrl: '/escudo.png',
    escudoAlt: 'Escudo oficial del Liceo Bicentenario Polivalente Manuel Rodríguez',

    // [POR COMPLETAR] Ejemplo cuando esté disponible: '/fachada-liceo.jpg'
    fachadaUrl: '',
    fachadaAlt:
      'Frontis del Liceo Bicentenario Polivalente Manuel Rodríguez en Daniel Moya #102, Tiltil',
  },

  // --------------------------------------------------------------------------
  // 2. IDENTIDAD INSTITUCIONAL [VERIFICADO]
  // --------------------------------------------------------------------------
  institucion: {
    nombreOficial: 'Liceo Bicentenario Polivalente Manuel Rodríguez',
    nombreCorto: 'Liceo Manuel Rodríguez',
    subtituloNav: 'Liceo Bicentenario · Tiltil',
    monograma: 'LMR',
    rbd: '10432-9',
    dependencia: 'Corporación Municipal de Tiltil',
    comuna: 'Tiltil',
    region: 'Región Metropolitana, Chile',
    identidad:
      'Comunidad educativa pública y laica con Sello de Liceo Bicentenario',
    lema: 'Comunidad que educa, inspira y transforma',
    enfoque: 'Formación integral, inclusiva y diversa',
    resumenHero:
      'Educación pública y laica dependiente de la Corporación Municipal de Tiltil, acompañando a estudiantes desde Prekínder hasta 4° Medio en modalidades Científico-Humanista y Técnico-Profesional.',
    descripcionQuienesSomos:
      'Somos una comunidad educativa pública y laica de la Corporación Municipal de Tiltil, reconocida con el Sello de Liceo Bicentenario. Promovemos una formación integral, inclusiva y diversa desde Educación Parvularia hasta 4° Medio, proyectando tanto la continuidad de estudios superiores como la formación en especialidades técnico-profesionales.',
    pilaresHero: [
      {
        titulo: 'Pública y Laica',
        detalle: 'Corporación Municipal de Tiltil',
      },
      {
        titulo: 'Prekínder a 4° Medio',
        detalle: 'Trayectoria educativa continua',
      },
      {
        titulo: 'HC y 3 Especialidades TP',
        detalle: 'Formación polivalente',
      },
      {
        titulo: 'Programa PACE — UTEM',
        detalle: 'Acceso a educación superior',
      },
    ],
    sellosIdentidad: [
      {
        titulo: 'Educación Pública y Laica',
        descripcion:
          'Espacio abierto a toda la comunidad de Tiltil, fundado en el respeto, la equidad y la convivencia democrática.',
      },
      {
        titulo: 'Formación Integral',
        descripcion:
          'Desarrollo equilibrado de aprendizajes disciplinares, habilidades socioemocionales y proyecto de vida.',
      },
      {
        titulo: 'Inclusiva y Diversa',
        descripcion:
          'Valoración de las distintas trayectorias, intereses y ritmos de aprendizaje de cada estudiante.',
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 3. NAVEGACIÓN PRINCIPAL
  // --------------------------------------------------------------------------
  navegacion: [
    { label: 'Inicio', href: '#inicio' },
    { label: 'Quiénes Somos', href: '#quienes-somos' },
    { label: 'Oferta Educativa', href: '#oferta-educativa' },
    { label: 'Documentos', href: '#documentos' },
    { label: 'Contacto', href: '#contacto' },
  ],

  // --------------------------------------------------------------------------
  // 4. OFERTA EDUCATIVA COMPLETA [VERIFICADO]
  // --------------------------------------------------------------------------
  ofertaEducativa: {
    niveles: [
      {
        id: 'parvularia',
        orden: '01',
        nombre: 'Educación Parvularia',
        tramo: 'Prekínder y Kínder',
        modalidad: 'Primeros aprendizajes',
        descripcion:
          'Etapa inicial enfocada en el bienestar integral, el juego, la socialización y el desarrollo temprano del lenguaje y el pensamiento.',
      },
      {
        id: 'basica',
        orden: '02',
        nombre: 'Enseñanza Básica',
        tramo: '1° a 8° básico',
        modalidad: 'Formación general',
        descripcion:
          'Consolidación de aprendizajes fundamentales, hábitos de estudio, convivencia escolar y exploración de intereses académicos y personales.',
      },
      {
        id: 'media-hc',
        orden: '03',
        nombre: 'Enseñanza Media Científico-Humanista (HC)',
        tramo: '1° a 4° medio',
        modalidad: 'Continuidad de estudios',
        descripcion:
          'Formación general y diferenciada orientada a fortalecer el pensamiento crítico y preparar la continuidad de estudios superiores.',
      },
      {
        id: 'media-tp',
        orden: '04',
        nombre: 'Enseñanza Media Técnico-Profesional (TP)',
        tramo: 'Desde 3° medio',
        modalidad: '3 especialidades',
        descripcion:
          'Formación diferenciada en especialidades técnicas que combina aprendizaje en aula y desarrollo práctico para el mundo laboral y la educación superior.',
      },
    ],

    especialidadesTP: [
      {
        id: 'administracion',
        nombre: 'Administración',
        mencion: 'Mención Recursos Humanos',
        icono: 'briefcase',
        descripcion:
          'Formación en gestión administrativa, organización de procesos de oficina y apoyo operativo en el área de gestión de personas.',
        pie: '3° y 4° Medio · Formación práctica',
      },
      {
        id: 'construccion',
        nombre: 'Construcción',
        mencion: 'Mención Edificación',
        icono: 'hardhat',
        descripcion:
          'Formación técnica orientada a procesos constructivos, lectura e interpretación de planos y apoyo en labores de obra y edificación.',
        pie: '3° y 4° Medio · Formación práctica',
      },
      {
        id: 'metalurgia',
        nombre: 'Metalurgia Extractiva',
        mencion: 'Especialidad Técnico-Profesional',
        icono: 'flame',
        descripcion:
          'Formación orientada a procesos metalúrgicos, análisis y operación básica vinculada a la extracción y procesamiento de minerales.',
        pie: '3° y 4° Medio · Formación práctica',
      },
    ],

    programasDestacados: [
      {
        id: 'bicentenario',
        etiqueta: 'Reconocimiento Ministerial',
        titulo: 'Sello Liceo Bicentenario',
        descripcion:
          'Compromiso institucional con altas expectativas, foco en la mejora continua de los aprendizajes y acompañamiento pedagógico sistemático en todos los niveles.',
      },
      {
        id: 'pace-utem',
        etiqueta: 'Convenio Educación Superior',
        titulo: 'Programa PACE — UTEM',
        descripcion:
          'Programa de Acceso a la Educación Superior desarrollado en vinculación con la Universidad Tecnológica Metropolitana (UTEM), acompañando a estudiantes en su preparación y proyección vocacional.',
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 5. DOCUMENTOS Y NORMATIVA
  // --------------------------------------------------------------------------
  // Para activar un documento en PDF, coloca su ruta en /public/docs/archivo.pdf
  // (ej: '/docs/rice.pdf') o un enlace externo oficial. Mientras `url` sea "",
  // la fila mostrará una etiqueta discreta "Por publicar".
  documentos: [
    {
      id: 'rice-2026',
      titulo: 'Reglamento Interno de Convivencia Escolar (RICE 2026)',
      categoria: 'Normativa',
      descripcion:
        'Incluye normas, protocolos de actuación, PISE y Plan de Gestión de Convivencia Escolar.',
      url: '/docs/rice-2026.pdf',
    },
    {
      id: 'pei',
      titulo: 'Proyecto Educativo Institucional (PEI)',
      categoria: 'Institucional',
      url: '', // Ej: '/docs/pei.pdf'
    },
    {
      id: 'decreto-67',
      titulo: 'Reglamento de Evaluación y Promoción (Decreto 67)',
      categoria: 'Académico',
      url: '', // Ej: '/docs/decreto-67.pdf'
    },
    {
      id: 'convivencia-protocolos',
      titulo: 'Plan de Gestión de la Convivencia Escolar y Protocolos',
      categoria: 'Convivencia',
      url: '', // Ej: '/docs/plan-convivencia.pdf'
    },
    {
      id: 'mallas-tp',
      titulo: 'Folleto / Mallas de Especialidades Técnico-Profesionales (TP)',
      categoria: 'Especialidades TP',
      url: '', // Ej: '/docs/mallas-tp.pdf'
    },
    {
      id: 'calendario-escolar',
      titulo: 'Calendario Escolar y Reuniones de Apoderados',
      categoria: 'Familias',
      url: '', // Ej: '/docs/calendario-escolar.pdf'
    },
    {
      id: 'sae',
      titulo: 'Sistema de Admisión Escolar (SAE)',
      categoria: 'Postulación',
      url: 'https://www.sistemadeadmisionescolar.cl/',
      ctaLabel: 'Ir al portal SAE',
    },
  ],

  // --------------------------------------------------------------------------
  // 6. CONTACTO, UBICACIÓN Y REDES SOCIALES
  // --------------------------------------------------------------------------
  contacto: {
    // [VERIFICADO] Dirección y Google Maps
    direccion: 'Daniel Moya #102, Tiltil, Región Metropolitana, Chile',
    direccionCorta: 'Daniel Moya #102, Tiltil',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Daniel+Moya+102,+Tiltil,+Chile',

    // [VERIFICADO] WhatsApp / Teléfono vigente
    telefonoDisplay: '+56 9 8126 8966',
    telefonoHref: `tel:+${whatsappNumeroLimpio}`,
    whatsappUrl: `https://wa.me/${whatsappNumeroLimpio}?text=${encodeURIComponent(
      whatsappMensaje
    )}`,

    // [VERIFICADO] Correo oficial principal
    correoPrincipal: 'contacto@liceobpmr.cl',

    // [VERIFICADO] Otros correos registrados con etiqueta de uso (editables)
    otrosCorreos: [
      {
        area: 'Dirección',
        uso: 'Gestión directiva',
        email: 'direccion.lmrodriguez@edutiltil.cl',
      },
      {
        area: 'UTP',
        uso: 'Temas académicos',
        email: 'utpolivalente@edutiltil.cl',
      },
      {
        area: 'Correo institucional',
        uso: 'Comunicaciones oficiales',
        email: 'liceomanuelrodriguez@edutiltil.cl',
      },
    ],

    // [POR CONFIRMAR] Reemplazar por el horario definitivo de secretaría
    horarioSecretaria: 'Horario regular de atención por confirmar',

    // [VERIFICADO] Redes sociales oficiales
    redes: {
      instagramHandle: '@lbpmr_tiltil',
      instagramUrl: 'https://www.instagram.com/lbpmr_tiltil/',
      facebookLabel: 'Facebook Oficial',
      facebookUrl: 'https://www.facebook.com/share/1EkE2tPMEB/?mibextid=wwXIfr',
    },
  },
}
