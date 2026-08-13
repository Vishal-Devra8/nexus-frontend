import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function Join({ setIsAppLoading }) {
  const navigate = useNavigate();
  
  const [step, setStep] = useState(1); // 1 = input details, 2 = verify OTP
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [infoMessage, setInfoMessage] = useState('');

  const handleSendOtp = async (e) => {
    e.preventDefault();
    setError('');
    setInfoMessage('');

    const emailRegex = /^[a-zA-Z0-9._%+-]+@(gmail\.com|email\.com)$/i;
    if (!emailRegex.test(email.trim())) {
      setError('Please enter a valid @gmail.com or @email.com address.');
      return;
    }

    setIsLoading(true);

    try {
      // 1. Post to send-otp with username, email and context
      await axios.post(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/auth/send-otp`, {
        email: email.trim().toLowerCase(),
        username: username.trim(),
        context: 'register'
      });

      // Switch to step 2
      setInfoMessage(`Verification code sent to ${email}. Please enter it below.`);
      setStep(2);
    } catch (err) {
      console.error('OTP Send Error:', err);
      // Capture specific error message from the backend JSON response
      const backendError = err.response?.data?.error || err.response?.data?.message;
      const errorMsg = backendError || err.message || 'Failed to send verification code. Please check your inputs.';
      setError(errorMsg);
      setIsLoading(false);
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyRegister = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      // 2. Post to register with the OTP code
      const payload = {
        username: username.trim(),
        email: email.trim().toLowerCase(),
        password,
        otp: otp.trim()
      };

      await axios.post(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/auth/register`, payload);

      // Success redirect
      navigate('/login', {
        state: { successMessage: 'Account created successfully! Please log in.' }
      });
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Registration failed. Invalid or expired OTP.');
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
                className="nexus-modal-tab-btn"
              >
                Login
              </button>
              <button 
                type="button"
                onClick={() => navigate('/join')}
                className="nexus-modal-tab-btn active"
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

          <h3 className="nexus-modal-sub-title">
            {step === 1 ? 'CREATE YOUR ACCOUNT' : 'VERIFY YOUR EMAIL'}
          </h3>

          {error && (
            <div className="nexus-alert nexus-alert-error">
              {error}
            </div>
          )}

          {infoMessage && (
            <div className="nexus-alert nexus-alert-info">
              {infoMessage}
            </div>
          )}

          {step === 1 ? (
            <form onSubmit={handleSendOtp} className="nexus-modal-form-inline" autoComplete="off">
              <div>
                <label className="nexus-modal-label" style={{ marginBottom: '4px' }}>Username</label>
                <input 
                  type="text" 
                  required
                  value={username} 
                  onChange={(e) => setUsername(e.target.value)}
                  className="nexus-input nexus-input-cyan"
                />
              </div>

              <div>
                <label className="nexus-modal-label" style={{ marginBottom: '4px' }}>Email Address</label>
                <input 
                  type="email" 
                  required
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)}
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
                  autoComplete="new-password"
                />
              </div>



              <button 
                type="submit" 
                disabled={isLoading}
                className="nexus-btn nexus-btn-cyan"
                style={{ width: '100%', padding: '12px', marginTop: '8px', opacity: isLoading ? 0.7 : 1 }}
              >
                {isLoading ? 'Sending Verification...' : 'Join'}
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyRegister} className="nexus-modal-form-inline" autoComplete="off">
              <div>
                <label className="nexus-modal-label" style={{ marginBottom: '4px' }}>6-Digit Verification Code</label>
                <input 
                  type="text" 
                  required
                  maxLength="6"
                  placeholder="Enter 6-digit OTP"
                  value={otp} 
                  onChange={(e) => setOtp(e.target.value)}
                  className="nexus-input nexus-input-cyan"
                  style={{ textAlign: 'center', fontSize: '16px', letterSpacing: '2px', fontWeight: '800' }}
                />
              </div>

              <button 
                type="submit" 
                disabled={isLoading}
                className="nexus-btn nexus-btn-cyan"
                style={{ width: '100%', padding: '12px', marginTop: '8px', opacity: isLoading ? 0.7 : 1 }}
              >
                {isLoading ? 'Verifying...' : 'Verify & Register'}
              </button>

              <button
                type="button"
                className="nexus-btn nexus-btn-outline"
                style={{ width: '100%', padding: '10px' }}
                onClick={() => setStep(1)}
              >
                Back to Edit Info
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
