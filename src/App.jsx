import { useState } from 'react';
import Header from './components/Header';
import AuthPage from './components/AuthPage';
import Dashboard from './components/Dashboard';
import './App.css';

function App() {
  /*
   * ------------------------------------------------------------------------
   * AUTHENTICATION STATE
   * ------------------------------------------------------------------------
   * When currentUser is null, the user is unauthenticated and sees the AuthPage.
   * When currentUser is an object ({ name, email }), they see the Dashboard.
   *
   * In a future step, you can populate this on initial page load by calling
   * GET /auth/me in a useEffect hook:
   *
   * useEffect(() => {
   *   async function checkAuth() {
   *     try {
   *       const res = await fetch('http://localhost:5000/auth/me', {
   *         credentials: 'include',
   *       });
   *       if (res.ok) {
   *         const data = await res.json();
   *         setCurrentUser(data.user);
   *       }
   *     } catch (err) {
   *       console.error('Session check failed:', err);
   *     }
   *   }
   *   checkAuth();
   * }, []);
   * ------------------------------------------------------------------------
   */
  const [currentUser, setCurrentUser] = useState(null);

  const handleLogout = () => {
    /*
     * ------------------------------------------------------------------------
     * LOGOUT HANDLER
     * ------------------------------------------------------------------------
     * When connected to the backend, call POST /auth/logout to clear the server
     * session or cookie, then clear local state:
     *
     * fetch('http://localhost:5000/auth/logout', { method: 'POST', credentials: 'include' })
     *   .finally(() => setCurrentUser(null));
     * ------------------------------------------------------------------------
     */
    setCurrentUser(null);
  };

  return (
    <div className="app-layout">
      {/* Global Navigation Header */}
      <Header user={currentUser} onLogout={handleLogout} />

      {/* Main Content Area: Conditional rendering based on real auth state */}
      <div className="app-main-content">
        {currentUser ? (
          <Dashboard user={currentUser} onLogout={handleLogout} />
        ) : (
          <AuthPage onAuthSuccess={(user) => setCurrentUser(user)} />
        )}
      </div>

      {/* Global Student Footer */}
      <footer className="app-global-footer">
        <p>
          Student Software Deployment Assignment &bull; Frontend Client
        </p>
      </footer>
    </div>
  );
}

export default App;