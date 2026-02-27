import '../features/auth/components/Auth.css';

export const AuthLayout = ({ children }) => {
  return (
    <div className="auth-layout-container">
      <div className="auth-text-section">
        <div className="text-content">
            <h1>Bienvenido a <span className="brand-highlight">TimeBoxing</span></h1>
            <p>
              Toma el control absoluto de tu día. Planifica, prioriza y alcanza tus objetivos sin estrés.
            </p>
        </div>
      </div>

      <div className="auth-form-section">
        {children}
      </div>
    </div>
  );
};