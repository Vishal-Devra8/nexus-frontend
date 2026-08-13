import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function ForgotPassword() {
  const navigate = useNavigate();

  const [step, setStep] = useState(1); // 1 = Email, 2 = OTP, 3 = New Password
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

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
      await axios.post(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/auth/send-otp`, {
        email: email.trim().toLowerCase(),
        context: 'reset'
      });
      setInfoMessage(`Verification code sent to ${email}.`);
      setStep(2);
    } catch (err) {
      console.error('OTP Send Error:', err);
      const backendError = err.response?.data?.error || err.response?.data?.message;
      setError(backendError || err.message || 'Failed to send verification code. Check your email address.');
      setIsLoading(false);
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();
    setError('');
    if (otp.trim().length !== 6) {
      setError('Please enter a valid 6-digit verification code.');
      return;
    }
    setStep(3);
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setError('');
    
    if (newPassword !== confirmPassword) {
      setError('Passwords do not match. Please verify.');
      return;
    }

    if (newPassword.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    setIsLoading(true);

    try {
      await axios.post(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/auth/reset-password`, {
        email: email.trim().toLowerCase(),
        otp: otp.trim(),
        newPassword
      });

      navigate('/login', {
        state: { successMessage: 'Password reset successfully! Please log in with your new password.' }
      });
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Password reset failed. Invalid or expired OTP.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="nexus-page-container">
      <div className="nexus-modal-container">
        <div className="nexus-modal-container-padding">
          <div className="nexus-flex-between">
            <h3 className="nexus-modal-title" style={{ fontSize: '14px' }}>RESET PASSWORD</h3>
            <button 
              type="button"
              onClick={() => navigate('/login')} 
              className="nexus-modal-close-btn"
            >
              &times;
            </button>
          </div>

          <h3 className="nexus-modal-sub-title">
            {step === 1 && 'STEP 1: ENTER EMAIL'}
            {step === 2 && 'STEP 2: ENTER OTP'}
            {step === 3 && 'STEP 3: NEW PASSWORD'}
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

          {step === 1 && (
            <form onSubmit={handleSendOtp} className="nexus-modal-form-inline">
              <div>
                <label className="nexus-modal-label" style={{ marginBottom: '4px' }}>Registered Email</label>
                <input 
                  type="email" 
                  required
                  placeholder="name@example.com"
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)}
                  className="nexus-input nexus-input-cyan"
                />
              </div>

              <button 
                type="submit" 
                disabled={isLoading}
                className="nexus-btn nexus-btn-cyan"
                style={{ width: '100%', padding: '12px', marginTop: '8px', opacity: isLoading ? 0.7 : 1 }}
              >
                {isLoading ? 'Sending...' : 'Send OTP'}
              </button>
            </form>
          )}

          {step === 2 && (
            <form onSubmit={handleVerifyOtp} className="nexus-modal-form-inline">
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
                className="nexus-btn nexus-btn-cyan"
                style={{ width: '100%', padding: '12px', marginTop: '8px' }}
              >
                Verify
              </button>

              <button
                type="button"
                className="nexus-btn nexus-btn-outline"
                style={{ width: '100%', padding: '10px' }}
                onClick={() => setStep(1)}
              >
                Back
              </button>
            </form>
          )}

          {step === 3 && (
            <form onSubmit={handleChangePassword} className="nexus-modal-form-inline">
              <div>
                <label className="nexus-modal-label" style={{ marginBottom: '4px' }}>Enter New Password</label>
                <input 
                  type="password" 
                  required
                  value={newPassword} 
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="nexus-input nexus-input-cyan"
                />
              </div>

              <div>
                <label className="nexus-modal-label" style={{ marginBottom: '4px' }}>Confirm Your Password</label>
                <input 
                  type="password" 
                  required
                  value={confirmPassword} 
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="nexus-input nexus-input-cyan"
                />
              </div>

              <button 
                type="submit" 
                disabled={isLoading}
                className="nexus-btn nexus-btn-cyan"
                style={{ width: '100%', padding: '12px', marginTop: '8px', opacity: isLoading ? 0.7 : 1 }}
              >
                {isLoading ? 'Updating...' : 'Change Password'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
