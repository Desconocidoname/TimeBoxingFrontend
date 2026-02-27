import { create } from 'zustand';
import { plannerService } from '../services/plannerService';

export const useTaskStore = create((set, get) => ({
  priorities: ['', '', ''],
  braindump: [],
  isLoading: false,

  fetchInitialData: async () => {
    set({ isLoading: true });
    try {
      const [p, b] = await Promise.all([
        plannerService.getPriorities(),
        plannerService.getBrainDump()
      ]);
      set({ priorities: p, braindump: b, isLoading: false });
    } catch (error) {
      set({ isLoading: false });
      console.error("Error crítico de conexión:", error);
    }
  },

  updatePriority: async (index, value) => {
    const previousPriorities = [...get().priorities]; 
    
    const newPriorities = [...previousPriorities];
    newPriorities[index] = value;
    set({ priorities: newPriorities });

    try {
      await plannerService.updatePriority(index, value);
    } catch (error) {
      set({ priorities: previousPriorities });
      console.error("No se pudo guardar la prioridad en el servidor");
    }
  },

  addBrainDumpTask: async (text) => {
    const newTask = { id: Date.now(), text, completed: false };
    
    try {
      
      await plannerService.addBrainDumpTask(newTask);
      
      set((state) => ({ braindump: [...state.braindump, newTask] }));
      
    } catch (error) {
      alert("Error de red: La tarea no se pudo guardar.");
      console.error("El servidor rechazó la tarea.");
    }
  },

  removeBrainDumpTask: async (id) => {
    const previousDump = [...get().braindump];
    
    set((state) => ({
      braindump: state.braindump.filter(task => task.id !== id)
    }));

    try {
      await plannerService.deleteBrainDumpTask(id);
    } catch (error) {
      set({ braindump: previousDump });
      alert("No se pudo eliminar la tarea del servidor.");
    }
  }
}));