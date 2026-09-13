import { useState } from 'react';
import SignInForm from './SignInForm';
import SignUpForm from './SignUpForm';

/**
 * AuthPage Component
 * Provides a unified container with a polished tabbed interface to switch
 * between Sign In and Sign Up forms.
 */
function AuthPage({ onAuthSuccess }) {
  const [activeTab, setActiveTab] = useState('signin'); // 'signin' | 'signup'

  return (
    <main className="auth-page-container">
      <div className="auth-card-wrapper">
        {/* Decorative subtle backdrop elements */}
        <div className="auth-glow" aria-hidden="true"></div>

        <div className="auth-card">
          {/* Card Header */}
          <header className="auth-card-header">
            <div className="brand-badge">
              <span className="badge-dot"></span>
              Student Auth Service
            </div>
            <h1 className="auth-title">
              {activeTab === 'signin' ? 'Welcome Back' : 'Create Account'}
            </h1>
            <p className="auth-subtitle">
              {activeTab === 'signin'
                ? 'Sign in to access your deployment dashboard and profile.'
                : 'Register a new account to test user creation and persistence.'}
            </p>
          </header>

          {/* Segmented Tab Switcher */}
          <nav className="tab-switcher" aria-label="Authentication modes">
            <button
              type="button"
              id="tab-signin"
              className={`tab-btn ${activeTab === 'signin' ? 'active' : ''}`}
              onClick={() => setActiveTab('signin')}
              aria-selected={activeTab === 'signin'}
              role="tab"
            >
              Sign In
            </button>
            <button
              type="button"
              id="tab-signup"
              className={`tab-btn ${activeTab === 'signup' ? 'active' : ''}`}
              onClick={() => setActiveTab('signup')}
              aria-selected={activeTab === 'signup'}
              role="tab"
            >
              Sign Up
            </button>
          </nav>

          {/* Active Tab Form Container */}
          <div className="auth-form-container">
            {activeTab === 'signin' ? (
              <SignInForm onAuthSuccess={onAuthSuccess} />
            ) : (
              <SignUpForm onSwitchToSignIn={() => setActiveTab('signin')} />
            )}
          </div>

          {/* Card Footer / Student Info */}
          <footer className="auth-card-footer">
            <div className="security-notice">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
              </svg>
              <span>Ready for Express / MongoDB authentication API</span>
            </div>
          </footer>
        </div>
      </div>
    </main>
  );
}

export default AuthPage;
