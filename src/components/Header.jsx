import React, { useState, useEffect, useRef } from 'react';
import { Lock, LogOut, User, ChevronDown, Wallet, ArrowUpRight, UserCheck, History, Settings, Menu } from 'lucide-react';

export default function Header({
  user,
  onLoginClick,
  onRegisterClick,
  onLogout,
  activeMainTab,
  onMainTabSelect,
  onDepositClick,
  onMenuClick
}) {
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const dropdownRef = useRef(null);

  const handleComingSoon = () => {
    alert('This feature is coming soon!');
    setIsProfileMenuOpen(false);
  };

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsProfileMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const navItems = [
    { label: 'Sports' }, { label: 'In-Play' }, { label: 'E-Sports' },
    { label: 'Casino' }, { label: 'Live Casino' }, { label: 'Virtuals' },
    { label: 'Tournaments' }, { label: 'Promotions' }
  ];

  return (
    <header className="nexus-header">

      {/* 1. Hamburger menu & Logo wrapper */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <button 
          className="nexus-hamburger-btn" 
          onClick={onMenuClick}
          aria-label="Toggle menu"
        >
          <Menu size={20} />
        </button>
        <div 
          className="nexus-header-logo" 
          style={{ cursor: 'pointer' }}
          onClick={() => onMainTabSelect('Sports')}
        >
          NEXUS<span>BET</span>
        </div>
      </div>

      {/* 2. Navigation Links */}
      <nav className="nexus-header-nav">
        {navItems.map((item) => {
          const isActive = activeMainTab === item.label;
          return (
            <button
              key={item.label}
              onClick={() => onMainTabSelect(item.label)}
              className={`nexus-nav-item ${isActive ? 'active' : ''}`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* 3. Auth Buttons */}
      <div className="nexus-header-right">
        {user ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div className="nexus-user-info">
              <div className="nexus-profile-dropdown-container" ref={dropdownRef}>
                <button
                  type="button"
                  onClick={() => setIsProfileMenuOpen(prev => !prev)}
                  className="nexus-username-badge-btn"
                >
                  <User size={12} />
                  <span>{user.username}</span>
                  <ChevronDown
                    size={12}
                    style={{
                      transition: 'transform 0.2s',
                      transform: isProfileMenuOpen ? 'rotate(180deg)' : 'rotate(0deg)'
                    }}
                  />
                </button>

                {isProfileMenuOpen && (
                  <div className="nexus-profile-dropdown">
                    {/* Header Section */}
                    <div className="nexus-dropdown-section nexus-dropdown-header">
                      <span className="nexus-dropdown-username">{user.username}</span>
                      <span className="nexus-dropdown-email">{user.email || 'user@example.com'}</span>
                    </div>

                    {/* Balance Section */}
                    <div className="nexus-dropdown-section nexus-dropdown-balances">
                      <div className="nexus-dropdown-balance-row">
                        <span className="nexus-dropdown-balance-label">Main Account</span>
                        <span className="nexus-dropdown-balance-value highlight">
                          £{user.balance.toFixed(2)}
                        </span>
                      </div>
                      <div className="nexus-dropdown-balance-row">
                        <span className="nexus-dropdown-balance-label">Unsettled Bets</span>
                        <span className="nexus-dropdown-balance-value">
                          £0.00
                        </span>
                      </div>
                    </div>

                    {/* Action Links */}
                    <div className="nexus-dropdown-section" style={{ padding: '6px 0', display: 'flex', flexDirection: 'column' }}>
                      <button
                        type="button"
                        className="nexus-dropdown-item"
                        onClick={handleComingSoon}
                      >
                        <Wallet size={14} />
                        <span>Make a Deposit</span>
                      </button>

                      <button
                        type="button"
                        className="nexus-dropdown-item"
                        onClick={handleComingSoon}
                      >
                        <ArrowUpRight size={14} />
                        <span>Withdraw Funds</span>
                      </button>

                      <button
                        type="button"
                        className="nexus-dropdown-item"
                        onClick={handleComingSoon}
                      >
                        <UserCheck size={14} />
                        <span>Personal Profile</span>
                      </button>

                      <button
                        type="button"
                        className="nexus-dropdown-item"
                        onClick={handleComingSoon}
                      >
                        <History size={14} />
                        <span>Bet History</span>
                      </button>

                      <button
                        type="button"
                        className="nexus-dropdown-item"
                        onClick={handleComingSoon}
                      >
                        <Settings size={14} />
                        <span>Account Settings</span>
                      </button>
                    </div>

                    {/* Footer Section */}
                    <div className="nexus-dropdown-footer">
                      <button
                        type="button"
                        className="nexus-dropdown-item"
                        onClick={() => {
                          setIsProfileMenuOpen(false);
                          if (onLogout) onLogout();
                        }}
                      >
                        <LogOut size={14} />
                        <span>Log Out</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>

              <div className="nexus-balance-wrapper">
                <span className="nexus-balance-amount">
                  £{user.balance.toFixed(2)}
                </span>
                <button
                  onClick={onDepositClick || (() => alert('Deposit feature coming soon!'))}
                  className="nexus-btn-deposit"
                >
                  Deposit
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div style={{ display: 'flex', gap: '12px' }}>
            <button
              onClick={onRegisterClick}
              className="nexus-btn-join"
            >
              Join
            </button>
            <button
              onClick={onLoginClick}
              className="nexus-btn-login"
            >
              <Lock size={14} /> Login
            </button>
          </div>
        )}
      </div>
    </header>
  );
}