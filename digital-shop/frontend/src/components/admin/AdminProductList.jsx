import Button from '../ui/Button';
import { formatPrice } from '../../utils/formatPrice';
import './AdminProductList.css';

const AdminProductList = ({ products, onDelete }) => {
  if (!products || products.length === 0) {
    return (
      <div className="admin-product-list-empty">
        <p>Нет товаров</p>
      </div>
    );
  }

  return (
    <div className="admin-product-list">
      {products.map((product) => (
        <div key={product.id} className="admin-product-row">
          <span className="admin-product-id">#{product.id}</span>
          <span className="admin-product-title">{product.title}</span>
          <span className="admin-product-category">{product.category}</span>
          <span className="admin-product-price">{formatPrice(product.price)}</span>
          <Button variant="danger" size="sm" onClick={() => onDelete(product.id)}>
            Удалить
          </Button>
        </div>
      ))}
    </div>
  );
};

export default AdminProductList;