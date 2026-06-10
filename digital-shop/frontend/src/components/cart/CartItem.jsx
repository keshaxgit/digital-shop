import Button from '../ui/Button';
import { formatPrice } from '../../utils/formatPrice';
import './CartItem.css';

const CartItem = ({ item, onUpdateQuantity, onRemove }) => {
  return (
    <div className="cart-item">
      <div className="cart-item-info">
        <h4 className="cart-item-title">{item.title}</h4>
        <span className="cart-item-price">{formatPrice(item.price)}</span>
      </div>
      <div className="cart-item-actions">
        <div className="cart-item-quantity">
          <button
            className="cart-item-qty-btn"
            onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
            disabled={item.quantity <= 1}
          >
            -
          </button>
          <span className="cart-item-qty-value">{item.quantity}</span>
          <button
            className="cart-item-qty-btn"
            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
          >
            +
          </button>
        </div>
        <span className="cart-item-subtotal">
          {formatPrice(item.price * item.quantity)}
        </span>
        <Button variant="danger" size="sm" onClick={() => onRemove(item.id)}>
          Удалить
        </Button>
      </div>
    </div>
  );
};

export default CartItem;