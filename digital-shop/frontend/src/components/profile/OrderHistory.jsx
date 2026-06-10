import { formatPrice } from '../../utils/formatPrice';
import './OrderHistory.css';

const OrderHistory = ({ orders }) => {
  if (!orders || orders.length === 0) {
    return (
      <div className="order-history-empty">
        <p>Пока что нет заказов</p>
      </div>
    );
  }

  return (
    <div className="order-history">
      {orders.map((order) => (
        <div key={order.id} className="order-item">
          <div className="order-header">
            <span className="order-id">Order #{order.id}</span>
            <span className={`order-status order-status-${order.status}`}>
              {order.status}
            </span>
          </div>
          <div className="order-items">
            {order.items?.map((item, index) => (
              <div key={index} className="order-item-row">
                <span>{item.title || `Product #${item.product_id}`}</span>
                <span>{item.quantity} x {formatPrice(item.price)}</span>
              </div>
            ))}
          </div>
          <div className="order-footer">
            <span className="order-date">
              {new Date(order.created_at).toLocaleDateString('ru-RU')}
            </span>
            <span className="order-total">{formatPrice(order.total_amount)}</span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default OrderHistory;