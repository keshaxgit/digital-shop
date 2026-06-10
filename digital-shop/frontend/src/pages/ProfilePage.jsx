import { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { ordersAPI } from '../services/api';
import ProfileInfo from '../components/profile/ProfileInfo';
import EditNameForm from '../components/profile/EditNameForm';
import OrderHistory from '../components/profile/OrderHistory';
import './ProfilePage.css';

const ProfilePage = () => {
  const { user, updateUser } = useContext(AuthContext);
  const [orders, setOrders] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    const fetchOrders = async () => {
      try {
        const response = await ordersAPI.getUserOrders();
        setOrders(response.data.orders);
      } catch (error) {
        console.error('Failed to fetch orders:', error);
      }
    };
    fetchOrders();
  }, [user, navigate]);

  if (!user) return null;

  return (
    <div className="profile-page">
      <h1>Профиль</h1>

      <div className="profile-content">
        <div className="profile-section">
          <h2>Информация</h2>
          <ProfileInfo user={user} />
          <div className="profile-edit-section">
            <EditNameForm currentName={user.name} onUpdate={updateUser} />
          </div>
        </div>

        <div className="profile-section">
          <h2>Заказы</h2>
          <OrderHistory orders={orders} />
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;