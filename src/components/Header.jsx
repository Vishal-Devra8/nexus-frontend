import React from 'react';
import { Lock, LogOut, User } from 'lucide-react';

export default function Header({ 
  user, 
  onLoginClick, 
  onRegisterClick, 
  onLogout,
  activeMainTab,
  onMainTabSelect,
  onDepositClick
}) {
  const navItems = [
    { label: 'Sports' },
    { label: 'In-Play' },
    { label: 'E-Sports' },
    { label: 'Casino' },
    { label: 'Live Casino' },
    { label: 'Virtuals' },
    { label: 'Tournaments' },
    { label: 'Promotions' }
  ];

  return (
    <header style={{
      backgroundColor: 'var(--emw--color-primary-dark)',
      borderBottom: '4px solid var(--emw--color-primary)',
      padding: '0 24px',
      height: '70px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      position: 'sticky',
      top: 0,
      zIndex: 900,
      boxShadow: '0 2px 10px rgba(0,0,0,0.3)'
    }}>
      {/* Left side: Logo */}
      <div style={{ display: 'flex', alignItems: 'center', height: '100%' }}>
        <a href="/" style={{ display: 'flex', alignItems: 'center' }}>
          <img 
            src="/assets/logo/operatorlogo.svg" 
            alt="BetTom Logo" 
            style={{ height: '42px', display: 'block' }}
          />
        </a>
      </div>

      {/* Middle side: Navigation links */}
      <nav style={{ display: 'flex', gap: '2px', height: '100%', alignItems: 'center' }}>
        {navItems.map((item) => {
          const isActive = activeMainTab === item.label;
          return (
            <button
              key={item.label}
              onClick={() => onMainTabSelect(item.label)}
              style={{
                padding: '0 16px',
                height: '100%',
                fontSize: '13px',
                fontWeight: '700',
                textTransform: 'uppercase',
                color: isActive ? '#ffffff' : 'rgba(255, 255, 255, 0.7)',
                borderBottom: isActive ? '4px solid var(--emw--color-secondary)' : '4px solid transparent',
                transition: 'all 0.2s',
                display: 'flex',
                alignItems: 'center'
              }}
            >
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* Right side: Login / Register / User profile */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        {user ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-end',
              color: '#ffffff'
            }}>
              <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.7)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <User size={12} /> {user.username}
              </span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '2px' }}>
                <span style={{ fontSize: '15px', fontWeight: '900', color: '#e5b204' }}>
                  £{user.balance.toFixed(2)}
                </span>
                <button 
                  onClick={onDepositClick}
                  style={{
                    background: 'var(--emw--color-secondary)',
                    color: '#ffffff',
                    border: 'none',
                    padding: '3px 8px',
                    borderRadius: '4px',
                    fontSize: '10px',
                    fontWeight: '900',
                    textTransform: 'uppercase',
                    cursor: 'pointer',
                    transition: 'opacity 0.2s'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.opacity = '0.9'}
                  onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}
                >
                  Deposit
                </button>
              </div>
            </div>
            
            <button 
              onClick={onLogout}
              style={{
                background: 'rgba(255,255,255,0.1)',
                color: '#ffffff',
                padding: '8px 12px',
                borderRadius: '4px',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '12px',
                fontWeight: '700',
                textTransform: 'uppercase',
                border: '1px solid rgba(255,255,255,0.2)'
              }}
            >
              <LogOut size={14} />
              Logout
            </button>
          </div>
        ) : (
          <div style={{ display: 'flex', gap: '8px' }}>
            <button 
              onClick={onRegisterClick}
              className="SignInButton"
              style={{
                background: '#ffffff',
                color: 'var(--emw--color-primary-dark)',
                padding: '8px 20px',
                borderRadius: '20px',
                fontSize: '12px',
                fontWeight: '700',
                textTransform: 'uppercase',
                border: '1px solid #ffffff',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
              }}
            >
              Join
            </button>
            <button 
              onClick={onLoginClick}
              className="RegisterButton"
              style={{
                background: 'linear-gradient(135deg, var(--emw--color-primary) 0%, var(--emw--color-primary-dark) 100%)',
                color: '#ffffff',
                padding: '8px 20px',
                borderRadius: '20px',
                fontSize: '12px',
                fontWeight: '700',
                textTransform: 'uppercase',
                border: '1px solid rgba(255,255,255,0.3)',
                display: 'flex',
                alignItems: 'center',
                gap: '6px'
              }}
            >
              <Lock size={12} />
              Login
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
