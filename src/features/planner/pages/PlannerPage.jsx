import { useEffect } from 'react';
import { useTaskStore } from '../../../store/useTaskStore';
import { TopPriorities } from '../components/TopPriorities';
import { BrainDump } from '../components/BrainDump'; 
import { DailySchedule } from '../components/DailySchedule'; 
import './PlannerPage.css';

export const PlannerPage = () => {
  const fetchInitialData = useTaskStore((state) => state.fetchInitialData);
  const isLoading = useTaskStore((state) => state.isLoading);

  useEffect(() => {
    fetchInitialData();
  }, [fetchInitialData]);

  return (
    <div className="planner-page-container">
      {isLoading && <div className="loading-overlay">Cargando...</div>}

      <div className="planner-layout">
        
        <aside className="planner-left-aside">
          <TopPriorities />
          <BrainDump /> 
        </aside>

        <main className="planner-main-content">
          <DailySchedule />
        </main>

      </div>
    </div>
  );
};