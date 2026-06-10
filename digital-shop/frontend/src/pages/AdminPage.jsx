import { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { productsAPI, adminAPI } from '../services/api';
import AdminProductList from '../components/admin/AdminProductList';
import AddProductForm from '../components/admin/AddProductForm';
import './AdminPage.css';

const AdminPage = () => {
  const { user } = useContext(AuthContext);
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user || !user.is_admin) {
      navigate('/');
      return;
    }

    const fetchProducts = async () => {
      try {
        const response = await productsAPI.getAll({ limit: 100 });
        setProducts(response.data.products);
      } catch (error) {
        console.error('Failed to fetch products:', error);
      }
    };
    fetchProducts();
  }, [user, navigate]);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this product?')) return;
    try {
      await adminAPI.deleteProduct(id);
      setProducts(products.filter((p) => p.id !== id));
    } catch (error) {
      alert(error.response?.data?.error || 'Delete failed');
    }
  };

  const handleProductAdded = (product) => {
    setProducts([product, ...products]);
  };

  if (!user || !user.is_admin) return null;

  return (
    <div className="admin-page">
      <h1>Админ Панель</h1>

      <div className="admin-content">
        <div className="admin-section">
          <h2>Добавить товар</h2>
          <AddProductForm onProductAdded={handleProductAdded} />
        </div>

        <div className="admin-section">
          <h2>Товары ({products.length})</h2>
          <AdminProductList products={products} onDelete={handleDelete} />
        </div>
      </div>
    </div>
  );
};

export default AdminPage;