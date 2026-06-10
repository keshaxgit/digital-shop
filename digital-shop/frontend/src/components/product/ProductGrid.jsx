import { useState } from 'react';
import ProductCard from './ProductCard';
import ProductModal from './ProductModal';
import './ProductGrid.css';

const ProductGrid = ({ products, loading }) => {
  const [selectedProduct, setSelectedProduct] = useState(null);

  if (loading) {
    return (
      <div className="product-grid-empty">
        <p>Loading...</p>
      </div>
    );
  }

  if (!products || products.length === 0) {
    return (
      <div className="product-grid-empty">
        <p>No products found</p>
      </div>
    );
  }

  return (
    <>
      <div className="product-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onClick={setSelectedProduct}
          />
        ))}
      </div>

      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </>
  );
};

export default ProductGrid;