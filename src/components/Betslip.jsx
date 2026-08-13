import React, { useState } from 'react';
import { Trash2, AlertCircle, CheckCircle2 } from 'lucide-react';

export default function Betslip({
  selections,
  onSelectionRemove,
  onPlaceBet,
  user,
  userBets,
  onLoginPrompt,
  isMobileOpen,
  onCloseMobile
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
    return totalOdds.toFixed(2);
  };

  return (
    <aside className={`right-sidebar nexus-betslip-container ${isMobileOpen ? 'mobile-open' : ''}`}>
      {/* Mobile close bar */}
      <div className="nexus-betslip-mobile-header">
        <span className="nexus-betslip-mobile-title">Betslip</span>
        <button 
          type="button" 
          className="nexus-betslip-mobile-close" 
          onClick={onCloseMobile}
          aria-label="Close betslip"
        >
          &times;
        </button>
      </div>

      {/* Sidebar Tabs */}
      <div className="nexus-betslip-tabs">
        <button
          onClick={() => setActiveTab('slip')}
          className={`nexus-betslip-tab-btn ${activeTab === 'slip' ? 'active' : ''}`}
        >
          Betslip ({selections.length})
        </button>
        <button
          onClick={() => setActiveTab('mybets')}
          className={`nexus-betslip-tab-btn ${activeTab === 'mybets' ? 'active' : ''}`}
        >
          My Bets ({userBets.length})
        </button>
      </div>

      {/* Tab: Betslip Content */}
      {activeTab === 'slip' && (
        <div className="nexus-betslip-content">
          {betSuccess && (
            <div className="nexus-alert nexus-alert-success">
              <CheckCircle2 size={14} />
              {betSuccess}
            </div>
          )}

          {betError && (
            <div className="nexus-alert nexus-alert-error">
              <AlertCircle size={14} />
              {betError}
            </div>
          )}

          {selections.length === 0 ? (
            <div className="nexus-betslip-empty">
              <strong>Betslip is empty.</strong><br />
              To place a bet, select odds from any match.
            </div>
          ) : (
            <form onSubmit={handlePlaceBetSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {/* Selections List */}
              <div className="nexus-flex-col" style={{ gap: '10px' }}>
                {selections.map((sel) => (
                  <div 
                    key={`${sel.matchId}-${sel.marketType}`}
                    className="nexus-betslip-item"
                  >
                    <button
                      type="button"
                      onClick={() => onSelectionRemove(sel.matchId, sel.marketType)}
                      className="nexus-betslip-item-remove"
                    >
                      <Trash2 size={14} />
                    </button>
                    <div className="nexus-betslip-item-meta">
                      {sel.sport} - {sel.marketType.toUpperCase()}
                    </div>
                    <div className="nexus-betslip-item-odds">
                      {sel.selectionName} @ <span>{sel.odds}</span>
                    </div>
                    <div className="nexus-betslip-item-teams">
                      {sel.homeTeam} vs {sel.awayTeam}
                    </div>
                  </div>
                ))}
              </div>

              {/* Accumulator Details */}
              <div className="nexus-betslip-accumulator">
                <span>Total Odds:</span>
                <span>
                  {formatFractionalOdds()}
                </span>
              </div>

              {/* Stake input & Quick stakes */}
              <div>
                <label className="nexus-modal-label" style={{ color: 'var(--text-main)', marginBottom: '6px' }}>Stake (£)</label>
                <div style={{ display: 'flex', gap: '6px' }}>
                  <input
                    type="number"
                    step="0.01"
                    placeholder="0.00"
                    value={stake}
                    onChange={(e) => setStake(e.target.value)}
                    className="nexus-input nexus-input-cyan"
                  />
                  <button
                    type="button"
                    onClick={() => setStake('')}
                    className="nexus-btn nexus-btn-outline"
                    style={{ padding: '8px 16px', fontSize: '11px' }}
                  >
                    Clear
                  </button>
                </div>

                {/* Quick stake buttons */}
                <div className="nexus-betslip-quick-stake-grid">
                  {[5, 10, 25, 50, 100].map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => handleQuickStake(val)}
                      className="nexus-betslip-quick-stake-btn"
                    >
                      +£{val}
                    </button>
                  ))}
                </div>
              </div>

              {/* Return display & Place button */}
              <div className="nexus-betslip-financials">
                <div className="nexus-betslip-return-row">
                  <span>Potential Return:</span>
                  <span className="nexus-betslip-return-amount">£{potentialReturn}</span>
                </div>
                <button
                  type="submit"
                  className="nexus-btn nexus-btn-cyan"
                  style={{ width: '100%', padding: '14px 0' }}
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
        <div className="nexus-betslip-content" style={{ gap: '12px' }}>
          {!user ? (
            <div className="nexus-betslip-empty">
              Please <button onClick={onLoginPrompt} style={{ background: 'transparent', border: 'none', padding: 0, color: 'var(--accent-cyan)', fontWeight: '800', textDecoration: 'underline', cursor: 'pointer' }}>Login</button> to view your betting history.
            </div>
          ) : userBets.length === 0 ? (
            <div className="nexus-betslip-empty">
              You have no placed bets yet.
            </div>
          ) : (
            userBets.map((bet) => (
              <div
                key={bet._id}
                className="nexus-betslip-history-item"
              >
                {/* Bet Metadata Header */}
                <div className="nexus-betslip-history-header">
                  <span className="nexus-betslip-history-time">
                    {new Date(bet.placedAt).toLocaleDateString()} {new Date(bet.placedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                  <span className={`nexus-betslip-history-status ${bet.status.toLowerCase()}`}>
                    {bet.status}
                  </span>
                </div>

                {/* Bet Selections */}
                <div className="nexus-betslip-history-list">
                  {bet.selections.map((sel, idx) => (
                    <div key={idx} className="nexus-betslip-history-selection">
                      <div className="nexus-betslip-history-selection-title">
                        {sel.selectionName} @ <span>{sel.odds}</span>
                      </div>
                      <div className="nexus-betslip-history-selection-desc">
                        {sel.homeTeam} vs {sel.awayTeam}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Bet Financial Footer */}
                <div className="nexus-betslip-history-financials">
                  <div>Stake: <strong>£{bet.stake.toFixed(2)}</strong></div>
                  <div>Return: <strong className="accent">£{bet.potentialReturn.toFixed(2)}</strong></div>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </aside>
  );
}
