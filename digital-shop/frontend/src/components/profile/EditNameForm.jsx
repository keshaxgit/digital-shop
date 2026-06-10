import { useState } from 'react';
import { profileAPI } from '../../services/api';
import Input from '../ui/Input';
import Button from '../ui/Button';
import { validateName } from '../../utils/validators';
import './EditNameForm.css';

const EditNameForm = ({ currentName, onUpdate }) => {
  const [name, setName] = useState(currentName || '');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!validateName(name)) {
      setError('Name must be between 1 and 100 characters');
      return;
    }

    setLoading(true);
    try {
      const response = await profileAPI.updateName({ name: name.trim() });
      onUpdate(response.data.user);
    } catch (err) {
      setError(err.response?.data?.error || 'Update failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="edit-name-form" onSubmit={handleSubmit}>
      <Input
        label="Изменить имя"
        value={name}
        onChange={(e) => setName(e.target.value)}
        error={error}
        placeholder="Введите новое имя"
      />
      <Button type="submit" variant="primary" size="md" disabled={loading}>
        {loading ? '...' : 'Save'}
      </Button>
    </form>
  );
};

export default EditNameForm;