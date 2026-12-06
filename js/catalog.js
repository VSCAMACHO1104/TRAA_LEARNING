// =====================================================================
//  CATÁLOGO DE TRAA LEARNING — módulos y dinámicas
// =====================================================================
//  Cada módulo agrupa sus dinámicas. Cada dinámica tiene:
//   id           identificador único (se usa para guardar sus resultados)
//   kind         tipo de dinámica (define los textos)
//   icon         ícono en el centro de evaluaciones
//   name         nombre visible · experience: nombre de la experiencia animada
//   questions    banco de preguntas (archivo en js/content/)
//   defaultTime  segundos sugeridos para responder cada pregunta
//   introSeconds segundos de presentación antes de mostrar las opciones
//   grade        true = muestra además la nota sobre 100 (examen)
//   ready        false = aparece como "En preparación" y no se puede lanzar
// =====================================================================

import { QUESTIONS as M2_ARBOL } from "./content/m2-arbol.js";
import { QUESTIONS as M3_RADAR } from "./content/m3-1-radar.js";
import { QUESTIONS as M3_ELEVADOR } from "./content/m3-2-elevador.js";

// Textos que cambian según el tipo de dinámica
const KINDS = {
  arbol: {
    kindName: "Árbol de decisión",
    item: "Evaluación",
    items: "evaluaciones",
    option: "Rama",
    options: "ramas",
    reveal: "Decisión correcta",
    rule: "1 concepto · 3 ramas · solo 1 es correcta",
    prompt: "Lee las 3 ramas y elige la única correcta.",
  },
  examen: {
    kindName: "Examen corto",
    item: "Pregunta",
    items: "preguntas",
    option: "Opción",
    options: "opciones",
    reveal: "Respuesta correcta",
    rule: "1 pregunta · 3 opciones · solo 1 es correcta",
    prompt: "Lee la pregunta: las opciones aparecen en unos segundos.",
  },
};

export const MODULES = [
  {
    id: "m2",
    num: 2,
    title: "Módulo 2",
    subtitle: "Inteligencia Emocional y Sinergia Organizacional",
    dynamics: [
      {
        id: "m2-arbol",
        kind: "arbol",
        icon: "arbol",
        name: "Árbol de Decisión",
        experience: "10 escenarios animados",
        tagline: "Conceptos clave del Módulo 1 y 2: 3 ramas, solo 1 es correcta.",
        questions: M2_ARBOL,
        defaultTime: 30,
        introSeconds: 6,
        grade: false,
        ready: true,
      },
    ],
  },
  {
    id: "m3",
    num: 3,
    title: "Módulo 3",
    subtitle: "Prospección B2B (Flotas) y Desarrollo de Nuevos Negocios",
    dynamics: [
      {
        id: "m3-1-radar",
        kind: "examen",
        icon: "radar",
        name: "Examen Corto 3.1",
        experience: "Radar de Oportunidades",
        tagline: "Inteligencia Comercial, Prospección y Calificación de Leads (Oportunidades).",
        questions: M3_RADAR,
        defaultTime: 45,
        introSeconds: 8,
        grade: true,
        ready: true,
      },
      {
        id: "m3-2-elevador",
        kind: "examen",
        icon: "elevador",
        name: "Examen Corto 3.2",
        experience: "Elevator Pitch: rumbo a la Gerencia",
        tagline: "El Abordaje Inicial Efectivo.",
        questions: M3_ELEVADOR,
        defaultTime: 45,
        introSeconds: 8,
        grade: true,
        ready: true,
      },
    ],
  },
];

export const DYNAMICS = {};
for (const m of MODULES) {
  for (const d of m.dynamics) {
    d.module = m;
    d.labels = KINDS[d.kind] || KINDS.examen;
    DYNAMICS[d.id] = d;
  }
}

export const getDyn = (id) => (id && DYNAMICS[id]?.ready ? DYNAMICS[id] : null);

// Letras de las opciones de una pregunta (A, B, C… según su contenido)
export const lettersOf = (q) => Object.keys(q?.options || {}).sort();

// Nota sobre 100 (cada acierto vale lo mismo)
export const gradeOf = (correct, dyn) => Math.round((correct * 100) / Math.max(1, dyn.questions.length));
