import { Outlet, NavLink } from 'react-router-dom';
import './MainLayout.css';

export const MainLayout = () => {
  return (
    <div className="app-container">
      <aside className="sidebar">
        <div className="sidebar-header">
          <h2><span className="text-dark">Time</span><span className="text-blue">Boxing</span></h2>
        </div>
        
        <nav className="sidebar-nav">
          <NavLink 
            to="/dashboard" 
            className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}
          >
            <span className="nav-text">Dashboard</span>
          </NavLink>
          
          <NavLink 
            to="/planner" 
            className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}
          >
            <span className="nav-text">Planner</span>
          </NavLink>
        </nav>

        <div className="sidebar-footer">
          <div className="user-profile">
            <div className="user-avatar">J</div>
            <div className="user-info">
              <span className="user-name">Juan Daniel</span>
            </div>
          </div>
          <button className="btn-logout" title="Cerrar sesión">
            <span className="nav-text">Salir</span>
          </button>
        </div>
      </aside>

      <main className="main-content">
        <Outlet /> 
      </main>
    </div>
  );
};