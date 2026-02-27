import { useState } from 'react';

export const useAuth = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const login = async (email, password) => {
    setIsLoading(true);
    setError(null);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      if (email === 'admin@timeboxing.com' && password === '123456') {
        console.log('¡Usuario autenticado con éxito!');
        return true; 
      } else {
        throw new Error('Correo o contraseña incorrectos.');
      }
    } catch (err) {
      setError(err.message);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (name, email, password) => {
    setIsLoading(true);
    setError(null);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      console.log('Usuario registrado:', { name, email });
      return true;
    } catch (err) {
      setError('Hubo un error al registrar la cuenta.');
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  return {
    login,
    register,
    isLoading,
    error
  };
};