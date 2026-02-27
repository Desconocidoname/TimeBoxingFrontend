import { useState } from 'react';
import { useNavigate } from 'react-router-dom'; 
import { useAuth } from '../hooks/useAuth';
import './Auth.css';

export const LoginForm = ({ onNavigateToRegister }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login, isLoading, error } = useAuth();
  const navigate = useNavigate(); //Inicializamos el navegador

  const handleSubmit = async (e) => {
    e.preventDefault();
    const isSuccess = await login(email, password);
    
    if (isSuccess) {
     
      navigate('/dashboard'); 
    }
  };

  return (
    <div className="auth-container">
      <h2>Iniciar Sesión</h2>
      <p className="auth-subtitle">Bienvenido de nuevo a tu planificador.</p>

      {error && <div className="auth-error">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="email">Correo Electrónico</label>
          <input
            type="email"
            id="email"
            className="form-input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Contraseña</label>
          <input
            type="password"
            id="password"
            className="form-input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="btn-primary" disabled={isLoading}>
          {isLoading ? 'Iniciando...' : 'Entrar'}
        </button>
      </form>

      <p className="auth-footer">
        ¿No tienes cuenta?
        <button onClick={onNavigateToRegister} className="btn-link">
          Regístrate aquí
        </button>
      </p>
    </div>
  );
};