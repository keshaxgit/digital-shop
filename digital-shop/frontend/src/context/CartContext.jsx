import { createContext, useState, useCallback, useContext } from 'react';
import { cartAPI } from '../services/api';
import { AuthContext } from './AuthContext';

export const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);
  const { user } = useContext(AuthContext);

  const fetchCart = useCallback(async () => {
    if (!user) {
      setItems([]);
      setTotal(0);
      return;
    }
    try {
      const response = await cartAPI.getItems();
      setItems(response.data.items);
      setTotal(response.data.total);
    } catch {
      setItems([]);
      setTotal(0);
    }
  }, [user]);

  const addToCart = async (productId, quantity = 1) => {
    const response = await cartAPI.addItem({ product_id: productId, quantity });
    setItems(response.data.items);
    setTotal(response.data.total);
  };

  const updateQuantity = async (id, quantity) => {
    const response = await cartAPI.updateItem(id, { quantity });
    setItems(response.data.items);
    setTotal(response.data.total);
  };

  const removeItem = async (id) => {
    const response = await cartAPI.removeItem(id);
    setItems(response.data.items);
    setTotal(response.data.total);
  };

  const clearCart = async () => {
    await cartAPI.clearCart();
    setItems([]);
    setTotal(0);
  };

  return (
    <CartContext.Provider value={{
      items,
      total,
      itemCount: items.length,
      fetchCart,
      addToCart,
      updateQuantity,
      removeItem,
      clearCart
    }}>
      {children}
    </CartContext.Provider>
  );
};