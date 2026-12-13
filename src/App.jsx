import React, { useState, useEffect, useRef } from 'react';
import { ArrowUpRight, ArrowRight, Plus, Minus } from 'lucide-react';
import { TechnicalSchematic, BespokeServiceIcon } from './components/BrandVisuals';

const DATA = {
  "handle": "jmlarquicasa",
  "businessName": "JML ARQUICASA",
  "legalOrFullTitle": "JML ARQUICASA SRL - Arquitectura y Construcción",
  "tagline": "Empresa de Arquitectura y Construcción. Inmobiliaria. R.D. 🇩🇴",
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
        "value": "Arquitectura, Construcción, Inmobiliaria, Arte + Decoración, Diseño, Supervisión",
        "source": "instagram_bio / highlights"
      },
      {
        "label": "Sectores / Ubicaciones Detectadas",
        "value": "27 Febrero con Tiradentes (Plaza Merengue), Torre Analia, Evaristo Morales, Naco, Los Próceres, Villa Mella, Santo Domingo Norte, Santo Domingo Este, Isabel Villas",
        "source": "instagram_locations / captions"
      },
      {
        "label": "Materiales o Detalles Técnicos Detectados",
        "value": "Madera, estructuras metálicas, instalaciones eléctricas y sanitarias, sheetrock, plafones, arte en madera, cuadros abstractos",
        "source": "instagram_captions / flyers OCR"
      }
    ],
    "detectedLocations": [
      "27 de Febrero esq. Tiradentes (Plaza Merengue)",
      "Torre Analia",
      "Evaristo Morales",
      "Naco",
      "Los Próceres",
      "Villa Mella",
      "Santo Domingo Norte",
      "Santo Domingo Este",
      "Isabel Villas"
    ],
    "detectedMaterials": [
      "Madera",
      "Estructuras metálicas",
      "Sheetrock",
      "Concreto",
      "Pintura exterior"
    ],
    "detectedProjectsFromCaptions": [
      "Consultorios Amerident Sucursal Lincoln",
      "Salón Multiusos Villa Mella - Proyecto Villa Esperanza",
      "Edificio Multiusos Villa Esperanza",
      "Centro Educativo Comunitario en Santo Domingo Norte",
      "Templo Iglesia Bautista Fundamental Cristiana",
      "Centro Educativo Comunidad de Esperanza",
      "Apartamentos en Evaristo Morales",
      "Ampliación Amerident clínica Naco",
      "Oficinas Administrativas Grupo Amerident Naco",
      "Sucursal Amerident Los Próceres",
      "Local Rolling - Hummus Naco",
      "Iglesia de Convertidos a Cristo",
      "Salón Multiusos ICC",
      "Rolling Galerías 360",
      "Rolling Steaks and Burgers Galerías 360",
      "Torre IWA",
      "Omi Store"
    ],
    "verifiedClaims": {
      "acceptedInsurers": [],
      "businessHours": "",
      "branches": [
        "27 de Febrero con Tiradentes, Plaza Merengue, Santo Domingo"
      ],
      "teamMembers": [
        {
          "name": "Arq. Josué Mallén Lizardo",
          "role": "Arquitecto / Director"
        }
      ],
      "carriedBrandsOrTech": [],
      "certificationsOrAwards": [],
      "pricingOrPlans": [
        "Presupuesto sin costo para pintura de edificios",
        "Cuadros abstractos a RD$7,500 unidad"
      ]
    },
    "missingFields": [
      "Dirección exacta de oficina principal",
      "Correo electrónico público",
      "Horario de atención presencial"
    ],
    "graphicFactsCount": 3,
    "acceptsInsurance": false,
    "acceptedInsurers": [],
    "clientLogos": []
  },
  "specialist": {
    "name": "Arq. Josué Mallén Lizardo",
    "role": "Arquitectura, Construcción e Interiorismo",
    "bioParagraph1": "JML ARQUICASA es una empresa de arquitectura, construcción e inmobiliaria en la República Dominicana liderada por el arquitecto Josué Mallén Lizardo. Con más de 15 años de experiencia en el sector de la construcción, la firma desarrolla proyectos residenciales, comerciales, corporativos, institucionales y religiosos con un enfoque de excelencia.",
    "bioParagraph2": "Su oferta abarca desde el diseño arquitectónico y de interiores hasta la ejecución estructural, supervisión de obras, remodelaciones, pintura de edificios y la creación de elementos artísticos en madera y decoración personalizada para cada espacio.",
    "quote": "Nuestra meta es hacer una arquitectura de excelencia que haga que tu inversión perdure en el tiempo."
  },
  "stats": [
    {
      "num": "+15 años",
      "label": "de experiencia en construcción"
    },
    {
      "num": "181+",
      "label": "proyectos y publicaciones en portafolio"
    },
    {
      "num": "100%",
      "label": "compromiso con la calidad y supervisión"
    }
  ],
  "contact": {
    "whatsappNumber": "8093890799",
    "whatsappPrefill": "Hola, vi el portafolio web de JML ARQUICASA y me gustaría conversar sobre un proyecto.",
    "phoneDisplay": "809-389-0799",
    "address": "27 de Febrero con Tiradentes, Plaza Merengue, Santo Domingo",
    "addressFull": "27 de Febrero con Tiradentes, Plaza Merengue, Santo Domingo",
    "sector": "Naco / 27 de Febrero",
    "email": "",
    "instagramUrl": "https://www.instagram.com/jmlarquicasa/",
    "hours": ""
  },
  "hero": {
    "kicker": "Arquitectura · Construcción · Inmobiliaria",
    "headlinePart1": "Arquitectura de excelencia que",
    "headlineAccent": "perdura en el tiempo",
    "subtitle": "Empresa especializada en diseño arquitectónico, construcción, supervisión de obras y diseño de interiores en la República Dominicana.",
    "primaryCta": "Solicitar cotización",
    "heroSlides": [
      "./media/post_3.jpg",
      "./media/post_4.jpg",
      "./media/post_6.jpg",
      "./media/post_9.jpg"
    ]
  },
  "manifesto": {
    "kicker": "filosofía de diseño",
    "quotePart1": "Diseñamos espacios con propósito y visión donde",
    "quoteItalic": "cada inversión perdura",
    "body": "Abordamos cada obra integrando la ingeniería estructural, la funcionalidad arquitectónica y el detalle estético para transformar espacios residenciales, comerciales e institucionales.",
    "ctaText": "Explorar servicios",
    "ctaServiceSlug": "diseno-arquitectonico-planos",
    "photo": "/clients/jmlarquicasa/raw/post_4.jpg"
  },
  "dataSheet": {
    "projectName": "JML ARQUICASA SRL",
    "location": "Santo Domingo y distintas zonas del país, R.D.",
    "area": "Residencial, Comercial, Institucional y Corporativo",
    "typology": "Diseño, Construcción, Interiores y Supervisión",
    "scope": "Arquitectura, Construcción, Inmobiliaria y Arte Decorativo",
    "materials": "Madera, estructuras metálicas, sheetrock y acabados contemporáneos"
  },
  "services": [
    {
      "slug": "diseno-arquitectonico-planos",
      "number": "01",
      "title": "Diseño Arquitectónico y Planos",
      "kicker": "proyección y planificación",
      "heroTitlePart1": "DISEÑO ARQUITECTÓNICO Y",
      "heroTitleItalic": "planos detallados",
      "patientQuote": "Necesito desarrollar los planos de mi proyecto con rigor técnico y visión espacial.",
      "description": "Elaboración integral de proyectos arquitectónicos con un manejo preciso de la volumetría, la distribución espacial y la estética contemporánea.",
      "challengeTitle": "El rigor en",
      "challengeItalic": "la planificación",
      "challengeParagraph1": "Cada proyecto parte de un análisis detallado de las necesidades del cliente y las normativas vigentes.",
      "challengeParagraph2": "Garantizamos una planimetría completa para una ejecución de obra sin contratiempos.",
      "features": [
        {
          "title": "Planos Arquitectónicos",
          "desc": "Distribución optimizada y diseño de fachadas."
        },
        {
          "title": "Planos Estructurales y Eléctricos",
          "desc": "Cálculo estructural e instalaciones sanitarias y eléctricas."
        },
        {
          "title": "Perspectivas y 3D",
          "desc": "Visualización fotorrealista previa a la construcción."
        }
      ],
      "deliverable": "Set completo de planos y permisos",
      "imageCategory": "diseno-arquitectonico",
      "photos": [
        "./media/post_4.jpg"
      ]
    },
    {
      "slug": "construccion-supervision-obras",
      "number": "02",
      "title": "Construcción y Supervisión de Obras",
      "kicker": "ejecución profesional",
      "heroTitlePart1": "CONSTRUCCIÓN Y",
      "heroTitleItalic": "supervisión experta",
      "patientQuote": "Busco una constructora con experiencia para levantar mi edificio o local comercial.",
      "description": "Ejecución de obras civiles residenciales, comerciales e institucionales con rigurosa supervisión en cada etapa constructiva.",
      "challengeTitle": "Control total de",
      "challengeItalic": "la ejecución",
      "challengeParagraph1": "Supervisamos directamente cada fase desde los cimientos hasta los acabados finales.",
      "challengeParagraph2": "Más de 15 años de experiencia avalan nuestra capacidad de entrega en tiempo y forma.",
      "features": [
        {
          "title": "Edificios y Torres",
          "desc": "Construcción de estructuras de hormigón y metálicas."
        },
        {
          "title": "Proyectos Institucionales",
          "desc": "Centros educativos, templos y salones multiusos."
        },
        {
          "title": "Mantenimiento y Pintura",
          "desc": "Pintura exterior de torres y edificios con equipos especializados."
        }
      ],
      "deliverable": "Obra terminada bajo estándares de calidad",
      "imageCategory": "construccion-supervision",
      "photos": [
        "./media/post_13.jpg"
      ]
    },
    {
      "slug": "diseno-interiores-remodelacion",
      "number": "03",
      "title": "Diseño de Interiores y Remodelación",
      "kicker": "espacios con identidad",
      "heroTitlePart1": "DISEÑO DE INTERIORES Y",
      "heroTitleItalic": "remodelación",
      "patientQuote": "Quiero transformar el interior de mi residencia, clínica u oficina corporativa.",
      "description": "Transformación de espacios comerciales, consultorios, oficinas y áreas residenciales con soluciones en madera, iluminación y mobiliario a medida.",
      "challengeTitle": "Ambientes que",
      "challengeItalic": "inspiran",
      "challengeParagraph1": "Optimizamos la circulación y la atmósfera visual de cada ambiente corporativo o residencial.",
      "challengeParagraph2": "Uso de detalles en madera, plafones en sheetrock e iluminación indirecta.",
      "features": [
        {
          "title": "Locales Comerciales y Clínicas",
          "desc": "Diseño interior para marcas, restaurantes y centros de salud."
        },
        {
          "title": "Trabajos en Madera y Sheetrock",
          "desc": "Revestimiento de paredes, plafones y mobiliario decorativo."
        },
        {
          "title": "Arte Decorativo",
          "desc": "Cuadros abstractos y piezas de arte creadas por el Arq. Josué Mallén."
        }
      ],
      "deliverable": "Espacio interior completamente amueblado y equipado",
      "imageCategory": "diseno-interiores",
      "photos": [
        "./media/post_3.jpg",
        "./media/post_4.jpg",
        "./media/post_6.jpg",
        "./media/post_9.jpg"
      ]
    },
    {
      "slug": "promocion-inmobiliaria",
      "number": "04",
      "title": "Promoción Inmobiliaria",
      "kicker": "inversión segura",
      "heroTitlePart1": "PROYECTOS INMOBILIARIOS DE",
      "heroTitleItalic": "alta rentabilidad",
      "patientQuote": "Deseo invertir en apartamentos con ubicación estratégica y excelente diseño.",
      "description": "Desarrollo y comercialización de proyectos inmobiliarios residenciales en zonas de alta valorización como Evaristo Morales.",
      "challengeTitle": "Invierte en",
      "challengeItalic": "el lugar correcto",
      "challengeParagraph1": "Seleccionamos ubicaciones privilegiadas para garantizar que tu inversión perdure y genere valor.",
      "challengeParagraph2": "Residencias diseñadas bajo estrictos parámetros de confort y modernidad.",
      "features": [
        {
          "title": "Apartamentos en Evaristo Morales",
          "desc": "Unidades de 1, 2 y 3 habitaciones con entrega programada."
        },
        {
          "title": "Asesoría de Inversión",
          "desc": "Acompañamiento en todo el proceso de adquisición."
        }
      ],
      "deliverable": "Inmueble escriturado y construido con estándar JML",
      "imageCategory": "inmobiliaria",
      "photos": [
        "./media/post_33.jpg"
      ]
    }
  ],
  "cases": [
    {
      "code": "CASO 01",
      "title": "Consultorios Amerident",
      "titleItalic": "Sucursal Lincoln",
      "category": "Comercial y Corporativo",
      "location": "Sucursal Lincoln, Santo Domingo",
      "challenge": "Creación de un nuevo concepto de atención al cliente y diseño interior para consultorios odontológicos.",
      "solution": "Diseño interior corporativo con líneas limpias, iluminación integrada y áreas de recepción optimizadas.",
      "time": "Obra Ejecutada",
      "photos": [
        "./media/post_3.jpg",
        "./media/post_25.jpg",
        "./media/post_34.jpg",
        "./media/post_35.jpg"
      ]
    },
    {
      "code": "CASO 02",
      "title": "Edificio Multiusos - Proyecto Villa Esperanza",
      "titleItalic": "Villa Mella",
      "category": "Construcción y Supervisión",
      "location": "Villa Mella, Santo Domingo Norte",
      "challenge": "Diseño y levantamiento de estructura metálica y techado para salón multiusos y edificio comunal.",
      "solution": "Construcción de estructura metálica de gran formato con cubiertas especializadas y espacios diáfanos.",
      "time": "Obra Ejecutada",
      "photos": [
        "./media/post_1.jpg",
        "./media/post_10.jpg",
        "./media/post_26.jpg"
      ]
    },
    {
      "code": "CASO 03",
      "title": "Local Rolling - Hummus",
      "titleItalic": "Naco",
      "category": "Comercial y Gastronómico",
      "location": "Naco, Santo Domingo",
      "challenge": "Diseño y construcción de local comercial para cadena gastronómica con acabados en madera.",
      "solution": "Ejecución integral de arquitectura comercial, barras, revestimientos murales e iluminación ambiental.",
      "time": "Obra Ejecutada",
      "photos": [
        "./media/post_4.jpg",
        "./media/post_36.jpg"
      ]
    },
    {
      "code": "CASO 04",
      "title": "Apartamentos en Evaristo Morales",
      "titleItalic": "Evaristo Morales",
      "category": "Arquitectura Residencial",
      "location": "Evaristo Morales, Santo Domingo",
      "challenge": "Desarrollo inmobiliario de apartamentos de 1, 2 y 3 habitaciones.",
      "solution": "Proyecto residencial contemporáneo con distribuciones funcionales y acabados de alta gama.",
      "time": "Entrega Octubre 2026",
      "photos": [
        "./media/post_33.jpg"
      ]
    }
  ],
  "process": [
    {
      "step": "01",
      "title": "Consulta y Planificación",
      "desc": "Escuchamos tus requerimientos, analizamos el espacio o terreno y definimos el alcance y presupuesto sin costo."
    },
    {
      "step": "02",
      "title": "Diseño y Presupuesto",
      "desc": "Elaboramos los planos arquitectónicos, estructurales, eléctricos y las perspectivas 3D junto con la cotización detallada."
    },
    {
      "step": "03",
      "title": "Construcción y Ejecución",
      "desc": "Llevamos a cabo la obra civil, remodelación o diseño interior con supervisión profesional directa hasta la entrega final."
    }
  ],
  "testimonials": [],
  "faqs": [
    {
      "q": "¿Qué servicios ofrece JML ARQUICASA?",
      "a": "Ofrecemos servicios de diseño arquitectónico, elaboración de planos (estructurales, eléctricos, sanitarios), construcción y supervisión de obras, diseño de interiores, remodelaciones, pintura de edificios y promoción inmobiliaria."
    },
    {
      "q": "¿En qué zonas de la República Dominicana operan?",
      "a": "Desarrollamos proyectos en el Distrito Nacional y la provincia de Santo Domingo, incluyendo sectores como Naco, Evaristo Morales, Los Próceres, Villa Mella, Santo Domingo Norte y Santo Domingo Este."
    },
    {
      "q": "¿Cómo puedo solicitar un presupuesto para mi proyecto?",
      "a": "Puedes comunicarte directamente al teléfono o WhatsApp 809-389-0799 para coordinar una evaluación y recibir un presupuesto sin costo."
    }
  ],
  "humanQuestions": [],
  "brand": {
    "aestheticName": "Monolith Precision & Light",
    "visualDirection": "clean-precision",
    "themeMode": "contrast-hybrid",
    "designConcept": {
      "world": "Concrete textures, blueprint vellum, and the interplay of clinical white surfaces with warm architectural lighting.",
      "character": "Structural, Luminous, Technical",
      "theMoment": "A 'Blueprint-to-Reality' transition where technical CAD lines overlay high-resolution project photography on scroll.",
      "surfaceTreatment": "architectural",
      "displayWeight": 500,
      "restraint": "No rounded corners exceeding 4px to maintain architectural structural integrity."
    },
    "siteArchitecture": {
      "businessModelArchetype": "Estudio de arquitectura y constructora",
      "navigationStyle": "Architectural top-bar with a centered logo, minimalist links (Proyectos, Servicios, El Estudio), and a high-contrast 'Cotizar Obra' button.",
      "heroComposition": "50/50 split: Left side features a dark background with the value proposition in white Montserrat; right side features a full-height vertical image of a flagship project (like Amerident or Evaristo Morales).",
      "pages": [
        {
          "route": "#/",
          "navLabel": "Inicio",
          "title": "Experiencia Principal · JML ARQUICASA",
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
          "title": "El Equipo y Espacio de JML ARQUICASA",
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
          "title": "Arquitectura y Construcción",
          "contentFocus": "Propuesta de valor: Diseño, construcción y supervisión con rigor técnico en R.D.",
          "layoutGeometry": "CSS Split-Screen Flexbox (50vw/50vw)",
          "surfaceTone": "primary",
          "surfaceVariant": "contrast"
        },
        {
          "id": "servicios-core",
          "title": "Ejes de Ejecución",
          "contentFocus": "Cuatro bloques técnicos: Diseño de Planos, Construcción, Interiores e Inmobiliaria.",
          "layoutGeometry": "CSS Grid 2x2 with hover-expand effect on technical icons.",
          "surfaceTone": "secondary",
          "surfaceVariant": "architectural"
        },
        {
          "id": "portafolio-obras",
          "title": "Obras Recientes",
          "contentFocus": "Casos reales: Consultorios Amerident, Edificio Villa Esperanza y locales comerciales.",
          "layoutGeometry": "Asymmetric Mosaic Grid (70/30 and 30/70 alternating rows).",
          "surfaceTone": "contrast",
          "surfaceVariant": "ambient"
        },
        {
          "id": "modulo-tecnico",
          "title": "Rigor en el Detalle",
          "contentFocus": "Interactividad con planos técnicos y renders de supervisión.",
          "layoutGeometry": "Full-width container with interactive hotspots for technical annotations.",
          "surfaceTone": "primary",
          "surfaceVariant": "mesh"
        },
        {
          "id": "inmobiliaria",
          "title": "Promoción Inmobiliaria",
          "contentFocus": "Venta de apartamentos en zonas exclusivas como Evaristo Morales.",
          "layoutGeometry": "Horizontal scroll gallery with property specs (m2, rooms, location).",
          "surfaceTone": "secondary",
          "surfaceVariant": "grain"
        },
        {
          "id": "contacto-directo",
          "title": "Inicie su Proyecto",
          "contentFocus": "CTA para WhatsApp y ubicación en Plaza Merengue.",
          "layoutGeometry": "Centered minimalist column with large typography.",
          "surfaceTone": "primary",
          "surfaceVariant": "contrast"
        }
      ],
      "footerStyle": "Deep black footer with a repeating 'JML ARQUICASA' marquee, office hours, and direct link to the 27 de Febrero branch."
    },
    "pairingId": "montserrat-plusjakarta",
    "fontStyleClass": "geometric-sans",
    "fontDisplay": "Montserrat",
    "fontSans": "Plus Jakarta Sans",
    "fontMono": "JetBrains Mono",
    "googleFontsUrl": "https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&family=Montserrat:wght@300;400;500;600;700&family=Plus+Jakarta+Sans:wght@300;400;500;600&display=swap",
    "typographyForensics": {
      "logoHasText": true,
      "logoLetterformClass": "geometric-sans",
      "feedTextClass": "geometric-sans",
      "observedTraits": "The logo uses a customized geometric sans-serif with a distinctive lowercase 'q' that merges into the 'u'. The subtext and social posts use a clean, high-x-height geometric sans similar to Montserrat or Helvetica, often bold and italicized in graphics.",
      "casingStyle": "mixed",
      "confidence": "high"
    },
    "webDetectedFonts": {
      "googleFontsUrls": [],
      "families": []
    },
    "heroArchetype": "split-immersive-frame",
    "tokens": {
      "radius": {
        "card": "2px",
        "media": "0px",
        "button": "4px",
        "badge": "2px"
      },
      "button": {
        "padding": "14px 30px",
        "fontSize": "0.95rem",
        "fontWeight": "600",
        "letterSpacing": "0.01em",
        "minHeight": "48px",
        "radius": "4px"
      },
      "spacing": {
        "sectionPyDesktop": "104px",
        "sectionPyMobile": "64px"
      }
    },
    "interactiveModule": {
      "needed": true,
      "type": "technical-schematic",
      "reason": "To showcase the 'Planos Arquitectónicos y Estructurales' service mentioned in their real posts, allowing users to see the technical depth behind the finished construction."
    },
    "logoAnalysis": {
      "dominantBgHex": "#F6F6F4",
      "primaryMarkHex": "#808080",
      "secondaryAccentHex": "#D4AF37",
      "geometryStyle": "geometric-block",
      "strokeWeight": "1.5px",
      "cornerRadius": "2px",
      "motifDescription": "A stylized building silhouette composed of three vertical blocks of varying heights with a 3D perspective effect, positioned above the 'uicasa' portion of the wordmark.",
      "iconDesignRule": "Trazos limpios fieles a la marca"
    },
    "palette": {
      "themeMode": "contrast-hybrid",
      "bgPrimary": "#F6F6F4",
      "bgSecondary": "#F8F9FA",
      "bgContrast": "#121417",
      "bgWarm": "#F6F6F4",
      "bgDark": "#121417",
      "textPrimary": "#121417",
      "textDark": "#121417",
      "textMuted": "#4E5459",
      "textLight": "#F6F7F8",
      "textOnContrast": "#F6F7F8",
      "accent": "#808080",
      "accentHover": "#FFFFFF",
      "accentSoft": "#27272A",
      "goldAccent": "#D4AF37",
      "borderHairline": "rgba(20, 22, 25, 0.11)"
    },
    "customVisualConcept": {
      "schematicType": "structural-blueprint",
      "title": "De la Idea al Plano",
      "subtitle": "Ingeniería de precisión en cada trazo",
      "annotations": [
        "Cálculo Estructural",
        "Distribución Eléctrica",
        "Optimización de Espacios",
        "Detalle de Acabados"
      ]
    },
    "sectionRhythm": [
      "Arquitectura y Construcción (primary/contrast): CSS Split-Screen Flexbox (50vw/50vw)",
      "Ejes de Ejecución (secondary/architectural): CSS Grid 2x2 with hover-expand effect on technical icons.",
      "Obras Recientes (contrast/ambient): Asymmetric Mosaic Grid (70/30 and 30/70 alternating rows).",
      "Rigor en el Detalle (primary/mesh): Full-width container with interactive hotspots for technical annotations.",
      "Promoción Inmobiliaria (secondary/grain): Horizontal scroll gallery with property specs (m2, rooms, location).",
      "Inicie su Proyecto (primary/contrast): Centered minimalist column with large typography."
    ],
    "inspirationRefs": [
      "/inspiration/architecture-interiors/d1.webp",
      "/inspiration/architecture-interiors/d2.webp",
      "/inspiration/architecture-interiors/d3.webp"
    ]
  },
  "templateId": "arch-auren",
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
      "location": "",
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
      "qualityReason": "Muestra un proceso constructivo en obra gris y estructura metálica, ideal para la sección de construcción pero no apto para portada.",
      "usableAs": [
        "result"
      ],
      "categorySlug": "construccion-supervision",
      "categoryLabel": "Construcción y Supervisión",
      "subject": "Obreros trabajando en la estructura metálica y techado de un edificio en construcción.",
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
      "extractedFactsFromGraphic": "¿Aún no has pintado tu edificio este año? Teléfono de contacto: (809) 389-0799. Presupuesto sin costo.",
      "isQuoteOrTextGraphic": true,
      "hasBrandTypography": false,
      "isConstructionOrRough": false,
      "isEventOrOffTopic": false,
      "isRawIntraoralOrSurgical": false,
      "isCollage": true,
      "hasWatermark": false,
      "beforeAfterRole": "single-split-collage",
      "recommendedSlot": "discard",
      "heroScore": 1,
      "qualityReason": "Es un flyer promocional tipo collage dividido entre 'Ahora' y 'Después de pintar' con textos superpuestos.",
      "usableAs": [
        "discard"
      ],
      "categorySlug": "grafico-texto",
      "categoryLabel": "Gráfico con Texto",
      "subject": "Flyer publicitario comparativo de un edificio antes y después de pintar con texto publicitario.",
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
      "qualityReason": "Fotografía profesional de interiorismo comercial terminado con gran iluminación y limpieza visual.",
      "usableAs": [
        "hero",
        "service",
        "project"
      ],
      "categorySlug": "diseno-interiores",
      "categoryLabel": "Diseño de Interiores",
      "subject": "Vista del área de recepción y pasillo de una clínica dental con diseño moderno de madera y detalles blancos.",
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
      "qualityReason": "Excelente toma nocturna o ambiental de diseño de interiores comercial con iluminación cálida y vegetación colgante.",
      "usableAs": [
        "hero",
        "service",
        "project"
      ],
      "categorySlug": "diseno-interiores",
      "categoryLabel": "Diseño de Interiores",
      "subject": "Interior de restaurante con techo decorado de listones de madera, plantas colgantes y luces colgantes.",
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
      "qualityReason": "Detalle limpio enfocado en el diseño de techo para terraza, excelente para mostrar acabados específicos.",
      "usableAs": [
        "service",
        "project"
      ],
      "categorySlug": "diseno-interiores",
      "categoryLabel": "Diseño de Interiores",
      "subject": "Primer plano del techo de una terraza con celosías de madera, luces colgantes e iluminación integrada.",
      "projectHint": ""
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
      "qualityReason": "Fotografía de alta gama de una sala residencial amueblada, mostrando arte en madera y una paleta de colores sofisticada.",
      "usableAs": [
        "hero",
        "service",
        "project"
      ],
      "categorySlug": "diseno-interiores",
      "categoryLabel": "Diseño de Interiores",
      "subject": "Sala moderna con sofá en tono naranja mostaza, mesa de centro de vidrio y un mural de arte de madera en la pared.",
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
      "qualityReason": "Foto detallada de un cuadro abstracto tridimensional en madera, ideal para la categoría de arte y decoración.",
      "usableAs": [
        "service",
        "project"
      ],
      "categorySlug": "diseno-interiores",
      "categoryLabel": "Diseño de Interiores",
      "subject": "Cuadro abstracto texturizado hecho con bloques de madera en tonos degradados colgado en una pared blanca.",
      "projectHint": ""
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
      "hasBrandTypography": false,
      "isConstructionOrRough": false,
      "isEventOrOffTopic": false,
      "isRawIntraoralOrSurgical": false,
      "isCollage": false,
      "hasWatermark": false,
      "beforeAfterRole": "none",
      "recommendedSlot": "discard",
      "heroScore": 1,
      "qualityReason": "Imagen promocional con lista de servicios y texto superpuesto sobre planos técnicos.",
      "usableAs": [
        "discard"
      ],
      "categorySlug": "grafico-texto",
      "categoryLabel": "Gráfico con Texto",
      "subject": "Flyer informativo con lista de servicios de ingeniería y arquitectura sobre planos enrollados.",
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
      "qualityReason": "Fotografía interior con excelente iluminación, encuadre profesional y un diseño de pared de madera con espejos integrado.",
      "usableAs": [
        "hero",
        "service",
        "project"
      ],
      "categorySlug": "diseno-interiores",
      "categoryLabel": "Diseño de Interiores",
      "subject": "Pared decorativa de madera y espejos en un pasillo interior residencial.",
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
      "qualityReason": "Muestra la pantalla de una computadora con planos arquitectónicos, útil como proceso de diseño pero no apta para portada.",
      "usableAs": [
        "result"
      ],
      "categorySlug": "construccion-supervision",
      "categoryLabel": "Construcción y Supervisión",
      "subject": "Visualización de planos arquitectónicos en software de diseño digital.",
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
      "qualityReason": "Primer plano detallado de un trabajo artístico en madera con iluminación integrada que resalta la textura y diseño.",
      "usableAs": [
        "hero",
        "service",
        "project"
      ],
      "categorySlug": "diseno-interiores",
      "categoryLabel": "Diseño de Interiores",
      "subject": "Panel de pared decorativo con arte en madera e iluminación indirecta.",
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
      "qualityReason": "Toma arquitectónica impecable de un plafón moderno con iluminación perimetral oculta y luces empotradas.",
      "usableAs": [
        "hero",
        "service",
        "project"
      ],
      "categorySlug": "arquitectura-residencial",
      "categoryLabel": "Arquitectura Residencial",
      "subject": "Diseño de plafones de yeso con iluminación decorativa integrada en techo.",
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
      "heroScore": 8,
      "qualityReason": "Fotografía en contrapicado de la fachada exterior de un edificio de altura tras trabajos de pintura y mantenimiento.",
      "usableAs": [
        "service",
        "project"
      ],
      "categorySlug": "construccion-supervision",
      "categoryLabel": "Construcción y Supervisión",
      "subject": "Vista exterior en altura de la fachada terminada de un edificio.",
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
      "qualityReason": "Atractiva toma al atardecer de un área social con piscina iluminada, destacando el ambiente y paisajismo.",
      "usableAs": [
        "hero",
        "service",
        "project"
      ],
      "categorySlug": "arquitectura-residencial",
      "categoryLabel": "Arquitectura Residencial",
      "subject": "Piscina en terraza con iluminación nocturna y fondo de atardecer.",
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
      "recommendedSlot": "space",
      "heroScore": 8,
      "qualityReason": "Fotografía clara de un jacuzzi instalado en el área de un penthouse con deck de madera sintética y baranda de cristal.",
      "usableAs": [
        "service",
        "project"
      ],
      "categorySlug": "diseno-interiores",
      "categoryLabel": "Diseño de Interiores",
      "subject": "Jacuzzi redondo elevado con deck de madera sintética y escalones en terraza.",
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
      "qualityReason": "Muestra un trabajo terminado de revestimiento de pared en listones de madera para una terraza techada.",
      "usableAs": [
        "service",
        "project"
      ],
      "categorySlug": "diseno-interiores",
      "categoryLabel": "Diseño de Interiores",
      "subject": "Pared revestida con listones verticales de madera en un espacio social cubierto.",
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
      "heroScore": 8,
      "qualityReason": "Fotografía limpia y bien iluminada de una terraza terminada con techo aligerado y mobiliario de exterior.",
      "usableAs": [
        "service",
        "project"
      ],
      "categorySlug": "diseno-interiores",
      "categoryLabel": "Diseño de Interiores",
      "subject": "Vista general de una terraza en un penthouse con techo aligerado y columnas de concreto pintadas.",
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
      "recommendedSlot": "service",
      "heroScore": 7,
      "qualityReason": "Imagen de detalle decorativo que resalta el trabajo de diseño de interiores y arte en pared.",
      "usableAs": [
        "service",
        "project"
      ],
      "categorySlug": "diseno-interiores",
      "categoryLabel": "Diseño de Interiores",
      "subject": "Instalación decorativa de árbol de madera con hojas metálicas iluminada con foco direccional en pared.",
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
      "qualityReason": "Fotografía de la parte frontal de un vehículo con el logotipo de la marca de arquitectura.",
      "usableAs": [
        "discard"
      ],
      "categorySlug": "grafico-texto",
      "categoryLabel": "Gráfico con Texto",
      "subject": "Primer plano del frente de una camioneta blanca con placa personalizada de la empresa Arquicasa.",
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
      "recommendedSlot": "service",
      "heroScore": 8,
      "qualityReason": "Render de alta calidad que muestra el diseño interior y comercial de una tienda.",
      "usableAs": [
        "service",
        "project"
      ],
      "categorySlug": "comercial-corporativo",
      "categoryLabel": "Comercial y Corporativo",
      "subject": "Render interior de tienda comercial Omi Store con recepción, mostradores y exhibidores modernos.",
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
      "recommendedSlot": "service",
      "heroScore": 7,
      "qualityReason": "Fotografía institucional que muestra un auditorio terminado y lleno durante su primer culto.",
      "usableAs": [
        "service",
        "project"
      ],
      "categorySlug": "comercial-corporativo",
      "categoryLabel": "Comercial y Corporativo",
      "subject": "Vista general de la congregación de pie en el auditorio IBC durante el primer servicio.",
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
      "recommendedSlot": "service",
      "heroScore": 7,
      "qualityReason": "Fotografía en detalle de un elemento arquitectónico y acústico en el escenario de un templo.",
      "usableAs": [
        "service",
        "project"
      ],
      "categorySlug": "comercial-corporativo",
      "categoryLabel": "Comercial y Corporativo",
      "subject": "Diseño de pared tridimensional de paneles de madera con pantalla de proyección integrada en escenario.",
      "projectHint": "Auditorio IBC"
    },
    {
      "filename": "post_23.jpg",
      "url": "/clients/jmlarquicasa/raw/post_23.jpg",
      "source": "instagram",
      "width": 1080,
      "height": 737,
      "orientation": "landscape",
      "postCode": "BbXMu28g25p",
      "slideIndex": 0,
      "caption": "#mezanine#diseño y construcción #jmlarquicasa#ibc#cbc#josuemallen#alejandroalfonso#omarramirez#templo#auditorio#acustica#diseñointerior#GloriaaDios",
      "location": "",
      "realProjectName": "Auditorio IBC",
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
      "qualityReason": "Fotografía de obra gris o en proceso final de construcción de un auditorio con andamios.",
      "usableAs": [
        "result"
      ],
      "categorySlug": "construccion-supervision",
      "categoryLabel": "Construcción y Supervisión",
      "subject": "Vista panorámica del área de mezzanine y escenario de auditorio durante su proceso constructivo.",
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
      "qualityReason": "Fotografía de interiores de alta gama con excelente iluminación lineal LED, pisos de mármol y carpintería fina.",
      "usableAs": [
        "hero",
        "service",
        "project"
      ],
      "categorySlug": "diseno-interiores",
      "categoryLabel": "Diseño de Interiores",
      "subject": "Pasillo de oficinas o clínica con revestimiento de madera en pared y techo con iluminación indirecta LED.",
      "projectHint": ""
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
      "aestheticTier": "campaign",
      "extractedFactsFromGraphic": "",
      "isQuoteOrTextGraphic": false,
      "hasBrandTypography": true,
      "isConstructionOrRough": false,
      "isEventOrOffTopic": false,
      "isRawIntraoralOrSurgical": false,
      "isCollage": false,
      "hasWatermark": false,
      "beforeAfterRole": "none",
      "recommendedSlot": "hero",
      "heroScore": 9,
      "qualityReason": "Render arquitectónico de interior corporativo con iluminación impecable y diseño de alta gama.",
      "usableAs": [
        "hero",
        "service",
        "project"
      ],
      "categorySlug": "comercial-corporativo",
      "categoryLabel": "Comercial y Corporativo",
      "subject": "Vista interior en render de consultorios odontológicos con recepción y escritorios modernos.",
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
      "qualityReason": "Muestra la estructura metálica y techado en proceso de construcción, útil para evidenciar obras.",
      "usableAs": [
        "result"
      ],
      "categorySlug": "construccion-supervision",
      "categoryLabel": "Construcción y Supervisión",
      "subject": "Vista inferior de la estructura metálica y techado de un salón multiusos en proceso de obra.",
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
      "qualityReason": "Fotografía de obra en proceso con camión mezclador de concreto y bomba de bombeo.",
      "usableAs": [
        "result"
      ],
      "categorySlug": "construccion-supervision",
      "categoryLabel": "Construcción y Supervisión",
      "subject": "Camión mezclador y bomba de concreto trabajando en una obra de construcción activa.",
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
      "qualityReason": "Render arquitectónico exterior de alta calidad que muestra fachada moderna de centro educativo.",
      "usableAs": [
        "hero",
        "service",
        "project"
      ],
      "categorySlug": "arquitectura-residencial",
      "categoryLabel": "Arquitectura y Edificaciones",
      "subject": "Render exterior diurno de la fachada principal de un centro educativo comunitario.",
      "projectHint": "Centro Educativo Comunitario"
    },
    {
      "filename": "post_29.jpg",
      "url": "/clients/jmlarquicasa/raw/post_29.jpg",
      "source": "instagram",
      "width": 1320,
      "height": 1459,
      "orientation": "square",
      "postCode": "DJalh-bOVHu",
      "slideIndex": 2,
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
      "qualityReason": "Render arquitectónico de diseño moderno rodeado de naturaleza con excelente iluminación.",
      "usableAs": [
        "hero",
        "service",
        "project"
      ],
      "categorySlug": "arquitectura-residencial",
      "categoryLabel": "Arquitectura y Edificaciones",
      "subject": "Render exterior de pabellón con estructura curva de cristal y columnas circulares.",
      "projectHint": "Centro Educativo Comunitario"
    },
    {
      "filename": "post_30.jpg",
      "url": "/clients/jmlarquicasa/raw/post_30.jpg",
      "source": "instagram",
      "width": 1440,
      "height": 1800,
      "orientation": "portrait",
      "postCode": "DJahe61uh7P",
      "slideIndex": 1,
      "caption": "Avance Primera Etapa Templo Iglesia Bautista Fundamental Cristiana, Santo Domingo Este. JML ARQUICASA SRL. Arquitectura y Construcción. Llámanos 809-389-0799. Agradecidos a Dios!",
      "location": "Santo Domingo Este",
      "realProjectName": "Templo Iglesia Bautista Fundamental Cristiana",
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
      "qualityReason": "Fotografía de obra gris mostrando losas aligeradas y bloques de concreto en construcción.",
      "usableAs": [
        "result"
      ],
      "categorySlug": "construccion-supervision",
      "categoryLabel": "Construcción y Supervisión",
      "subject": "Interior de una construcción en obra gris con techo de losa reticular y muros de bloques.",
      "projectHint": "Templo Iglesia Bautista Fundamental Cristiana"
    },
    {
      "filename": "post_31.jpg",
      "url": "/clients/jmlarquicasa/raw/post_31.jpg",
      "source": "instagram",
      "width": 1440,
      "height": 1800,
      "orientation": "portrait",
      "postCode": "DJahe61uh7P",
      "slideIndex": 2,
      "caption": "Avance Primera Etapa Templo Iglesia Bautista Fundamental Cristiana, Santo Domingo Este. JML ARQUICASA SRL. Arquitectura y Construcción. Llámanos 809-389-0799. Agradecidos a Dios!",
      "location": "Santo Domingo Este",
      "realProjectName": "Templo Iglesia Bautista Fundamental Cristiana",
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
      "qualityReason": "Fotografía de proceso constructivo mostrando escaleras de concreto y acopio de madera en obra.",
      "usableAs": [
        "result"
      ],
      "categorySlug": "construccion-supervision",
      "categoryLabel": "Construcción y Supervisión",
      "subject": "Cubo de escalera de concreto en obra gris con materiales de construcción apilados.",
      "projectHint": "Templo Iglesia Bautista Fundamental Cristiana"
    },
    {
      "filename": "post_32.jpg",
      "url": "/clients/jmlarquicasa/raw/post_32.jpg",
      "source": "instagram",
      "width": 1229,
      "height": 1285,
      "orientation": "square",
      "postCode": "DAfDLw9OA4R",
      "slideIndex": 1,
      "caption": "¿Buscas un apartamento en Evaristo? Esta es tu mejor opción. Apartamentos de 1, 2 y 3 habitaciones. Promotora y constructora con mucha experiencia en el sector de la construcción. Escríbeme 809-389-0799. Fecha de entrega Octubre 2026.",
      "location": "Evaristo Morales",
      "realProjectName": "Apartamentos Evaristo Morales",
      "aestheticTier": "off_topic",
      "extractedFactsFromGraphic": "Apartamentos de 1, 2 y 3 habitaciones en Evaristo Morales.",
      "isQuoteOrTextGraphic": true,
      "hasBrandTypography": false,
      "isConstructionOrRough": false,
      "isEventOrOffTopic": false,
      "isRawIntraoralOrSurgical": false,
      "isCollage": false,
      "hasWatermark": false,
      "beforeAfterRole": "none",
      "recommendedSlot": "discard",
      "heroScore": 1,
      "qualityReason": "Render de fachada de edificio residencial con texto superior informativo del proyecto.",
      "usableAs": [
        "discard"
      ],
      "categorySlug": "grafico-texto",
      "categoryLabel": "Gráfico con Texto",
      "subject": "Render de fachada exterior de torre de apartamentos con balcones iluminados.",
      "projectHint": "Apartamentos Evaristo Morales"
    },
    {
      "filename": "post_33.jpg",
      "url": "/clients/jmlarquicasa/raw/post_33.jpg",
      "source": "instagram",
      "width": 1175,
      "height": 1227,
      "orientation": "square",
      "postCode": "DAfDLw9OA4R",
      "slideIndex": 2,
      "caption": "¿Buscas un apartamento en Evaristo? Esta es tu mejor opción. Apartamentos de 1, 2 y 3 habitaciones. Promotora y constructora con mucha experiencia en el sector de la construcción. Escríbeme 809-389-0799. Fecha de entrega Octubre 2026.",
      "location": "Evaristo Morales",
      "realProjectName": "Evaristo Morales",
      "aestheticTier": "campaign",
      "extractedFactsFromGraphic": "",
      "isQuoteOrTextGraphic": false,
      "hasBrandTypography": true,
      "isConstructionOrRough": false,
      "isEventOrOffTopic": false,
      "isRawIntraoralOrSurgical": false,
      "isCollage": false,
      "hasWatermark": false,
      "beforeAfterRole": "none",
      "recommendedSlot": "hero",
      "heroScore": 9,
      "qualityReason": "Render arquitectónico de alta calidad que muestra un dormitorio moderno y luminoso con acabados de lujo.",
      "usableAs": [
        "hero",
        "service",
        "project"
      ],
      "categorySlug": "arquitectura-residencial",
      "categoryLabel": "Arquitectura Residencial",
      "subject": "Render interior de una habitación moderna con cama grande, televisión montada en pared y balcón exterior.",
      "projectHint": "Evaristo Morales"
    },
    {
      "filename": "post_34.jpg",
      "url": "/clients/jmlarquicasa/raw/post_34.jpg",
      "source": "instagram",
      "width": 1440,
      "height": 1794,
      "orientation": "portrait",
      "postCode": "C8VPTU_Pfto",
      "slideIndex": 1,
      "caption": "Diseño y Construcción Ampliación para Amerident clínica Naco. A Dios la Gloria !",
      "location": "Naco",
      "realProjectName": "Amerident clínica Naco",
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
      "qualityReason": "Fotografía limpia de un panel de madera decorativo con iluminación LED integrada y pantalla empotrada.",
      "usableAs": [
        "service",
        "project"
      ],
      "categorySlug": "diseno-interiores",
      "categoryLabel": "Diseño de Interiores",
      "subject": "Pared revestida de madera con tiras de luz LED vertical y una pantalla de televisión empotrada en un centro de entretenimiento.",
      "projectHint": "Amerident clínica Naco"
    },
    {
      "filename": "post_35.jpg",
      "url": "/clients/jmlarquicasa/raw/post_35.jpg",
      "source": "instagram",
      "width": 1440,
      "height": 1794,
      "orientation": "portrait",
      "postCode": "C8VPTU_Pfto",
      "slideIndex": 2,
      "caption": "Diseño y Construcción Ampliación para Amerident clínica Naco. A Dios la Gloria !",
      "location": "Naco",
      "realProjectName": "Amerident clínica Naco",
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
      "heroScore": 7,
      "qualityReason": "Vista ampliada de pasillo interior comercial con acabados modernos, iluminación lineal y piso de porcelanato.",
      "usableAs": [
        "service",
        "project"
      ],
      "categorySlug": "comercial-corporativo",
      "categoryLabel": "Comercial y Corporativo",
      "subject": "Pasillo interior de clínica con paredes revestidas en madera, iluminación lineal empotrada y puertas de cristal.",
      "projectHint": "Amerident clínica Naco"
    },
    {
      "filename": "post_36.jpg",
      "url": "/clients/jmlarquicasa/raw/post_36.jpg",
      "source": "instagram",
      "width": 1279,
      "height": 672,
      "orientation": "landscape",
      "postCode": "CcJ9kmprDq1",
      "slideIndex": 1,
      "caption": "Local Rolling - Hummus Naco en fase de terminación. 🙌🏻 A Dios la Gloria. Diseño y Construcción JML ARQUICASA. Arq Josué Mallén.",
      "location": "Naco",
      "realProjectName": "Local Rolling - Hummus Naco",
      "aestheticTier": "campaign",
      "extractedFactsFromGraphic": "",
      "isQuoteOrTextGraphic": false,
      "hasBrandTypography": true,
      "isConstructionOrRough": false,
      "isEventOrOffTopic": false,
      "isRawIntraoralOrSurgical": false,
      "isCollage": false,
      "hasWatermark": false,
      "beforeAfterRole": "none",
      "recommendedSlot": "hero",
      "heroScore": 8,
      "qualityReason": "Render 3D de proyecto comercial gastronómico terminado, mostrando barras, rotulación corporativa y mobiliario.",
      "usableAs": [
        "hero",
        "service",
        "project"
      ],
      "categorySlug": "comercial-corporativo",
      "categoryLabel": "Comercial y Corporativo",
      "subject": "Diseño interior en render de local comercial de comida con barras de madera, mesas y letreros iluminados de Rolling y Hummus.",
      "projectHint": "Local Rolling - Hummus Naco"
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
    "architectureReason": "Se detectaron 4 líneas de servicio reales con evidencia visual propia (Diseño Arquitectónico y Planos, Construcción y Supervisión de Obras, Diseño de Interiores y Remodelación, Promoción Inmobiliaria). Se crea una página principal editorial más 4 subpáginas dedicadas por servicio.",
    "heroMode": "photo-editorial",
    "heroCandidates": [
      {
        "filename": "post_4.jpg",
        "url": "/clients/jmlarquicasa/raw/post_4.jpg",
        "heroScore": 9,
        "width": 1440,
        "height": 1800,
        "subject": "Interior de restaurante con techo decorado de listones de madera, plantas colgantes y luces colgantes.",
        "qualityReason": "Excelente toma nocturna o ambiental de diseño de interiores comercial con iluminación cálida y vegetación colgante.",
        "categoryLabel": "Diseño de Interiores"
      },
      {
        "filename": "post_24.jpg",
        "url": "/clients/jmlarquicasa/raw/post_24.jpg",
        "heroScore": 9,
        "width": 1320,
        "height": 1760,
        "subject": "Pasillo de oficinas o clínica con revestimiento de madera en pared y techo con iluminación indirecta LED.",
        "qualityReason": "Fotografía de interiores de alta gama con excelente iluminación lineal LED, pisos de mármol y carpintería fina.",
        "categoryLabel": "Diseño de Interiores"
      },
      {
        "filename": "post_28.jpg",
        "url": "/clients/jmlarquicasa/raw/post_28.jpg",
        "heroScore": 9,
        "width": 1320,
        "height": 1459,
        "subject": "Render exterior diurno de la fachada principal de un centro educativo comunitario.",
        "qualityReason": "Render arquitectónico exterior de alta calidad que muestra fachada moderna de centro educativo.",
        "categoryLabel": "Arquitectura y Edificaciones"
      },
      {
        "filename": "post_29.jpg",
        "url": "/clients/jmlarquicasa/raw/post_29.jpg",
        "heroScore": 9,
        "width": 1320,
        "height": 1459,
        "subject": "Render exterior de pabellón con estructura curva de cristal y columnas circulares.",
        "qualityReason": "Render arquitectónico de diseño moderno rodeado de naturaleza con excelente iluminación.",
        "categoryLabel": "Arquitectura y Edificaciones"
      },
      {
        "filename": "post_6.jpg",
        "url": "/clients/jmlarquicasa/raw/post_6.jpg",
        "heroScore": 9,
        "width": 1440,
        "height": 1086,
        "subject": "Sala moderna con sofá en tono naranja mostaza, mesa de centro de vidrio y un mural de arte de madera en la pared.",
        "qualityReason": "Fotografía de alta gama de una sala residencial amueblada, mostrando arte en madera y una paleta de colores sofisticada.",
        "categoryLabel": "Diseño de Interiores"
      },
      {
        "filename": "post_11.jpg",
        "url": "/clients/jmlarquicasa/raw/post_11.jpg",
        "heroScore": 9,
        "width": 1440,
        "height": 1080,
        "subject": "Panel de pared decorativo con arte en madera e iluminación indirecta.",
        "qualityReason": "Primer plano detallado de un trabajo artístico en madera con iluminación integrada que resalta la textura y diseño.",
        "categoryLabel": "Diseño de Interiores"
      }
    ],
    "discardedPhotosCount": 4,
    "discardedPhotos": [
      {
        "filename": "post_2.jpg",
        "url": "/clients/jmlarquicasa/raw/post_2.jpg",
        "reason": "Es un flyer promocional tipo collage dividido entre 'Ahora' y 'Después de pintar' con textos superpuestos."
      },
      {
        "filename": "post_8.jpg",
        "url": "/clients/jmlarquicasa/raw/post_8.jpg",
        "reason": "Imagen promocional con lista de servicios y texto superpuesto sobre planos técnicos."
      },
      {
        "filename": "post_19.jpg",
        "url": "/clients/jmlarquicasa/raw/post_19.jpg",
        "reason": "Fotografía de la parte frontal de un vehículo con el logotipo de la marca de arquitectura."
      },
      {
        "filename": "post_32.jpg",
        "url": "/clients/jmlarquicasa/raw/post_32.jpg",
        "reason": "Render de fachada de edificio residencial con texto superior informativo del proyecto."
      }
    ],
    "activeSections": [
      {
        "id": "hero",
        "title": "Portada Editorial (Hero)",
        "included": true,
        "why": "Usa las mejores fotografías terminadas de la marca (Top Hero: post_4.jpg, puntaje 9/10, 1440x1800px)."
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
        "why": "Incluye narrativa real del estudio y 3 datos verificados de su perfil."
      },
      {
        "id": "projects",
        "title": "Obras y Proyectos Reales (4)",
        "included": true,
        "why": "Agrupa 4 obras reales extraídas de sus publicaciones e historias con sus fotografías exactas."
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
  "heroPanorama": "./media/post_4.jpg",
  "heroInterior": "./media/post_11.jpg",
  "featuredMain": "./media/post_6.jpg",
  "darkBackdrop": "./media/post_28.jpg",
  "livingWide": "./media/post_4.jpg",
  "readingCorner": "./media/post_29.jpg",
  "bedroomWide": "./media/post_11.jpg",
  "dressingArea": "./media/post_9.jpg",
  "bathroomDetail": "./media/post_24.jpg",
  "kitchenDetail": "./media/post_14.jpg",
  "extra1": "./media/post_12.jpg",
  "studioPhoto": "./media/post_6.jpg",
  "heroSlides": [
    "./media/post_3.jpg",
    "./media/post_4.jpg",
    "./media/post_6.jpg",
    "./media/post_9.jpg"
  ],
  "architects": [
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80&fm=webp",
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80&fm=webp",
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80&fm=webp"
  ],
  "cutouts": [
    "./media/post_4.jpg",
    "./media/post_11.jpg",
    "./media/post_6.jpg",
    "./media/post_28.jpg",
    "./media/post_29.jpg",
    "./media/post_9.jpg",
    "./media/post_24.jpg",
    "./media/post_14.jpg"
  ]
};
const DEFAULT_TEMPLATE = "arch-auren";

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
