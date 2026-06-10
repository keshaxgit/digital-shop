import './Badge.css';

const Badge = ({ count }) => {
  if (!count || count === 0) return null;
  
  return (
    <span className="badge">{count}</span>
  );
};

export default Badge;