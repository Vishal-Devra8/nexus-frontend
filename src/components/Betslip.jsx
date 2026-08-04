import React, { useState } from 'react';
import { Trash2, AlertCircle, CheckCircle2 } from 'lucide-react';

export default function Betslip({
  selections,
  onSelectionRemove,
  onPlaceBet,
  user,
  userBets,
  onLoginPrompt
}) {
  const [activeTab, setActiveTab] = useState('slip'); // 'slip' or 'mybets'
  const [stake, setStake] = useState('');
  const [betError, setBetError] = useState('');
  const [betSuccess, setBetSuccess] = useState('');

  // Calculate cumulative decimal odds
  const calculateTotalOdds = () => {
    return selections.reduce((total, sel) => {
      let decOdds = 1.0;
      const parts = sel.odds.split('/');
      if (parts.length === 2) {
        decOdds = (parseFloat(parts[0]) / parseFloat(parts[1])) + 1;
      } else {
        decOdds = parseFloat(sel.odds) || 1.0;
      }
      return total * decOdds;
    }, 1.0);
  };

  const totalOdds = calculateTotalOdds();
  const potentialReturn = stake ? (parseFloat(stake) * totalOdds).toFixed(2) : '0.00';

  const handleQuickStake = (val) => {
    setStake((prev) => {
      const current = parseFloat(prev) || 0;
      return (current + val).toString();
    });
  };

  const handlePlaceBetSubmit = async (e) => {
    e.preventDefault();
    setBetError('');
    setBetSuccess('');

    if (!user) {
      onLoginPrompt();
      return;
    }

    if (!stake || parseFloat(stake) <= 0) {
      setBetError('Please enter a valid stake.');
      return;
    }

    if (parseFloat(stake) > user.balance) {
      setBetError('Insufficient balance to place this bet.');
      return;
    }

    try {
      await onPlaceBet(parseFloat(stake));
      setBetSuccess('Bet placed successfully!');
      setStake('');
      setTimeout(() => setBetSuccess(''), 4000);
    } catch (err) {
      setBetError(err.response?.data?.message || 'Error placing bet. Please try again.');
    }
  };

  const formatFractionalOdds = () => {
    // Return formatted total odds as fraction or decimal. We show decimal here for clarity, or combine
    return totalOdds.toFixed(2);
  };

  return (
    <aside className="right-sidebar">
      {/* Sidebar Tabs */}
      <div style={{ display: 'flex', borderBottom: '2px solid var(--emw--color-background)' }}>
        <button
          onClick={() => setActiveTab('slip')}
          style={{
            flex: 1,
            padding: '12px 0',
            fontSize: '12px',
            fontWeight: '700',
            textAlign: 'center',
            textTransform: 'uppercase',
            backgroundColor: activeTab === 'slip' ? 'var(--emw--color-primary)' : '#ffffff',
            color: activeTab === 'slip' ? '#ffffff' : 'var(--emw--color-gray-300)',
            transition: 'all 0.2s'
          }}
        >
          Betslip ({selections.length})
        </button>
        <button
          onClick={() => setActiveTab('mybets')}
          style={{
            flex: 1,
            padding: '12px 0',
            fontSize: '12px',
            fontWeight: '700',
            textAlign: 'center',
            textTransform: 'uppercase',
            backgroundColor: activeTab === 'mybets' ? 'var(--emw--color-primary)' : '#ffffff',
            color: activeTab === 'mybets' ? '#ffffff' : 'var(--emw--color-gray-300)',
            transition: 'all 0.2s'
          }}
        >
          My Bets ({userBets.length})
        </button>
      </div>

      {/* Tab: Betslip Content */}
      {activeTab === 'slip' && (
        <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {betSuccess && (
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              backgroundColor: 'rgba(35,176,78,0.15)',
              border: '1px solid #23b04e',
              color: '#23b04e',
              borderRadius: '4px',
              padding: '8px 12px',
              fontSize: '12px'
            }}>
              <CheckCircle2 size={14} />
              {betSuccess}
            </div>
          )}

          {betError && (
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              backgroundColor: 'rgba(255,41,37,0.15)',
              border: '1px solid #FF2925',
              color: '#FF2925',
              borderRadius: '4px',
              padding: '8px 12px',
              fontSize: '12px'
            }}>
              <AlertCircle size={14} />
              {betError}
            </div>
          )}

          {selections.length === 0 ? (
            <div style={{
              textAlign: 'center',
              padding: '30px 10px',
              fontSize: '12px',
              color: 'var(--emw--color-gray-150)',
              lineHeight: '1.6'
            }}>
              <strong>Betslip is empty.</strong><br />
              To place a bet, login or register and click on any odds.
            </div>
          ) : (
            <form onSubmit={handlePlaceBetSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {/* Selections List */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {selections.map((sel) => (
                  <div 
                    key={`${sel.matchId}-${sel.marketType}`}
                    style={{
                      border: '1px solid var(--emw--color-gray-100)',
                      borderRadius: '4px',
                      padding: '10px',
                      backgroundColor: 'rgba(2,9,49,0.02)',
                      position: 'relative'
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => onSelectionRemove(sel.matchId, sel.marketType)}
                      style={{
                        position: 'absolute',
                        top: '8px',
                        right: '8px',
                        color: 'var(--emw--color-gray-150)',
                        cursor: 'pointer'
                      }}
                    >
                      <Trash2 size={14} />
                    </button>
                    <div style={{ fontSize: '10px', color: 'var(--emw--color-gray-150)', textTransform: 'uppercase', fontWeight: '700' }}>
                      {sel.sport} - {sel.marketType.toUpperCase()}
                    </div>
                    <div style={{ fontSize: '12px', fontWeight: '700', paddingRight: '20px', marginTop: '2px' }}>
                      {sel.selectionName} @ <span style={{ color: 'var(--emw--color-primary)' }}>{sel.odds}</span>
                    </div>
                    <div style={{ fontSize: '11px', color: 'var(--emw--color-gray-300)', marginTop: '2px' }}>
                      {sel.homeTeam} vs {sel.awayTeam}
                    </div>
                  </div>
                ))}
              </div>

              {/* Accumulator Details */}
              <div style={{
                backgroundColor: 'var(--emw--color-gray-50)',
                padding: '10px',
                borderRadius: '4px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                border: '1px solid var(--emw--color-gray-100)'
              }}>
                <span style={{ fontSize: '11px', fontWeight: '700' }}>Total Odds:</span>
                <span style={{ fontSize: '14px', fontWeight: '900', color: 'var(--emw--color-primary)' }}>
                  {formatFractionalOdds()}
                </span>
              </div>

              {/* Stake input & Quick stakes */}
              <div>
                <label style={{ fontSize: '11px', fontWeight: '700', display: 'block', marginBottom: '4px' }}>Stake (£)</label>
                <div style={{ display: 'flex', gap: '6px' }}>
                  <input
                    type="number"
                    step="0.01"
                    placeholder="0.00"
                    value={stake}
                    onChange={(e) => setStake(e.target.value)}
                    style={{
                      flex: 1,
                      padding: '8px 12px',
                      border: '1px solid var(--emw--color-gray-100)',
                      borderRadius: '4px',
                      fontSize: '14px',
                      outline: 'none'
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => setStake('')}
                    style={{
                      background: 'var(--emw--color-background)',
                      padding: '8px 12px',
                      borderRadius: '4px',
                      fontSize: '11px',
                      fontWeight: '700'
                    }}
                  >
                    Clear
                  </button>
                </div>

                {/* Quick stake buttons */}
                <div style={{ display: 'flex', gap: '4px', marginTop: '6px', flexWrap: 'wrap' }}>
                  {[5, 10, 25, 50, 100].map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => handleQuickStake(val)}
                      style={{
                        flex: 1,
                        background: 'rgba(3, 26, 154, 0.05)',
                        border: '1px solid rgba(3, 26, 154, 0.1)',
                        padding: '4px 0',
                        fontSize: '10px',
                        fontWeight: '700',
                        borderRadius: '4px',
                        color: 'var(--emw--color-primary)'
                      }}
                    >
                      +£{val}
                    </button>
                  ))}
                </div>
              </div>

              {/* Return display & Place button */}
              <div style={{ marginTop: '4px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '8px' }}>
                  <span>Potential Return:</span>
                  <span style={{ fontWeight: '900', color: 'var(--emw--color-secondary)' }}>£{potentialReturn}</span>
                </div>
                <button
                  type="submit"
                  style={{
                    width: '100%',
                    backgroundColor: 'var(--emw--color-secondary)',
                    color: '#ffffff',
                    padding: '12px 0',
                    borderRadius: '4px',
                    fontWeight: '700',
                    textTransform: 'uppercase',
                    fontSize: '13px',
                    textAlign: 'center',
                    boxShadow: '0 2px 5px rgba(255,41,37,0.3)'
                  }}
                >
                  {user ? 'Place Bet' : 'Login & Place Bet'}
                </button>
              </div>
            </form>
          )}
        </div>
      )}

      {/* Tab: My Bets Content */}
      {activeTab === 'mybets' && (
        <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {!user ? (
            <div style={{
              textAlign: 'center',
              padding: '20px 10px',
              fontSize: '12px',
              color: 'var(--emw--color-gray-150)'
            }}>
              Please <button onClick={onLoginPrompt} style={{ color: 'var(--emw--color-primary)', fontWeight: '700', textDecoration: 'underline' }}>Login</button> to view your betting history.
            </div>
          ) : userBets.length === 0 ? (
            <div style={{
              textAlign: 'center',
              padding: '20px 10px',
              fontSize: '12px',
              color: 'var(--emw--color-gray-150)'
            }}>
              You have no placed bets yet.
            </div>
          ) : (
            userBets.map((bet) => (
              <div
                key={bet._id}
                style={{
                  border: '1px solid var(--emw--color-gray-100)',
                  borderRadius: '4px',
                  padding: '12px',
                  backgroundColor: '#ffffff',
                  boxShadow: '0 1px 2px rgba(0,0,0,0.03)'
                }}
              >
                {/* Bet Metadata Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--emw--color-background)', paddingBottom: '6px', marginBottom: '6px' }}>
                  <span style={{ fontSize: '9px', color: 'var(--emw--color-gray-150)' }}>
                    {new Date(bet.placedAt).toLocaleDateString()} {new Date(bet.placedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                  <span style={{
                    fontSize: '9px',
                    fontWeight: '700',
                    textTransform: 'uppercase',
                    padding: '2px 6px',
                    borderRadius: '3px',
                    color: bet.status === 'Won' ? '#23b04e' : (bet.status === 'Lost' ? '#FF2925' : '#e98b11'),
                    backgroundColor: bet.status === 'Won' ? 'rgba(35,176,78,0.1)' : (bet.status === 'Lost' ? 'rgba(255,41,37,0.1)' : 'rgba(233,139,17,0.1)')
                  }}>
                    {bet.status}
                  </span>
                </div>

                {/* Bet Selections */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {bet.selections.map((sel, idx) => (
                    <div key={idx} style={{ fontSize: '11px' }}>
                      <div style={{ fontWeight: '700' }}>
                        {sel.selectionName} @ {sel.odds}
                      </div>
                      <div style={{ color: 'var(--emw--color-gray-300)', fontSize: '10px' }}>
                        {sel.homeTeam} vs {sel.awayTeam}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Bet Financial Footer */}
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginTop: '8px',
                  paddingTop: '6px',
                  borderTop: '1px solid var(--emw--color-background)',
                  fontSize: '11px'
                }}>
                  <div>Stake: <strong>£{bet.stake.toFixed(2)}</strong></div>
                  <div>Return: <strong style={{ color: 'var(--emw--color-secondary)' }}>£{bet.potentialReturn.toFixed(2)}</strong></div>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </aside>
  );
}
