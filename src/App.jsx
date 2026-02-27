import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useState } from 'react';

// Layouts
import { AuthLayout } from './layouts/AuthLayout';
import { MainLayout } from './layouts/MainLayout'; 

import { DashboardPage } from './features/planner/pages/DashboardPage';

// Features: Auth
import { LoginForm } from './features/auth/components/LoginForm';
import { RegisterForm } from './features/auth/components/RegisterForm';

// Features: Planner
import { PlannerPage } from './features/planner/pages/PlannerPage';

function App() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <BrowserRouter>
      <Routes>
        
        <Route path="/auth" element={
          <AuthLayout>
            {isLogin ? (
              <LoginForm onNavigateToRegister={() => setIsLogin(false)} />
            ) : (
              <RegisterForm onNavigateToLogin={() => setIsLogin(true)} />
            )}
          </AuthLayout>
        } />

        <Route path="/" element={<MainLayout />}>
          
          <Route index element={<Navigate to="/auth" replace />} />
          
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="planner" element={<PlannerPage />} />

        </Route>

        <Route path="*" element={<Navigate to="/auth" replace />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;