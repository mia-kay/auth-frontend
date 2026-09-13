import { useState } from 'react';
import AlertBanner from './AlertBanner';

function SignUpForm({ onSwitchToSignIn }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });

  const [validationErrors, setValidationErrors] = useState({});
  const [apiError, setApiError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (validationErrors[name]) {
      setValidationErrors((prev) => ({
        ...prev,
        [name]: null,
      }));
    }
  };

  const validate = () => {
    const errors = {};

    if (!formData.name.trim()) {
      errors.name = 'Full name is required.';
    } else if (formData.name.trim().length < 2) {
      errors.name = 'Full name must be at least 2 characters.';
    }

    if (!formData.email.trim()) {
      errors.email = 'Email address is required.';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Please enter a valid email address.';
    }

    if (!formData.password) {
      errors.password = 'Password is required.';
    } else if (formData.password.length < 8) {
      errors.password = 'Password must be at least 8 characters long.';
    }

    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setApiError(null);
    setSuccessMessage(null);

    const errors = validate();

    if (Object.keys(errors).length > 0) {
      setValidationErrors(errors);
      return;
    }

    setValidationErrors({});
    setIsLoading(true);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/auth/signup`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            password: formData.password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || data.errors?.join(', ') || 'Registration failed.'
        );
      }

      setSuccessMessage(
        'Account created successfully! You can now sign in.'
      );

      setFormData({
        name: '',
        email: '',
        password: '',
      });
    } catch (error) {
      setApiError(
        error.message || 'Unable to register. Please try again.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form className="auth-form" onSubmit={handleSubmit} noValidate>
      <div className="endpoint-badge" title="Target Backend Endpoint">
        <span className="badge-method post">POST</span>
        <span className="badge-url">/auth/signup</span>
      </div>

      {successMessage && (
        <AlertBanner
          type="success"
          message={successMessage}
          onDismiss={() => setSuccessMessage(null)}
        />
      )}

      {apiError && (
        <AlertBanner
          type="error"
          message={apiError}
          onDismiss={() => setApiError(null)}
        />
      )}

      <div className={`form-group ${validationErrors.name ? 'has-error' : ''}`}>
        <label htmlFor="signup-name" className="form-label">
          Full name
        </label>

        <div className="input-wrapper">
          <input
            id="signup-name"
            name="name"
            type="text"
            className="form-input"
            placeholder="e.g. Alex Rivera"
            value={formData.name}
            onChange={handleChange}
            disabled={isLoading}
            autoComplete="name"
            required
          />
        </div>

        {validationErrors.name && (
          <span className="field-error-message" role="alert">
            {validationErrors.name}
          </span>
        )}
      </div>

      <div className={`form-group ${validationErrors.email ? 'has-error' : ''}`}>
        <label htmlFor="signup-email" className="form-label">
          Email address
        </label>

        <div className="input-wrapper">
          <input
            id="signup-email"
            name="email"
            type="email"
            className="form-input"
            placeholder="student@university.edu"
            value={formData.email}
            onChange={handleChange}
            disabled={isLoading}
            autoComplete="email"
            required
          />
        </div>

        {validationErrors.email && (
          <span className="field-error-message" role="alert">
            {validationErrors.email}
          </span>
        )}
      </div>

      <div className={`form-group ${validationErrors.password ? 'has-error' : ''}`}>
        <label htmlFor="signup-password" className="form-label">
          Password
        </label>

        <div className="input-wrapper password-wrapper">
          <input
            id="signup-password"
            name="password"
            type={showPassword ? 'text' : 'password'}
            className="form-input"
            placeholder="At least 8 characters"
            value={formData.password}
            onChange={handleChange}
            disabled={isLoading}
            autoComplete="new-password"
            required
          />

          <button
            type="button"
            className="password-toggle-btn"
            onClick={() => setShowPassword(!showPassword)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            tabIndex={-1}
          >
            {showPassword ? (
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                <line x1="1" y1="1" x2="23" y2="23" />
              </svg>
            ) : (
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            )}
          </button>
        </div>

        {validationErrors.password && (
          <span className="field-error-message" role="alert">
            {validationErrors.password}
          </span>
        )}
      </div>

      <button
        type="submit"
        className="btn btn-primary btn-block"
        disabled={isLoading}
      >
        {isLoading ? (
          <span className="btn-loading-content">
            <span className="spinner" aria-hidden="true"></span>
            Creating account...
          </span>
        ) : (
          'Create Account'
        )}
      </button>

      {onSwitchToSignIn && (
        <p className="form-footer-text">
          Already have an account?{' '}
          <button
            type="button"
            className="link-btn"
            onClick={onSwitchToSignIn}
          >
            Sign in
          </button>
        </p>
      )}
    </form>
  );
}

export default SignUpForm;