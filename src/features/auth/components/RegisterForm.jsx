import { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import './Auth.css';

export const RegisterForm = ({ onNavigateToLogin }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { register, isLoading, error } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const isSuccess = await register(name, email, password);
    if (isSuccess) {
      alert('Cuenta creada exitosamente. Ahora puedes iniciar sesión.');
      onNavigateToLogin();
    }
  };

  return (
    <div className="auth-container">
      <h2>Crear Cuenta</h2>
      <p className="auth-subtitle">Comienza a organizar tu tiempo de manera efectiva.</p>

      {error && <div className="auth-error">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Nombre Completo</label>
          <input
            type="text"
            id="name"
            className="form-input"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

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
          {isLoading ? 'Creando...' : 'Registrarme'}
        </button>
      </form>

      <p className="auth-footer">
        ¿Ya tienes una cuenta?
        <button onClick={onNavigateToLogin} className="btn-link">
          Inicia sesión
        </button>
      </p>
    </div>
  );
};