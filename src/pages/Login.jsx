import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import axios from 'axios';

export default function Login({ onAuthSuccess, setIsAppLoading }) {
  const navigate = useNavigate();
  const location = useLocation();
  
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState(location.state?.successMessage || '');

  useEffect(() => {
    if (location.state?.successMessage) {
      window.history.replaceState({}, document.title);
    }
  }, [location]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMessage('');

    const emailRegex = /^[a-zA-Z0-9._%+-]+@(gmail\.com|email\.com)$/i;
    if (username.includes('@') && !emailRegex.test(username.trim())) {
      setError('Please enter a valid @gmail.com or @email.com address.');
      return;
    }

    setIsLoading(true);

    try {
      const res = await axios.post(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/auth/login`, {
        username,
        password
      });

      setIsAppLoading(true);
      setTimeout(() => {
        onAuthSuccess(res.data);
        setIsAppLoading(false);
        navigate('/');
      }, 500);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Authentication failed. Please check your credentials.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="nexus-page-container">
      <div className="nexus-modal-container">
        <div className="nexus-modal-container-padding">
          <div className="nexus-flex-between">
            <div className="nexus-flex-row" style={{ gap: '16px' }}>
              <button 
                type="button"
                onClick={() => navigate('/login')} 
                className="nexus-modal-tab-btn active"
              >
                Login
              </button>
              <button 
                type="button"
                onClick={() => navigate('/join')}
                className="nexus-modal-tab-btn"
              >
                Join
              </button>
            </div>
            <button 
              type="button"
              onClick={() => navigate('/')} 
              className="nexus-modal-close-btn"
            >
              &times;
            </button>
          </div>

          <h3 className="nexus-modal-sub-title">WELCOME BACK</h3>

          {error && (
            <div className="nexus-alert nexus-alert-error">
              {error}
            </div>
          )}

          {successMessage && (
            <div className="nexus-alert nexus-alert-success">
              {successMessage}
            </div>
          )}

          <form onSubmit={handleSubmit} className="nexus-modal-form-inline" autoComplete="off">
            <div>
              <label className="nexus-modal-label" style={{ marginBottom: '4px' }}>Username or Email</label>
              <input 
                type="text" 
                required
                value={username} 
                onChange={(e) => setUsername(e.target.value)}
                className="nexus-input nexus-input-cyan"
              />
            </div>

            <div>
              <label className="nexus-modal-label" style={{ marginBottom: '4px' }}>Password</label>
              <input 
                type="password" 
                required
                value={password} 
                onChange={(e) => setPassword(e.target.value)}
                className="nexus-input nexus-input-cyan"
                autoComplete="current-password"
              />
            </div>

            <button 
              type="submit" 
              disabled={isLoading}
              className="nexus-btn nexus-btn-cyan"
              style={{ width: '100%', padding: '12px', marginTop: '8px', opacity: isLoading ? 0.7 : 1 }}
            >
              {isLoading ? 'Processing...' : 'Login'}
            </button>

            <div style={{ textAlign: 'center', marginTop: '12px' }}>
              <Link 
                to="/forgot-password" 
                style={{ fontSize: '12px', color: 'var(--accent-purple)', fontWeight: '700', textDecoration: 'none' }}
              >
                Forgot Password?
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
