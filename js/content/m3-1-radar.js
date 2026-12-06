// Examen Corto — Módulo 3 · Submódulo 3.1
// Inteligencia Comercial, Prospección y Calificación de Leads (Oportunidades)
// Fuente: Examen_Corto_Modulo3_Submodulo_3_1_TRAA-v2.docx
// Dinámica: «Radar de Oportunidades» — cada pregunta es un lead por calificar.

const SEC1 = "Sección I · Repaso conceptual avanzado (Módulos 1 y 2)";
const SEC2 = "Sección II · Submódulo 3.1 – Inteligencia comercial y prospección";

const base = { theme: "radar", themeName: "Radar de Oportunidades" };

export const QUESTIONS = [
  {
    ...base,
    id: 1,
    review: true,
    module: SEC1,
    concept: "Objeción de precio en filtros OEM",
    question:
      "Un cliente exige bajar precio en filtros OEM, pero el asesor demuestra con datos que lo barato eleva fallas y replantea su criterio de compra. ¿Qué aplicó?",
    options: {
      A: "Venta consultiva tradicional basada en ROI inmediato.",
      B: "Enfoque Challenger respaldado en Costo Total de Propiedad (TCO).",
      C: "Venta transaccional orientada al volumen del pipeline.",
    },
    correct: "B",
    explanation:
      "El vendedor Challenger educa y replantea la visión del cliente; el TCO evalúa la inversión y el impacto a largo plazo más allá del precio inicial.",
  },
  {
    ...base,
    id: 2,
    review: true,
    module: SEC1,
    concept: "Fallo urgente de despacho",
    question:
      "Tras resolver sin trámites burocráticos un fallo urgente de despacho, el cliente duplica su fidelidad y compras en TRAA. ¿Qué principios lo explican?",
    options: {
      A: "Paradoja de la Recuperación y Fricción Cero.",
      B: "Efecto Látigo y aplicación del Método PAS.",
      C: "Resiliencia en ventas y venta transaccional B2C.",
    },
    correct: "A",
    explanation:
      "La Paradoja de la Recuperación genera mayor fidelidad tras un problema bien resuelto; Fricción Cero elimina obstáculos operativos y burocráticos.",
  },
  {
    ...base,
    id: 3,
    review: true,
    module: SEC1,
    concept: "Desgaste prematuro de embragues",
    question:
      "Al señalar desgaste prematuro de embragues, cuantificar pérdidas por no actuar y cerrar con el ahorro neto de TRAA, ¿qué herramientas integra el asesor?",
    options: {
      A: "Empatía táctica y modelo de negocio SubDistribuidor.",
      B: "Autoconocimiento y comunicación no verbal persuasiva.",
      C: "Método PAS y Ecuación de Valor (Características, Ventaja y Beneficio).",
    },
    correct: "C",
    explanation:
      "Combina Problema, Agitación y Solución (Método PAS) con el detalle técnico, ventaja diferencial y utilidad financiera real (Ecuación de Valor).",
  },
  {
    ...base,
    id: 4,
    module: SEC2,
    concept: "Pre-call planning: segmento Maquinaria",
    question:
      "En la investigación previa (pre-call planning) para el segmento de Maquinaria, ¿cuál es el enfoque comercial prioritario de TRAA?",
    options: {
      A: "Levantar series de motor/modelo para abastecer con marcas propias y seleccionadas.",
      B: "Enviar el catálogo general de parque liviano antes de la visita.",
      C: "Competir por precio en piezas de alta rotación y bajo margen.",
    },
    correct: "A",
    explanation:
      "En Maquinaria las paradas en obra son críticas y las piezas tienen alto margen; TRAA prioriza levantar series de motor/modelo y abastecer con marcas propias y seleccionadas.",
  },
  {
    ...base,
    id: 5,
    module: SEC2,
    concept: "Centro de Compra: negociación estancada",
    question:
      "Negociar semanas con quien puede decir NO, pero no tiene autoridad para decir SÍ, se conoce en el Centro de Compra como:",
    options: {
      A: "Efecto montaña rusa en el embudo comercial.",
      B: "Síndrome del contacto único.",
      C: "Trampa de lo urgente en la prospección B2B.",
    },
    correct: "B",
    explanation:
      "Mapear correctamente el Centro de Compra evita el «síndrome del contacto único», donde se negocia con alguien sin autoridad de aprobación.",
  },
  {
    ...base,
    id: 6,
    module: SEC2,
    concept: "Roles del Centro de Compra",
    question:
      "¿Qué rol del Centro de Compra aprueba convenios marco y líneas de crédito, y exige hablar en lenguaje de TCO y lucro cesante?",
    options: {
      A: "Usuario Técnico (Mecánico / Jefe de Taller).",
      B: "Comprador (Proveeduría / Compras).",
      C: "Decisor Económico (Gerencia General / Financiera).",
    },
    correct: "C",
    explanation:
      "El Decisor Económico aprueba presupuestos, convenios marco y crédito; el abordaje TRAA exige lenguaje financiero (TCO, lucro cesante y respaldo).",
  },
  {
    ...base,
    id: 7,
    module: SEC2,
    concept: "Segmentación de clientes TRAA",
    question:
      "Según la segmentación TRAA, ¿cómo se clasifica un taller con 8 bahías y flujo constante de flotillas frente a una pyme con 3 vehículos propios?",
    options: {
      A: "Taller homologado a Grande o STAR; pyme clasificada como Pequeña.",
      B: "Ambos clasificados como cuentas Pequeñas de atención transaccional.",
      C: "Taller clasificado como Mediano; pyme clasificada como Grande.",
    },
    correct: "A",
    explanation:
      "Un taller de 8 bahías con flotillas se homologa a Grande/STAR (bahías × rotación); una flota de 1 a 5 unidades es cuenta Pequeña.",
  },
  {
    ...base,
    id: 8,
    module: SEC2,
    concept: "Matriz de Marcas TRAA",
    question:
      "En la Matriz de Marcas de TRAA, documentar marcas de alto potencial que aún no se manejan para reportarlas a Compras corresponde al:",
    options: {
      A: "Primer Enfoque (Quick Wins).",
      B: "Segundo Enfoque (Share of Wallet).",
      C: "Tercer Enfoque (Inteligencia de mercado).",
    },
    correct: "C",
    explanation:
      "El Tercer Enfoque detecta demanda en marcas que TRAA aún no maneja, elevando un reporte técnico estructurado para evaluar su expansión futura.",
  },
  {
    ...base,
    id: 9,
    module: SEC2,
    concept: "Regla de los 30 Días y Time Blocking",
    question:
      "Según la Regla de los 30 Días y el Time Blocking de TRAA, ¿qué bloque horario protege el Cuadrante II (Hora Dorada de Prospección y Seguimiento)?",
    options: {
      A: "09:30 AM a 02:30 PM (gestión administrativa en oficina).",
      B: "08:00 a 09:30 AM (llamadas, seguimiento y cero distracciones).",
      C: "04:00 a 05:00 PM (atención de entregas urgentes).",
    },
    correct: "B",
    explanation:
      "De 08:00 a 09:30 AM se blinda la Hora Dorada para prospección y seguimiento (Cuadrante II), evitando caer en la «trampa de lo urgente».",
  },
  {
    ...base,
    id: 10,
    module: SEC2,
    concept: "Estado: Cotización Recalificada",
    question:
      "En el estado «Cotización Recalificada» (cliente pide rebaja de precio), ¿cuál es la acción obligatoria del asesor TRAA?",
    options: {
      A: "Igualar el descuento de inmediato para asegurar el cierre.",
      B: "Registrar el lead como perdido y archivar la cotización.",
      C: "Ofrecer alternativa técnica, defender valor y pedir contraprestación.",
    },
    correct: "C",
    explanation:
      "En el Estado 3 no se cede margen sin estrategia: se ofrece alternativa aprobada, se defiende el valor (stock/garantía) y se solicita contraprestación.",
  },
].map((q) => ({ ...q, fullTitle: q.concept }));
