import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Login from './pages/Login';
import RegisterUser from './pages/RegisterUser';
import ProductList from './pages/ProductList';
import CreateProduct from './pages/CreateProduct';
import EditProduct from './pages/EditProduct';
import DeleteProduct from './pages/DeleteProduct';
import DetailProduct from './pages/DetailProduct';
import './App.css';

function App() {
  return (
    <Router>
      
      <div className="main-content">
        <Routes>
           <Route path="/" element={<Login />} />
           <Route path="/registro" element={<RegisterUser />} />
          <Route path="/productos" element={<ProductList />} />
          <Route path="/crear-producto" element={<CreateProduct />} />
          <Route path="/editar/:id" element={<EditProduct />} />
          <Route path="/eliminar/:id" element={<DeleteProduct />} />
          <Route path="/detalle/:id" element={<DetailProduct />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;