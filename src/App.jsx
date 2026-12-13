import React, { useState, useEffect, useRef } from 'react';
import { ArrowUpRight, ArrowRight, Plus, Minus } from 'lucide-react';
import { TechnicalSchematic, BespokeServiceIcon } from './components/BrandVisuals';

const DATA = {
  "handle": "jmlarquicasa",
  "businessName": "ARQUICASA",
  "legalOrFullTitle": "JML ARQUICASA SRL - Arquitectura, Construcción e Interiorismo",
  "tagline": "Empresa de Arquitectura y Construcción. Inmobiliaria.",
  "industry": "architecture-interiors",
  "followersEstimate": "1,763 seguidores",
  "hasWebsite": false,
  "leadScore": 95,
  "dossier": {
    "verifiedFacts": [
      {
        "label": "Nombre en Perfil",
        "value": "ARQUICASA",
        "source": "instagram_bio"
      },
      {
        "label": "Especialidades Declaradas",
        "value": "Arquitectura, Construcción, Inmobiliaria, Arte y Decoración",
        "source": "instagram_bio / highlights"
      },
      {
        "label": "Sectores / Ubicaciones Detectadas",
        "value": "Naco, Los Próceres, Villa Mella, Santo Domingo Norte, Santo Domingo Este",
        "source": "instagram_locations"
      },
      {
        "label": "Materiales o Detalles Técnicos Detectados",
        "value": "Sheetrock, madera, estructuras metálicas, iluminación decorativa, mármol",
        "source": "instagram_captions"
      }
    ],
    "detectedLocations": [
      "Naco",
      "Los Próceres",
      "Villa Mella",
      "Santo Domingo Norte",
      "Santo Domingo Este"
    ],
    "detectedMaterials": [
      "Madera",
      "Sheetrock",
      "Estructuras metálicas",
      "Mármol"
    ],
    "detectedProjectsFromCaptions": [
      "Consultorios Amerident",
      "Rolling Hummus Naco",
      "Centro Educativo Comunidad de Esperanza",
      "Templo Iglesia Bautista Fundamental Cristiana",
      "Torre Analia",
      "Torre IWA"
    ],
    "verifiedClaims": {
      "acceptedInsurers": [],
      "businessHours": "",
      "branches": [
        "Sucursal Lincoln",
        "Sucursal Los Próceres"
      ],
      "teamMembers": [
        {
          "name": "Josué Mallén Lizardo",
          "role": "Arquitecto"
        }
      ],
      "carriedBrandsOrTech": [
        "Amerident",
        "Rolling Steaks and Burgers"
      ],
      "certificationsOrAwards": [],
      "pricingOrPlans": [
        "Apartamentos de 1, 2 y 3 habitaciones (Entrega Octubre 2026)",
        "Cuadros abstractos RD$7,500"
      ]
    },
    "missingFields": [
      "Dirección física exacta de oficina principal",
      "Correo electrónico corporativo",
      "Horario de atención al cliente",
      "Número de teléfono fijo"
    ],
    "graphicFactsCount": 2,
    "acceptsInsurance": false,
    "acceptedInsurers": [],
    "clientLogos": []
  },
  "specialist": {
    "name": "Arq. Josué Mallén Lizardo",
    "role": "Arquitectura, Construcción e Interiorismo",
    "bioParagraph1": "JML ARQUICASA es una firma especializada en el desarrollo integral de proyectos arquitectónicos y de construcción, con una trayectoria consolidada de más de 15 años en el sector. Su enfoque abarca desde la planificación y tramitación de planos hasta la ejecución de obras civiles, remodelaciones comerciales y diseño de interiores de alta calidad.",
    "bioParagraph2": "La firma se distingue por su capacidad de integrar elementos artísticos y acabados personalizados, como el trabajo en madera y plafones en sheetrock, logrando espacios funcionales y estéticos. Su portafolio incluye desde centros educativos y templos hasta clínicas corporativas y residencias de lujo, siempre bajo un compromiso de excelencia en la inversión.",
    "quote": "Todo lo puedo en Cristo que me fortalece."
  },
  "stats": [
    {
      "num": "15+",
      "label": "años de experiencia"
    },
    {
      "num": "181",
      "label": "proyectos publicados"
    }
  ],
  "contact": {
    "whatsappNumber": "8093890799",
    "whatsappPrefill": "Hola, vi el portafolio web de JML ARQUICASA y me gustaría conversar sobre un proyecto.",
    "phoneDisplay": "809-389-0799",
    "address": "Santo Domingo, República Dominicana",
    "addressFull": "Santo Domingo, República Dominicana",
    "sector": "Arquitectura y Construcción",
    "email": "",
    "instagramUrl": "https://www.instagram.com/jmlarquicasa/",
    "hours": ""
  },
  "hero": {
    "kicker": "Arquitectura · Construcción · Interiorismo",
    "headlinePart1": "Arquitectura de excelencia para",
    "headlineAccent": "tu inversión",
    "subtitle": "Más de 15 años transformando espacios en República Dominicana mediante diseño, construcción y supervisión de obras residenciales, comerciales e institucionales con estándares de alta calidad.",
    "primaryCta": "Solicitar Presupuesto",
    "heroSlides": [
      "./media/post_9.jpg",
      "./media/post_12.jpg",
      "./media/post_14.jpg",
      "./media/post_16.jpg"
    ]
  },
  "manifesto": {
    "kicker": "filosofía de diseño",
    "quotePart1": "Creamos espacios que perduran en el tiempo a través de",
    "quoteItalic": "excelencia técnica",
    "body": "Cada proyecto es abordado con una visión integral, desde la concepción de planos hasta la ejecución final, asegurando que cada detalle constructivo y decorativo refleje nuestra experiencia y compromiso con el cliente.",
    "ctaText": "Explorar servicios",
    "ctaServiceSlug": "arquitectura-y-construccion",
    "photo": "/clients/jmlarquicasa/raw/post_16.jpg"
  },
  "dataSheet": {
    "projectName": "JML ARQUICASA",
    "location": "Santo Domingo, R.D.",
    "area": "Residencial, Comercial & Institucional",
    "typology": "Arquitectura, Construcción, Remodelación, Diseño de Interiores",
    "scope": "Diseño, Planificación, Construcción y Supervisión",
    "materials": "Madera, Sheetrock, Estructuras Metálicas, Mármol"
  },
  "services": [
    {
      "slug": "arquitectura-y-construccion",
      "number": "01",
      "title": "Arquitectura y Construcción",
      "kicker": "desarrollo integral de obras",
      "heroTitlePart1": "PROYECTOS DE ARQUITECTURA",
      "heroTitleItalic": "y construcción",
      "patientQuote": "Necesito un equipo profesional para ejecutar mi obra desde los planos hasta la entrega.",
      "description": "Servicio completo que incluye diseño arquitectónico, planos estructurales, eléctricos, sanitarios y la ejecución supervisada de la obra civil.",
      "challengeTitle": "El enfoque en",
      "challengeItalic": "la durabilidad",
      "challengeParagraph1": "Resolvemos la complejidad técnica de cada obra, garantizando que la inversión del cliente perdure en el tiempo.",
      "challengeParagraph2": "Ejecutamos con precisión, desde la cimentación hasta los acabados finales, manteniendo una supervisión constante.",
      "features": [
        {
          "title": "Planificación Técnica",
          "desc": "Elaboración de planos arquitectónicos y estructurales."
        },
        {
          "title": "Gestión de Obra",
          "desc": "Supervisión profesional en cada etapa constructiva."
        },
        {
          "title": "Presupuestos",
          "desc": "Estimaciones detalladas sin costo para proyectos de pintura y mantenimiento."
        }
      ],
      "deliverable": "Obra terminada y funcional",
      "imageCategory": "construccion-supervision",
      "photos": [
        "./media/post_13.jpg"
      ]
    },
    {
      "slug": "diseno-interiores",
      "number": "02",
      "title": "Diseño de Interiores",
      "kicker": "ambientes personalizados",
      "heroTitlePart1": "DISEÑO DE INTERIORES",
      "heroTitleItalic": "y decoración",
      "patientQuote": "Busco transformar mi espacio con un diseño moderno y acabados de alta calidad.",
      "description": "Especialistas en la creación de ambientes interiores, incluyendo revestimientos en madera, plafones en sheetrock e iluminación decorativa.",
      "challengeTitle": "El enfoque en",
      "challengeItalic": "la estética",
      "challengeParagraph1": "Creamos espacios que combinan funcionalidad con elementos artísticos únicos.",
      "challengeParagraph2": "Integramos texturas y materiales de alta calidad para lograr ambientes contemporáneos y acogedores.",
      "features": [
        {
          "title": "Revestimientos",
          "desc": "Trabajos especializados en madera y paneles decorativos."
        },
        {
          "title": "Iluminación",
          "desc": "Diseño de esquemas de iluminación lineal y puntual."
        },
        {
          "title": "Arte a Medida",
          "desc": "Cuadros abstractos y murales personalizados."
        }
      ],
      "deliverable": "Espacio interior renovado",
      "imageCategory": "diseno-interiores",
      "photos": [
        "./media/post_3.jpg",
        "./media/post_4.jpg",
        "./media/post_6.jpg",
        "./media/post_9.jpg"
      ]
    },
    {
      "slug": "arquitectura-residencial",
      "number": "03",
      "title": "Plafones e Iluminación",
      "kicker": "diseño a medida",
      "description": "Diseño moderno de plafones en yeso con iluminación integrada en techo de sala.",
      "features": [],
      "photos": [
        "./media/post_12.jpg",
        "./media/post_14.jpg",
        "./media/post_17.jpg",
        "./media/post_15.jpg"
      ],
      "challengeParagraph1": "Diseño moderno de plafones en yeso con iluminación integrada en techo de sala.",
      "challengeParagraph2": ""
    },
    {
      "slug": "comercial-corporativo",
      "number": "04",
      "title": "Comercial y Corporativo",
      "kicker": "diseño a medida",
      "description": "Render interior de Omi Store con recepción, exhibidores y mobiliario moderno.",
      "features": [],
      "photos": [
        "./media/post_24.jpg",
        "./media/post_20.jpg",
        "./media/post_21.jpg",
        "./media/post_22.jpg"
      ],
      "challengeParagraph1": "Render interior de Omi Store con recepción, exhibidores y mobiliario moderno.",
      "challengeParagraph2": ""
    }
  ],
  "cases": [
    {
      "code": "CASO 01",
      "title": "Consultorios Amerident",
      "titleItalic": "Sucursal Lincoln",
      "category": "Comercial",
      "location": "Santo Domingo",
      "challenge": "Nuevo concepto de atención al cliente y diseño interior para clínica dental.",
      "solution": "Uso de paredes revestidas en madera, iluminación lineal y piso de mármol blanco.",
      "time": "Obra terminada",
      "photos": [
        "./media/post_24.jpg",
        "./media/post_3.jpg",
        "./media/post_25.jpg"
      ]
    },
    {
      "code": "CASO 02",
      "title": "Centro Educativo Comunitario",
      "titleItalic": "Santo Domingo Norte",
      "category": "Institucional",
      "location": "Santo Domingo Norte",
      "challenge": "Diseño y construcción de centro educativo con áreas verdes.",
      "solution": "Arquitectura moderna con enfoque en espacios comunitarios y funcionales.",
      "time": "Proyecto en desarrollo",
      "photos": [
        "./media/post_28.jpg"
      ]
    }
  ],
  "process": [
    {
      "step": "01",
      "title": "Consulta y Presupuesto",
      "desc": "Evaluación de las necesidades del cliente y entrega de presupuesto sin costo."
    },
    {
      "step": "02",
      "title": "Diseño y Planificación",
      "desc": "Elaboración de planos arquitectónicos, estructurales y de diseño interior."
    },
    {
      "step": "03",
      "title": "Ejecución y Supervisión",
      "desc": "Construcción de la obra con supervisión constante hasta la entrega final."
    }
  ],
  "testimonials": [],
  "faqs": [
    {
      "q": "¿Realizan presupuestos para pintura de edificios?",
      "a": "Sí, ofrecemos presupuestos sin costo para pintura de edificios y mantenimiento."
    },
    {
      "q": "¿Qué tipo de proyectos realizan?",
      "a": "Realizamos proyectos residenciales, comerciales, corporativos e institucionales, incluyendo diseño de interiores y construcción."
    }
  ],
  "humanQuestions": [
    {
      "id": "address",
      "field": "contact.address",
      "label": "Dirección o sector del estudio",
      "question": "¿Deseas especificar una calle/torre exacta en el pie de página o mantener solo la ciudad/sectores?"
    }
  ],
  "brand": {
    "aestheticName": "Architectural Monolith & Warm Timber",
    "visualDirection": "editorial-monolith",
    "themeMode": "dark",
    "designConcept": {
      "world": "Hormigón encofrado negro grafito, planos técnicos en papel mantequilla, listones de madera de roble iluminados con luz rasante y perfiles de aluminio arquitectónico",
      "character": "Estructural, volumétrico, sobrio",
      "theMoment": "Módulo interactivo de planimetría técnica despiezada (Plano Arquitectónico a Corte Estructural) que revela capas constructivas reales al interactuar",
      "surfaceTreatment": "architectural",
      "displayWeight": 400,
      "restraint": "Prohibido el uso de serifas ornamentales, sombras difusas de software genérico y curvas bulbosas; toda la volumetría debe responder a líneas ortogonales limpias y radios de 2px a 0px"
    },
    "siteArchitecture": {
      "businessModelArchetype": "Firma Integral de Arquitectura, Construcción e Inversión Inmobiliaria",
      "navigationStyle": "Barra horizontal monolítica flotante en negro grafito semitransparente con borde inferior de 1px gris técnico. Logotipo original vectorial a la izquierda, navegación central espaciada en mayúsculas técnicas ('PROYECTOS', 'SERVICIOS', 'SISTEMA CONSTRUCTIVO', 'ESTUDIO'), y CTA derecho en bloque sólido 'COTIZAR OBRA' con enlace directo a WhatsApp institucional.",
      "heroComposition": "Geometría editorial 65/35 de alto impacto: tipografía titular colosal a sangre izquierda sobre fondo grafito con acentos en ocre terracota sutil, complementada por un viewport vertical arquitectónico a la derecha que exhibe obra residencial e interiorismo con carpintería en madera noble.",
      "pages": [
        {
          "route": "#/",
          "navLabel": "Inicio",
          "title": "Experiencia Principal · ARQUICASA",
          "purpose": "Vista general completa con Hero, vitrina visual de especialidades (con enlace a cada subpágina), casos destacados, equipo, respaldo/ARS y ubicación."
        },
        {
          "route": "#/servicios",
          "navLabel": "Servicios",
          "title": "Oferta Completa & Subpáginas (#/servicios/:slug)",
          "purpose": "Catálogo visual profundo donde CADA servicio muestra su fotografía cohesiva de marca, beneficios clave y abre su vista dedicada #/servicios/:slug con información completa y CTA directo."
        },
        {
          "route": "#/casos",
          "navLabel": "Portafolio",
          "title": "Galería Completa de Casos y Resultados Reales",
          "purpose": "Página dedicada con todos los casos/proyectos reales verificados, comparador Before/After (si aplica) y fichas visuales."
        },
        {
          "route": "#/nosotros",
          "navLabel": "Nosotros",
          "title": "El Equipo y Espacio de ARQUICASA",
          "purpose": "Página dedicada a los especialistas/fundadores reales, fotografía del espacio/estudio, filosofía de trabajo y credenciales verificadas."
        },
        {
          "route": "#/contacto",
          "navLabel": "Visítanos",
          "title": "Ubicación, Cobertura & Contacto Directo",
          "purpose": "Página dedicada con dirección exacta, cómo llegar en Google Maps, directorio completo de seguros ARS / marcas verificadas, horarios y reserva inmediata por WhatsApp."
        }
      ],
      "sections": [
        {
          "id": "hero",
          "title": "Arquitectura & Ejecución Rigurosa",
          "contentFocus": "Declaración de liderazgo en diseño y dirección de obra en R.D. con acceso directo a consulta técnica del arquitecto Josué Mallén Lizardo y portfolio de entregas.",
          "layoutGeometry": "Grid asimétrico de 2 columnas (1.2fr / 0.8fr) a pantalla completa (100vh) con titular modular, badges de sucursales (Lincoln / Los Próceres) y encuadre vertical de proyecto destacado.",
          "surfaceTone": "primary",
          "surfaceVariant": "architectural"
        },
        {
          "id": "disciplinas-ejecucion",
          "title": "Especialidades de la Firma",
          "contentFocus": "Los 4 pilares verificados: Arquitectura y Construcción, Diseño de Interiores, Plafones e Iluminación, y Espacios Comerciales & Corporativos.",
          "layoutGeometry": "Grid ortogonal de 4 columnas iguales con partición técnica de 1px, numeración display 01-04, iconografía lineal arquitectónica y micro-galería fotográfica en hover.",
          "surfaceTone": "secondary",
          "surfaceVariant": "contrast"
        },
        {
          "id": "expediente-tecnico",
          "title": "Ingeniería de Detalle",
          "contentFocus": "Módulo interactivo con visor de capas: Planos Arquitectónicos, Estructurales, Eléctricos, Sanitarios y Presupuesto de Obra con métricas reales.",
          "layoutGeometry": "Split interactivo 50/50: panel izquierdo con selector de capas blueprint y especificaciones técnicas; panel derecho con visor de cuadrícula CAD y render constructivo renderizado.",
          "surfaceTone": "primary",
          "surfaceVariant": "ambient"
        },
        {
          "id": "obras-seleccionadas",
          "title": "Obras & Desarrollos",
          "contentFocus": "Proyectos emblemáticos construidos: Consultorios Amerident, Centro Educativo Comunitario, Rolling Steaks & Burgers y Proyectos Residenciales multifamiliares (1, 2 y 3 habitaciones).",
          "layoutGeometry": "Mosaico editorial de 3 columnas asimétricas con fichas técnicas con metraje, ubicación y tipología estructural sobre tarjetería de radio 2px.",
          "surfaceTone": "secondary",
          "surfaceVariant": "grain"
        },
        {
          "id": "direccion-estudio",
          "title": "Dirección Técnica & Presencia",
          "contentFocus": "Liderazgo del Arq. Josué Mallén Lizardo, respaldo técnico, sucursales operativas en Santo Domingo (Lincoln y Los Próceres) y protocolo de contratación transparente.",
          "layoutGeometry": "Layout de 2 columnas balanceadas (55/45): testimonio institucional del arquitecto director a la izquierda y matriz de sucursales con horarios y canal directo de atención a la derecha.",
          "surfaceTone": "primary",
          "surfaceVariant": "mesh"
        },
        {
          "id": "consulta-proyecto",
          "title": "Inicie su Proyecto",
          "contentFocus": "Recepción de anteproyectos, cotización de cubicación y agendamiento de visita técnica en obra.",
          "layoutGeometry": "Bloque monolítico centrado de máxima anchura (max-w-4xl) con selectores de tipo de proyecto (Residencial / Comercial / Remodelación) y botón directo a WhatsApp con pre-llenado de datos de terreno y alcance.",
          "surfaceTone": "contrast",
          "surfaceVariant": "contrast"
        }
      ],
      "footerStyle": "Cierre arquitectónico de 4 columnas estructuradas en negro profundo (#000000) con línea de cota técnica superior: Columna 1 con logotipo original ARQUICASA y razón social; Columna 2 con enlaces a Servicios y Planimetría; Columna 3 con detalle de Sucursales Lincoln y Los Próceres en República Dominicana; Columna 4 con acceso a WhatsApp, Instagram @jmlarquicasa y aviso legal de derechos reservados."
    },
    "pairingId": "outfit-plusjakarta",
    "fontStyleClass": "geometric-sans",
    "fontDisplay": "Outfit",
    "fontSans": "Plus Jakarta Sans",
    "fontMono": "JetBrains Mono",
    "googleFontsUrl": "https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&family=Outfit:wght@300;400;500;600;700&family=Plus+Jakarta+Sans:wght@300;400;500;600&display=swap",
    "typographyForensics": {
      "logoHasText": true,
      "logoLetterformClass": "geometric-sans",
      "feedTextClass": "geometric-sans",
      "observedTraits": "Tipografía display sans-serif geométrica con terminaciones cuadradas limpias ('Arqui' en blanco con 'A' y 'q' nítidas, 'casa' en gris medio de caja baja extendida; bajada técnica 'Arquitectura y Construcción' en sans-serif técnica limpia de peso medio). En publicaciones de obra usan sans-serif neutra y rotunda tipo Helvetica / Plus Jakarta Sans.",
      "casingStyle": "mixed",
      "confidence": "high"
    },
    "webDetectedFonts": {
      "googleFontsUrls": [],
      "families": []
    },
    "heroArchetype": "typographic-monolith",
    "tokens": {
      "radius": {
        "card": "2px",
        "media": "2px",
        "button": "2px",
        "badge": "2px"
      },
      "button": {
        "padding": "15px 32px",
        "fontSize": "0.94rem",
        "fontWeight": "600",
        "letterSpacing": "0.04em",
        "minHeight": "48px",
        "radius": "2px"
      },
      "spacing": {
        "sectionPyDesktop": "120px",
        "sectionPyMobile": "72px"
      }
    },
    "interactiveModule": {
      "needed": true,
      "type": "technical-schematic",
      "reason": "La marca destaca expresamente la entrega de Planos Arquitectónicos, Estructurales, Eléctricos, Sanitarios y Presupuesto de Obra. Un visor de esquema técnico interactivo comunica rigor ingenieril y solidez constructiva inmediata a inversionistas y propietarios."
    },
    "logoAnalysis": {
      "dominantBgHex": "#0A0B0D",
      "primaryMarkHex": "#C87D32",
      "secondaryAccentHex": "#D4A373",
      "geometryStyle": "geometric-block",
      "strokeWeight": "1.5px",
      "cornerRadius": "2px",
      "motifDescription": "Silueta isométrica de rascacielos/torres ortogonales en perspectiva lineal de trazo blanco y perfiles en gris neutro sobre negro puro, integrados a la tipografía Arqui (blanco) y casa (gris platino), con descriptor 'Arquitectura y Construcción' alineado a la base.",
      "iconDesignRule": "Trazos limpios fieles a la marca"
    },
    "palette": {
      "themeMode": "dark",
      "bgPrimary": "#0A0B0D",
      "bgSecondary": "#121417",
      "bgContrast": "#F4F1EA",
      "bgWarm": "#0A0B0D",
      "bgDark": "#090A0B",
      "textPrimary": "#F4F5F7",
      "textDark": "#F4F5F7",
      "textMuted": "#8F96A3",
      "textLight": "#F6F4EF",
      "textOnContrast": "#121315",
      "accent": "#C87D32",
      "accentHover": "#DC8E3F",
      "accentSoft": "#2A2620",
      "goldAccent": "#D4A373",
      "borderHairline": "rgba(245, 243, 238, 0.12)"
    },
    "customVisualConcept": {
      "schematicType": "structural-blueprint",
      "title": "Desglose Técnico Multidisciplinar",
      "subtitle": "Del anteproyecto conceptual al presupuesto ejecutivo de obra cerrada",
      "annotations": [
        {
          "id": "plano-arq",
          "label": "Planimetría Arquitectónica",
          "description": "Zonificación espacial, circulaciones y distribución de plantas habitables y comerciales"
        },
        {
          "id": "plano-est",
          "label": "Cálculo Estructural",
          "description": "Dimensionamiento de zapatas, columnas sismorresistentes y losas aligeradas"
        },
        {
          "id": "plano-elec-san",
          "label": "Sistemas MEP & Iluminación",
          "description": "Redes hidrosanitarias, ductería eléctrica soterrada y plafones de iluminación rasante"
        },
        {
          "id": "presupuesto-obra",
          "label": "Partidas Presupuestarias APU",
          "description": "Análisis de precios unitarios por metro cuadrado y cronograma de hitos verificados"
        }
      ]
    },
    "sectionRhythm": [
      "Arquitectura & Ejecución Rigurosa (primary/architectural): Grid asimétrico de 2 columnas (1.2fr / 0.8fr) a pantalla completa (100vh) con titular modular, badges de sucursales (Lincoln / Los Próceres) y encuadre vertical de proyecto destacado.",
      "Especialidades de la Firma (secondary/contrast): Grid ortogonal de 4 columnas iguales con partición técnica de 1px, numeración display 01-04, iconografía lineal arquitectónica y micro-galería fotográfica en hover.",
      "Ingeniería de Detalle (primary/ambient): Split interactivo 50/50: panel izquierdo con selector de capas blueprint y especificaciones técnicas; panel derecho con visor de cuadrícula CAD y render constructivo renderizado.",
      "Obras & Desarrollos (secondary/grain): Mosaico editorial de 3 columnas asimétricas con fichas técnicas con metraje, ubicación y tipología estructural sobre tarjetería de radio 2px.",
      "Dirección Técnica & Presencia (primary/mesh): Layout de 2 columnas balanceadas (55/45): testimonio institucional del arquitecto director a la izquierda y matriz de sucursales con horarios y canal directo de atención a la derecha.",
      "Inicie su Proyecto (contrast/contrast): Bloque monolítico centrado de máxima anchura (max-w-4xl) con selectores de tipo de proyecto (Residencial / Comercial / Remodelación) y botón directo a WhatsApp con pre-llenado de datos de terreno y alcance."
    ],
    "inspirationRefs": [
      "/inspiration/architecture-interiors/d1.webp",
      "/inspiration/architecture-interiors/d2.webp",
      "/inspiration/architecture-interiors/d3.webp"
    ]
  },
  "templateId": "arch-collison",
  "photoCatalog": [
    {
      "filename": "post_1.jpg",
      "url": "/clients/jmlarquicasa/raw/post_1.jpg",
      "source": "instagram",
      "width": 1440,
      "height": 1920,
      "orientation": "portrait",
      "postCode": "DNmOQ_zPYOt",
      "slideIndex": 0,
      "caption": "Edificio Multiusos - Villa Esperanza por JML ARQUICASA - Arquitectura y Construcción.  Cel 809-389-0799. Agradecidos a Dios!",
      "location": "Villa Esperanza",
      "realProjectName": "Edificio Multiusos - Villa Esperanza",
      "aestheticTier": "clinical_or_raw",
      "extractedFactsFromGraphic": "",
      "isQuoteOrTextGraphic": false,
      "hasBrandTypography": false,
      "isConstructionOrRough": true,
      "isEventOrOffTopic": false,
      "isRawIntraoralOrSurgical": true,
      "isCollage": false,
      "hasWatermark": false,
      "beforeAfterRole": "none",
      "recommendedSlot": "result",
      "heroScore": 5,
      "qualityReason": "Muestra el proceso de construcción en obra gris con estructura metálica y andamios, útil para evidenciar la capacidad técnica pero no apto para portada.",
      "usableAs": [
        "result"
      ],
      "categorySlug": "construccion-supervision",
      "categoryLabel": "Construcción y Supervisión",
      "subject": "Trabajadores realizando instalación de estructura metálica en obra gris para un edificio multiusos.",
      "projectHint": "Edificio Multiusos - Villa Esperanza"
    },
    {
      "filename": "post_2.jpg",
      "url": "/clients/jmlarquicasa/raw/post_2.jpg",
      "source": "instagram",
      "width": 1440,
      "height": 1800,
      "orientation": "portrait",
      "postCode": "DBKwIW9vzyo",
      "slideIndex": 0,
      "caption": "¿Aún no has pintado tu edificio este año? Aprovecha esta época para pintar y recibe la navidad y el nuevo año 2025 en tu mejor ambiente.\nLlámanos o escríbenos (809) 389-0799 \nRecibe un presupuesto sin costo y manos a la obra!.\nJML ARQUICASA con más de 15 años de experiencia en el sector de la construcción.",
      "location": "",
      "realProjectName": "",
      "aestheticTier": "off_topic",
      "extractedFactsFromGraphic": "Teléfono de contacto: (809) 389-0799. Ofrecen presupuestos sin costo para pintura de edificios.",
      "isQuoteOrTextGraphic": true,
      "hasBrandTypography": true,
      "isConstructionOrRough": false,
      "isEventOrOffTopic": false,
      "isRawIntraoralOrSurgical": false,
      "isCollage": true,
      "hasWatermark": false,
      "beforeAfterRole": "single-split-collage",
      "recommendedSlot": "discard",
      "heroScore": 1,
      "qualityReason": "Es una pieza gráfica promocional tipo flyer con texto y un collage antes/después, no apta como fotografía de proyecto principal.",
      "usableAs": [
        "discard"
      ],
      "categorySlug": "grafico-texto",
      "categoryLabel": "Gráfico con Texto",
      "subject": "Flyer promocional dividido en una mitad que muestra un edificio deteriorado y otra con un edificio pintado.",
      "projectHint": ""
    },
    {
      "filename": "post_3.jpg",
      "url": "/clients/jmlarquicasa/raw/post_3.jpg",
      "source": "instagram",
      "width": 1124,
      "height": 784,
      "orientation": "landscape",
      "postCode": "CjWBPDOPAjd",
      "slideIndex": 0,
      "caption": "Diseño Interior @jmlarquicasa Arq. Josué Mallén Lizardo. A Dios toda la Gloria ! Sucursal @ameridentrd Los Próceres",
      "location": "Los Próceres",
      "realProjectName": "Sucursal Amerident Los Próceres",
      "aestheticTier": "catalog",
      "extractedFactsFromGraphic": "",
      "isQuoteOrTextGraphic": false,
      "hasBrandTypography": false,
      "isConstructionOrRough": false,
      "isEventOrOffTopic": false,
      "isRawIntraoralOrSurgical": false,
      "isCollage": false,
      "hasWatermark": false,
      "beforeAfterRole": "none",
      "recommendedSlot": "service",
      "heroScore": 8,
      "qualityReason": "Fotografía limpia, iluminada y profesional de un diseño interior comercial terminado con un mostrador de madera y pasillo moderno.",
      "usableAs": [
        "service",
        "project"
      ],
      "categorySlug": "diseno-interiores",
      "categoryLabel": "Diseño de Interiores",
      "subject": "Vista de la recepción y pasillo de una clínica dental con iluminación moderna y acabados en madera.",
      "projectHint": "Sucursal Amerident Los Próceres"
    },
    {
      "filename": "post_4.jpg",
      "url": "/clients/jmlarquicasa/raw/post_4.jpg",
      "source": "instagram",
      "width": 1440,
      "height": 1800,
      "orientation": "portrait",
      "postCode": "Ch8nebnr4L-",
      "slideIndex": 0,
      "caption": "Restaurante ROLLING - HUMMUS Naco por jmlarquicasa - Arq. Josué Mallén Lizardo.",
      "location": "Naco",
      "realProjectName": "Restaurante ROLLING - HUMMUS Naco",
      "aestheticTier": "catalog",
      "extractedFactsFromGraphic": "",
      "isQuoteOrTextGraphic": false,
      "hasBrandTypography": false,
      "isConstructionOrRough": false,
      "isEventOrOffTopic": false,
      "isRawIntraoralOrSurgical": false,
      "isCollage": false,
      "hasWatermark": false,
      "beforeAfterRole": "none",
      "recommendedSlot": "service",
      "heroScore": 7,
      "qualityReason": "Fotografía atractiva de diseño interior comercial con iluminación cálida, mobiliario y techo decorado con vegetación colgante.",
      "usableAs": [
        "service",
        "project"
      ],
      "categorySlug": "diseno-interiores",
      "categoryLabel": "Diseño de Interiores",
      "subject": "Interior de un restaurante con mesas, iluminación decorativa y techo de madera con plantas colgantes.",
      "projectHint": "Restaurante ROLLING - HUMMUS Naco"
    },
    {
      "filename": "post_5.jpg",
      "url": "/clients/jmlarquicasa/raw/post_5.jpg",
      "source": "instagram",
      "width": 1440,
      "height": 925,
      "orientation": "landscape",
      "postCode": "CgYA7mOrc7Z",
      "slideIndex": 0,
      "caption": "Techo para terrraza por jmlarquicasa#madera#iluminacion#lucescolgantes#verde#green#hojas#decoracion",
      "location": "",
      "realProjectName": "Techo para terraza",
      "aestheticTier": "catalog",
      "extractedFactsFromGraphic": "",
      "isQuoteOrTextGraphic": false,
      "hasBrandTypography": false,
      "isConstructionOrRough": false,
      "isEventOrOffTopic": false,
      "isRawIntraoralOrSurgical": false,
      "isCollage": false,
      "hasWatermark": false,
      "beforeAfterRole": "none",
      "recommendedSlot": "service",
      "heroScore": 7,
      "qualityReason": "Detalle limpio y especializado de un elemento arquitectónico y decorativo en un espacio comercial.",
      "usableAs": [
        "service",
        "project"
      ],
      "categorySlug": "diseno-interiores",
      "categoryLabel": "Diseño de Interiores",
      "subject": "Primer plano de un techo de madera tipo celosía con luces colgantes e hiedra artificial.",
      "projectHint": "Techo para terraza"
    },
    {
      "filename": "post_6.jpg",
      "url": "/clients/jmlarquicasa/raw/post_6.jpg",
      "source": "instagram",
      "width": 1440,
      "height": 1086,
      "orientation": "landscape",
      "postCode": "CI6xjkeruWc",
      "slideIndex": 0,
      "caption": "Arte de madera @jmlarquicasa 🙌🏻Gloria a Dios",
      "location": "",
      "realProjectName": "",
      "aestheticTier": "catalog",
      "extractedFactsFromGraphic": "",
      "isQuoteOrTextGraphic": false,
      "hasBrandTypography": false,
      "isConstructionOrRough": false,
      "isEventOrOffTopic": false,
      "isRawIntraoralOrSurgical": false,
      "isCollage": false,
      "hasWatermark": false,
      "beforeAfterRole": "none",
      "recommendedSlot": "hero",
      "heroScore": 9,
      "qualityReason": "Excelente fotografía de interior residencial terminado con sofás naranjas, iluminación cálida y un mural artístico de madera en la pared.",
      "usableAs": [
        "service",
        "project"
      ],
      "categorySlug": "diseno-interiores",
      "categoryLabel": "Diseño de Interiores",
      "subject": "Sala de estar moderna decorada con un sofá seccional naranja y un panel de arte en madera en la pared principal.",
      "projectHint": ""
    },
    {
      "filename": "post_7.jpg",
      "url": "/clients/jmlarquicasa/raw/post_7.jpg",
      "source": "instagram",
      "width": 1241,
      "height": 1241,
      "orientation": "square",
      "postCode": "CItZMu1rT4O",
      "slideIndex": 0,
      "caption": "Cuadro Abstracto Terminado! @josuemallenlizardo @jmlarquicasa Gloria a Dios!!!🙌🏻",
      "location": "",
      "realProjectName": "Cuadro Abstracto Terminado",
      "aestheticTier": "catalog",
      "extractedFactsFromGraphic": "",
      "isQuoteOrTextGraphic": false,
      "hasBrandTypography": false,
      "isConstructionOrRough": false,
      "isEventOrOffTopic": false,
      "isRawIntraoralOrSurgical": false,
      "isCollage": false,
      "hasWatermark": false,
      "beforeAfterRole": "none",
      "recommendedSlot": "service",
      "heroScore": 7,
      "qualityReason": "Fotografía detallada de alta calidad que resalta un elemento de arte y carpintería decorativa en un muro interior.",
      "usableAs": [
        "service",
        "project"
      ],
      "categorySlug": "diseno-interiores",
      "categoryLabel": "Diseño de Interiores",
      "subject": "Cuadro abstracto texturizado hecho de bloques de madera de diferentes tonalidades montado en una pared blanca.",
      "projectHint": "Cuadro Abstracto Terminado"
    },
    {
      "filename": "post_8.jpg",
      "url": "/clients/jmlarquicasa/raw/post_8.jpg",
      "source": "instagram",
      "width": 1241,
      "height": 1241,
      "orientation": "square",
      "postCode": "CFsXivYjCOR",
      "slideIndex": 0,
      "caption": "Llámanos 809-389-0799 @jmlarquicasa #planos#arquitectura #diseño#estructurasmetalicas #estructurales#electricos #sanitarios#instalaciones#presupuesto#planificacion #tramitacion #perspectivas#presentacion #proyectos",
      "location": "",
      "realProjectName": "",
      "aestheticTier": "off_topic",
      "extractedFactsFromGraphic": "Servicios ofrecidos: Planos Arquitectónicos, Planos Estructurales, Planos Eléctricos, Planos Sanitarios, Presupuesto de Obra. Teléfono: 809-389-0799.",
      "isQuoteOrTextGraphic": true,
      "hasBrandTypography": true,
      "isConstructionOrRough": false,
      "isEventOrOffTopic": false,
      "isRawIntraoralOrSurgical": false,
      "isCollage": false,
      "hasWatermark": false,
      "beforeAfterRole": "none",
      "recommendedSlot": "discard",
      "heroScore": 1,
      "qualityReason": "Es una pieza gráfica corporativa con texto sobrepuesto sobre planos técnicos, excelente para extraer servicios pero no apta como foto principal.",
      "usableAs": [
        "discard"
      ],
      "categorySlug": "grafico-texto",
      "categoryLabel": "Gráfico con Texto",
      "subject": "Flyer informativo superpuesto sobre planos arquitectónicos enrollados que detalla los servicios de ingeniería y diseño.",
      "projectHint": ""
    },
    {
      "filename": "post_9.jpg",
      "url": "/clients/jmlarquicasa/raw/post_9.jpg",
      "source": "instagram",
      "width": 1241,
      "height": 1241,
      "orientation": "square",
      "postCode": "CEFNqfvD64F",
      "slideIndex": 0,
      "caption": "Trabajo de madera en pared @jmlarquicasa \nLlámanos al 809-389-0799\n#decoracion #interior #diseñodeinteriores #interiordesign #interiorismo #interiores",
      "location": "",
      "realProjectName": "",
      "aestheticTier": "campaign",
      "extractedFactsFromGraphic": "",
      "isQuoteOrTextGraphic": false,
      "hasBrandTypography": false,
      "isConstructionOrRough": false,
      "isEventOrOffTopic": false,
      "isRawIntraoralOrSurgical": false,
      "isCollage": false,
      "hasWatermark": false,
      "beforeAfterRole": "none",
      "recommendedSlot": "hero",
      "heroScore": 9,
      "qualityReason": "Excelente toma de interiorismo mostrando trabajo de madera en pared con gran nitidez e iluminación.",
      "usableAs": [
        "hero",
        "service",
        "project"
      ],
      "categorySlug": "diseno-interiores",
      "categoryLabel": "Diseño de Interiores",
      "subject": "Pared decorada con paneles de madera y espejos en un pasillo interior residencial.",
      "projectHint": ""
    },
    {
      "filename": "post_10.jpg",
      "url": "/clients/jmlarquicasa/raw/post_10.jpg",
      "source": "instagram",
      "width": 1440,
      "height": 1440,
      "orientation": "square",
      "postCode": "CDO39REDaeP",
      "slideIndex": 0,
      "caption": "Diseñando @jmlarquicasa @josuemallenlizardo #planos #architecture #design #diseño #building #edificio #construccion #construction",
      "location": "",
      "realProjectName": "",
      "aestheticTier": "clinical_or_raw",
      "extractedFactsFromGraphic": "",
      "isQuoteOrTextGraphic": false,
      "hasBrandTypography": false,
      "isConstructionOrRough": true,
      "isEventOrOffTopic": false,
      "isRawIntraoralOrSurgical": true,
      "isCollage": false,
      "hasWatermark": false,
      "beforeAfterRole": "none",
      "recommendedSlot": "result",
      "heroScore": 5,
      "qualityReason": "Captura de pantalla de software CAD con planos arquitectónicos, útil para mostrar fase técnica o de diseño.",
      "usableAs": [
        "result"
      ],
      "categorySlug": "construccion-supervision",
      "categoryLabel": "Planos y Construcción",
      "subject": "Pantalla de computadora mostrando una elevación frontal y planos arquitectónicos.",
      "projectHint": ""
    },
    {
      "filename": "post_11.jpg",
      "url": "/clients/jmlarquicasa/raw/post_11.jpg",
      "source": "instagram",
      "width": 1440,
      "height": 1080,
      "orientation": "landscape",
      "postCode": "CByk-eOjxHj",
      "slideIndex": 0,
      "caption": "Arte en Madera @jmlarquicasa @josuemallenlizardo #diseñodeinteriores #decoracion #madera #iluminaciondecorativa #sala #apartamento #penthouse #interiordesign",
      "location": "",
      "realProjectName": "",
      "aestheticTier": "catalog",
      "extractedFactsFromGraphic": "",
      "isQuoteOrTextGraphic": false,
      "hasBrandTypography": false,
      "isConstructionOrRough": false,
      "isEventOrOffTopic": false,
      "isRawIntraoralOrSurgical": false,
      "isCollage": false,
      "hasWatermark": false,
      "beforeAfterRole": "none",
      "recommendedSlot": "service",
      "heroScore": 8,
      "qualityReason": "Detalle artesanal en madera con iluminación integrada, excelente para destacar trabajos especializados.",
      "usableAs": [
        "service",
        "project"
      ],
      "categorySlug": "diseno-interiores",
      "categoryLabel": "Arte en Madera",
      "subject": "Detalle de revestimiento y arte en madera con iluminación decorativa oculta en pared.",
      "projectHint": ""
    },
    {
      "filename": "post_12.jpg",
      "url": "/clients/jmlarquicasa/raw/post_12.jpg",
      "source": "instagram",
      "width": 1440,
      "height": 1080,
      "orientation": "landscape",
      "postCode": "CBykvK-Dyuh",
      "slideIndex": 0,
      "caption": "Diseño de plafones y de Iluminación #diseñodeinteriores #architecture #interiordesign @jmlarquicasa @josuemallenlizardo #sheetrock #trabajos de madera #remodelaciones",
      "location": "",
      "realProjectName": "",
      "aestheticTier": "campaign",
      "extractedFactsFromGraphic": "",
      "isQuoteOrTextGraphic": false,
      "hasBrandTypography": false,
      "isConstructionOrRough": false,
      "isEventOrOffTopic": false,
      "isRawIntraoralOrSurgical": false,
      "isCollage": false,
      "hasWatermark": false,
      "beforeAfterRole": "none",
      "recommendedSlot": "hero",
      "heroScore": 9,
      "qualityReason": "Fotografía impecable de plafones de yeso (sheetrock) con iluminación indirecta y acabados profesionales.",
      "usableAs": [
        "hero",
        "service",
        "project"
      ],
      "categorySlug": "arquitectura-residencial",
      "categoryLabel": "Plafones e Iluminación",
      "subject": "Diseño moderno de plafones en yeso con iluminación integrada en techo de sala.",
      "projectHint": ""
    },
    {
      "filename": "post_13.jpg",
      "url": "/clients/jmlarquicasa/raw/post_13.jpg",
      "source": "instagram",
      "width": 1440,
      "height": 1080,
      "orientation": "landscape",
      "postCode": "B719bomnC2L",
      "slideIndex": 0,
      "caption": "Pintura Exterior Torre IWA. @jmlarquicasa #pintura#torre#mantenimiento#construccion # exterior#guindola#guindolas #pintores#",
      "location": "",
      "realProjectName": "Torre IWA",
      "aestheticTier": "catalog",
      "extractedFactsFromGraphic": "",
      "isQuoteOrTextGraphic": false,
      "hasBrandTypography": false,
      "isConstructionOrRough": false,
      "isEventOrOffTopic": false,
      "isRawIntraoralOrSurgical": false,
      "isCollage": false,
      "hasWatermark": false,
      "beforeAfterRole": "none",
      "recommendedSlot": "service",
      "heroScore": 7,
      "qualityReason": "Toma exterior contrapicada de torre residencial mostrando trabajos de pintura y mantenimiento.",
      "usableAs": [
        "service",
        "project"
      ],
      "categorySlug": "construccion-supervision",
      "categoryLabel": "Pintura y Mantenimiento",
      "subject": "Vista exterior hacia arriba de la fachada blanca de una torre residencial.",
      "projectHint": "Torre IWA"
    },
    {
      "filename": "post_14.jpg",
      "url": "/clients/jmlarquicasa/raw/post_14.jpg",
      "source": "instagram",
      "width": 1440,
      "height": 1080,
      "orientation": "landscape",
      "postCode": "B2XnkNinsWr",
      "slideIndex": 0,
      "caption": "Piscina Torre IWA @jmlarquicasa a Dios las Gracias !!! #remodelacion #piscina #arquitectura #diseño # área social #torre #terraza",
      "location": "",
      "realProjectName": "Torre IWA",
      "aestheticTier": "campaign",
      "extractedFactsFromGraphic": "",
      "isQuoteOrTextGraphic": false,
      "hasBrandTypography": false,
      "isConstructionOrRough": false,
      "isEventOrOffTopic": false,
      "isRawIntraoralOrSurgical": false,
      "isCollage": false,
      "hasWatermark": false,
      "beforeAfterRole": "none",
      "recommendedSlot": "hero",
      "heroScore": 9,
      "qualityReason": "Fotografía nocturna de área social con piscina e iluminación ambiental bajo un hermoso cielo al atardecer.",
      "usableAs": [
        "hero",
        "service",
        "project"
      ],
      "categorySlug": "arquitectura-residencial",
      "categoryLabel": "Área Social y Piscina",
      "subject": "Piscina iluminada en terraza o área social durante el atardecer.",
      "projectHint": "Torre IWA"
    },
    {
      "filename": "post_15.jpg",
      "url": "/clients/jmlarquicasa/raw/post_15.jpg",
      "source": "instagram",
      "width": 1080,
      "height": 1079,
      "orientation": "square",
      "postCode": "BvuyTqIho1j",
      "slideIndex": 0,
      "caption": "@jmlarquicasa Instalación de Jacuzzi con deck en madera sintética para Pent- House #jacuzzi#design#maderasintetica#gloria a Dios",
      "location": "",
      "realProjectName": "",
      "aestheticTier": "catalog",
      "extractedFactsFromGraphic": "",
      "isQuoteOrTextGraphic": false,
      "hasBrandTypography": false,
      "isConstructionOrRough": false,
      "isEventOrOffTopic": false,
      "isRawIntraoralOrSurgical": false,
      "isCollage": false,
      "hasWatermark": false,
      "beforeAfterRole": "none",
      "recommendedSlot": "service",
      "heroScore": 8,
      "qualityReason": "Instalación de jacuzzi con deck de madera sintética en la azotea de un Pent-House con vistas a la ciudad.",
      "usableAs": [
        "service",
        "project"
      ],
      "categorySlug": "arquitectura-residencial",
      "categoryLabel": "Jacuzzi y Deck",
      "subject": "Jacuzzi circular rodeado por un deck y escalones de madera sintética en un pent-house.",
      "projectHint": ""
    },
    {
      "filename": "post_16.jpg",
      "url": "/clients/jmlarquicasa/raw/post_16.jpg",
      "source": "instagram",
      "width": 1080,
      "height": 810,
      "orientation": "landscape",
      "postCode": "Bu_es0nhYkl",
      "slideIndex": 1,
      "caption": "Techo aligerado para terraza de PH. Diseño y Construcción por JML ARQUICASA. Obra Finalizada. A Dios la gloria🙌🏻",
      "location": "Torre Analia",
      "realProjectName": "Torre Analia",
      "aestheticTier": "campaign",
      "extractedFactsFromGraphic": "",
      "isQuoteOrTextGraphic": false,
      "hasBrandTypography": false,
      "isConstructionOrRough": false,
      "isEventOrOffTopic": false,
      "isRawIntraoralOrSurgical": false,
      "isCollage": false,
      "hasWatermark": false,
      "beforeAfterRole": "none",
      "recommendedSlot": "hero",
      "heroScore": 9,
      "qualityReason": "Terraza terminada de Penthouse con revestimiento de listones de madera en pared y mobiliario exterior.",
      "usableAs": [
        "hero",
        "service",
        "project"
      ],
      "categorySlug": "diseno-interiores",
      "categoryLabel": "Terrazas y Techos",
      "subject": "Terraza techada con pared revestida en listones de madera y juego de comedor exterior.",
      "projectHint": "Torre Analia"
    },
    {
      "filename": "post_17.jpg",
      "url": "/clients/jmlarquicasa/raw/post_17.jpg",
      "source": "instagram",
      "width": 1080,
      "height": 810,
      "orientation": "landscape",
      "postCode": "Bu_es0nhYkl",
      "slideIndex": 2,
      "caption": "Techo aligerado para terraza de PH. Diseño y Construcción por JML ARQUICASA. Obra Finalizada. A Dios la gloria🙌🏻",
      "location": "Torre Analia",
      "realProjectName": "Torre Analia",
      "aestheticTier": "campaign",
      "extractedFactsFromGraphic": "",
      "isQuoteOrTextGraphic": false,
      "hasBrandTypography": false,
      "isConstructionOrRough": false,
      "isEventOrOffTopic": false,
      "isRawIntraoralOrSurgical": false,
      "isCollage": false,
      "hasWatermark": false,
      "beforeAfterRole": "none",
      "recommendedSlot": "hero",
      "heroScore": 9,
      "qualityReason": "Fotografía exterior limpia y terminada de una terraza al aire libre, con excelente iluminación natural y perspectiva.",
      "usableAs": [
        "hero",
        "service",
        "project"
      ],
      "categorySlug": "arquitectura-residencial",
      "categoryLabel": "Arquitectura Residencial",
      "subject": "Vista general de un techo aligerado y terraza terminada en un penthouse.",
      "projectHint": "Torre Analia"
    },
    {
      "filename": "post_18.jpg",
      "url": "/clients/jmlarquicasa/raw/post_18.jpg",
      "source": "instagram",
      "width": 1080,
      "height": 1080,
      "orientation": "square",
      "postCode": "BteolRSBQjX",
      "slideIndex": 0,
      "caption": "👌🏻#Exterior#arquitecturaydiseño #arte#decoracion#mural#detalle#detail#design#architecture#nature#style#contemporary@jmlarquicasa#gloriaaDios🙌🏻",
      "location": "",
      "realProjectName": "",
      "aestheticTier": "catalog",
      "extractedFactsFromGraphic": "",
      "isQuoteOrTextGraphic": false,
      "hasBrandTypography": false,
      "isConstructionOrRough": false,
      "isEventOrOffTopic": false,
      "isRawIntraoralOrSurgical": false,
      "isCollage": false,
      "hasWatermark": false,
      "beforeAfterRole": "none",
      "recommendedSlot": "space",
      "heroScore": 8,
      "qualityReason": "Detalle decorativo de mural en pared con iluminación cálida que resalta el diseño de interiores.",
      "usableAs": [
        "service",
        "project"
      ],
      "categorySlug": "diseno-interiores",
      "categoryLabel": "Diseño de Interiores",
      "subject": "Mural decorativo en forma de árbol montado sobre una pared gris con iluminación puntual.",
      "projectHint": ""
    },
    {
      "filename": "post_19.jpg",
      "url": "/clients/jmlarquicasa/raw/post_19.jpg",
      "source": "instagram",
      "width": 1080,
      "height": 809,
      "orientation": "landscape",
      "postCode": "BkoHE6GHQUz",
      "slideIndex": 0,
      "caption": "@jmlarquicasa #arquitecturayconstrucción",
      "location": "",
      "realProjectName": "",
      "aestheticTier": "off_topic",
      "extractedFactsFromGraphic": "",
      "isQuoteOrTextGraphic": true,
      "hasBrandTypography": true,
      "isConstructionOrRough": false,
      "isEventOrOffTopic": false,
      "isRawIntraoralOrSurgical": false,
      "isCollage": false,
      "hasWatermark": false,
      "beforeAfterRole": "none",
      "recommendedSlot": "discard",
      "heroScore": 1,
      "qualityReason": "Fotografía frontal del logotipo de la marca en la parrilla de un vehículo utilitario, sin relevancia arquitectónica directa.",
      "usableAs": [
        "discard"
      ],
      "categorySlug": "grafico-texto",
      "categoryLabel": "Gráfico con Texto",
      "subject": "Primer plano del frente de una camioneta blanca con el logo de la empresa.",
      "projectHint": ""
    },
    {
      "filename": "post_20.jpg",
      "url": "/clients/jmlarquicasa/raw/post_20.jpg",
      "source": "instagram",
      "width": 1080,
      "height": 607,
      "orientation": "landscape",
      "postCode": "BeItPPpAIMN",
      "slideIndex": 0,
      "caption": "#omistore#tienda#diseñointerior #jmlaquicasa#arquitecturayconstrucción #josuemallen#GloriaaDios#",
      "location": "",
      "realProjectName": "Omi Store",
      "aestheticTier": "catalog",
      "extractedFactsFromGraphic": "",
      "isQuoteOrTextGraphic": false,
      "hasBrandTypography": false,
      "isConstructionOrRough": false,
      "isEventOrOffTopic": false,
      "isRawIntraoralOrSurgical": false,
      "isCollage": false,
      "hasWatermark": false,
      "beforeAfterRole": "none",
      "recommendedSlot": "space",
      "heroScore": 8,
      "qualityReason": "Render de alta calidad que muestra el diseño interior completo de una tienda comercial.",
      "usableAs": [
        "service",
        "project"
      ],
      "categorySlug": "comercial-corporativo",
      "categoryLabel": "Comercial y Corporativo",
      "subject": "Render interior de Omi Store con recepción, exhibidores y mobiliario moderno.",
      "projectHint": "Omi Store"
    },
    {
      "filename": "post_21.jpg",
      "url": "/clients/jmlarquicasa/raw/post_21.jpg",
      "source": "instagram",
      "width": 1080,
      "height": 607,
      "orientation": "landscape",
      "postCode": "BdqVUKeg--l",
      "slideIndex": 0,
      "caption": "Nos alegramos con ustedes IBC y damos la Gloria a Dios por permitirnos ser parte de su obra !!! 1er culto en Auditorio IBC.",
      "location": "",
      "realProjectName": "Auditorio IBC",
      "aestheticTier": "catalog",
      "extractedFactsFromGraphic": "",
      "isQuoteOrTextGraphic": false,
      "hasBrandTypography": false,
      "isConstructionOrRough": false,
      "isEventOrOffTopic": false,
      "isRawIntraoralOrSurgical": false,
      "isCollage": false,
      "hasWatermark": false,
      "beforeAfterRole": "none",
      "recommendedSlot": "space",
      "heroScore": 8,
      "qualityReason": "Fotografía amplia del auditorio terminado durante un evento, mostrando la capacidad y el diseño interior institucional.",
      "usableAs": [
        "service",
        "project"
      ],
      "categorySlug": "comercial-corporativo",
      "categoryLabel": "Comercial y Corporativo",
      "subject": "Vista general de la congregación en el auditorio terminado durante su primer culto.",
      "projectHint": "Auditorio IBC"
    },
    {
      "filename": "post_22.jpg",
      "url": "/clients/jmlarquicasa/raw/post_22.jpg",
      "source": "instagram",
      "width": 1080,
      "height": 1080,
      "orientation": "square",
      "postCode": "BbqO8zUgOZs",
      "slideIndex": 0,
      "caption": "Escenario#disenointerior #pantalla#proyeccion#decoracion#templo#auditorio#arquitectura #jmlarquicasa #josuemallen#alejandroalfonso#omarramirez#ibc#cbc#GloriaaDios",
      "location": "",
      "realProjectName": "Auditorio IBC",
      "aestheticTier": "catalog",
      "extractedFactsFromGraphic": "",
      "isQuoteOrTextGraphic": false,
      "hasBrandTypography": false,
      "isConstructionOrRough": false,
      "isEventOrOffTopic": false,
      "isRawIntraoralOrSurgical": false,
      "isCollage": false,
      "hasWatermark": false,
      "beforeAfterRole": "none",
      "recommendedSlot": "space",
      "heroScore": 8,
      "qualityReason": "Detalle constructivo y de diseño interior de la pared y pantalla de proyección de un auditorio.",
      "usableAs": [
        "service",
        "project"
      ],
      "categorySlug": "comercial-corporativo",
      "categoryLabel": "Comercial y Corporativo",
      "subject": "Primer plano del revestimiento de pared en madera con textura geométrica y pantalla central.",
      "projectHint": "Auditorio IBC"
    },
    {
      "filename": "post_24.jpg",
      "url": "/clients/jmlarquicasa/raw/post_24.jpg",
      "source": "instagram",
      "width": 1320,
      "height": 1760,
      "orientation": "portrait",
      "postCode": "DbzJ1XulbxJ",
      "slideIndex": 2,
      "caption": "@jmlarquicasa 800-389-0799 “Todo lo puedo en Cristo que me fortalece” Fil.4:13\n🙌🏻Agradecido a Dios🙌🏻",
      "location": "Sucursal Lincoln",
      "realProjectName": "Consultorios Amerident",
      "aestheticTier": "campaign",
      "extractedFactsFromGraphic": "",
      "isQuoteOrTextGraphic": false,
      "hasBrandTypography": false,
      "isConstructionOrRough": false,
      "isEventOrOffTopic": false,
      "isRawIntraoralOrSurgical": false,
      "isCollage": false,
      "hasWatermark": false,
      "beforeAfterRole": "none",
      "recommendedSlot": "hero",
      "heroScore": 9,
      "qualityReason": "Fotografía interior de un pasillo corporativo con iluminación LED integrada, excelente profundidad y acabados de lujo.",
      "usableAs": [
        "hero",
        "service",
        "project"
      ],
      "categorySlug": "comercial-corporativo",
      "categoryLabel": "Comercial y Corporativo",
      "subject": "Pasillo de consultorios con paredes revestidas en madera, iluminación lineal y piso de mármol blanco.",
      "projectHint": "Consultorios Amerident"
    },
    {
      "filename": "post_25.jpg",
      "url": "/clients/jmlarquicasa/raw/post_25.jpg",
      "source": "instagram",
      "width": 1315,
      "height": 747,
      "orientation": "landscape",
      "postCode": "DPo27w_AWtI",
      "slideIndex": 1,
      "caption": "Nuevo concepto de atención al cliente - nuevo diseño interior - sucursal Lincoln - Consultorios Amerident. Por: JML ARQUICASA. Arquitectura y Construcción.",
      "location": "Sucursal Lincoln",
      "realProjectName": "Consultorios Amerident",
      "aestheticTier": "catalog",
      "extractedFactsFromGraphic": "",
      "isQuoteOrTextGraphic": false,
      "hasBrandTypography": false,
      "isConstructionOrRough": false,
      "isEventOrOffTopic": false,
      "isRawIntraoralOrSurgical": false,
      "isCollage": false,
      "hasWatermark": false,
      "beforeAfterRole": "none",
      "recommendedSlot": "space",
      "heroScore": 8,
      "qualityReason": "Render arquitectónico de la sala de espera y área de recepción de una clínica dental con diseño moderno.",
      "usableAs": [
        "service",
        "project"
      ],
      "categorySlug": "comercial-corporativo",
      "categoryLabel": "Comercial y Corporativo",
      "subject": "Render interior de la sucursal con estaciones de atención y mobiliario moderno.",
      "projectHint": "Consultorios Amerident"
    },
    {
      "filename": "post_26.jpg",
      "url": "/clients/jmlarquicasa/raw/post_26.jpg",
      "source": "instagram",
      "width": 1440,
      "height": 1920,
      "orientation": "portrait",
      "postCode": "DN6Ba7bEcDJ",
      "slideIndex": 1,
      "caption": "Salón Multiusos Villa Mella - Proyecto Villa Esperanza - JML ARQUICASA - Arquitectura y Construcción. Cel 809-389-0799",
      "location": "Villa Mella",
      "realProjectName": "Salón Multiusos Villa Mella - Proyecto Villa Esperanza",
      "aestheticTier": "clinical_or_raw",
      "extractedFactsFromGraphic": "",
      "isQuoteOrTextGraphic": false,
      "hasBrandTypography": false,
      "isConstructionOrRough": true,
      "isEventOrOffTopic": false,
      "isRawIntraoralOrSurgical": true,
      "isCollage": false,
      "hasWatermark": false,
      "beforeAfterRole": "none",
      "recommendedSlot": "result",
      "heroScore": 5,
      "qualityReason": "Muestra una etapa de construcción (obra gris) con estructura metálica y techado, útil para documentar procesos pero no para una imagen de portada comercial.",
      "usableAs": [
        "result"
      ],
      "categorySlug": "construccion-supervision",
      "categoryLabel": "Construcción y Supervisión",
      "subject": "Vista interior hacia el techo de una estructura metálica en proceso de construcción.",
      "projectHint": "Salón Multiusos Villa Mella - Proyecto Villa Esperanza"
    },
    {
      "filename": "post_27.jpg",
      "url": "/clients/jmlarquicasa/raw/post_27.jpg",
      "source": "instagram",
      "width": 960,
      "height": 1280,
      "orientation": "portrait",
      "postCode": "DLtCXjCvoCi",
      "slideIndex": 0,
      "caption": "Avanzando 🙌🏻 Dios es bueno! JML ARQUICASA, Arquitectura y Construcción.",
      "location": "",
      "realProjectName": "",
      "aestheticTier": "clinical_or_raw",
      "extractedFactsFromGraphic": "",
      "isQuoteOrTextGraphic": false,
      "hasBrandTypography": false,
      "isConstructionOrRough": true,
      "isEventOrOffTopic": false,
      "isRawIntraoralOrSurgical": true,
      "isCollage": false,
      "hasWatermark": false,
      "beforeAfterRole": "none",
      "recommendedSlot": "result",
      "heroScore": 4,
      "qualityReason": "Es una foto de registro de obra con maquinaria pesada (camión hormigonera), adecuada para mostrar el proceso de construcción pero no para fines estéticos de catálogo.",
      "usableAs": [
        "result"
      ],
      "categorySlug": "construccion-supervision",
      "categoryLabel": "Construcción y Supervisión",
      "subject": "Camión hormigonera y bomba de concreto trabajando en una obra en construcción.",
      "projectHint": ""
    },
    {
      "filename": "post_28.jpg",
      "url": "/clients/jmlarquicasa/raw/post_28.jpg",
      "source": "instagram",
      "width": 1320,
      "height": 1459,
      "orientation": "square",
      "postCode": "DJalh-bOVHu",
      "slideIndex": 1,
      "caption": "Centro Educativo Comunitario en Santo Domingo Norte por JML ARQUICASA SRL. Arquitectura y Construcción. Arq. Josué Mallén Lizardo. A Dios la Gloria!",
      "location": "Santo Domingo Norte",
      "realProjectName": "Centro Educativo Comunitario",
      "aestheticTier": "campaign",
      "extractedFactsFromGraphic": "",
      "isQuoteOrTextGraphic": false,
      "hasBrandTypography": false,
      "isConstructionOrRough": false,
      "isEventOrOffTopic": false,
      "isRawIntraoralOrSurgical": false,
      "isCollage": false,
      "hasWatermark": false,
      "beforeAfterRole": "none",
      "recommendedSlot": "hero",
      "heroScore": 9,
      "qualityReason": "Render arquitectónico de alta calidad que muestra el diseño final del proyecto, ideal para representar la capacidad de diseño de la firma.",
      "usableAs": [
        "hero",
        "service",
        "project"
      ],
      "categorySlug": "arquitectura-institucional",
      "categoryLabel": "Arquitectura Institucional",
      "subject": "Render exterior de un centro educativo comunitario con diseño moderno y áreas verdes.",
      "projectHint": "Centro Educativo Comunitario"
    }
  ],
  "websiteUrl": "",
  "beforeAfterPairs": [],
  "visualAssets": {
    "logoPath": "raw/logo_real.jpg",
    "originalLogoFilename": "logo_real.jpg",
    "cleanLogoFilename": "",
    "width": 720,
    "height": 720,
    "dominantBgHex": "#000000",
    "hasTransparentCutout": false,
    "isLowRes": false,
    "logoPresentation": {
      "filename": "logo_real.jpg",
      "hasTransparentAlpha": false,
      "dominantBgHex": "#000000",
      "bgIsDark": true,
      "aspectRatio": 1,
      "recommendedFrame": "circle-avatar",
      "presentationHint": "Logo oficial cuadrado (`./media/logo_real.jpg`) con su fondo original #000000 (oscuro). Muéstralo SIEMPRE intacto dentro de un emblema limpio de 40–44px (`border-radius: 9999px` o `10px`, `object-fit: cover`, `overflow: hidden`, borde hairline sutil `1px solid var(--border-hairline)`) junto al nombre comercial de la marca. PROHIBIDO aplicar `mix-blend-mode`, filtros invertidos o intentar borrar su fondo."
    },
    "aiGeneratedCount": 0
  },
  "blueprint": {
    "architectureMode": "multi-page",
    "architectureReason": "Se detectaron 4 líneas de servicio reales con evidencia visual propia (Arquitectura y Construcción, Diseño de Interiores, Plafones e Iluminación, Comercial y Corporativo). Se crea una página principal editorial más 4 subpáginas dedicadas por servicio.",
    "heroMode": "photo-editorial",
    "heroCandidates": [
      {
        "filename": "post_24.jpg",
        "url": "/clients/jmlarquicasa/raw/post_24.jpg",
        "heroScore": 9,
        "width": 1320,
        "height": 1760,
        "subject": "Pasillo de consultorios con paredes revestidas en madera, iluminación lineal y piso de mármol blanco.",
        "qualityReason": "Fotografía interior de un pasillo corporativo con iluminación LED integrada, excelente profundidad y acabados de lujo.",
        "categoryLabel": "Comercial y Corporativo"
      },
      {
        "filename": "post_28.jpg",
        "url": "/clients/jmlarquicasa/raw/post_28.jpg",
        "heroScore": 9,
        "width": 1320,
        "height": 1459,
        "subject": "Render exterior de un centro educativo comunitario con diseño moderno y áreas verdes.",
        "qualityReason": "Render arquitectónico de alta calidad que muestra el diseño final del proyecto, ideal para representar la capacidad de diseño de la firma.",
        "categoryLabel": "Arquitectura Institucional"
      },
      {
        "filename": "post_6.jpg",
        "url": "/clients/jmlarquicasa/raw/post_6.jpg",
        "heroScore": 9,
        "width": 1440,
        "height": 1086,
        "subject": "Sala de estar moderna decorada con un sofá seccional naranja y un panel de arte en madera en la pared principal.",
        "qualityReason": "Excelente fotografía de interior residencial terminado con sofás naranjas, iluminación cálida y un mural artístico de madera en la pared.",
        "categoryLabel": "Diseño de Interiores"
      },
      {
        "filename": "post_12.jpg",
        "url": "/clients/jmlarquicasa/raw/post_12.jpg",
        "heroScore": 9,
        "width": 1440,
        "height": 1080,
        "subject": "Diseño moderno de plafones en yeso con iluminación integrada en techo de sala.",
        "qualityReason": "Fotografía impecable de plafones de yeso (sheetrock) con iluminación indirecta y acabados profesionales.",
        "categoryLabel": "Plafones e Iluminación"
      },
      {
        "filename": "post_14.jpg",
        "url": "/clients/jmlarquicasa/raw/post_14.jpg",
        "heroScore": 9,
        "width": 1440,
        "height": 1080,
        "subject": "Piscina iluminada en terraza o área social durante el atardecer.",
        "qualityReason": "Fotografía nocturna de área social con piscina e iluminación ambiental bajo un hermoso cielo al atardecer.",
        "categoryLabel": "Área Social y Piscina"
      },
      {
        "filename": "post_9.jpg",
        "url": "/clients/jmlarquicasa/raw/post_9.jpg",
        "heroScore": 9,
        "width": 1241,
        "height": 1241,
        "subject": "Pared decorada con paneles de madera y espejos en un pasillo interior residencial.",
        "qualityReason": "Excelente toma de interiorismo mostrando trabajo de madera en pared con gran nitidez e iluminación.",
        "categoryLabel": "Diseño de Interiores"
      }
    ],
    "discardedPhotosCount": 3,
    "discardedPhotos": [
      {
        "filename": "post_2.jpg",
        "url": "/clients/jmlarquicasa/raw/post_2.jpg",
        "reason": "Es una pieza gráfica promocional tipo flyer con texto y un collage antes/después, no apta como fotografía de proyecto principal."
      },
      {
        "filename": "post_8.jpg",
        "url": "/clients/jmlarquicasa/raw/post_8.jpg",
        "reason": "Es una pieza gráfica corporativa con texto sobrepuesto sobre planos técnicos, excelente para extraer servicios pero no apta como foto principal."
      },
      {
        "filename": "post_19.jpg",
        "url": "/clients/jmlarquicasa/raw/post_19.jpg",
        "reason": "Fotografía frontal del logotipo de la marca en la parrilla de un vehículo utilitario, sin relevancia arquitectónica directa."
      }
    ],
    "activeSections": [
      {
        "id": "hero",
        "title": "Portada Editorial (Hero)",
        "included": true,
        "why": "Usa las mejores fotografías terminadas de la marca (Top Hero: post_24.jpg, puntaje 9/10, 1320x1760px)."
      },
      {
        "id": "services",
        "title": "Índice de Servicios Reales (4)",
        "included": true,
        "why": "4 categorías deducidas directamente de su biografía, highlights y portafolio fotográfico."
      },
      {
        "id": "about",
        "title": "Manifiesto y Perfil del Estudio",
        "included": true,
        "why": "Incluye narrativa real del estudio y 2 datos verificados de su perfil."
      },
      {
        "id": "projects",
        "title": "Obras y Proyectos Reales (2)",
        "included": true,
        "why": "Agrupa 2 obras reales extraídas de sus publicaciones e historias con sus fotografías exactas."
      },
      {
        "id": "process",
        "title": "Metodología de Trabajo",
        "included": true,
        "why": "Explica los pasos reales de trabajo desde el levantamiento hasta la entrega."
      },
      {
        "id": "faq",
        "title": "Preguntas Frecuentes",
        "included": true,
        "why": "Resuelve dudas operativas reales antes de pasar a WhatsApp."
      },
      {
        "id": "contact",
        "title": "Contacto Directo & Pie Editorial",
        "included": true,
        "why": "Conversión directa al WhatsApp real verificado (809-389-0799)."
      }
    ],
    "omittedSections": [
      {
        "id": "testimonials",
        "title": "Testimonios de Clientes",
        "included": false,
        "why": "Omitido automáticamente: no se inventan reseñas falsas cuando no existen testimonios públicos verificables."
      }
    ]
  }
};
const MEDIA = {
  "logo": "./media/logo_real.jpg",
  "heroPanorama": "./media/post_6.jpg",
  "heroInterior": "./media/post_28.jpg",
  "featuredMain": "./media/post_9.jpg",
  "darkBackdrop": "./media/post_24.jpg",
  "livingWide": "./media/post_6.jpg",
  "readingCorner": "./media/post_14.jpg",
  "bedroomWide": "./media/post_28.jpg",
  "dressingArea": "./media/post_12.jpg",
  "bathroomDetail": "./media/post_16.jpg",
  "kitchenDetail": "./media/post_17.jpg",
  "extra1": "./media/post_11.jpg",
  "studioPhoto": "./media/post_9.jpg",
  "heroSlides": [
    "./media/post_9.jpg",
    "./media/post_12.jpg",
    "./media/post_14.jpg",
    "./media/post_16.jpg"
  ],
  "architects": [
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80&fm=webp",
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80&fm=webp",
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80&fm=webp"
  ],
  "cutouts": [
    "./media/post_6.jpg",
    "./media/post_28.jpg",
    "./media/post_9.jpg",
    "./media/post_24.jpg",
    "./media/post_14.jpg",
    "./media/post_12.jpg",
    "./media/post_16.jpg",
    "./media/post_17.jpg"
  ]
};
const DEFAULT_TEMPLATE = "arch-collison";

/* ============================================================================
   COMPONENTE GLOBAL: NAVEGACIÓN MULTI-PÁGINA CON DROPDOWN DE SERVICIOS REALES
   ============================================================================ */
function ErgoNav({ services, onSelectService, onBackHome, waUrl }) {
  return (
    <nav className="ergo-nav">
      <div className="ergo-nav-container">
        <div className="ergo-nav-left">
          <button
            type="button"
            onClick={onBackHome}
            className="ergo-nav-link"
            style={{ display: 'flex', alignItems: 'center', gap: 12, fontWeight: 600, fontSize: '1.15rem', letterSpacing: '-0.02em' }}
          >
            {MEDIA.logo ? (
              <img src={MEDIA.logo} alt={DATA.businessName} style={{ width: 32, height: 32, borderRadius: '50%', objectFit: 'cover' }} />
            ) : null}
            <span>{DATA.businessName}</span>
          </button>
        </div>

        <div className="ergo-nav-center">
          <div className="ergo-has-dropdown">
            <button
              type="button"
              onClick={() => {
                onBackHome();
                setTimeout(() => document.getElementById('servicios')?.scrollIntoView({ behavior: 'smooth' }), 60);
              }}
              className="ergo-nav-link"
            >
              Servicios ▾
            </button>
            <div className="ergo-dropdown">
              {(services || []).map((srv, idx) => (
                <button
                  key={srv.slug || idx}
                  type="button"
                  className="ergo-dropdown-item"
                  onClick={() => onSelectService(srv.slug)}
                >
                  {srv.title}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            className="ergo-nav-link"
            onClick={() => {
              onBackHome();
              setTimeout(() => document.getElementById('proyectos')?.scrollIntoView({ behavior: 'smooth' }), 60);
            }}
          >
            Proyectos
          </button>

          <button
            type="button"
            className="ergo-nav-link"
            onClick={() => {
              onBackHome();
              setTimeout(() => document.getElementById('nosotros')?.scrollIntoView({ behavior: 'smooth' }), 60);
            }}
          >
            Nosotros
          </button>
        </div>

        <div className="ergo-nav-right">
          <a href={waUrl} target="_blank" rel="noopener noreferrer" className="ergo-nav-link">
            Contacto
          </a>
        </div>
      </div>
    </nav>
  );
}

/* ============================================================================
   COMPONENTE GLOBAL: FOOTER EDITORIAL
   ============================================================================ */
function ErgoFooter({ services, onSelectService, onBackHome, waUrl }) {
  return (
    <footer id="contacto" style={{ padding: '7rem 0 3rem', background: 'var(--ergo-text)', color: 'var(--ergo-bg)', marginTop: 'auto' }}>
      <div className="ergo-container">
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 2fr', gap: '4rem', marginBottom: '5rem', flexWrap: 'wrap' }}>
          <div>
            <div style={{ fontSize: '2rem', fontWeight: 600, letterSpacing: '-0.03em', marginBottom: '0.75rem' }}>
              {DATA.businessName}
            </div>
            <p style={{ color: 'rgba(245, 241, 232, 0.65)', maxWidth: 320, fontSize: '0.95rem' }}>
              {DATA.tagline}
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2.5rem' }}>
            <div>
              <h4 style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: 'rgba(245, 241, 232, 0.45)', marginBottom: '1.5rem' }}>
                Contacto
              </h4>
              <div style={{ color: 'rgba(245, 241, 232, 0.85)', marginBottom: '0.75rem', lineHeight: 1.6 }}>
                {DATA.contact?.address || 'Santo Domingo, D.N.'}
              </div>
              {DATA.contact?.phoneDisplay && (
                <a href={waUrl} target="_blank" rel="noopener noreferrer" style={{ display: 'block', color: 'rgba(245, 241, 232, 0.85)', marginBottom: '0.5rem' }}>
                  {DATA.contact.phoneDisplay}
                </a>
              )}
              <div style={{ color: 'rgba(245, 241, 232, 0.6)', fontSize: '0.9rem', marginTop: '0.5rem' }}>
                {DATA.contact?.hours}
              </div>
            </div>

            <div>
              <h4 style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: 'rgba(245, 241, 232, 0.45)', marginBottom: '1.5rem' }}>
                Servicios
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {(services || []).map((s, i) => (
                  <button
                    key={s.slug || i}
                    type="button"
                    onClick={() => onSelectService(s.slug)}
                    style={{ background: 'none', border: 'none', color: 'rgba(245, 241, 232, 0.82)', textAlign: 'left', cursor: 'pointer', fontSize: '0.98rem' }}
                  >
                    {s.title}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h4 style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: 'rgba(245, 241, 232, 0.45)', marginBottom: '1.5rem' }}>
                Social
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <a href={DATA.contact?.instagramUrl || ('https://www.instagram.com/' + DATA.handle + '/')} target="_blank" rel="noopener noreferrer" style={{ color: 'rgba(245, 241, 232, 0.85)' }}>
                  Instagram (@{DATA.handle})
                </a>
                {DATA.contact?.whatsappNumber && (
                  <a href={waUrl} target="_blank" rel="noopener noreferrer" style={{ color: 'rgba(245, 241, 232, 0.85)' }}>
                    WhatsApp Directo
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '1.5rem', borderTop: '1px solid rgba(245, 241, 232, 0.1)', fontSize: '0.88rem', color: 'rgba(245, 241, 232, 0.5)', flexWrap: 'wrap', gap: '1rem' }}>
          <p>© {new Date().getFullYear()} {DATA.businessName}. Todos los derechos reservados.</p>
          <p>{DATA.legalOrFullTitle || DATA.tagline}</p>
        </div>
      </div>
    </footer>
  );
}

/* ============================================================================
   SUBPÁGINA DEDICADA POR SERVICIO (Fiel a closets.html / cocinas.html / bodegas.html)
   ============================================================================ */
function ServiceDetailPage({ service, allServices, onSelectService, onBackHome, waUrl }) {
  const photos = (service.photos && service.photos.length > 0) ? service.photos : [MEDIA.heroPanorama];
  const heroPhoto = photos[0];
  const detailPhoto = photos[1] || photos[0];
  const features = (Array.isArray(service.features) && service.features.length > 0)
    ? service.features
    : [
        { title: 'Diseño 100% a Medida', desc: service.deliverable || 'Cada módulo se diseña y fabrica según las dimensiones exactas de tu espacio y tu rutina.' },
        { title: 'Herrajes & Materiales Nobles', desc: 'Selección de acabados de alta durabilidad, iluminación LED cálida e integración milimétrica.' },
        { title: 'Instalación Especializada', desc: service.duration || 'Montaje limpio, puntual y garantizado por nuestro equipo técnico en Santo Domingo.' }
      ];
  const related = (allServices || []).filter(s => s.slug !== service.slug).slice(0, 2);

  return (
    <div className="ergo-page">
      <ErgoNav services={allServices} onSelectService={onSelectService} onBackHome={onBackHome} waUrl={waUrl} />

      {/* 1. HERO SPLIT DEL SERVICIO */}
      <header className="ergo-container">
        <div className="ergo-service-hero-split">
          <div className="reveal fade-up active">
            <button
              type="button"
              onClick={onBackHome}
              style={{ background: 'none', border: 'none', borderBottom: '1px solid currentColor', paddingBottom: 4, marginBottom: '2.5rem', cursor: 'pointer', fontSize: '0.95rem', fontWeight: 500, display: 'inline-flex', alignItems: 'center', gap: 8 }}
            >
              ← Volver al inicio
            </button>
            <p className="ergo-section-label">{service.kicker || service.title}</p>
            <h1 style={{ fontSize: 'clamp(2.8rem, 5vw, 4.8rem)', lineHeight: 1.02, marginBottom: '1.8rem', textTransform: 'uppercase', fontWeight: 600 }}>
              {service.heroTitlePart1 || service.title} <br />
              <span className="ergo-serif-italic">{service.heroTitleItalic || 'a medida'}</span>
            </h1>
            <p style={{ fontSize: '1.2rem', color: 'var(--ergo-secondary)', marginBottom: '2.5rem', lineHeight: 1.65 }}>
              {service.description}
            </p>
            <a href={waUrl} target="_blank" rel="noopener noreferrer" className="ergo-btn-primary">
              Agendar consulta
              <span className="ergo-btn-icon">
                <ArrowRight size={18} />
              </span>
            </a>
          </div>

          <div className="reveal fade-in delay-200 active" style={{ width: '100%', aspectRatio: '4 / 5', overflow: 'hidden' }}>
            <img src={heroPhoto} alt={service.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
        </div>
      </header>

      {/* 2. EL DESAFÍO / SOLUCIÓN */}
      <section className="ergo-service-detail-section">
        <div className="ergo-container">
          <div className="ergo-detail-grid">
            <div className="reveal fade-in" style={{ aspectRatio: '4 / 3', overflow: 'hidden' }}>
              <img src={detailPhoto} alt={service.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <div className="reveal fade-up delay-100">
              <p className="ergo-section-label">el desafío</p>
              <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.8rem)', marginBottom: '1.5rem', lineHeight: 1.12 }}>
                {service.challengeTitle || 'Más allá del'}{' '}
                <span className="ergo-serif-italic">{service.challengeItalic || 'estándar'}</span>
              </h2>
              <p style={{ fontSize: '1.12rem', color: 'var(--ergo-secondary)', marginBottom: '1.5rem', lineHeight: 1.75 }}>
                {service.challengeParagraph1 || service.patientQuote || 'Un espacio genérico te obliga a adaptarte a él, generando desorden visual y pérdida de funcionalidad en tu día a día.'}
              </p>
              <p style={{ fontSize: '1.12rem', color: 'var(--ergo-secondary)', lineHeight: 1.75 }}>
                {service.challengeParagraph2 || service.description}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FUNCIONALIDAD PREMIUM (BENTO GRID NUMERADO 01, 02, 03) */}
      <section className="ergo-bento-features">
        <div className="ergo-container">
          <div className="reveal fade-up" style={{ marginBottom: '3.5rem' }}>
            <p className="ergo-section-label" style={{ color: 'rgba(245, 241, 232, 0.6)' }}>características</p>
            <h2 className="ergo-section-title" style={{ color: 'var(--ergo-bg)', marginBottom: 0 }}>
              FUNCIONALIDAD <span className="ergo-serif-italic">premium</span>
            </h2>
          </div>

          <div className="ergo-bento-grid">
            {features.slice(0, 3).map((feat, idx) => (
              <div key={idx} className="ergo-bento-card reveal fade-up">
                <div style={{ fontSize: '0.88rem', color: 'rgba(245, 241, 232, 0.48)', marginBottom: '1.5rem', letterSpacing: '0.1em' }}>
                  0{idx + 1}
                </div>
                <h3 style={{ fontSize: '1.65rem', fontWeight: 400, marginBottom: '1rem', color: 'var(--ergo-bg)' }}>
                  {feat.title}
                </h3>
                <p style={{ color: 'rgba(245, 241, 232, 0.78)', lineHeight: 1.7, fontSize: '1.05rem' }}>
                  {feat.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. GALERÍA ESPECÍFICA DE ESTE SERVICIO */}
      <section style={{ padding: '8rem 0' }}>
        <div className="ergo-container">
          <div className="reveal fade-up" style={{ marginBottom: '3.5rem' }}>
            <p className="ergo-section-label">inspiración real</p>
            <h2 className="ergo-section-title" style={{ marginBottom: 0 }}>
              NUESTROS <span className="ergo-serif-italic">resultados</span>
            </h2>
          </div>

          <div className="ergo-gallery-grid" style={{ gridTemplateColumns: photos.length === 1 ? '1fr' : 'repeat(2, 1fr)' }}>
            {photos.map((imgUrl, idx) => (
              <div key={idx} className="reveal fade-in" style={{ aspectRatio: photos.length === 1 ? '16 / 9' : '1 / 1', overflow: 'hidden' }}>
                <img src={imgUrl} alt={`${service.title} ${idx + 1}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. OTROS SERVICIOS RELACIONADOS */}
      {related.length > 0 && (
        <section style={{ padding: '6rem 0 9rem', borderTop: '1px solid rgba(0,0,0,0.06)' }}>
          <div className="ergo-container">
            <div className="reveal fade-up">
              <p className="ergo-section-label">explora más</p>
              <h2 className="ergo-section-title" style={{ marginBottom: 0 }}>
                OTROS <span className="ergo-serif-italic">servicios</span>
              </h2>
            </div>

            <div className="ergo-related-grid">
              {related.map((rel, idx) => (
                <button
                  key={rel.slug || idx}
                  type="button"
                  onClick={() => onSelectService(rel.slug)}
                  className="ergo-related-card reveal fade-in"
                >
                  <img src={(rel.photos && rel.photos[0]) || MEDIA.heroPanorama} alt={rel.title} />
                  <div style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', padding: '2.2rem', background: 'linear-gradient(transparent, rgba(0,0,0,0.65))', color: '#FFFFFF', zIndex: 2 }}>
                    <span style={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.15em', opacity: 0.85, display: 'block', marginBottom: 6 }}>
                      {rel.kicker || 'diseño a medida'}
                    </span>
                    <h4 style={{ fontFamily: 'Playfair Display, var(--font-serif)', fontSize: '1.9rem', fontWeight: 400 }}>
                      {rel.title}
                    </h4>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. CTA ESPECÍFICO DEL SERVICIO */}
      <section style={{ padding: '9rem 0', background: 'var(--ergo-secondary)', color: 'var(--ergo-bg)', textAlign: 'center' }}>
        <div className="ergo-container reveal fade-up">
          <h2 style={{ fontSize: 'clamp(2.8rem, 6.5vw, 5.5rem)', lineHeight: 0.95, textTransform: 'uppercase', fontWeight: 600, marginBottom: '1.5rem' }}>
            DISEÑA TU <span className="ergo-serif-italic" style={{ color: 'var(--ergo-bg)' }}>{service.title.toLowerCase()} ideal</span>
          </h2>
          <p style={{ fontSize: '1.2rem', color: 'rgba(245, 241, 232, 0.85)', marginBottom: '2.8rem' }}>
            Agenda tu consulta y diseñemos tu espacio a medida.
          </p>
          <a href={waUrl} target="_blank" rel="noopener noreferrer" className="ergo-btn-primary" style={{ background: 'var(--ergo-bg)', color: 'var(--ergo-text)' }}>
            Contáctanos
            <span className="ergo-btn-icon" style={{ background: 'var(--ergo-text)', color: 'var(--ergo-bg)' }}>
              <ArrowRight size={18} />
            </span>
          </a>
        </div>
      </section>

      <ErgoFooter services={allServices} onSelectService={onSelectService} onBackHome={onBackHome} waUrl={waUrl} />
    </div>
  );
}

/* ============================================================================
   SLIDER INTERACTIVO ANTES / DESPUÉS CON AUTO-ANIMACIÓN SUAVE
   ============================================================================ */
function BeforeAfterSlider({ beforeSrc, afterSrc }) {
  const [pos, setPos] = useState(50);
  const [animating, setAnimating] = useState(false);
  const containerRef = useRef(null);
  const hasTriggered = useRef(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const obs = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !hasTriggered.current) {
        hasTriggered.current = true;
        setAnimating(true);
        setTimeout(() => setPos(38), 200);
        setTimeout(() => setPos(62), 1300);
        setTimeout(() => {
          setPos(50);
          setTimeout(() => setAnimating(false), 1100);
        }, 2400);
      }
    }, { threshold: 0.45 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const handleMove = (clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const p = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
    setAnimating(false);
    setPos(p);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={(e) => { if (e.buttons === 1) handleMove(e.clientX); }}
      onMouseDown={(e) => handleMove(e.clientX)}
      onTouchMove={(e) => e.touches[0] && handleMove(e.touches[0].clientX)}
      style={{ position: 'relative', width: '100%', maxWidth: 1000, margin: '0 auto', aspectRatio: '16 / 9', overflow: 'hidden', userSelect: 'none', cursor: 'ew-resize' }}
    >
      <img src={afterSrc} alt="Después" draggable={false} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
      <img
        src={beforeSrc}
        alt="Antes"
        draggable={false}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          filter: 'brightness(0.82) grayscale(0.85)',
          clipPath: `polygon(0 0, ${pos}% 0, ${pos}% 100%, 0 100%)`,
          transition: animating ? 'clip-path 1.1s ease-in-out' : 'none',
          zIndex: 1
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          left: `${pos}%`,
          width: 2,
          background: '#F5F1E8',
          zIndex: 2,
          transform: 'translateX(-50%)',
          transition: animating ? 'left 1.1s ease-in-out' : 'none'
        }}
      >
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: 42, height: 42, borderRadius: '50%', background: '#F5F1E8', color: '#1C1C1A', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 14px rgba(0,0,0,0.18)', fontSize: 13, fontWeight: 600 }}>
          ↔
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   0. PLANTILLA ERGONÓMICA EDITORIAL (Fiel 1:1 a ergonomica-six.vercel.app)
   ============================================================================ */
function TemplateErgonomica({ waUrl, onSelectService }) {
  const services = DATA.services || [];
  const cases = DATA.cases || [];
  const stats = Array.isArray(DATA.stats) ? DATA.stats.filter(s => s && s.num && s.label) : [];

  // Grid de servicios 100% dinámico según la cantidad real de servicios (1, 2, 3, 4 o 5+)
  const serviceColumns = Math.min(Math.max(services.length, 1), 5);

  return (
    <div className="ergo-page">
      <ErgoNav services={services} onSelectService={onSelectService} onBackHome={() => window.scrollTo({ top: 0, behavior: 'smooth' })} waUrl={waUrl} />

      {/* HERO SECTION CON SLIDESHOW DE 4 FOTOS REALES */}
      <header className="ergo-hero">
        <div className="ergo-container">
          <div className="ergo-hero-grid">
            <div className="reveal fade-up active">
              <p className="ergo-section-label">{DATA.hero?.kicker || 'arquitectura del orden'}</p>
              <h1 className="ergo-hero-title">
                {DATA.hero?.headlinePart1 || 'DISEÑO PENSADO EN TU'}{' '}
                <span className="ergo-serif-italic">{DATA.hero?.headlineAccent || 'bienestar'}</span>
              </h1>
              <p style={{ fontSize: '1.15rem', color: 'var(--ergo-secondary)', marginBottom: '2.5rem', maxWidth: 460, lineHeight: 1.65 }}>
                {DATA.hero?.subtitle || DATA.tagline}
              </p>
              <a href="#proyectos" className="ergo-btn-primary">
                {DATA.hero?.primaryCta || 'Ver proyectos'}
                <span className="ergo-btn-icon">
                  <ArrowRight size={18} />
                </span>
              </a>
            </div>

            <div className="ergo-hero-image-wrapper reveal fade-in delay-200 active">
              {(MEDIA.heroSlides || []).map((slideUrl, idx) => (
                <img key={idx} src={slideUrl} alt={`${DATA.businessName} ${idx + 1}`} className="ergo-hero-slide" />
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* SERVICIOS DINÁMICOS CON FOTOS EMPAREJADAS Y NAVEGACIÓN A SUBPÁGINAS */}
      <section className="ergo-portfolio-section" id="servicios">
        <div className="ergo-container">
          <div className="reveal fade-up" style={{ marginBottom: '4rem' }}>
            <p className="ergo-section-label">nuestros servicios</p>
            <h2 className="ergo-section-title" style={{ marginBottom: 0 }}>
              ESPACIOS CON <span className="ergo-serif-italic">propósito</span>
            </h2>
          </div>

          <div
            className="ergo-portfolio-grid"
            style={{ gridTemplateColumns: `repeat(${serviceColumns}, 1fr)` }}
          >
            {services.map((srv, idx) => {
              const cardPhoto = (srv.photos && srv.photos[0]) || MEDIA.cutouts[idx % MEDIA.cutouts.length];
              return (
                <button
                  key={srv.slug || idx}
                  type="button"
                  onClick={() => onSelectService(srv.slug)}
                  className={`ergo-portfolio-card reveal fade-up delay-${(idx % 3) * 100}`}
                >
                  <img src={cardPhoto} alt={srv.title} />
                  <div className="ergo-card-overlay" />
                  <h3 className="ergo-card-title">{srv.title}</h3>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* POR QUÉ NOSOTROS (DARK EDITORIAL SECTION) */}
      <section className="ergo-why-section" id="nosotros">
        <div className="ergo-container">
          <div className="ergo-why-grid">
            <div className="reveal fade-in" style={{ aspectRatio: '4 / 5', overflow: 'hidden' }}>
              <img src={MEDIA.studioPhoto} alt={DATA.specialist?.name || DATA.businessName} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>

            <div className="reveal fade-up delay-200">
              <p className="ergo-section-label" style={{ color: 'var(--ergo-accent)' }}>la diferencia</p>
              <h2 className="ergo-section-title" style={{ color: 'var(--ergo-bg)' }}>
                POR QUÉ <br />
                <span className="ergo-serif-italic">{DATA.businessName.toLowerCase()}</span>
              </h2>

              <div className="ergo-why-stats">
                {stats.slice(0, 3).map((st, idx) => (
                  <div key={idx}>
                    <div style={{ fontSize: '2.3rem', fontWeight: 400, lineHeight: 1, marginBottom: '0.5rem', color: 'var(--ergo-bg)' }}>
                      {st.num}
                    </div>
                    <span style={{ fontSize: '0.68rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--ergo-accent)', fontWeight: 600 }}>
                      {st.label}
                    </span>
                  </div>
                ))}
              </div>

              <div>
                <p style={{ fontSize: '1.12rem', lineHeight: 1.75, color: 'rgba(245, 241, 232, 0.85)' }}>
                  {DATA.specialist?.bioParagraph1}
                </p>
                <blockquote style={{ marginTop: '1.75rem', paddingLeft: '1.5rem', borderLeft: '2px solid var(--ergo-accent)', fontFamily: 'Playfair Display, var(--font-serif)', fontStyle: 'italic', fontSize: '1.35rem', lineHeight: 1.4, color: 'var(--ergo-bg)' }}>
                  {DATA.specialist?.quote || 'El diseño correcto no solo embellece — mejora tu bienestar.'}
                </blockquote>
                <p style={{ marginTop: '1.25rem', fontSize: '0.85rem', letterSpacing: '0.05em', color: 'var(--ergo-accent)' }}>
                  — {DATA.specialist?.name || DATA.businessName}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROYECTOS REALIZADOS (MAGAZINE STYLE — CANTIDAD 100% DINÁMICA) */}
      {cases.length > 0 && (
        <section id="proyectos" style={{ padding: '10rem 0', backgroundColor: 'var(--ergo-bg)' }}>
          <div className="ergo-container">
            <div className="reveal fade-up" style={{ marginBottom: '7rem', textAlign: 'center' }}>
              <p className="ergo-section-label">nuestro trabajo</p>
              <h2 className="ergo-section-title" style={{ marginBottom: 0 }}>
                PROYECTOS <span className="ergo-serif-italic">destacados</span>
              </h2>
            </div>

            {cases.map((proj, idx) => {
              const isLeft = idx % 2 === 0;
              const pPhotos = (proj.photos && proj.photos.length > 0) ? proj.photos : [MEDIA.featuredMain];
              const p1 = pPhotos[0];
              const p2 = pPhotos[1] || null;
              const p3 = pPhotos[2] || null;

              const collageNode = (
                <div style={{ display: 'flex', gap: '1rem', height: 500 }}>
                  <img
                    src={p1}
                    alt={proj.title}
                    style={{ width: p2 ? '60%' : '100%', height: '100%', objectFit: 'cover' }}
                  />
                  {p2 && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', width: '40%', height: '100%' }}>
                      <img
                        src={p2}
                        alt={`${proj.title} 2`}
                        style={{ width: '100%', height: p3 ? 'calc(50% - 0.5rem)' : '100%', objectFit: 'cover' }}
                      />
                      {p3 && (
                        <img
                          src={p3}
                          alt={`${proj.title} 3`}
                          style={{ width: '100%', height: 'calc(50% - 0.5rem)', objectFit: 'cover' }}
                        />
                      )}
                    </div>
                  )}
                </div>
              );

              const textNode = (
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    paddingLeft: isLeft ? '2rem' : 0,
                    paddingRight: isLeft ? 0 : '2rem',
                    borderLeft: isLeft ? '1px solid rgba(0,0,0,0.1)' : 'none',
                    borderRight: isLeft ? 'none' : '1px solid rgba(0,0,0,0.1)',
                    textAlign: isLeft ? 'left' : 'right'
                  }}
                >
                  <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.2em', color: 'var(--ergo-secondary)', marginBottom: '1rem' }}>
                    {proj.category || 'Residencial'}
                  </span>
                  <h3 style={{ fontFamily: 'Playfair Display, var(--font-serif)', fontSize: 'clamp(2.4rem, 3.6vw, 3.4rem)', color: 'var(--ergo-text)', lineHeight: 1.1, marginBottom: '1.8rem', fontWeight: 400 }}>
                    {proj.title}
                    {proj.titleItalic && (
                      <>
                        <br />
                        <span className="ergo-serif-italic">{proj.titleItalic}</span>
                      </>
                    )}
                  </h3>
                  <p style={{ color: 'var(--ergo-secondary)', fontSize: '1.08rem', lineHeight: 1.8, maxWidth: 420, marginLeft: isLeft ? 0 : 'auto' }}>
                    {proj.challenge} {proj.solution}
                  </p>
                </div>
              );

              return (
                <div key={idx} className="reveal fade-up" style={{ marginBottom: idx === cases.length - 1 ? 0 : '10rem' }}>
                  <div className={isLeft ? 'ergo-editorial-grid-left' : 'ergo-editorial-grid-right'}>
                    {isLeft ? (
                      <>
                        {collageNode}
                        {textNode}
                      </>
                    ) : (
                      <>
                        {textNode}
                        {collageNode}
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* ANTES Y DESPUÉS (TRANSFORMACIÓN) */}
      <section style={{ padding: '9rem 0', backgroundColor: 'var(--ergo-bg-alt)' }}>
        <div className="ergo-container">
          <div className="reveal fade-up" style={{ marginBottom: '3.5rem' }}>
            <p className="ergo-section-label">la diferencia</p>
            <h2 className="ergo-section-title" style={{ marginBottom: 0 }}>
              EL IMPACTO DEL <span className="ergo-serif-italic">buen diseño</span>
            </h2>
          </div>

          <BeforeAfterSlider
            beforeSrc={(services[0]?.photos && services[0]?.photos[1]) || MEDIA.heroInterior}
            afterSrc={(services[0]?.photos && services[0]?.photos[0]) || MEDIA.heroPanorama}
          />
        </div>
      </section>

      {/* MANIFIESTO QUOTE */}
      <section style={{ padding: '9rem 0', backgroundColor: 'var(--ergo-bg)', borderTop: '1px solid rgba(0,0,0,0.05)' }}>
        <div className="ergo-container">
          <div className="ergo-detail-grid">
            <div className="reveal fade-up">
              <p className="ergo-section-label">{DATA.manifesto?.kicker || 'diseño funcional'}</p>
              <h2 style={{ fontFamily: 'Playfair Display, var(--font-serif)', fontSize: 'clamp(2.2rem, 3.8vw, 3.3rem)', lineHeight: 1.2, fontWeight: 400, marginBottom: '2rem' }}>
                “{(DATA.manifesto?.quotePart1 || 'Diseñamos cada espacio con rigor técnico y').replace(/.+$/, '')}{' '}
                <span className="ergo-serif-italic">{(DATA.manifesto?.quoteItalic || 'propósito').replace(/.+$/, '')}</span>.”
              </h2>
              <p style={{ fontSize: '1.12rem', color: 'var(--ergo-secondary)', lineHeight: 1.8, marginBottom: '2rem' }}>
                {DATA.manifesto?.body || DATA.specialist?.bioParagraph2}
              </p>
              {services.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    const targetSrv = services.find(s => s.slug.includes('cocina')) || services[0];
                    onSelectService(targetSrv.slug);
                  }}
                  className="ergo-btn-secondary"
                >
                  {DATA.manifesto?.ctaText || `Ver ${(services.find(s => s.slug.includes('cocina')) || services[0]).title}`}
                  <span className="ergo-btn-icon">
                    <ArrowRight size={18} />
                  </span>
                </button>
              )}
            </div>

            <div className="reveal fade-in delay-200" style={{ aspectRatio: '4 / 5', overflow: 'hidden' }}>
              <img
                src={toLocalPathRuntime(DATA.manifesto?.photo) || (services.find(s => s.slug.includes('cocina'))?.photos?.[0]) || MEDIA.kitchenDetail}
                alt="Diseño funcional"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* METODOLOGÍA / NUESTRO PROCESO */}
      <section style={{ padding: '10rem 0', backgroundColor: 'var(--ergo-text)', color: 'var(--ergo-bg)' }}>
        <div className="ergo-container">
          <div className="reveal fade-up">
            <p className="ergo-section-label" style={{ color: 'var(--ergo-accent)' }}>metodología</p>
            <h2 className="ergo-section-title" style={{ color: 'var(--ergo-bg)', marginBottom: 0 }}>
              NUESTRO <span className="ergo-serif-italic" style={{ color: 'var(--ergo-bg)' }}>proceso</span>
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '3rem', marginTop: '5rem', borderTop: '1px solid rgba(245, 241, 232, 0.12)' }}>
            {(DATA.process || []).map((p, idx) => (
              <div key={idx} className="reveal fade-up" style={{ paddingTop: '2.8rem' }}>
                <h3 style={{ color: 'var(--ergo-bg)', marginBottom: '1rem', fontFamily: 'Playfair Display, var(--font-serif)', fontStyle: 'italic', fontSize: '1.5rem', fontWeight: 400 }}>
                  <span style={{ color: 'var(--ergo-accent)', marginRight: 8 }}>0{idx + 1}.</span>
                  {p.title}
                </h3>
                <p style={{ color: 'rgba(245, 241, 232, 0.72)', lineHeight: 1.8 }}>
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIOS */}
      {(DATA.testimonials || []).length > 0 && (
        <section style={{ padding: '8rem 0', background: 'var(--ergo-bg)' }}>
          <div className="ergo-container">
            <div className="reveal fade-up">
              <p className="ergo-section-label">experiencias</p>
              <h2 className="ergo-section-title" style={{ marginBottom: 0 }}>
                LO QUE <span className="ergo-serif-italic">dicen</span>
              </h2>
            </div>

            <div className="ergo-testimonials-grid">
              {(DATA.testimonials || []).slice(0, 3).map((t, idx) => (
                <div key={idx} className="ergo-testimonial-card reveal fade-up">
                  <p style={{ fontFamily: 'Playfair Display, var(--font-serif)', fontSize: '1.22rem', fontStyle: 'italic', marginBottom: '2rem', lineHeight: 1.6 }}>
                    “{t.quote}”
                  </p>
                  <div style={{ fontWeight: 600, marginBottom: 4 }}>{t.name}</div>
                  <div style={{ fontSize: '0.88rem', color: 'var(--ergo-secondary)' }}>{t.context}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQ */}
      {Array.isArray(DATA.faqs) && DATA.faqs.length > 0 && (() => {
        const faqsList = DATA.faqs;
        return (
          <section style={{ padding: '8rem 0', background: 'var(--ergo-bg)', borderTop: '1px solid rgba(0,0,0,0.05)' }}>
            <div className="ergo-container">
              <div className="reveal fade-up" style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
                <p className="ergo-section-label">dudas comunes</p>
                <h2 className="ergo-section-title" style={{ marginBottom: 0 }}>
                  PREGUNTAS <span className="ergo-serif-italic">frecuentes</span>
                </h2>
              </div>

              <div style={{ maxWidth: 800, margin: '0 auto' }} className="reveal fade-up">
                {faqsList.map((f, idx) => (
                  <details key={idx} className="ergo-faq-item">
                    <summary>
                      <span>{f.q || f.question}</span>
                      <span style={{ fontSize: '1.4rem', fontWeight: 300 }}>+</span>
                    </summary>
                    <p style={{ paddingBottom: '1.8rem', color: 'var(--ergo-secondary)', lineHeight: 1.65, fontSize: '1.06rem' }}>
                      {f.a || f.answer}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </section>
        );
      })()}

      {/* CTA FINAL */}
      <section style={{ padding: '10rem 0', backgroundColor: 'var(--ergo-text)', textAlign: 'center', color: 'var(--ergo-bg)' }}>
        <div className="ergo-container reveal fade-up">
          <h2 style={{ color: 'var(--ergo-bg)', fontSize: 'clamp(2.8rem, 7vw, 5.6rem)', lineHeight: 1, marginBottom: '1.8rem', textTransform: 'uppercase', fontWeight: 600 }}>
            CREEMOS UN ESPACIO<br />
            <span className="ergo-serif-italic" style={{ color: 'var(--ergo-bg)' }}>que te encantará.</span>
          </h2>
          <p style={{ color: 'rgba(245, 241, 232, 0.72)', marginBottom: '3.2rem', fontSize: '1.2rem' }}>
            Contáctanos y diseñemos algo extraordinario juntos.
          </p>
          <a href={waUrl} target="_blank" rel="noopener noreferrer" className="ergo-btn-primary" style={{ backgroundColor: 'var(--ergo-bg)', color: 'var(--ergo-text)' }}>
            Contáctanos
            <span className="ergo-btn-icon" style={{ backgroundColor: 'var(--ergo-text)', color: 'var(--ergo-bg)' }}>
              <ArrowRight size={18} />
            </span>
          </a>
        </div>
      </section>

      <ErgoFooter services={services} onSelectService={onSelectService} onBackHome={() => window.scrollTo({ top: 0, behavior: 'smooth' })} waUrl={waUrl} />
    </div>
  );
}

function toLocalPathRuntime(url) {
  if (!url || typeof url !== 'string') return '';
  if (url.startsWith('./media/')) return url;
  const base = url.split('/').pop() || '';
  if (/^(post_|web_|ai_|logo_clean|logo_web|logo_real)/i.test(base)) {
    return './media/' + base;
  }
  return url;
}

/* ============================================================================
   1. PLANTILLA AUREN STUDIO (Fiel 1:1 a d1.webp y d2.webp)
   ============================================================================ */
function TemplateAuren({ waUrl, onSelectService }) {
  const ds = DATA.dataSheet || {};
  const cases = DATA.cases || [];

  return (
    <div style={{ background: 'var(--bg-alabaster)', color: 'var(--text-dark)' }}>
      {/* HEADER 4 COLUMNAS (d1.webp) */}
      <header className="auren-header">
        <div className="arch-wrap auren-header-grid">
          <a href="#" className="auren-brand">
            {DATA.businessName} <span>STUDIO</span>
          </a>

          <nav className="auren-nav-vertical">
            <a href="#obras">Proyectos</a>
            <a href="#ficha">Ficha Técnica</a>
            <a href="#planos">Planimetría</a>
            <a href="#contacto">Contacto</a>
          </nav>

          <div className="auren-top-contact">
            <div>{DATA.contact?.sector || 'Piantini'}, Santo Domingo</div>
            <div>{DATA.contact?.phoneDisplay || '+1 (809) 540-3891'}</div>
          </div>

          <a href={waUrl} target="_blank" rel="noopener noreferrer" className="auren-bracket-link">
            [ Iniciar Conversación ]
          </a>
        </div>
      </header>

      {/* HERO PANORÁMICO COMPLETO (d1.webp — Cero foto dividida a la derecha) */}
      <section>
        <div className="arch-wrap auren-hero-intro">
          <h1 className="auren-hero-h1">
            {DATA.businessName}
          </h1>
          <p className="auren-hero-lead">
            {DATA.hero?.subtitle || DATA.tagline}
          </p>
        </div>

        <div className="auren-hero-panorama">
          <img src={MEDIA.heroPanorama} alt={DATA.businessName} />
          <svg className="auren-cad-overlay-svg" viewBox="0 0 1400 600" fill="none">
            <line x1="700" y1="0" x2="700" y2="600" stroke="#FFFFFF" strokeWidth="0.7" />
            <line x1="0" y1="420" x2="1400" y2="120" stroke="#FFFFFF" strokeWidth="0.7" />
            <circle cx="700" cy="300" r="240" stroke="#FFFFFF" strokeWidth="0.7" />
            <circle cx="700" cy="300" r="3" fill="#FFFFFF" />
          </svg>
        </div>
      </section>

      {/* SECCIÓN 2: FICHA TÉCNICA DE OBRA (Project Information d1.webp) */}
      <section id="ficha" className="auren-info-section">
        <div className="arch-wrap auren-info-grid">
          <div className="kicker-micro">— Información del Estudio & Obra</div>

          <div className="auren-table">
            <div className="auren-table-row">
              <span className="auren-table-key">Estudio</span>
              <span className="auren-table-val">{DATA.legalOrFullTitle || DATA.businessName}</span>
            </div>
            <div className="auren-table-row">
              <span className="auren-table-key">Ubicación</span>
              <span className="auren-table-val">{DATA.contact?.address || 'Piantini, Santo Domingo, R.D.'}</span>
            </div>
            <div className="auren-table-row">
              <span className="auren-table-key">Tipología Principal</span>
              <span className="auren-table-val">{ds.typology || DATA.tagline}</span>
            </div>
            <div className="auren-table-row">
              <span className="auren-table-key">Obra Insigne</span>
              <span className="auren-table-val">{ds.projectName || cases[0]?.title || 'Residencia Contemporánea'}</span>
            </div>
            <div className="auren-table-row">
              <span className="auren-table-key">Superficie Proyectada</span>
              <span className="auren-table-val">{DATA.hero?.highlightStatNumber || ds.area || '450 m²'}</span>
            </div>
            <div className="auren-table-row">
              <span className="auren-table-key">Alcance Arquitectónico</span>
              <span className="auren-table-val">{ds.scope || 'Diseño Espacial, Interiorismo & Ejecución a Medida'}</span>
            </div>
            <div className="auren-table-row">
              <span className="auren-table-key">Materialidad</span>
              <span className="auren-table-val">{ds.materials || 'Maderas Nobles, Piedra Caliza, Cristal & Iluminación Lineal'}</span>
            </div>
          </div>
        </div>
      </section>

      {/* SECCIÓN 3: PLANIMETRÍA CAD Y ALZADOS TÉCNICOS (d1.webp) */}
      <section id="planos" className="auren-cad-section">
        <div className="arch-wrap">
          <div className="kicker-micro" style={{ marginBottom: 14 }}>— Estudio de Geometría & Proporción</div>
          <div className="auren-cad-header">
            <h2 className="auren-h2">
              Estudio Detallado de Volumetría, Proporción Espacial y Distribución Interior.
            </h2>
            <p className="auren-hero-lead">
              Cada proyecto parte de un trazado riguroso donde los volúmenes, los recorridos y la luz natural establecen una relación clara entre forma arquitectónica y función cotidiana.
            </p>
          </div>

          <div className="auren-cad-board">
            <svg width="100%" height="340" viewBox="0 0 1000 340" fill="none">
              <rect x="60" y="30" width="880" height="280" stroke="#161615" strokeWidth="0.6" strokeOpacity="0.3" />
              {/* Ejes constructivos */}
              <line x1="40" y1="170" x2="960" y2="170" stroke="#161615" strokeWidth="0.6" strokeDasharray="4 4" />
              <line x1="520" y1="15" x2="520" y2="325" stroke="#161615" strokeWidth="0.6" strokeDasharray="4 4" />
              {/* Volúmenes en planta */}
              <rect x="110" y="140" width="380" height="120" stroke="#161615" strokeWidth="1.2" fill="rgba(255,255,255,0.35)" />
              <line x1="155" y1="140" x2="155" y2="260" stroke="#161615" strokeWidth="0.7" />
              <line x1="200" y1="140" x2="200" y2="260" stroke="#161615" strokeWidth="0.7" />
              <line x1="245" y1="140" x2="245" y2="260" stroke="#161615" strokeWidth="0.7" />
              <line x1="290" y1="140" x2="290" y2="260" stroke="#161615" strokeWidth="0.7" />
              <line x1="335" y1="140" x2="335" y2="260" stroke="#161615" strokeWidth="0.7" />
              <rect x="360" y="48" width="160" height="105" stroke="#161615" strokeWidth="1.2" fill="rgba(255,255,255,0.45)" />
              <rect x="535" y="48" width="160" height="110" stroke="#161615" strokeWidth="1.4" fill="rgba(255,255,255,0.6)" />
              <rect x="440" y="170" width="390" height="105" stroke="#161615" strokeWidth="1.5" fill="rgba(255,255,255,0.75)" />
              <rect x="705" y="65" width="140" height="90" stroke="#161615" strokeWidth="0.9" />
              {/* Cotas técnicas */}
              <line x1="890" y1="48" x2="890" y2="275" stroke="#161615" strokeWidth="0.7" />
              <text x="902" y="110" fontSize="9" fontFamily="monospace" fill="#161615">6000</text>
              <text x="902" y="225" fontSize="9" fontFamily="monospace" fill="#161615">9500</text>
              <text x="75" y="174" fontSize="10" fontWeight="600" fill="#161615">A</text>
              <text x="530" y="320" fontSize="10" fontWeight="600" fill="#161615">B</text>
            </svg>
            <div className="auren-caption" style={{ textAlign: 'center', marginTop: 14 }}>
              Planta General de Distribución & Modulación Espacial
            </div>
          </div>

          <div className="auren-elevations-grid">
            <div className="auren-elevation-box">
              <svg width="100%" height="150" viewBox="0 0 440 150" fill="none">
                <line x1="20" y1="130" x2="420" y2="130" stroke="#161615" strokeWidth="1" />
                <rect x="60" y="75" width="160" height="55" stroke="#161615" strokeWidth="1" />
                <polygon points="220,30 350,45 350,105 220,105" stroke="#161615" strokeWidth="1.3" fill="rgba(255,255,255,0.5)" />
                <rect x="250" y="105" width="90" height="25" stroke="#161615" strokeWidth="1" />
              </svg>
              <div className="auren-caption">Estudio de Perspectiva Frontal</div>
            </div>
            <div className="auren-elevation-box">
              <svg width="100%" height="150" viewBox="0 0 440 150" fill="none">
                <line x1="20" y1="130" x2="420" y2="130" stroke="#161615" strokeWidth="1" />
                <rect x="75" y="38" width="290" height="55" stroke="#161615" strokeWidth="1.3" fill="rgba(255,255,255,0.5)" />
                <rect x="110" y="93" width="220" height="37" stroke="#161615" strokeWidth="1" />
                <line x1="175" y1="38" x2="175" y2="130" stroke="#161615" strokeWidth="0.7" />
                <line x1="285" y1="38" x2="285" y2="130" stroke="#161615" strokeWidth="0.7" />
              </svg>
              <div className="auren-caption">Alzado Longitudinal & Modulación</div>
            </div>
          </div>
        </div>
      </section>

      {/* SECCIÓN 4: OBRA DESTACADA EN FONDO BASÁLTICO (d2.webp) */}
      <section className="auren-dark-showcase">
        <img src={MEDIA.darkBackdrop} alt="" className="auren-dark-bg-img" />
        <div className="arch-wrap" style={{ position: 'relative', zIndex: 2 }}>
          <div className="kicker-micro" style={{ color: 'var(--text-light-muted)', marginBottom: 12 }}>— Obras Destacadas</div>
          <h2 className="auren-h2" style={{ color: '#FFFFFF', maxWidth: 460 }}>
            Una Exploración de Forma, Estructura y Composición Espacial.
          </h2>

          <div className="auren-dark-center-card">
            <div style={{ aspectRatio: '16 / 10', overflow: 'hidden', marginBottom: 14 }}>
              <img src={MEDIA.featuredMain} alt={cases[0]?.title || DATA.businessName} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', fontSize: '0.8rem' }}>
              <div>
                <div style={{ fontWeight: 600, color: '#FFFFFF' }}>{cases[0]?.title || ds.projectName || 'Proyecto Principal'}</div>
                <div style={{ color: 'var(--text-light-muted)', fontSize: '0.72rem' }}>{DATA.contact?.sector || 'Santo Domingo'}, R.D.</div>
              </div>
              <a href={waUrl} target="_blank" rel="noopener noreferrer" style={{ color: '#FFFFFF' }}>
                [ Consultar Obra ]
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECCIÓN 5: GALERÍA ASIMÉTRICA DE EXPERIENCIA ESPACIAL (d1.webp) */}
      <section id="obras" className="auren-gallery-section">
        <div className="arch-wrap">
          <div className="kicker-micro" style={{ marginBottom: 14 }}>— Experiencia Espacial</div>
          <h2 className="auren-h2" style={{ maxWidth: 680 }}>
            Espacios Abiertos, Luz Natural y Materiales Nobles que Definen el Carácter Interior de {DATA.businessName}.
          </h2>

          {/* Fila 1: Pequeña Izq + Grande Der */}
          <div className="auren-asym-row-1">
            <div>
              <div style={{ aspectRatio: '4 / 3', overflow: 'hidden' }}>
                <img src={MEDIA.readingCorner} alt="Detalle Interior" />
              </div>
              <div className="auren-caption">{cases[0]?.title || 'Diseño de Interiores & Mobiliario'}</div>
            </div>
            <div>
              <div style={{ aspectRatio: '16 / 10', overflow: 'hidden' }}>
                <img src={MEDIA.livingWide} alt="Espacio Principal" />
              </div>
              <div className="auren-caption">{cases[1]?.title || 'Área Social & Acabados Arquitectónicos'}</div>
            </div>
          </div>

          {/* Fila 2: Grande Izq + Pequeña Der */}
          <div className="auren-asym-row-2">
            <div>
              <div style={{ aspectRatio: '16 / 10', overflow: 'hidden' }}>
                <img src={MEDIA.bedroomWide} alt="Espacio Privado" />
              </div>
              <div className="auren-caption">{cases[2]?.title || 'Suite Principal & Ebanistería a Medida'}</div>
            </div>
            <div>
              <div style={{ aspectRatio: '4 / 3.2', overflow: 'hidden' }}>
                <img src={MEDIA.dressingArea} alt="Vestidor & Walk-in Closet" />
              </div>
              <div className="auren-caption">Arquitectura del Orden & Iluminación Integrada</div>
            </div>
          </div>

          {/* Fila 3: Vacío Izq + 2 Cuadradas Der */}
          <div className="auren-asym-row-3">
            <div />
            <div>
              <div style={{ aspectRatio: '1 / 1.05', overflow: 'hidden' }}>
                <img src={MEDIA.bathroomDetail} alt="Detalle Material" />
              </div>
              <div className="auren-caption">Texturas & Monolitos</div>
            </div>
            <div>
              <div style={{ aspectRatio: '1 / 1.05', overflow: 'hidden' }}>
                <img src={MEDIA.kitchenDetail} alt="Cocina & Superficies" />
              </div>
              <div className="auren-caption">Gastronomía & Mobiliario Técnico</div>
            </div>
          </div>
        </div>
      </section>

      {/* SECCIÓN 6: ESPECIALIDADES CON DIAGONAL CAD (d2.webp) */}
      <section className="auren-expertise-section">
        <div className="arch-wrap">
          <div className="kicker-micro" style={{ marginBottom: 14 }}>— Áreas de Práctica</div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 32, flexWrap: 'wrap' }}>
            <h2 className="auren-h2" style={{ maxWidth: 580 }}>
              Combinamos Claridad Espacial, Exploración Material y Precisión Constructiva.
            </h2>
            <div style={{ width: 140, height: 84, overflow: 'hidden' }}>
              <img src={MEDIA.extra1} alt="" />
            </div>
          </div>

          <div className="auren-expertise-grid">
            <div style={{ position: 'relative', minHeight: 260 }}>
              <svg width="100%" height="100%" viewBox="0 0 400 300" preserveAspectRatio="none" style={{ opacity: 0.25 }}>
                <line x1="0" y1="300" x2="400" y2="0" stroke="#161615" strokeWidth="1" />
                <circle cx="400" cy="0" r="3" fill="#161615" />
              </svg>
            </div>

            <div style={{ borderTop: '1px solid var(--line-light)' }}>
              {(DATA.services || []).map((srv, idx) => (
                <div
                  key={idx}
                  className="auren-exp-row"
                  onClick={() => onSelectService && onSelectService(srv.slug)}
                  style={{ cursor: 'pointer' }}
                >
                  <span className="kicker-micro">0{idx + 1}</span>
                  <strong style={{ fontWeight: 600 }}>{srv.title} →</strong>
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>{srv.description}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECCIÓN 7: CTA CENTRAL + RECORTES + FOOTER OSCURO (d1.webp & d2.webp) */}
      <section id="contacto">
        <div className="auren-cta-center">
          <div className="kicker-micro" style={{ marginBottom: 12 }}>— Iniciar un Proyecto</div>
          <h3 style={{ fontSize: '1.35rem', fontWeight: 500, lineHeight: 1.35, marginBottom: 20 }}>
            Todo Espacio Significativo Comienza con una Conversación. Cuéntanos tu Visión y Démosle Forma con Intención.
          </h3>
          <a href={waUrl} target="_blank" rel="noopener noreferrer" className="auren-bracket-link" style={{ fontWeight: 600 }}>
            [ Agendar por WhatsApp ]
          </a>
        </div>

        <div className="auren-cutouts-strip">
          {MEDIA.cutouts.map((src, i) => (
            <div key={i} style={{ height: i % 2 === 0 ? 150 : 120, overflow: 'hidden' }}>
              <img src={src} alt="" style={{ filter: 'grayscale(30%)' }} />
            </div>
          ))}
        </div>
      </section>

      <footer className="auren-footer">
        <div className="arch-wrap">
          <div className="auren-footer-top">
            <div>
              <div className="kicker-micro" style={{ color: 'var(--text-light-muted)', marginBottom: 12 }}>Especialidades</div>
              {(DATA.services || []).slice(0, 4).map((s, i) => (
                <div key={i} style={{ marginBottom: 6, color: 'var(--text-light)' }}>{s.title}</div>
              ))}
            </div>
            <div>
              <div className="kicker-micro" style={{ color: 'var(--text-light-muted)', marginBottom: 12 }}>Estudio</div>
              <div style={{ marginBottom: 6 }}>Filosofía</div>
              <div style={{ marginBottom: 6 }}>{DATA.specialist?.name || 'Dirección Arquitectónica'}</div>
              <div style={{ marginBottom: 6 }}>Planimetría</div>
            </div>
            <div>
              <div className="kicker-micro" style={{ color: 'var(--text-light-muted)', marginBottom: 12 }}>Ubicación</div>
              <div style={{ color: 'var(--text-light-muted)' }}>{DATA.contact?.address}</div>
              <div style={{ color: 'var(--text-light-muted)', marginTop: 6 }}>{DATA.contact?.hours}</div>
            </div>
            <div>
              <div className="kicker-micro" style={{ color: 'var(--text-light-muted)', marginBottom: 12 }}>Contacto Directo</div>
              <a href={waUrl} target="_blank" rel="noopener noreferrer" className="auren-footer-email">
                {DATA.contact?.phoneDisplay || ('@' + DATA.handle)}
              </a>
            </div>
          </div>

          <div style={{ paddingTop: 36, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 20 }}>
            <div>
              <div style={{ fontSize: '1.15rem', letterSpacing: '0.06em', textTransform: 'uppercase', fontWeight: 600 }}>
                {DATA.businessName} <span style={{ fontWeight: 300, opacity: 0.6 }}>STUDIO</span>
              </div>
              <div className="kicker-micro" style={{ marginTop: 6 }}>
                © {new Date().getFullYear()} {DATA.businessName}. Santo Domingo, República Dominicana.
              </div>
            </div>
            <div style={{ width: 150, height: 76, overflow: 'hidden', border: '1px solid var(--line-dark)' }}>
              <img src={MEDIA.heroPanorama} alt="" />
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

/* ============================================================================
   2. PLANTILLA RENOVA LUXURY (Fiel 1:1 a d7.webp, d8.webp y d9.webp)
   ============================================================================ */
function TemplateRenova({ waUrl, onSelectService }) {
  const [openStep, setOpenStep] = useState(1);
  const cases = DATA.cases || [];
  const services = DATA.services || [];

  return (
    <div style={{ background: 'var(--bg-alabaster)', color: 'var(--text-dark)' }}>
      {/* HERO PANTALLA COMPLETA INMERSIVO (d7.webp / d9.webp) */}
      <section className="renova-hero">
        <div className="renova-hero-bg">
          <img src={MEDIA.heroPanorama} alt={DATA.businessName} />
        </div>

        <div className="arch-wrap renova-hero-content" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <a href="#" style={{ fontSize: '1rem', letterSpacing: '0.12em', textTransform: 'uppercase', fontWeight: 600 }}>
            {DATA.businessName}
          </a>
          <nav style={{ display: 'flex', gap: 32, fontSize: '0.8rem', letterSpacing: '0.06em' }}>
            <a href="#filosofia">Estudio</a>
            <a href="#servicios">Servicios</a>
            <a href="#obras">Obras</a>
            <a href="#proceso">Proceso</a>
          </nav>
        </div>

        <div className="arch-wrap renova-hero-content">
          <div style={{ fontSize: '0.74rem', letterSpacing: '0.16em', textTransform: 'uppercase', opacity: 0.8, marginBottom: 10 }}>
            {DATA.contact?.sector || 'SANTO DOMINGO, R.D.'}
          </div>
          <h1 className="renova-h1" style={{ margin: '4vh 0 10vh' }}>
            {DATA.hero?.headlinePart1} {DATA.hero?.headlineAccent}
          </h1>

          <div className="renova-hero-bottom">
            <div style={{ display: 'flex', gap: 40, alignItems: 'baseline', maxWidth: 640 }}>
              <span style={{ fontSize: '0.72rem', letterSpacing: '0.14em', textTransform: 'uppercase', opacity: 0.75, whiteSpace: 'nowrap' }}>
                SOBRE EL ESTUDIO
              </span>
              <p style={{ opacity: 0.88, lineHeight: 1.55 }}>
                {DATA.hero?.subtitle || DATA.tagline}
              </p>
            </div>

            <div style={{ display: 'flex', gap: 28 }}>
              <a href={waUrl} target="_blank" rel="noopener noreferrer" style={{ borderBottom: '1px solid #FFF', paddingBottom: 4 }}>
                Agendar Consulta ↗
              </a>
              <a href="#obras" style={{ borderBottom: '1px solid rgba(255,255,255,0.4)', paddingBottom: 4 }}>
                Ver Proyectos ↗
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* BEHIND STUDIO + 3 TARJETAS CARBÓN CON DIBUJO LINEAL (d9.webp) */}
      <section id="filosofia" style={{ padding: '100px 0' }}>
        <div className="arch-wrap">
          <div style={{ display: 'grid', gridTemplateColumns: '0.35fr 0.65fr', gap: 48, marginBottom: 64 }}>
            <div style={{ fontSize: '0.8rem', letterSpacing: '0.12em', textTransform: 'uppercase', fontWeight: 500 }}>
              DETRÁS DE {DATA.businessName.toUpperCase()}
            </div>
            <div>
              <h2 className="auren-h2" style={{ marginBottom: 18 }}>
                Somos un estudio dedicado a crear espacios que equilibran estética atemporal, orden funcional y confort cotidiano.
              </h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', maxWidth: 580 }}>
                {DATA.specialist?.bioParagraph1}
              </p>
            </div>
          </div>

          <div id="servicios" className="renova-pillars-grid">
            {services.map((srv, idx) => (
              <div
                key={idx}
                className="renova-pillar-card"
                onClick={() => onSelectService && onSelectService(srv.slug)}
                style={{ cursor: 'pointer' }}
              >
                <div style={{ fontSize: '0.78rem', opacity: 0.7 }}>0{idx + 1}</div>
                <div style={{ padding: '24px 0', display: 'flex', justifyContent: 'center' }}>
                  <img
                    src={(srv.photos && srv.photos[0]) || MEDIA.cutouts[idx % MEDIA.cutouts.length]}
                    alt={srv.title}
                    style={{ width: '100%', height: 170, objectFit: 'cover' }}
                  />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 500, marginBottom: 8 }}>{srv.title} →</h3>
                  <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.68)', lineHeight: 1.55 }}>{srv.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MARQUEE DIVIDER (d7.webp / d9.webp) */}
      <div className="renova-marquee-band">
        ESPACIOS INTERIORES DE AUTOR &nbsp;/&nbsp; <em style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic' }}>DISEÑO ATEMPORAL</em>
      </div>

      {/* KEY FEATURES: 1 FOTO GIGANTE + 3 DETALLES ABAJO (d7.webp) */}
      <section style={{ padding: '96px 0 40px' }}>
        <div className="arch-wrap">
          <div style={{ textAlign: 'center', fontSize: '1.15rem', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 36 }}>
            OBRA EN DETALLE
          </div>
          <div style={{ aspectRatio: '16 / 9.2', overflow: 'hidden', marginBottom: 16 }}>
            <img src={MEDIA.featuredMain} alt="Espacio Principal" />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
            <div style={{ aspectRatio: '4 / 3', overflow: 'hidden' }}><img src={MEDIA.readingCorner} alt="" /></div>
            <div style={{ aspectRatio: '4 / 3', overflow: 'hidden' }}><img src={MEDIA.dressingArea} alt="" /></div>
            <div style={{ aspectRatio: '4 / 3', overflow: 'hidden' }}><img src={MEDIA.bathroomDetail} alt="" /></div>
          </div>
        </div>
      </section>

      {/* TRANSFORMACIONES RECIENTES (d9.webp) */}
      <section id="obras" style={{ padding: '80px 0 100px' }}>
        <div className="arch-wrap">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 36 }}>
            <h2 style={{ fontSize: '1.35rem', letterSpacing: '0.04em', textTransform: 'uppercase', fontWeight: 500 }}>
              TRANSFORMACIONES RECIENTES
            </h2>
            <p className="kicker-micro" style={{ maxWidth: 340 }}>
              Selección curada de proyectos de arquitectura interior, mobiliario a medida y renovación espacial.
            </p>
          </div>

          {[
            { img: MEDIA.livingWide, item: cases[0] || { title: 'Pent-house Piantini', category: 'Residencial Privado', solution: 'Luz natural, paneles de madera y piedra caliza.' } },
            { img: MEDIA.bedroomWide, item: cases[1] || { title: 'Residencia Serrallés', category: 'Arquitectura del Orden', solution: 'Walk-in closets iluminados y ebanistería a medida.' } },
            { img: MEDIA.kitchenDetail, item: cases[2] || { title: 'Villa Costera', category: 'Diseño Integral', solution: 'Integración espacial, cocinas técnicas y maderas nobles.' } }
          ].map((row, idx) => (
            <div key={idx} className="renova-trans-row">
              <div style={{ aspectRatio: '16 / 9.5', overflow: 'hidden' }}>
                <img src={row.img} alt={row.item.title} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '6px 0' }}>
                <div>
                  <h3 style={{ fontSize: '1.35rem', fontWeight: 500 }}>{row.item.title}</h3>
                  <div className="kicker-micro" style={{ marginTop: 4 }}>{row.item.time || 'PROYECTO EJECUTADO'}</div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '140px 1fr', gap: 24, paddingTop: 20, borderTop: '1px solid var(--line-light)', fontSize: '0.8rem' }}>
                  <div>
                    <div className="kicker-micro">Tipología</div>
                    <div style={{ marginTop: 4, fontWeight: 500 }}>{row.item.category || 'Interiorismo'}</div>
                  </div>
                  <div>
                    <div className="kicker-micro">Enfoque de Diseño</div>
                    <div style={{ marginTop: 4, color: 'var(--text-muted)' }}>{row.item.solution}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PROCESO DE DISEÑO SPLIT (d9.webp) */}
      <section id="proceso" style={{ padding: '80px 0 110px', borderTop: '1px solid var(--line-light)' }}>
        <div className="arch-wrap" style={{ display: 'grid', gridTemplateColumns: '0.48fr 0.52fr', gap: 56, alignItems: 'center' }}>
          <div style={{ aspectRatio: '4 / 4.4', overflow: 'hidden' }}>
            <img src={MEDIA.heroInterior} alt="Proceso" />
          </div>
          <div>
            <h2 className="auren-h2" style={{ marginBottom: 40 }}>
              Nuestro proceso transforma ideas en espacios atemporales mediante claridad, oficio y ejecución rigurosa.
            </h2>

            <div style={{ borderTop: '1px solid var(--line-light)' }}>
              {(DATA.process || []).map((p, idx) => {
                const isOpen = openStep === idx;
                return (
                  <div
                    key={idx}
                    onClick={() => setOpenStep(idx)}
                    style={{
                      padding: isOpen ? '22px 24px' : '18px 8px',
                      background: isOpen ? '#1C1B1A' : 'transparent',
                      color: isOpen ? '#FFFFFF' : 'var(--text-dark)',
                      borderBottom: '1px solid var(--line-light)',
                      cursor: 'pointer'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.92rem' }}>
                      <span><strong style={{ opacity: 0.6, marginRight: 14 }}>0{idx + 1}</strong> {p.title}</span>
                      <span>{isOpen ? '—' : '+'}</span>
                    </div>
                    {isOpen && (
                      <p style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.72)', marginTop: 10, paddingLeft: 32 }}>
                        {p.desc}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIO FULL-BLEED + FOOTER CON MEGA WORDMARK (d7.webp / d9.webp) */}
      <section style={{ position: 'relative', padding: '120px 0', color: '#FFFFFF', background: '#181715' }}>
        <div style={{ position: 'absolute', inset: 0, opacity: 0.35 }}>
          <img src={MEDIA.darkBackdrop} alt="" />
        </div>
        <div className="arch-wrap" style={{ position: 'relative', zIndex: 2, display: 'grid', gridTemplateColumns: '0.35fr 0.65fr', gap: 32 }}>
          <div style={{ fontSize: '0.75rem', letterSpacing: '0.14em', textTransform: 'uppercase', opacity: 0.8 }}>TESTIMONIO</div>
          <div>
            <p style={{ fontSize: 'clamp(1.4rem, 2.5vw, 2.1rem)', lineHeight: 1.38, fontWeight: 400, marginBottom: 24 }}>
              “{DATA.testimonials?.[0]?.quote || 'La transformación de nuestro espacio superó toda expectativa. La atención al detalle y la nobleza de los materiales crearon una atmósfera única.'}”
            </p>
            <div style={{ fontSize: '0.78rem', letterSpacing: '0.1em', textTransform: 'uppercase', opacity: 0.8 }}>
              {DATA.testimonials?.[0]?.name || 'CLIENTE RESIDENCIAL'} — {DATA.testimonials?.[0]?.context || 'SANTO DOMINGO'}
            </div>
          </div>
        </div>
      </section>

      <footer style={{ background: '#141413', color: '#FFFFFF', padding: '80px 0 20px' }}>
        <div className="arch-wrap">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr 1fr', alignItems: 'center', textAlign: 'center', paddingBottom: 64, borderBottom: '1px solid var(--line-dark)' }}>
            <div style={{ fontSize: '0.72rem', letterSpacing: '0.16em', textTransform: 'uppercase', opacity: 0.7 }}>INTERIORISMO</div>
            <div>
              <div style={{ fontSize: 'clamp(1.5rem, 2.8vw, 2.2rem)', marginBottom: 8 }}>{DATA.contact?.phoneDisplay}</div>
              <a href={waUrl} target="_blank" rel="noopener noreferrer" style={{ fontSize: '1.2rem', opacity: 0.85, borderBottom: '1px solid rgba(255,255,255,0.4)' }}>
                @{DATA.handle}
              </a>
            </div>
            <div style={{ fontSize: '0.72rem', letterSpacing: '0.16em', textTransform: 'uppercase', opacity: 0.7 }}>ARQUITECTURA</div>
          </div>

          <div className="renova-mega-wordmark">
            {DATA.businessName}
          </div>
        </div>
      </footer>
    </div>
  );
}

/* ============================================================================
   3. PLANTILLA COLLISON BESPOKE (Fiel 1:1 a d4.webp — Cocinas, Closets & Ebanistería)
   ============================================================================ */
function TemplateCollison({ waUrl, onSelectService }) {
  const services = DATA.services || [];
  const cases = DATA.cases || [];

  return (
    <div style={{ background: '#EAE6DF', color: '#1A1917' }}>
      {/* HERO CON WORDMARK GIGANTE APOYADO AL BORDE INFERIOR (d4.webp) */}
      <section className="collison-hero">
        <div style={{ position: 'absolute', inset: 0, opacity: 0.68 }}>
          <img src={MEDIA.heroPanorama} alt={DATA.businessName} />
        </div>
        <div style={{ position: 'relative', zIndex: 2, padding: '28px 42px', textAlign: 'center' }}>
          <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', letterSpacing: '0.16em', textTransform: 'uppercase', marginBottom: 12 }}>
            {DATA.businessName}
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 36, fontSize: '0.72rem', letterSpacing: '0.16em', textTransform: 'uppercase', opacity: 0.85 }}>
            <a href="#coleccion">COLECCIÓN</a>
            <span>•</span>
            <a href="#espacios">ESPACIOS</a>
            <span>•</span>
            <a href={waUrl} target="_blank" rel="noopener noreferrer">CONTACTO</a>
          </div>
        </div>

        <div className="collison-giant-title">
          {DATA.businessName}
        </div>
      </section>

      {/* CINTA DINÁMICA DE SERVICIOS REALES CON ACCESO A SUBPÁGINAS */}
      <section id="coleccion" className="collison-sketch-strip" style={{ gridTemplateColumns: `repeat(${Math.min(Math.max(services.length, 1), 6)}, 1fr)` }}>
        {services.map((srv, idx) => (
          <div
            key={srv.slug || idx}
            className="collison-sketch-cell"
            onClick={() => onSelectService && onSelectService(srv.slug)}
            style={{ cursor: 'pointer' }}
          >
            <div style={{ textAlign: 'right', fontSize: '0.72rem', opacity: 0.35 }}>0{idx + 1}</div>
            <div style={{ padding: '14px 0', aspectRatio: '4 / 3', overflow: 'hidden', margin: '10px 0' }}>
              <img src={(srv.photos && srv.photos[0]) || MEDIA.cutouts[idx % MEDIA.cutouts.length]} alt={srv.title} />
            </div>
            <div style={{ fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 600 }}>{srv.title} →</div>
          </div>
        ))}
      </section>

      {/* DECLARACIÓN CENTRAL CON MICRO-IMÁGENES INTERCALADAS (d4.webp) */}
      <section style={{ padding: '110px 24px', textAlign: 'center', maxWidth: 920, margin: '0 auto' }}>
        <div className="kicker-micro" style={{ marginBottom: 20 }}>Lo Que Hacemos & Nuestra Filosofía</div>
        <h2 style={{ fontSize: 'clamp(1.5rem, 2.7vw, 2.35rem)', fontWeight: 400, lineHeight: 1.45, letterSpacing: '0.02em', textTransform: 'uppercase' }}>
          DISEÑAMOS ESPACIOS DONDE EL ORDEN{' '}
          <span style={{ display: 'inline-block', width: 46, height: 32, verticalAlign: 'middle', overflow: 'hidden', margin: '0 6px' }}>
            <img src={MEDIA.readingCorner} alt="" />
          </span>{' '}
          SE UNE A LA EBANISTERÍA ARQUITECTÓNICA. CLOSETS,{' '}
          <span style={{ display: 'inline-block', width: 46, height: 32, verticalAlign: 'middle', overflow: 'hidden', margin: '0 6px' }}>
            <img src={MEDIA.dressingArea} alt="" />
          </span>{' '}
          COCINAS Y MOBILIARIO A MEDIDA QUE COMBINAN FORMA Y FUNCIÓN.
        </h2>
      </section>

      {/* SECCIÓN OSCURA CON 2 VENTANAS BLANCAS Y MÉTRICAS 120+ / 70+ / 80+ (d4.webp) */}
      <section style={{ position: 'relative', padding: '90px 0', background: '#2A2521', color: '#FFFFFF' }}>
        <div className="arch-wrap">
          <div style={{ display: 'grid', gridTemplateColumns: '0.38fr 0.62fr', gap: 40, alignItems: 'center' }}>
            <div>
              <h2 style={{ fontSize: '2.2rem', fontWeight: 300, textTransform: 'uppercase', lineHeight: 1.15, marginBottom: 18 }}>
                CONSTRUIDO PARA LA PERFECCIÓN
              </h2>
              <p style={{ fontSize: '0.84rem', opacity: 0.78, lineHeight: 1.6 }}>
                Trabajamos estrechamente con arquitectos, interioristas y clientes privados en Santo Domingo para desarrollar piezas y espacios a la medida exacta de cada visión.
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
              <div style={{ background: '#F4F1EA', padding: 12, color: '#1A1917' }}>
                <div style={{ aspectRatio: '4 / 3.8', overflow: 'hidden', marginBottom: 10 }}>
                  <img src={MEDIA.featuredMain} alt="" />
                </div>
                <div style={{ fontSize: '0.8rem', fontWeight: 500 }}>{DATA.services?.[0]?.title || 'Walk-in Closets & Orden'}</div>
              </div>
              <div style={{ background: '#F4F1EA', padding: 12, color: '#1A1917' }}>
                <div style={{ aspectRatio: '4 / 3.8', overflow: 'hidden', marginBottom: 10 }}>
                  <img src={MEDIA.bathroomDetail} alt="" />
                </div>
                <div style={{ fontSize: '0.8rem', fontWeight: 500 }}>{DATA.services?.[1]?.title || 'Cocinas & Mobiliario'}</div>
              </div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 32, marginTop: 64, paddingTop: 32, borderTop: '1px solid rgba(255,255,255,0.16)' }}>
            <div>
              <div style={{ fontSize: '0.68rem', letterSpacing: '0.14em', opacity: 0.7 }}>PROYECTOS</div>
              <div style={{ fontSize: '2.8rem', fontWeight: 300 }}>120+</div>
            </div>
            <div>
              <div style={{ fontSize: '0.68rem', letterSpacing: '0.14em', opacity: 0.7 }}>DISEÑOS A MEDIDA</div>
              <div style={{ fontSize: '2.8rem', fontWeight: 300 }}>100%</div>
            </div>
            <div>
              <div style={{ fontSize: '0.68rem', letterSpacing: '0.14em', opacity: 0.7 }}>UBICACIÓN</div>
              <div style={{ fontSize: '2.8rem', fontWeight: 300 }}>S.D.</div>
            </div>
          </div>
        </div>
      </section>

      {/* ESPACIOS CON PLANO CAD SUPERPUESTO AL CENTRO (d4.webp) */}
      <section id="espacios" style={{ padding: '100px 0' }}>
        <div className="arch-wrap">
          <h2 style={{ fontSize: '1.6rem', fontWeight: 400, textTransform: 'uppercase', marginBottom: 40 }}>
            ESPACIOS DE AUTOR
          </h2>

          {[
            { img: MEDIA.livingWide, title: DATA.cases?.[0]?.title || 'Arquitectura de Closets & Vestidores', desc: DATA.cases?.[0]?.solution || 'Sistemas modulares en madera noble con iluminación LED empotrada y herrajes de precisión.' },
            { img: MEDIA.kitchenDetail, title: DATA.cases?.[1]?.title || 'Cocinas & Cava a Medida', desc: DATA.cases?.[1]?.solution || 'Integración de superficies de piedra sinterizada, frentes en roble curado y almacenamiento inteligente.' }
          ].map((sp, i) => (
            <div key={i} className="collison-space-card">
              <div className="collison-space-visual">
                <img src={sp.img} alt={sp.title} />
                <div className="collison-floating-sketch">
                  <svg width="100%" height="90" viewBox="0 0 160 90" fill="none" stroke="#1A1917" strokeWidth="0.9">
                    <rect x="10" y="25" width="140" height="55" />
                    <line x1="45" y1="25" x2="45" y2="80" />
                    <line x1="90" y1="25" x2="90" y2="80" />
                    <line x1="125" y1="25" x2="125" y2="80" />
                    <rect x="55" y="10" width="30" height="15" />
                  </svg>
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '12px 0' }}>
                <div>
                  <h3 style={{ fontSize: '1rem', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 12 }}>{sp.title}</h3>
                  <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>{sp.desc}</p>
                </div>
                <div>
                  <a href={waUrl} target="_blank" rel="noopener noreferrer" style={{ fontSize: '0.74rem', letterSpacing: '0.12em', textTransform: 'uppercase', borderBottom: '1px solid #1A1917', paddingBottom: 4 }}>
                    COTIZAR PROYECTO ↗
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer style={{ background: '#22211F', color: '#F5F2EB', padding: '72px 0 16px' }}>
        <div className="arch-wrap">
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 32, paddingBottom: 56 }}>
            <div style={{ maxWidth: 320, fontSize: '1.1rem', lineHeight: 1.4 }}>
              Estética atemporal, orden y confort para tu hogar y espacio de trabajo en Santo Domingo.
            </div>
            <div style={{ fontSize: '0.82rem', opacity: 0.8 }}>
              <div>{DATA.contact?.address}</div>
              <div style={{ marginTop: 6 }}>{DATA.contact?.phoneDisplay}</div>
            </div>
          </div>
          <div className="collison-giant-title" style={{ padding: 0 }}>
            {DATA.businessName}
          </div>
        </div>
      </footer>
    </div>
  );
}

/* ============================================================================
   4. PLANTILLA FAHRENHEIT HORIZON (Fiel 1:1 a d3.webp)
   ============================================================================ */
function TemplateFahrenheit({ waUrl, onSelectService }) {
  return (
    <div style={{ background: '#ECECEB', color: '#141414' }}>
      <header style={{ padding: '24px 0' }}>
        <div className="arch-wrap" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <a href="#" style={{ fontSize: '1.15rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase' }}>
            {DATA.businessName}
          </a>
          <nav style={{ display: 'flex', gap: 28, fontSize: '0.72rem', letterSpacing: '0.14em', textTransform: 'uppercase' }}>
            <a href="#proyectos">PROYECTOS</a>
            <a href="#directorio">ÍNDICE</a>
            <a href="#estudio">ESTUDIO</a>
            <a href={waUrl} target="_blank" rel="noopener noreferrer">CONTACTO</a>
          </nav>
        </div>
      </header>

      {/* HERO CON 2 TARJETAS INCRUSTADAS EN ESQUINA INFERIOR DERECHA (d3.webp) */}
      <section className="arch-wrap">
        <div className="fahr-hero-frame">
          <img src={MEDIA.heroPanorama} alt={DATA.businessName} />
          <div className="fahr-hero-insets">
            <div className="fahr-inset-card">
              <img src={MEDIA.readingCorner} alt="" />
            </div>
            <div className="fahr-inset-card">
              <img src={MEDIA.dressingArea} alt="" />
            </div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32, padding: '24px 0 72px', alignItems: 'start' }}>
          <div style={{ fontSize: '0.76rem', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
            LA VISIÓN DETRÁS DE<br />{DATA.businessName}
          </div>
          <div>
            <p style={{ fontSize: '0.82rem', color: '#555', marginBottom: 18 }}>
              {DATA.hero?.subtitle || DATA.tagline}
            </p>
            <a href={waUrl} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid #141414', paddingTop: 10, fontSize: '0.72rem', letterSpacing: '0.12em', fontWeight: 600 }}>
              <span>INICIAR PROYECTO</span>
              <span>→</span>
            </a>
          </div>
        </div>
      </section>

      {/* TRÍPTICO VERTICAL DE 3 COLUMNAS (Introducing Project d3.webp) */}
      <section id="proyectos" className="arch-wrap" style={{ paddingBottom: 88 }}>
        <div style={{ fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 16 }}>
          OBRAS SELECCIONADAS
        </div>
        <div className="fahr-triptych">
          {[
            { img: MEDIA.featuredMain, title: DATA.cases?.[0]?.title || 'OBRA 01', loc: 'PIANTINI, SANTO DOMINGO', area: DATA.cases?.[0]?.time || '450 M²' },
            { img: MEDIA.bedroomWide, title: DATA.cases?.[1]?.title || 'OBRA 02', loc: 'SERRALLÉS, SANTO DOMINGO', area: DATA.cases?.[1]?.time || '620 M²' },
            { img: MEDIA.kitchenDetail, title: DATA.cases?.[2]?.title || 'OBRA 03', loc: 'CASA DE CAMPO, R.D.', area: DATA.cases?.[2]?.time || '540 M²' }
          ].map((col, idx) => (
            <div key={idx}>
              <div style={{ aspectRatio: '3 / 4.2', overflow: 'hidden', marginBottom: 12 }}>
                <img src={col.img} alt={col.title} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                <strong>{col.title}</strong>
                <span style={{ color: '#666' }}>{col.loc}</span>
              </div>
              <div style={{ textAlign: 'right', fontSize: '0.68rem', color: '#666', marginTop: 2 }}>{col.area}</div>
            </div>
          ))}
        </div>
      </section>

      {/* PANORAMA ANCHO + DIRECTORIO DE 2 COLUMNAS (d3.webp) */}
      <section id="directorio" className="arch-wrap" style={{ paddingBottom: 96 }}>
        <div style={{ aspectRatio: '21 / 8.5', overflow: 'hidden', marginBottom: 24 }}>
          <img src={MEDIA.heroInterior} alt="" />
        </div>
        <div className="fahr-dir-grid">
          {(DATA.services || []).map((srv, idx) => (
            <div
              key={idx}
              onClick={() => onSelectService && onSelectService(srv.slug)}
              style={{ borderBottom: '1px solid rgba(0,0,0,0.15)', paddingBottom: 12, cursor: 'pointer' }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.74rem', fontWeight: 600, textTransform: 'uppercase' }}>
                <span>{srv.title}</span>
                <span>→</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.68rem', color: '#666', marginTop: 6 }}>
                <span>{srv.deliverable}</span>
                <span>{srv.duration}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* EL CREADOR / DIRECCIÓN SPLIT (d3.webp) */}
      <section id="estudio" className="arch-wrap" style={{ paddingBottom: 96 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'center' }}>
          <div style={{ aspectRatio: '4 / 4.8', overflow: 'hidden' }}>
            <img src={MEDIA.bathroomDetail} alt="" />
          </div>
          <div style={{ padding: '0 24px' }}>
            <div style={{ width: 170, aspectRatio: '1 / 1.15', overflow: 'hidden', margin: '0 auto 36px' }}>
              <img src={MEDIA.dressingArea} alt={DATA.specialist?.name} />
            </div>
            <div style={{ fontSize: '0.72rem', fontWeight: 600, textTransform: 'uppercase', marginBottom: 6 }}>DIRECCIÓN</div>
            <div style={{ fontSize: '0.82rem', color: '#555', marginBottom: 16 }}>{DATA.specialist?.name} — {DATA.specialist?.role}</div>
            <p style={{ fontSize: '0.8rem', color: '#555', lineHeight: 1.6, marginBottom: 24 }}>
              {DATA.specialist?.bioParagraph1}
            </p>
            <a href={waUrl} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid #141414', paddingTop: 10, fontSize: '0.72rem', fontWeight: 600 }}>
              <span>CONTACTAR ESTUDIO</span>
              <span>→</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
   5. PLANTILLA MODEXAN SWISS [01] (Fiel 1:1 a d17.webp)
   ============================================================================ */
function TemplateModexan({ waUrl, onSelectService }) {
  return (
    <div style={{ background: '#E5E4DF', color: '#151514' }}>
      {/* HERO [01] */}
      <section style={{ position: 'relative', minHeight: '82vh', background: '#151514', color: '#FFF', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '26px 0 64px' }}>
        <div style={{ position: 'absolute', inset: 0, opacity: 0.55 }}>
          <img src={MEDIA.heroPanorama} alt={DATA.businessName} />
        </div>
        <div className="arch-wrap" style={{ position: 'relative', zIndex: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <strong>{DATA.businessName}</strong>
          <a href={waUrl} target="_blank" rel="noopener noreferrer" style={{ fontSize: '0.78rem' }}>Contacto ↗</a>
        </div>
        <div className="arch-wrap" style={{ position: 'relative', zIndex: 2, display: 'grid', gridTemplateColumns: '90px 1fr', gap: 32, alignItems: 'start' }}>
          <span className="modexan-idx" style={{ color: 'rgba(255,255,255,0.7)' }}>[01]</span>
          <div>
            <h1 style={{ fontSize: 'clamp(2.6rem, 5vw, 4.4rem)', fontWeight: 400, lineHeight: 1.05, maxWidth: 680, marginBottom: 24 }}>
              {DATA.hero?.headlinePart1} {DATA.hero?.headlineAccent}
            </h1>
            <a href={waUrl} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-block', background: '#FFF', color: '#151514', padding: '12px 24px', fontSize: '0.8rem', fontWeight: 500 }}>
              Agendar Llamada
            </a>
          </div>
        </div>
      </section>

      <div className="arch-wrap">
        {/* [02] MANIFIESTO BICOLOR */}
        <section className="modexan-sec-grid">
          <span className="modexan-idx">[02]</span>
          <div>
            <h2 style={{ fontSize: 'clamp(1.7rem, 2.9vw, 2.5rem)', fontWeight: 400, lineHeight: 1.25, maxWidth: 820 }}>
              En {DATA.businessName}, proyectamos espacios que fusionan innovación, orden funcional{' '}
              <span style={{ color: '#7A7872' }}>y belleza atemporal. Creamos arquitectura e interiorismo que elevan el día a día en Santo Domingo.</span>
            </h2>
          </div>
        </section>

        {/* [03] POR QUÉ ELEGIRNOS CON FOTO ROTADA (d17.webp) */}
        <section className="modexan-sec-grid">
          <span className="modexan-idx">[03]</span>
          <div>
            <h2 className="auren-h2" style={{ marginBottom: 36 }}>Áreas de Especialización</h2>
            {(DATA.services || []).map((srv, idx) => (
              <div
                key={idx}
                onClick={() => onSelectService && onSelectService(srv.slug)}
                style={{ padding: '22px 0', borderTop: '1px solid var(--line-light)', display: 'grid', gridTemplateColumns: idx === 1 ? '1fr 220px 1.2fr' : '1fr', gap: 28, alignItems: 'center', cursor: 'pointer' }}
              >
                <div style={{ fontWeight: 500 }}>{srv.title} →</div>
                {idx === 1 && (
                  <div style={{ aspectRatio: '4 / 3', overflow: 'hidden', transform: 'rotate(-3deg)', boxShadow: '0 14px 30px rgba(0,0,0,0.15)' }}>
                    <img src={(srv.photos && srv.photos[0]) || MEDIA.readingCorner} alt="" />
                  </div>
                )}
                {idx === 1 && (
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{srv.description}</p>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* [04] FEATURED PROJECT DOSSIER CARD (d17.webp) */}
        <section className="modexan-sec-grid">
          <span className="modexan-idx">[04]</span>
          <div>
            <h2 className="auren-h2" style={{ marginBottom: 32 }}>Obras Seleccionadas</h2>
            <div style={{ position: 'relative', padding: '56px 24px', background: '#1D1D1B' }}>
              <div style={{ position: 'absolute', inset: 0, opacity: 0.38 }}>
                <img src={MEDIA.darkBackdrop} alt="" />
              </div>
              <div style={{ position: 'relative', zIndex: 2, maxWidth: 420, margin: '0 auto', background: '#FFFFFF', color: '#151514', padding: 28 }}>
                <div style={{ textAlign: 'center', fontSize: '0.7rem', color: '#777', marginBottom: 6 }}>[ 01 / 03 ]</div>
                <div style={{ textAlign: 'center', fontWeight: 500, marginBottom: 16 }}>Proyectos Destacados</div>
                <div style={{ aspectRatio: '4 / 3', overflow: 'hidden', marginBottom: 16 }}>
                  <img src={MEDIA.featuredMain} alt="" />
                </div>
                <div style={{ fontWeight: 600, marginBottom: 6 }}>{DATA.cases?.[0]?.title || 'Obra Principal'}</div>
                <p style={{ fontSize: '0.78rem', color: '#666' }}>{DATA.cases?.[0]?.solution || DATA.tagline}</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default function App() {
  const [activeServiceSlug, setActiveServiceSlug] = useState(() => {
    if (typeof window !== 'undefined' && window.location.hash.startsWith('#servicio/')) {
      return window.location.hash.replace('#servicio/', '');
    }
    return null;
  });

  const params = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
  const urlTemplate = params?.get('template');
  const activeTemplate = urlTemplate || DEFAULT_TEMPLATE || 'arch-ergonomica';
  const waUrl = DATA.contact?.whatsappNumber
    ? `https://wa.me/${DATA.contact.whatsappNumber}?text=${encodeURIComponent(DATA.contact?.whatsappPrefill || 'Hola, me gustaría conversar sobre un proyecto.')}`
    : (DATA.contact?.instagramUrl || `https://www.instagram.com/${DATA.handle}/`);

  // Manejo de rutas y activación rápida de elementos visibles
  useEffect(() => {
    const onHashChange = () => {
      if (window.location.hash.startsWith('#servicio/')) {
        setActiveServiceSlug(window.location.hash.replace('#servicio/', ''));
      } else if (!window.location.hash || window.location.hash === '#inicio') {
        setActiveServiceSlug(null);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => {
      window.removeEventListener('hashchange', onHashChange);
    };
  }, []);

  // Activar elementos visibles (.reveal) al hacer scroll
  useEffect(() => {
    if (typeof window === 'undefined') return;
    window.scrollTo(0, 0);

    const checkVisible = () => {
      const elements = document.querySelectorAll('.reveal:not(.active)');
      const windowH = window.innerHeight;
      elements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top <= windowH * 0.92) {
          el.classList.add('active');
        }
      });
    };

    checkVisible();
    const timer = setTimeout(checkVisible, 80);
    window.addEventListener('scroll', checkVisible, { passive: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', checkVisible);
    };
  }, [activeServiceSlug, activeTemplate]);

  const handleSelectService = (slug) => {
    if (!slug) {
      setActiveServiceSlug(null);
      if (typeof window !== 'undefined') {
        window.history.pushState(null, '', window.location.pathname + window.location.search);
      }
      return;
    }
    setActiveServiceSlug(slug);
    if (typeof window !== 'undefined') {
      window.location.hash = `#servicio/${slug}`;
    }
  };

  const activeService = activeServiceSlug
    ? (DATA.services || []).find((s) => s.slug === activeServiceSlug)
    : null;

  if (activeService) {
    return (
      <ServiceDetailPage
        service={activeService}
        allServices={DATA.services || []}
        onSelectService={handleSelectService}
        onBackHome={() => handleSelectService(null)}
        waUrl={waUrl}
      />
    );
  }

  let mainContent = <TemplateAuren waUrl={waUrl} onSelectService={handleSelectService} />;
  if (activeTemplate === 'arch-ergonomica') mainContent = <TemplateErgonomica waUrl={waUrl} onSelectService={handleSelectService} />;
  else if (activeTemplate === 'arch-renova') mainContent = <TemplateRenova waUrl={waUrl} onSelectService={handleSelectService} />;
  else if (activeTemplate === 'arch-collison') mainContent = <TemplateCollison waUrl={waUrl} onSelectService={handleSelectService} />;
  else if (activeTemplate === 'arch-fahrenheit') mainContent = <TemplateFahrenheit waUrl={waUrl} onSelectService={handleSelectService} />;
  else if (activeTemplate === 'arch-modexan') mainContent = <TemplateModexan waUrl={waUrl} onSelectService={handleSelectService} />;

  return (
    <>
      {mainContent}
      <section style={{ background: '#0B0C0E', padding: '72px 5%' }}>
        <div style={{ maxWidth: 1400, margin: '0 auto' }}>
          <TechnicalSchematic />
        </div>
      </section>
    </>
  );
}
