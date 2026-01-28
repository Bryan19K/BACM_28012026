import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    
    const savedUser = JSON.parse(localStorage.getItem('userDB'));

    if (savedUser && savedUser.email === email && savedUser.password === password) {
      navigate('/productos'); 
    } else {
      alert('Credenciales incorrectas o usuario no registrado');
    }
  };

  return (
    <div className="container login-page">
      <div className="login-card">
        <h2>Login</h2>
        <form className="form-grid" onSubmit={handleLogin}>
          <div className="form-group full-width">
            <label>Email *</label>
            <input type="email" required onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className="form-group full-width">
            <label>Password *</label>
            <input type="password" required onChange={(e) => setPassword(e.target.value)} />
          </div>
          <div className="login-actions">
            <button type="submit" className="btn btn-primary">Iniciar sesión</button>
            <button type="button" className="btn btn-secondary" onClick={() => navigate('/registro')}>
              Registrar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;