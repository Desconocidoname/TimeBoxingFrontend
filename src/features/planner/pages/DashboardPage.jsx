import './DashboardPage.css';

export const DashboardPage = () => {
  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>Dashboard</h1>
        <p>Resumen de productividad y métricas de TimeBoxing.</p>
      </header>

      <div className="dashboard-grid">
        <div className="dashboard-card summary-card">
          <h3>Tareas Completadas</h3>
          <div className="metric-value">0</div>
          <p className="metric-label">En los últimos 7 días</p>
        </div>

        <div className="dashboard-card focus-card">
          <h3>Horas de Enfoque</h3>
          <div className="metric-value">0h</div>
          <p className="metric-label">Esta semana</p>
        </div>

        <div className="dashboard-card chart-card">
          <h3>Rendimiento Semanal</h3>
          <div className="chart-placeholder">
            <p>Gráfica de progreso de tareas.</p>
          </div>
        </div>
      </div>
    </div>
  );
};