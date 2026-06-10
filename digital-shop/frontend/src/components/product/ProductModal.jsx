import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import { CartContext } from '../../context/CartContext';
import Button from '../ui/Button';
import { formatPrice } from '../../utils/formatPrice';
import './ProductModal.css';

const ProductModal = ({ product, onClose }) => {
  const { user } = useContext(AuthContext);
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();

  if (!product) return null;

  const handleAddToCart = () => {
    if (!user) {
      navigate('/login');
      return;
    }
    addToCart(product.id);
    onClose();
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };
return (
    <div className="product-modal-overlay" onClick={handleOverlayClick}>
      <div className="product-modal">
        <button className="product-modal-close" onClick={onClose}>[x]</button>

        <div className="product-modal-image">
          {product.image_url ? (
            <img src={product.image_url} alt={product.title} />
          ) : (
            <div className="product-modal-placeholder">[IMG]</div>
          )}
        </div>

        <div className="product-modal-info">
          <span className="product-modal-category">{product.category}</span>
          <h2 className="product-modal-title">{product.title}</h2>
          <p className="product-modal-description">
            {product.description || 'No description'}
          </p>

          {product.is_digital && (
            <span className="product-modal-digital">Цифровой продукт</span>
          )}

          <div className="product-modal-footer">
            <span className="product-modal-price">{formatPrice(product.price)} RUB</span>
            <Button variant="primary" size="md" onClick={handleAddToCart}>
              Купить
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;