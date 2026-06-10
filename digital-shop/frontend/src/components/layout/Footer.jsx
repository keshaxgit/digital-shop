import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <span className="footer-brand">STORE ! STORE / 2026</span>
        <div className="footer-links">
          <Link to="/catalog">Каталог</Link>
          <Link to="/cart">Корзина</Link>
          <Link to="/profile">Профиль</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;