import React from 'react';

const CreateProduct = () => {
  return (
    <div className="container">
      <h2>Crear Producto</h2>
      <form className="form-grid">
        <div className="form-group">
          <label>Codigo *</label>
          <input type="text" />
        </div>
        <div className="form-group">
          <label>Marca</label>
          <input type="text" />
        </div>
        <div className="form-group full-width">
          <label>Nombre *</label>
          <input type="text" />
        </div>
        <div className="form-group full-width">
          <label>Descripcion</label>
          <input type="text" />
        </div>
        <button className="btn btn-primary">Crear</button>
      </form>
    </div>
  );
};

export default CreateProduct;