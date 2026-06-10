import './ProfileInfo.css';

const ProfileInfo = ({ user }) => {
  return (
    <div className="profile-info">
      <div className="profile-info-row">
        <span className="profile-info-label">Имя</span>
        <span className="profile-info-value">{user.name || 'user'}</span>
      </div>
      <div className="profile-info-row">
        <span className="profile-info-label">Email</span>
        <span className="profile-info-value">{user.email}</span>
      </div>
      <div className="profile-info-row">
        <span className="profile-info-label">Зарегистрирован</span>
        <span className="profile-info-value">
          {new Date(user.created_at).toLocaleDateString('ru-RU')}
        </span>
      </div>
    </div>
  );
};

export default ProfileInfo;