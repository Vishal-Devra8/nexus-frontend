import React, { useState } from 'react';
import axios from 'axios';
import { X, ShieldAlert, CheckCircle2 } from 'lucide-react';

export default function RGModal({ isOpen, onClose, user, token, onUpdateSuccess }) {
  const [depositLimit, setDepositLimit] = useState(user?.depositLimit || '');
  const [depositPeriod, setDepositPeriod] = useState(user?.depositPeriod || 'daily');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const res = await axios.put(
        '/api/user/limits',
        { depositLimit: parseFloat(depositLimit), depositPeriod },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      onUpdateSuccess(res.data);
      setSuccess('Limits updated successfully!');
      setTimeout(() => {
        setSuccess('');
        onClose();
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Error updating limits. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="nexus-modal-overlay">
      <div className="nexus-modal-container">
        {/* Modal Header */}
        <div className="nexus-modal-header">
          <h3 style={{ margin: 0, fontSize: '15px', fontWeight: '900', textTransform: 'uppercase', color: 'var(--accent-purple)', letterSpacing: '0.5px' }}>
            Responsible Gaming Limits
          </h3>
          <button 
            onClick={onClose}
            className="nexus-modal-close-btn"
          >
            <X size={18} />
          </button>
        </div>

        {/* Modal Content */}
        <form onSubmit={handleSubmit} style={{ padding: '24px 20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          
          {/* Info Banner */}
          <div className="nexus-alert nexus-alert-info">
            <ShieldAlert size={20} style={{ flexShrink: 0, marginTop: '2px', color: 'var(--accent-purple)' }} />
            <div>
              <strong>Play Responsibly.</strong> Setting deposit limits helps you manage your spending. Any decrease in limits takes effect immediately. Decreasing deposit limits is encouraged to keep sports betting fun and safe.
            </div>
          </div>

          {error && (
            <div className="nexus-alert nexus-alert-error">
              {error}
            </div>
          )}

          {success && (
            <div className="nexus-alert nexus-alert-success">
              <CheckCircle2 size={16} />
              {success}
            </div>
          )}

          {/* Deposit Limit Field */}
          <div>
            <label className="nexus-modal-label" style={{ marginBottom: '6px' }}>
              Deposit Limit (£)
            </label>
            <input 
              type="number"
              value={depositLimit}
              onChange={(e) => setDepositLimit(e.target.value)}
              placeholder="e.g. 50.00"
              className="nexus-input nexus-input-cyan"
              required
            />
          </div>

          {/* Deposit Period Field */}
          <div>
            <label className="nexus-modal-label" style={{ marginBottom: '6px' }}>
              Period
            </label>
            <select
              value={depositPeriod}
              onChange={(e) => setDepositPeriod(e.target.value)}
              className="nexus-select nexus-select-cyan"
            >
              <option value="daily" style={{ backgroundColor: 'var(--bg-card)' }}>Daily</option>
              <option value="weekly" style={{ backgroundColor: 'var(--bg-card)' }}>Weekly</option>
              <option value="monthly" style={{ backgroundColor: 'var(--bg-card)' }}>Monthly</option>
            </select>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="nexus-btn nexus-btn-purple"
            style={{ padding: '12px 0', marginTop: '8px' }}
          >
            {loading ? 'Saving...' : 'Save Limits'}
          </button>
        </form>
      </div>
    </div>
  );
}
