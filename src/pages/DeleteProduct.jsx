import React from 'react';

const DeleteProduct = () => {
  return (
    <div className="container">
      <h2>Eliminar Producto</h2>
      <form className="form-grid">
        <div className="form-group">
          <label>Codigo *</label>
          <input type="text" value="PRO001" disabled className="input-disabled"/>
        </div>
        <div className="form-group">
          <label>Marca</label>
          <input type="text" value="Electric" disabled className="input-disabled"/>
        </div>
        <div className="form-group full-width">
          <label>Nombre *</label>
          <input type="text" value="Mouse" disabled className="input-disabled"/>
        </div>
        <div className="form-group full-width">
          <label>Descripcion</label>
          <input type="text" value="Mouse inalambrico" disabled className="input-disabled"/>
        </div>
        <button className="btn btn-danger">Eliminar</button>
      </form>
    </div>
  );
};

export default DeleteProduct;