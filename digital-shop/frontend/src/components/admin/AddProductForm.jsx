import { useState } from 'react';
import { adminAPI } from '../../services/api';
import Input from '../ui/Input';
import Button from '../ui/Button';
import './AddProductForm.css';

const AddProductForm = ({ onProductAdded }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    image_url: '',
    category: 'other',
    file_url: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.title || !formData.price) {
      setError('Title and price are required');
      return;
    }

    setLoading(true);
    try {
      const response = await adminAPI.createProduct({
        ...formData,
        price: parseFloat(formData.price)
      });
      onProductAdded(response.data.product);
      setFormData({
        title: '',
        description: '',
        price: '',
        image_url: '',
        category: 'other',
        file_url: ''
      });
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to add product');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="add-product-form" onSubmit={handleSubmit}>
      <h3>Добавить продукт</h3>

      {error && <div className="auth-form-error">{error}</div>}

      <Input
        label="Название *"
        name="title"
        value={formData.title}
        onChange={handleChange}
        placeholder="Название продукта"
      />

      <Input
        label="Описание"
        name="description"
        value={formData.description}
        onChange={handleChange}
        placeholder="Описание продукта"
      />

      <Input
        label="Цена *"
        name="price"
        type="number"
        step="0.01"
        value={formData.price}
        onChange={handleChange}
        placeholder="0.00"
      />

      <Input
        label="Image URL"
        name="image_url"
        value={formData.image_url}
        onChange={handleChange}
        placeholder="https://..."
      />

      <Input
        label="Категория"
        name="category"
        value={formData.category}
        onChange={handleChange}
        placeholder="другое"
      />

      <Input
        label="Альтернативная ссылка"
        name="file_url"
        value={formData.file_url}
        onChange={handleChange}
        placeholder="https://..."
      />

      <Button type="submit" variant="primary" size="md" disabled={loading}>
        {loading ? 'Добавление...' : 'Добавить продукт'}
      </Button>
    </form>
  );
};

export default AddProductForm;