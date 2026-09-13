
/**
 * Header Component
 * Provides top-level navigation, branding, and session status indicators.
 */
function Header({ user, onLogout }) {
  return (
    <header className="app-header">
      <div className="header-container">
        {/* Brand Identity */}
        <div className="header-brand">
          <div className="brand-logo-icon" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
            </svg>
          </div>
          <div className="brand-titles">
            <span className="brand-name">AuthPortal</span>
            <span className="brand-badge-tag">Deployment Lab</span>
          </div>
        </div>

        {/* Header Right Actions / State */}
        <div className="header-actions">
          {user ? (
            <div className="header-user-menu">
              <div className="header-user-info">
                <span className="header-user-name">{user.name || 'Student User'}</span>
                <span className="header-user-email">{user.email || 'student@university.edu'}</span>
              </div>
              <button
                type="button"
                className="btn btn-outline-danger btn-sm"
                onClick={onLogout}
                title="Log out of current session"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="header-status-pill">
              <span className="status-indicator-dot"></span>
              <span className="status-indicator-text">API Auth Client</span>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;
