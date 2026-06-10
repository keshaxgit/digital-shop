import { Link, useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { CartContext } from '../../context/CartContext';
import Badge from '../ui/Badge';
import './Header.css';

const Header = () => {
  const { user, logout } = useContext(AuthContext);
  const { itemCount } = useContext(CartContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="header">
      <div className="header-inner">
        <Link to="/" className="header-logo">
          STORE ! STORE
        </Link>

        <nav className="header-nav">
          <Link to="/catalog" className="header-link">Каталог</Link>
        </nav>

        <div className="header-actions">
          <Link to="/cart" className="header-link header-cart">
            Корзина
            <Badge count={itemCount} />
          </Link>

          {user ? (
            <div className="header-user">
              <Link to="/profile" className="header-link">{user.name || user.email}</Link>
              {user.is_admin && (
                <Link to="/admin" className="header-link header-admin">Админ</Link>
              )}
              <button onClick={handleLogout} className="header-link header-logout">
                Выйти
              </button>
            </div>
          ) : (
            <Link to="/login" className="header-link">Login</Link>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;