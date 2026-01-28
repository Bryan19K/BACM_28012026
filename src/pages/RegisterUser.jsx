import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const RegisterUser = () => {
  const [formData, setFormData] = useState({ nombre: '', apellido: '', email: '', dui: '', password: '' });
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
  
    localStorage.setItem('userDB', JSON.stringify(formData));
    alert('Usuario creado con éxito. Ahora puedes loguearte.');
    navigate('/'); 
  };

  return (
    <div className="container">
      <h2>Crear Usuario</h2>
      <form className="form-grid" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Nombre *</label>
          <input type="text" required onChange={(e) => setFormData({...formData, nombre: e.target.value})} />
        </div>
        <div className="form-group">
          <label>Apellido *</label>
          <input type="text" required onChange={(e) => setFormData({...formData, apellido: e.target.value})} />
        </div>
        <div className="form-group full-width">
          <label>Email *</label>
          <input type="email" required onChange={(e) => setFormData({...formData, email: e.target.value})} />
        </div>
        <div className="form-group full-width">
          <label>DUI</label>
          <input type="text" onChange={(e) => setFormData({...formData, dui: e.target.value})} />
        </div>
        <div className="form-group full-width">
          <label>Password *</label>
          <input type="password" required onChange={(e) => setFormData({...formData, password: e.target.value})} />
        </div>
        <button type="submit" className="btn btn-primary">Crear</button>
      </form>
    </div>
  );
};

export default RegisterUser;