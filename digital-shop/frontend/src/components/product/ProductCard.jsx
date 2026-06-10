import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import { CartContext } from '../../context/CartContext';
import Button from '../ui/Button';
import { formatPrice } from '../../utils/formatPrice';
import './ProductCard.css';

const ProductCard = ({ product, onClick }) => {
  const { user } = useContext(AuthContext);
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();

  const handleAddToCart = (e) => {
    e.stopPropagation();
    if (!user) {
      navigate('/login');
      return;
    }
    addToCart(product.id);
  };

  return (
    <div className="product-card" onClick={() => onClick && onClick(product)}>
      <div className="product-card-image">
        {product.image_url ? (
          <img src={product.image_url} alt={product.title} />
        ) : (
          <div className="product-card-placeholder">
            [IMG]
          </div>
        )}
      </div>
      <div className="product-card-info">
        <span className="product-card-category">{product.category}</span>
        <h3 className="product-card-title">{product.title}</h3>
        <p className="product-card-description">
          {product.description?.substring(0, 80)}
          {product.description?.length > 80 ? '...' : ''}
        </p>
        <div className="product-card-footer">
          <span className="product-card-price">{formatPrice(product.price)}</span>
          <Button variant="outline" size="sm" onClick={handleAddToCart}>
            Купить
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;