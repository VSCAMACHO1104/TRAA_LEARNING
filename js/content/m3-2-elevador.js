// Examen Corto — Módulo 3 · Submódulo 3.2
// El Abordaje Inicial Efectivo
// Fuente: Examen_Corto_Modulo3_Submodulo_3_2_TRAA-v2.docx
// Dinámica: «Elevator Pitch: rumbo a la Gerencia» — cada pregunta es un piso
// del edificio del cliente; la respuesta correcta abre la puerta.

const SEC1 = "Sección I · Repaso conceptual avanzado (Módulos 1 y 2)";
const SEC2 = "Sección II · Submódulo 3.2 – El abordaje inicial efectivo";

export const FLOORS = [
  "Recepción",
  "Seguridad",
  "Proveeduría",
  "Compras",
  "Taller",
  "Jefatura de Flota",
  "Operaciones",
  "Finanzas",
  "Dirección",
  "Gerencia General",
];

const base = { theme: "elevador", themeName: "Elevator Pitch: rumbo a la Gerencia" };

export const QUESTIONS = [
  {
    ...base,
    id: 1,
    review: true,
    module: SEC1,
    concept: "Intermediario y cadena de suministro",
    question:
      "Un intermediario compra al distribuidor principal para cubrir una zona específica; pequeños cambios de pedidos locales desajustan el inventario del fabricante. ¿Qué conceptos intervienen?",
    options: {
      A: "Mayorista tradicional y Paradoja de la Recuperación.",
      B: "SubDistribuidor y Efecto Látigo en la cadena de suministro.",
      C: "Modelo Retail y quiebre del Pipeline comercial.",
    },
    correct: "B",
    explanation:
      "El SubDistribuidor compra al distribuidor principal para cobertura geográfica; el Efecto Látigo amplifica pequeñas variaciones de demanda en la cadena.",
  },
  {
    ...base,
    id: 2,
    review: true,
    module: SEC1,
    concept: "Tres rechazos seguidos",
    question:
      "Tras tres rechazos, un asesor identifica su frustración, la usa para mejorar su discurso y retoma llamadas sin presión externa. ¿Qué competencias aplicó en orden?",
    options: {
      A: "Autoconocimiento, resiliencia en ventas y automotivación.",
      B: "Empatía táctica, escucha activa y fricción cero.",
      C: "Psicología de la compra, comunicación no verbal y ROI.",
    },
    correct: "A",
    explanation:
      "Reconocer emociones (autoconocimiento), recuperarse del «no» aprendiendo (resiliencia en ventas) y actuar por impulso propio (automotivación).",
  },
  {
    ...base,
    id: 3,
    review: true,
    module: SEC1,
    concept: "Destrabar el cierre con el gerente",
    question:
      "Un asesor controla postura y tono, atiende sin interrumpir y verbaliza la presión emocional del gerente para destrabar el cierre. ¿Qué habilidades combina?",
    options: {
      A: "Venta transaccional, análisis de CPK y propuesta de valor.",
      B: "Venta B2C, calificación de CRM y manejo de OEM.",
      C: "Comunicación no verbal, escucha activa y empatía táctica.",
    },
    correct: "C",
    explanation:
      "Postura y tono (comunicación no verbal), enfoque total sin interrumpir (escucha activa) y uso estratégico de la perspectiva emocional (empatía táctica).",
  },
  {
    ...base,
    id: 4,
    module: SEC2,
    concept: "Los primeros 45 segundos",
    question: "En los primeros 45 segundos del primer contacto B2B, ¿cuál es el único objetivo estratégico del asesor TRAA?",
    options: {
      A: "Recitar el catálogo completo y cerrar un pedido inmediato.",
      B: "Despertar relevancia, superar filtros y lograr reunión o prueba técnica.",
      C: "Conseguir la lista de precios del competidor para igualarla.",
    },
    correct: "B",
    explanation:
      "El primer contacto no busca vender en la puerta ni recitar catálogos, sino despertar relevancia y agendar una reunión exploratoria o prueba técnica.",
  },
  {
    ...base,
    id: 5,
    module: SEC2,
    concept: "El Elevator Pitch de TRAA",
    question: "¿Qué duración recomendada tiene el Elevator Pitch de TRAA y cuál es su beneficio financiero final (cuarto pilar)?",
    options: {
      A: "30 a 45 segundos; continuidad operativa de la flota.",
      B: "2 a 3 minutos; descuento por volumen en mostrador.",
      C: "10 a 15 segundos; venta exclusiva de repuestos OEM.",
    },
    correct: "A",
    explanation:
      "El Elevator Pitch dura 30–45 segundos (80–100 palabras) y culmina en el cuarto pilar: continuidad operativa de flota para evitar paradas no programadas.",
  },
  {
    ...base,
    id: 6,
    module: SEC2,
    concept: "Objeción: «Ya tenemos proveedores aprobados»",
    question: "Ante la objeción «Ya tenemos proveedores aprobados», ¿cómo debe responder estratégicamente el asesor de TRAA?",
    options: {
      A: "Insistir en que TRAA ofrece siempre el precio más bajo.",
      B: "Enviar el catálogo general en PDF sin volver a llamar.",
      C: "Posicionar a TRAA como respaldo multi-sucursal para urgencias y registro preventivo.",
    },
    correct: "C",
    explanation:
      "Se desactiva la defensa ofreciendo a TRAA como proveedor de respaldo multi-sucursal ante urgencias y faltantes, solicitando registro preventivo.",
  },
  {
    ...base,
    id: 7,
    module: SEC2,
    concept: "Bloqueo de Proveeduría",
    question: "Cuando Proveeduría mantiene un bloqueo rígido, ¿en qué consiste la Estrategia Multi-Puerta de TRAA?",
    options: {
      A: "Llamar repetidamente a la misma extensión de compras.",
      B: "Acercarse al Jefe de Taller o Flota para generar el requerimiento interno.",
      C: "Omitir a Proveeduría y facturar sin orden de compra.",
    },
    correct: "B",
    explanation:
      "La Estrategia Multi-Puerta aborda primero al Jefe de Taller o de Flota (quien sufre la unidad parada) para que impulse el requerimiento hacia Proveeduría.",
  },
  {
    ...base,
    id: 8,
    module: SEC2,
    concept: "Ventanas de contacto con jefes de flota",
    question: "¿Qué horarios representan las ventanas de baja congestión para contactar directamente a jefes de flota?",
    options: {
      A: "De 7:30 a 8:30 AM y de 4:30 a 5:30 PM.",
      B: "De 10:00 AM a 12:00 MD únicamente.",
      C: "De 1:00 a 3:00 PM en horario administrativo estándar.",
    },
    correct: "A",
    explanation:
      "Entre 7:30–8:30 AM y 4:30–5:30 PM muchos jefes de flota atienden directamente antes o después del horario administrativo estándar.",
  },
  {
    ...base,
    id: 9,
    module: SEC2,
    concept: "Regla 70/30 y SPIN Selling",
    question: "En la primera reunión exploratoria, ¿cómo aplica el asesor la regla 70/30 y el diagnóstico SPIN Selling?",
    options: {
      A: "Habla 70% sobre TRAA usando preguntas de Solución, Precio, Impacto y Negociación.",
      B: "Escucha 70% y pregunta 30% con Situación, Problema, Implicación y Necesidad-Beneficio.",
      C: "Dedica 70% a cotizar repuestos y 30% a presentar catálogos de marcas.",
    },
    correct: "B",
    explanation:
      "La regla 70/30 exige escuchar 70% y preguntar 30%; SPIN Selling estructura Situación, Problema, Implicación y Necesidad-Beneficio.",
  },
  {
    ...base,
    id: 10,
    module: SEC2,
    concept: "Ecuación de la Confianza",
    question:
      "Según la Ecuación de la Confianza — (Credibilidad + Confiabilidad + Intimidad) / Autoorientación —, ¿qué maximiza la confianza si se desconoce un dato técnico?",
    options: {
      A: "Improvisar una respuesta rápida para demostrar seguridad en sitio.",
      B: "Prometer entrega inmediata y compensar luego con un descuento.",
      C: "Validar con el especialista técnico y recomendar lo más conveniente para la flota.",
    },
    correct: "C",
    explanation:
      "La credibilidad prohíbe improvisar (se valida con el especialista) y la baja autoorientación prioriza la conveniencia real de la flota sobre el cierre rápido.",
  },
].map((q, i) => ({ ...q, floor: i + 1, floorName: FLOORS[i], fullTitle: q.concept }));
