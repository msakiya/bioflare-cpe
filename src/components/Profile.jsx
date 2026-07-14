export function Profile({ profile }) {
  if (!profile) return null;
  
  return (
    <div className="profile">
      {profile.avatar && (
        <img 
          src={profile.avatar} 
          alt={profile.name} 
          className="profile-avatar" 
        />
      )}
      <h1 className="profile-name">{profile.name}</h1>
      {profile.bio && <p className="profile-bio">{profile.bio}</p>}
    </div>
  );
}
