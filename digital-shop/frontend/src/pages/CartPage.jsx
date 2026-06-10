import { useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';
import CartItem from '../components/cart/CartItem';
import CartSummary from '../components/cart/CartSummary';
import './CartPage.css';

const CartPage = () => {
  const { user } = useContext(AuthContext);
  const { items, total, fetchCart, updateQuantity, removeItem, clearCart } = useContext(CartContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    fetchCart();
  }, [user, navigate, fetchCart]);

  const handleCheckout = () => {
    navigate('/payment');
  };

  const handleClear = async () => {
    if (window.confirm('Clear cart?')) {
      await clearCart();
    }
  };

  if (!user) return null;

  return (
    <div className="cart-page">
      <h1>Корзина</h1>

      {items.length === 0 ? (
        <div className="cart-empty">
          <p>Корзина пуста</p>
          <button className="cart-empty-link" onClick={() => navigate('/catalog')}>
            [ Вернуться в каталог ]
          </button>
        </div>
      ) : (
        <div className="cart-content">
          <div className="cart-items">
            {items.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                onUpdateQuantity={updateQuantity}
                onRemove={removeItem}
              />
            ))}
          </div>
          <CartSummary
            total={total}
            onCheckout={handleCheckout}
            onClear={handleClear}
          />
        </div>
      )}
    </div>
  );
};

export default CartPage;