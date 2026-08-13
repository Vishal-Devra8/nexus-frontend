import React from 'react';

export default function Footer({ onRGClick }) {
  const footerLinks = {
    company: [
      { label: 'ABOUT US', href: '#' },
      { label: 'PROMOTIONS', href: '#' },
      { label: 'AFFILIATES', href: '#' }
    ],
    info: [
      { label: 'TERMS AND CONDITIONS', href: '#' },
      { label: 'SAFER GAMBLING', href: '#' },
      { label: 'PRIVACY POLICY', href: '#' },
      { label: 'COOKIES POLICY', href: '#' },
      { label: 'BETTING RULES', href: '#' },
      { label: 'BLOG', href: '#' }
    ],
    contact: [
      { label: 'LIVE CHAT', href: '#' },
      { label: 'CONTACT US', href: '#' }
    ],
    account: [
      { label: 'ODDS SETTINGS', href: '#' },
      { label: 'LIMITS', href: '#' }
    ]
  };

  const handleLinkClick = (e, label) => {
    if (label === 'SAFER GAMBLING' || label === 'LIMITS') {
      e.preventDefault();
      onRGClick && onRGClick();
    }
  };

  return (
    <footer className="nexus-footer">
      <div className="nexus-footer-inner">

        {/* ==========================================
            ROW 1: FOUR LINK COLUMNS
            ========================================== */}
        <div className="nexus-footer-links-grid">

          {/* COLUMN 1: Company */}
          <div className="nexus-footer-col">
            <span className="nexus-footer-col-title">
              COMPANY
            </span>
            <ul className="nexus-footer-links-list">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <a href={link.href} onClick={(e) => handleLinkClick(e, link.label)} className="nexus-footer-link">
                    <span style={{ fontSize: '14px', opacity: 0.5, color: 'var(--text-muted)' }}>📖</span> {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 2: Info */}
          <div className="nexus-footer-col">
            <span className="nexus-footer-col-title">
              INFO
            </span>
            <ul className="nexus-footer-links-list">
              {footerLinks.info.map((link) => (
                <li key={link.label}>
                  <a href={link.href} onClick={(e) => handleLinkClick(e, link.label)} className="nexus-footer-link">
                    <span style={{ fontSize: '14px', opacity: 0.5, color: 'var(--text-muted)' }}>📖</span> {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 3: Contact */}
          <div className="nexus-footer-col">
            <span className="nexus-footer-col-title">
              CONTACT
            </span>
            <ul className="nexus-footer-links-list">
              {footerLinks.contact.map((link) => (
                <li key={link.label}>
                  <a href={link.href} onClick={(e) => handleLinkClick(e, link.label)} className="nexus-footer-link">
                    <span style={{ fontSize: '14px', opacity: 0.5, color: 'var(--text-muted)' }}>📖</span> {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 4: Account */}
          <div className="nexus-footer-col">
            <span className="nexus-footer-col-title">
              ACCOUNT
            </span>
            <ul className="nexus-footer-links-list">
              {footerLinks.account.map((link) => (
                <li key={link.label}>
                  <a href={link.href} onClick={(e) => handleLinkClick(e, link.label)} className="nexus-footer-link">
                    <span style={{ fontSize: '14px', opacity: 0.5, color: 'var(--text-muted)' }}>📖</span> {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* ==========================================
            ROW 2: PAYMENTS & REGULATORS 
            ========================================== */}
        <div className="nexus-footer-compliance-row">

          {/* LEFT: Payments */}
          <div className="nexus-footer-compliance-col">
            <span className="nexus-footer-compliance-title">
              PAYMENT VENDORS
            </span>
            <div className="nexus-footer-payments-list">
              <div className="nexus-footer-visa">VISA</div>
              <div className="nexus-footer-mastercard">
                <div className="nexus-footer-mastercard-icon">
                  <div className="nexus-footer-mc-red" />
                  <div className="nexus-footer-mc-orange" />
                </div>
                <span className="nexus-footer-mc-label">mastercard</span>
              </div>
              <div className="nexus-footer-trust-payments">
                <span style={{ color: 'var(--accent-cyan)' }}>⯁</span> trust payments
              </div>
              <div className="nexus-footer-trustly">
                <span style={{ fontSize: '16px' }}>★</span> Trustly
              </div>
            </div>
          </div>

          {/* RIGHT: Regulators (Exact match to screenshot structure) */}
          <div className="nexus-footer-compliance-col">
            <span className="nexus-footer-compliance-title">
              COMPLIANCE & SECURITY
            </span>
            <div className="nexus-footer-compliance-list">

              {/* Regulators Top Row */}
              <div className="nexus-footer-compliance-row-top">
                <div className="nexus-footer-ibas">I·B·A·S</div>
                <div className="nexus-footer-gamcare">
                  <div className="nexus-footer-gamcare-icon">G</div>
                  <div className="nexus-footer-gamcare-text">
                    <span className="nexus-footer-gamcare-name">GamCare</span>
                    <span className="nexus-footer-gamcare-desc">Gambling Support Starts Here</span>
                  </div>
                </div>
                <a href="#" className="nexus-footer-gamble-aware">Gamble<span>Aware.org</span></a>
              </div>

              {/* Regulators Bottom Row */}
              <div className="nexus-footer-compliance-row-bottom">
                <div className="nexus-footer-gamstop">
                  GAM STOP <span className="nexus-footer-gamstop-label">ONLINE</span>
                </div>
                <div className="nexus-footer-18plus">18+</div>
              </div>

            </div>
          </div>

        </div>

        {/* ==========================================
            ROW 3: LEGAL TEXT & MOBILE APP 
            ========================================== */}
        <div className="nexus-footer-legal-row">

          {/* LEFT: Legal Text (Expands to fill space) */}
          <div className="nexus-footer-legal-text">
            <p>
              <strong>Sports:</strong> Please be aware that any data (such as current scores or elapsed time) that is displayed on the website or on our text screens is sourced from a “live feed” provided by a third party and may be subject to time delay and/or be inaccurate. If you rely on this data to place bets, you do entirely at your own risk.
            </p>
            <p>
              <strong>Casino:</strong> If you use our Gaming Facilities, any additional rules which appear within a Game, including within a Game’s “Help” or “Game Info” tabs, including rules relating to minimum/maximum bets, maximum payouts, jackpots, disconnections and system malfunctions will apply.
            </p>
            <p>
              NexusBet is a brand owned and operated by Nexus Gaming Ltd, Company number 15228173, registered address at 3a Kingfisher Court, Uckfield, England. Nexus Gaming Ltd is licensed and regulated in Great Britain by the Gambling Commission under account number <a href="#">64959</a>. Over 18s only. Underage gambling is a criminal offence.
            </p>
            <p style={{ marginTop: '8px', fontSize: '10px', opacity: 0.7 }}>
              © 2026 NexusBet. All rights reserved. Registered trademark.
            </p>
          </div>

          {/* RIGHT: Mobile App Box */}
          <div className="nexus-footer-app-box">
            <span className="nexus-footer-app-title">DOWNLOAD OUR MOBILE APP</span>
            <p className="nexus-footer-app-desc">Enjoy the full betting experience anywhere, with our mobile app for iOS & Android.</p>
            <div className="nexus-footer-app-links">
              <a href="#" className="nexus-footer-app-btn">
                <span>GET IT ON</span> Google Play
              </a>
              <a href="#" className="nexus-footer-app-btn">
                <span>Download on the</span> App Store
              </a>
            </div>
            <div className="nexus-footer-app-ratings">
              <span>Trustpilot Rating ★★★★☆</span>
              <span>EveryMatrix</span>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
}