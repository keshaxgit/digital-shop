import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { productsAPI } from '../services/api';
import ProductGrid from '../components/product/ProductGrid';
import './HomePage.css';

const HomePage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await productsAPI.getAll({ limit: 4 });
        setProducts(response.data.products);
      } catch (error) {
        console.error('Failed to fetch products:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div className="home-page">
      <section className="home-hero">
        <h1>STORE ! STORE</h1>
        <p>Магазин STORE ! STORE все для вас!</p>
        <Link to="/catalog" className="home-hero-link">
          [ Просмотр каталога ]
        </Link>
      </section>

      <section className="home-featured">
        <div className="home-featured-header">
          <h2>Последние продукты</h2>
          <Link to="/catalog" className="home-featured-all">Показать все</Link>
        </div>
        <ProductGrid products={products} loading={loading} />
      </section>
    </div>
  );
};

export default HomePage;