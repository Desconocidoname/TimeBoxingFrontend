import { mockPriorities, mockBrainDump, delay } from '../mocks/plannerMocks';

const USE_MOCKS = true; 
const API_URL = 'http://localhost:3000/api'; 

export const plannerService = {
  getPriorities: async () => { 
    if (USE_MOCKS) {
      await delay(600); 
      return [...mockPriorities]; 
    }
    const response = await fetch(`${API_URL}/priorities`);
    if (!response.ok) throw new Error("Error en API");
    return await response.json();
  },

  updatePriority: async (index, text) => {
    if (USE_MOCKS) {
      await delay(300);
      mockPriorities[index] = text;
      return { success: true };
    }
  },

  getBrainDump: async () => {
    if (USE_MOCKS) {
      await delay(400);
      return [...mockBrainDump];
    }
  },

  addBrainDumpTask: async (task) => {
    if (USE_MOCKS) {
      await delay(300); 
      
      throw new Error("Servidor desconectado. No se pueden guardar nuevas tareas.");
      
   
    }
  },

  deleteBrainDumpTask: async (id) => {
    if (USE_MOCKS) {
      await delay(200);
      throw new Error("Servidor desconectado. No se pueden borrar tareas.");
      
     
    }
  }
};