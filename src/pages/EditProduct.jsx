import React from 'react';

const EditProduct = () => {
  return (
    <div className="container">
      <h2>Editar Producto</h2>
      <form className="form-grid">
        <div className="form-group">
          <label>Codigo *</label>
          <input type="text" defaultValue="PRO001" />
        </div>
        <div className="form-group">
          <label>Marca</label>
          <input type="text" defaultValue="Electric" />
        </div>
        <div className="form-group full-width">
          <label>Nombre *</label>
          <input type="text" defaultValue="Mouse" />
        </div>
        <div className="form-group full-width">
          <label>Descripcion</label>
          <input type="text" defaultValue="Mouse inalambrico" />
        </div>
        <button className="btn btn-primary">Editar</button>
      </form>
    </div>
  );
};

export default EditProduct;