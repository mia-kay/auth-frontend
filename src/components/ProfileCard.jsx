
/**
 * ProfileCard Component
 * Displays user details received from GET /auth/me.
 * @param {Object} user - Authenticated user object containing name and email
 */
function ProfileCard({ user }) {
  const userName = user?.name || 'Student Developer';
  const userEmail = user?.email || 'student@university.edu';

  // Compute user initials for avatar
  const getInitials = (name) => {
    if (!name) return 'U';
    const parts = name.trim().split(/\s+/);
    if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  };

  return (
    <div className="profile-card">
      <div className="profile-card-glow" aria-hidden="true"></div>

      <div className="profile-header-strip">
        <span className="profile-badge">
          <span className="badge-status-dot"></span>
          Active Session
        </span>
        <div className="endpoint-badge" title="Source of this profile data">
          <span className="badge-method get">GET</span>
          <span className="badge-url">/auth/me</span>
        </div>
      </div>

      <div className="profile-body">
        {/* User Initials Avatar */}
        <div className="profile-avatar" aria-hidden="true">
          <span>{getInitials(userName)}</span>
        </div>

        {/* User Identity Details */}
        <div className="profile-meta">
          <h2 className="profile-name">{userName}</h2>
          <p className="profile-email">{userEmail}</p>
        </div>
      </div>

      {/* Profile Details List */}
      <div className="profile-details-grid">
        <div className="detail-item">
          <span className="detail-label">Full Name</span>
          <span className="detail-value">{userName}</span>
        </div>

        <div className="detail-item">
          <span className="detail-label">Email Address</span>
          <span className="detail-value">{userEmail}</span>
        </div>

        <div className="detail-item">
          <span className="detail-label">Session Status</span>
          <span className="detail-value text-success">Authenticated</span>
        </div>

        <div className="detail-item">
          <span className="detail-label">Backend Source</span>
          <span className="detail-value">
            <code>GET /auth/me</code>
          </span>
        </div>
      </div>
    </div>
  );
}

export default ProfileCard;
