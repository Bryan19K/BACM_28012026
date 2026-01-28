import React from 'react';
import { Link } from 'react-router-dom';

const ProductList = () => {
  
  const products = [
    { 
      codigo: 'PRO001', 
      nombre: 'Mouse', 
      marca: 'Electric', 
      descripcion: 'Mouse inalambrico' 
    }
  ];

  return (
    <div className="container">
     
      <h2>Buscar Producto</h2>
      
      
      <div className="search-bar">
        <input type="text" placeholder="Codigo" />
        <input type="text" placeholder="Nombre" />
        <button className="btn btn-secondary">Buscar</button>
      </div>

      <div className="table-responsive">
        <table className="table">
          <thead>
            <tr>
              <th>Codigo</th>
              <th>Nombre</th>
              <th>Marca</th>
              <th>Descripcion</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.codigo}>
                <td>{p.codigo}</td>
                <td>{p.nombre}</td>
                <td>{p.marca}</td>
                <td>{p.descripcion}</td>
                <td>
                  {}
                  <Link to={`/editar/${p.codigo}`} className="action-link">Ed</Link> 
                  <span style={{ color: '#ccc' }}>|</span>
                  <Link to={`/eliminar/${p.codigo}`} className="action-link">El</Link> 
                  <span style={{ color: '#ccc' }}>|</span>
                  <Link to={`/detalle/${p.codigo}`} className="action-link">Det</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {}
      <div style={{ marginTop: '2rem' }}>
        <Link to="/crear-producto" className="btn btn-primary" style={{ width: 'auto' }}>
          Crear Nuevo Producto
        </Link>
      </div>
    </div>
  );
};

export default ProductList;