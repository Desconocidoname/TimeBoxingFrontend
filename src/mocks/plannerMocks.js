export let mockPriorities = [
  "Terminar el layout de TimeBoxing",
  "Estudiar para el examen de cálculo",
  "Configurar el store de Zustand"
];

export let mockBrainDump = [
  { id: 1, text: "Comprar café", completed: false }
];

export const delay = (ms = 500) => new Promise(resolve => setTimeout(resolve, ms));