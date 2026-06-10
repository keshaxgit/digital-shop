import Button from '../ui/Button';
import { formatPrice } from '../../utils/formatPrice';
import './CartSummary.css';

const CartSummary = ({ total, onCheckout, onClear, loading }) => {
  return (
    <div className="cart-summary">
      <div className="cart-summary-row">
        <span>Всего:</span>
        <span className="cart-summary-total">{formatPrice(total)}</span>
      </div>
      <div className="cart-summary-actions">
        <Button variant="danger" size="md" onClick={onClear}>
          Очистить 
        </Button>
        <Button variant="primary" size="lg" onClick={onCheckout} disabled={loading || total <= 0}>
          {loading ? 'Думаю...' : 'Оплатить'}
        </Button>
      </div>
    </div>
  );
};

export default CartSummary;