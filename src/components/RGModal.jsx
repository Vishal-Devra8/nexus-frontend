import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { X, ShieldAlert, CheckCircle2 } from 'lucide-react';

export default function RGModal({ isOpen, onClose, user, token, onUpdateSuccess }) {
  const [depositLimit, setDepositLimit] = useState('');
  const [depositPeriod, setDepositPeriod] = useState('daily');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (user && user.limits) {
      setDepositLimit(user.limits.depositLimit.toString());
      setDepositPeriod(user.limits.depositPeriod);
    }
  }, [user, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    const limitNum = parseFloat(depositLimit);
    if (isNaN(limitNum) || limitNum < 10) {
      setError('Minimum deposit limit allowed is £10.00.');
      setLoading(false);
      return;
    }

    try {
      const res = await axios.put('/api/auth/limits', {
        depositLimit: limitNum,
        depositPeriod
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      onUpdateSuccess(res.data);
      setSuccess('Responsible gambling limits updated successfully!');
      setTimeout(() => {
        setSuccess('');
        onClose();
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update limits.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(2,9,49,0.7)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      backdropFilter: 'blur(4px)'
    }}>
      <div style={{
        backgroundColor: '#ffffff',
        borderRadius: '8px',
        width: '100%',
        maxWidth: '420px',
        boxShadow: '0 4px 20px rgba(0,0,0,0.25)',
        overflow: 'hidden',
        animation: 'modalSlideIn 0.3s ease-out'
      }}>
        {/* Modal Header */}
        <div style={{
          backgroundColor: 'var(--emw--color-primary-dark)',
          color: '#ffffff',
          padding: '16px 20px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: '4px solid var(--emw--color-primary)'
        }}>
          <h3 style={{ margin: 0, fontSize: '15px', fontWeight: '900', textTransform: 'uppercase', color: 'var(--emw--color-secondary)' }}>
            Responsible Gaming Limits
          </h3>
          <button 
            onClick={onClose}
            style={{ color: '#ffffff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Modal Content */}
        <form onSubmit={handleSubmit} style={{ padding: '24px 20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          
          {/* Info Banner */}
          <div style={{
            display: 'flex',
            gap: '10px',
            backgroundColor: 'rgba(233,139,17,0.08)',
            border: '1px solid rgba(233,139,17,0.3)',
            borderRadius: '6px',
            padding: '12px',
            color: '#c8760c',
            fontSize: '11px',
            lineHeight: '1.4'
          }}>
            <ShieldAlert size={20} style={{ flexShrink: 0, marginTop: '2px' }} />
            <div>
              <strong>Play Responsibly.</strong> Setting deposit limits helps you manage your spending. Any decrease in limits takes effect immediately. Decreasing deposit limits is encouraged to keep sports betting fun and safe.
            </div>
          </div>

          {error && (
            <div style={{
              backgroundColor: 'rgba(255,41,37,0.08)',
              border: '1px solid rgba(255,41,37,0.3)',
              borderRadius: '4px',
              padding: '10px 12px',
              color: '#FF2925',
              fontSize: '12px'
            }}>
              {error}
            </div>
          )}

          {success && (
            <div style={{
              backgroundColor: 'rgba(35,176,78,0.08)',
              border: '1px solid rgba(35,176,78,0.3)',
              borderRadius: '4px',
              padding: '10px 12px',
              color: '#23b04e',
              fontSize: '12px',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}>
              <CheckCircle2 size={16} />
              {success}
            </div>
          )}

          {/* Deposit Limit Field */}
          <div>
            <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', marginBottom: '6px', textTransform: 'uppercase', color: 'var(--emw--color-gray-400)' }}>
              Deposit Limit (£)
            </label>
            <input 
              type="number"
              value={depositLimit}
              onChange={(e) => setDepositLimit(e.target.value)}
              placeholder="e.g. 50.00"
              style={{
                width: '100%',
                padding: '10px 12px',
                border: '1px solid var(--emw--color-gray-100)',
                borderRadius: '4px',
                fontSize: '13px',
                outline: 'none'
              }}
              required
            />
          </div>

          {/* Deposit Period Field */}
          <div>
            <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', marginBottom: '6px', textTransform: 'uppercase', color: 'var(--emw--color-gray-400)' }}>
              Period
            </label>
            <select
              value={depositPeriod}
              onChange={(e) => setDepositPeriod(e.target.value)}
              style={{
                width: '100%',
                padding: '10px 12px',
                border: '1px solid var(--emw--color-gray-100)',
                borderRadius: '4px',
                fontSize: '13px',
                outline: 'none',
                backgroundColor: '#ffffff'
              }}
            >
              <option value="daily">Daily</option>
              <option value="weekly">Weekly</option>
              <option value="monthly">Monthly</option>
            </select>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            style={{
              backgroundColor: 'var(--emw--color-primary)',
              color: '#ffffff',
              padding: '12px 0',
              borderRadius: '4px',
              fontWeight: '700',
              textTransform: 'uppercase',
              fontSize: '13px',
              textAlign: 'center',
              cursor: 'pointer',
              marginTop: '8px',
              transition: 'opacity 0.2s'
            }}
            onMouseEnter={(e) => e.currentTarget.style.opacity = '0.9'}
            onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}
          >
            {loading ? 'Saving...' : 'Save Limits'}
          </button>
        </form>
      </div>
    </div>
  );
}
