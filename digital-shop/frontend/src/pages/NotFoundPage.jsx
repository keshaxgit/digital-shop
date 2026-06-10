import { Link } from 'react-router-dom';
import './NotFoundPage.css';

const NotFoundPage = () => {
  return (
    <div className="not-found-page">
      <h1>404</h1>
      <p>Страница не найдена</p>
      <Link to="/" className="not-found-link">[ Back to home ]</Link>
    </div>
  );
};

export default NotFoundPage;