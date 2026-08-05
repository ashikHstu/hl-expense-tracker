import React, { useState } from 'react';
import { verifyCredentials } from '../utils/auth';
import { Lock, User, ShieldAlert, KeyRound } from 'lucide-react';

export default function Login({ onLoginSuccess }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const isValid = await verifyCredentials(username, password);
      if (isValid) {
        onLoginSuccess(username);
      } else {
        setError('Invalid User ID or Password. Please try again.');
      }
    } catch (err) {
      setError('An error occurred during verification. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.loginContainer}>
      <div style={styles.loginCard} className="card animate-fade-in">
        {/* Branding header */}
        <div style={styles.header}>
          <div style={styles.logoContainer}>
            <span style={styles.logoText}>H</span>
            <span style={styles.logoTextGold}>L</span>
          </div>
          <h1 style={styles.brandTitle}>HOSNE-LIL</h1>
          <p style={styles.brandSubtitle}>Money & Expense Management</p>
        </div>

        {error && (
          <div style={styles.errorAlert} className="animate-fade-in">
            <ShieldAlert size={18} style={{ minWidth: '18px' }} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} style={styles.form}>
          <div className="form-group">
            <label className="form-label" htmlFor="username">User ID</label>
            <div style={styles.inputWrapper}>
              <User size={18} style={styles.inputIcon} />
              <input
                id="username"
                type="text"
                className="form-input"
                placeholder="Enter User ID (e.g. hosnelil)"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                style={styles.inputWithIcon}
                required
                disabled={loading}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="password">Password</label>
            <div style={styles.inputWrapper}>
              <Lock size={18} style={styles.inputIcon} />
              <input
                id="password"
                type="password"
                className="form-input"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={styles.inputWithIcon}
                required
                disabled={loading}
              />
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            style={styles.submitBtn}
            disabled={loading}
          >
            <KeyRound size={18} />
            {loading ? 'Authenticating...' : 'Sign In'}
          </button>
        </form>

        <div style={styles.footer}>
          <p style={styles.footerText}>Secure System Access Only</p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  loginContainer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '100vh',
    width: '100%',
    padding: '1.5rem',
    background: 'radial-gradient(circle at 50% 50%, #161822 0%, #08090d 100%)',
  },
  loginCard: {
    width: '100%',
    maxWidth: '440px',
    padding: '2.5rem 2rem',
    borderRadius: 'var(--radius-lg)',
    boxShadow: 'var(--shadow-gold)',
    border: '1px solid rgba(197, 168, 128, 0.15)',
  },
  header: {
    textAlign: 'center',
    marginBottom: '2rem',
  },
  logoContainer: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '64px',
    height: '64px',
    borderRadius: '50%',
    border: '2px solid var(--color-gold)',
    backgroundColor: 'rgba(197, 168, 128, 0.05)',
    marginBottom: '1rem',
    fontWeight: '800',
    fontSize: '1.75rem',
    letterSpacing: '-1px',
    boxShadow: '0 0 15px rgba(197, 168, 128, 0.1)',
  },
  logoText: {
    color: '#ffffff',
  },
  logoTextGold: {
    color: 'var(--color-gold)',
  },
  brandTitle: {
    fontSize: '2rem',
    fontWeight: '700',
    letterSpacing: '0.1em',
    color: '#ffffff',
    marginBottom: '0.25rem',
  },
  brandSubtitle: {
    fontSize: '0.875rem',
    color: 'var(--text-secondary)',
    letterSpacing: '0.02em',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
  },
  inputWrapper: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
  },
  inputIcon: {
    position: 'absolute',
    left: '12px',
    color: 'var(--text-muted)',
    pointerEvents: 'none',
  },
  inputWithIcon: {
    paddingLeft: '40px',
  },
  submitBtn: {
    marginTop: '1rem',
    width: '100%',
    padding: '0.875rem',
    fontSize: '1rem',
  },
  errorAlert: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    padding: '0.875rem 1rem',
    backgroundColor: 'var(--color-error-bg)',
    border: '1px solid rgba(244, 63, 94, 0.2)',
    borderRadius: 'var(--radius-sm)',
    color: 'var(--color-error)',
    fontSize: '0.875rem',
    marginBottom: '1.5rem',
    lineHeight: '1.4',
  },
  footer: {
    textAlign: 'center',
    marginTop: '2rem',
  },
  footerText: {
    fontSize: '0.75rem',
    color: 'var(--text-muted)',
    letterSpacing: '0.05em',
    textTransform: 'uppercase',
  },
};
