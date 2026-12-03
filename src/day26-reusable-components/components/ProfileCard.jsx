function ProfileCard({ name, role, email, avatar }) {
  return (
    <div className="profile-card">
      <div className="profile-avatar">
        {avatar ? (
          <img src={avatar} alt={name} />
        ) : (
          <span>{name?.charAt(0).toUpperCase()}</span>
        )}
      </div>

      <div className="profile-details">
        <h3>{name}</h3>
        <p className="profile-role">{role}</p>
        <p className="profile-email">{email}</p>
      </div>
    </div>
  );
}

export default ProfileCard;
