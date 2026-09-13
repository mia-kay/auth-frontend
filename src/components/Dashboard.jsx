import { useState } from 'react';
import ProfileCard from './ProfileCard';
import AlertBanner from './AlertBanner';

/**
 * Dashboard Component
 * Rendered when a user is authenticated.
 * Displays welcome message, profile details from GET /auth/me,
 * and a clear Logout action for POST /auth/logout.
 */
function Dashboard({ user, onLogout }) {
  const [logoutError, setLogoutError] = useState(null);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogoutClick = async () => {
    setIsLoggingOut(true);
    setLogoutError(null);

    /*
     * ------------------------------------------------------------------
     * BACKEND INTEGRATION PLACEHOLDER: POST /auth/logout
     * ------------------------------------------------------------------
     * When you are ready to connect to your backend:
     *
     * try {
     *   await fetch('http://localhost:5000/auth/logout', {
     *     method: 'POST',
     *     credentials: 'include'
     *   });
     * } catch (err) {
     *   setLogoutError(err.message || 'Logout failed. Please try again.');
     * }
     * ------------------------------------------------------------------
     */

    // For now, invoking onLogout transitions the user back to the Auth page:
    setIsLoggingOut(false);
    if (onLogout) {
      onLogout();
    }
  };

  const displayName = user?.name || 'Student';

  return (
    <main className="dashboard-container">
      <div className="dashboard-content">
        {/* Welcome Hero Banner */}
        <section className="dashboard-hero">
          <div className="hero-text-block">
            <div className="hero-badge">
              <span className="badge-dot"></span>
              Authenticated Session
            </div>
            <h1 className="hero-title">Welcome back, {displayName}</h1>
            <p className="hero-subtitle">
              You are signed in to the deployment test environment. Your profile
              data is ready to synchronize with the backend authentication service.
            </p>
          </div>

          <div className="hero-action-block">
            <button
              type="button"
              id="dashboard-logout-btn"
              className="btn btn-secondary btn-logout"
              onClick={handleLogoutClick}
              disabled={isLoggingOut}
            >
              {isLoggingOut ? (
                <>
                  <span className="spinner" aria-hidden="true"></span>
                  Signing out...
                </>
              ) : (
                <>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                    <polyline points="16 17 21 12 16 7"></polyline>
                    <line x1="21" y1="12" x2="9" y2="12"></line>
                  </svg>
                  Sign Out
                </>
              )}
            </button>
          </div>
        </section>

        {logoutError && (
          <AlertBanner
            type="error"
            message={logoutError}
            onDismiss={() => setLogoutError(null)}
          />
        )}

        {/* Dashboard Grid Layout */}
        <div className="dashboard-grid">
          {/* Main Column: Profile Card */}
          <div className="grid-primary">
            <ProfileCard user={user} />
          </div>

          {/* Secondary Column: Student Deployment Integration Guide */}
          <div className="grid-secondary">
            <div className="integration-card">
              <div className="integration-card-header">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
                  <polyline points="2 17 12 22 22 17"></polyline>
                  <polyline points="2 12 12 17 22 12"></polyline>
                </svg>
                <h3>Backend Endpoints Checklist</h3>
              </div>
              <p className="integration-desc">
                Wire up these endpoints from your Express server to complete your deployment assignment:
              </p>

              <ul className="endpoint-checklist">
                <li className="endpoint-item">
                  <span className="badge-method post">POST</span>
                  <span className="endpoint-route">/auth/signup</span>
                  <span className="endpoint-note">Creates new user document</span>
                </li>
                <li className="endpoint-item">
                  <span className="badge-method post">POST</span>
                  <span className="endpoint-route">/auth/signin</span>
                  <span className="endpoint-note">Verifies credentials & sets session</span>
                </li>
                <li className="endpoint-item">
                  <span className="badge-method get">GET</span>
                  <span className="endpoint-route">/auth/me</span>
                  <span className="endpoint-note">Returns current user profile data</span>
                </li>
                <li className="endpoint-item">
                  <span className="badge-method post">POST</span>
                  <span className="endpoint-route">/auth/logout</span>
                  <span className="endpoint-note">Clears session cookie/token</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Dashboard;
