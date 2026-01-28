import React from 'react';
import { Link } from 'react-router-dom';

const DetailProduct = () => {
  return (
    <div className="container">
      <h2>Detalle Producto</h2>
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
        <Link to="/productos" className="btn btn-primary">Volver</Link>
      </form>
    </div>
  );
};

export default DetailProduct;