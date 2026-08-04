import React, { useState } from 'react';
import axios from 'axios';

export default function AuthModal({ isOpen, onClose, onAuthSuccess, initialMode = 'login' }) {
  const [mode, setMode] = useState(initialMode); // 'login' or 'register'
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [depositLimit, setDepositLimit] = useState(50);
  const [depositPeriod, setDepositPeriod] = useState('daily');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const url = mode === 'login' ? '/api/auth/login' : '/api/auth/register';
    const payload = mode === 'login' 
      ? { usernameOrEmail: username || email, password }
      : { username, email, password };

    try {
      const res = await axios.post(url, payload);
      
      // Save limits if registering
      if (mode === 'register') {
        const token = res.data.token;
        await axios.put('/api/auth/limits', { depositLimit, depositPeriod }, {
          headers: { Authorization: `Bearer ${token}` }
        });
        // fetch updated info
        const updatedRes = await axios.get('/api/auth/me', {
          headers: { Authorization: `Bearer ${token}` }
        });
        onAuthSuccess({ token, user: updatedRes.data });
      } else {
        onAuthSuccess(res.data);
      }
      onClose();
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Authentication failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()} style={{
        padding: '24px',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
        border: '2px solid rgba(255,255,255,0.2)'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', gap: '16px' }}>
            <button 
              onClick={() => setMode('login')} 
              style={{
                fontSize: '18px',
                fontWeight: '700',
                color: mode === 'login' ? '#ffffff' : 'rgba(255,255,255,0.6)',
                borderBottom: mode === 'login' ? '2px solid #ffffff' : 'none',
                paddingBottom: '4px'
              }}
            >
              Login
            </button>
            <button 
              onClick={() => setMode('register')}
              style={{
                fontSize: '18px',
                fontWeight: '700',
                color: mode === 'register' ? '#ffffff' : 'rgba(255,255,255,0.6)',
                borderBottom: mode === 'register' ? '2px solid #ffffff' : 'none',
                paddingBottom: '4px'
              }}
            >
              Join
            </button>
          </div>
          <button onClick={onClose} style={{ color: '#ffffff', fontSize: '20px' }}>&times;</button>
        </div>

        <h3 style={{ fontSize: '14px', color: '#e5b204', fontWeight: '700', textTransform: 'uppercase', marginTop: '8px' }}>
          {mode === 'login' ? 'WELCOME BACK' : 'CREATE YOUR ACCOUNT'}
        </h3>

        {error && (
          <div style={{
            background: 'rgba(255,41,37,0.15)',
            border: '1px solid #FF2925',
            color: '#FF2925',
            borderRadius: '4px',
            padding: '8px 12px',
            fontSize: '12px'
          }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {mode === 'register' && (
            <div>
              <label style={{ fontSize: '11px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.8)', display: 'block', marginBottom: '4px' }}>Username</label>
              <input 
                type="text" 
                required
                value={username} 
                onChange={(e) => setUsername(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  borderRadius: '4px',
                  border: '1px solid rgba(255,255,255,0.3)',
                  background: 'rgba(255,255,255,0.1)',
                  color: '#ffffff',
                  fontSize: '14px',
                  outline: 'none'
                }}
              />
            </div>
          )}

          <div>
            <label style={{ fontSize: '11px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.8)', display: 'block', marginBottom: '4px' }}>
              {mode === 'login' ? 'Username or Email' : 'Email Address'}
            </label>
            <input 
              type={mode === 'login' ? 'text' : 'email'} 
              required
              value={mode === 'login' ? username : email} 
              onChange={(e) => mode === 'login' ? setUsername(e.target.value) : setEmail(e.target.value)}
              style={{
                width: '100%',
                padding: '10px 12px',
                borderRadius: '4px',
                border: '1px solid rgba(255,255,255,0.3)',
                background: 'rgba(255,255,255,0.1)',
                color: '#ffffff',
                fontSize: '14px',
                outline: 'none'
              }}
            />
          </div>

          <div>
            <label style={{ fontSize: '11px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.8)', display: 'block', marginBottom: '4px' }}>Password</label>
            <input 
              type="password" 
              required
              value={password} 
              onChange={(e) => setPassword(e.target.value)}
              style={{
                width: '100%',
                padding: '10px 12px',
                borderRadius: '4px',
                border: '1px solid rgba(255,255,255,0.3)',
                background: 'rgba(255,255,255,0.1)',
                color: '#ffffff',
                fontSize: '14px',
                outline: 'none'
              }}
            />
          </div>

          {mode === 'register' && (
            <div style={{
              background: 'rgba(2,9,49,0.4)',
              padding: '12px',
              borderRadius: '6px',
              border: '1px solid rgba(255,255,255,0.1)',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
              marginTop: '4px'
            }}>
              <span style={{ fontSize: '11px', fontWeight: '700', color: '#e5b204', textTransform: 'uppercase' }}>Responsible Gambling Limits</span>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px' }}>
                <div style={{ flex: 1 }}>
                  <label style={{ fontSize: '10px', color: 'rgba(255,255,255,0.8)' }}>Deposit Limit (£)</label>
                  <input 
                    type="number" 
                    value={depositLimit} 
                    onChange={(e) => setDepositLimit(Math.max(1, e.target.value))}
                    style={{
                      width: '100%',
                      padding: '6px 8px',
                      borderRadius: '4px',
                      border: '1px solid rgba(255,255,255,0.2)',
                      background: 'rgba(255,255,255,0.1)',
                      color: '#ffffff',
                      fontSize: '12px',
                      marginTop: '2px'
                    }}
                  />
                </div>
                <div style={{ flex: 1 }}>
                  <label style={{ fontSize: '10px', color: 'rgba(255,255,255,0.8)' }}>Period</label>
                  <select 
                    value={depositPeriod} 
                    onChange={(e) => setDepositPeriod(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '6px 8px',
                      borderRadius: '4px',
                      border: '1px solid rgba(255,255,255,0.2)',
                      background: 'rgba(2,9,49,1)',
                      color: '#ffffff',
                      fontSize: '12px',
                      marginTop: '2px',
                      outline: 'none'
                    }}
                  >
                    <option value="daily">Daily</option>
                    <option value="weekly">Weekly</option>
                    <option value="monthly">Monthly</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          <button 
            type="submit" 
            disabled={loading}
            style={{
              width: '100%',
              backgroundColor: '#FF2925',
              color: '#ffffff',
              padding: '12px',
              borderRadius: '4px',
              fontWeight: '700',
              textTransform: 'uppercase',
              fontSize: '14px',
              marginTop: '8px',
              textAlign: 'center',
              opacity: loading ? 0.7 : 1
            }}
          >
            {loading ? 'Processing...' : (mode === 'login' ? 'Login' : 'Create Account')}
          </button>
        </form>
      </div>
    </div>
  );
}
