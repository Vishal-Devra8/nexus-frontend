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
    <footer className="footer-container">
      <div className="footer-content">
        {/* LEFT COLUMN: Helpful Links (stacked vertically like screenshot 2) */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <h3 style={{
            fontSize: '15px',
            color: '#828282',
            fontWeight: '900',
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
            marginBottom: '10px'
          }}>
            HELPFUL LINKS
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {/* The Company */}
            <div>
              <span style={{ fontSize: '10px', color: '#828282', textTransform: 'uppercase', display: 'block', marginBottom: '8px', fontWeight: '700' }}>
                THE COMPANY
              </span>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {footerLinks.company.map((link) => (
                  <li key={link.label}>
                    <a 
                      href={link.href} 
                      onClick={(e) => handleLinkClick(e, link.label)}
                      style={{ color: 'rgba(255,255,255,0.7)', fontSize: '11px', display: 'flex', alignItems: 'center', gap: '8px' }}
                    >
                      <span style={{ fontSize: '16px', color: '#828282' }}>📖</span>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Information */}
            <div>
              <span style={{ fontSize: '10px', color: '#828282', textTransform: 'uppercase', display: 'block', marginBottom: '8px', fontWeight: '700' }}>
                INFORMATION
              </span>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {footerLinks.info.map((link) => (
                  <li key={link.label}>
                    <a 
                      href={link.href} 
                      onClick={(e) => handleLinkClick(e, link.label)}
                      style={{ color: 'rgba(255,255,255,0.7)', fontSize: '11px', display: 'flex', alignItems: 'center', gap: '8px' }}
                    >
                      <span style={{ fontSize: '16px', color: '#828282' }}>📖</span>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <span style={{ fontSize: '10px', color: '#828282', textTransform: 'uppercase', display: 'block', marginBottom: '8px', fontWeight: '700' }}>
                CONTACT
              </span>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {footerLinks.contact.map((link) => (
                  <li key={link.label}>
                    <a 
                      href={link.href} 
                      onClick={(e) => handleLinkClick(e, link.label)}
                      style={{ color: 'rgba(255,255,255,0.7)', fontSize: '11px', display: 'flex', alignItems: 'center', gap: '8px' }}
                    >
                      <span style={{ fontSize: '16px', color: '#828282' }}>📖</span>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Account */}
            <div>
              <span style={{ fontSize: '10px', color: '#828282', textTransform: 'uppercase', display: 'block', marginBottom: '8px', fontWeight: '700' }}>
                ACCOUNT
              </span>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {footerLinks.account.map((link) => (
                  <li key={link.label}>
                    <a 
                      href={link.href} 
                      onClick={(e) => handleLinkClick(e, link.label)}
                      style={{ color: 'rgba(255,255,255,0.7)', fontSize: '11px', display: 'flex', alignItems: 'center', gap: '8px' }}
                    >
                      <span style={{ fontSize: '16px', color: '#828282' }}>📖</span>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Payment Vendors, Certification badges, description */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          {/* PAYMENT VENDORS Row (Matching screenshot 2 exactly!) */}
          <div>
            <h4 style={{
              color: '#828282',
              fontSize: '15px',
              textTransform: 'uppercase',
              fontWeight: '900',
              marginBottom: '16px'
            }}>
              PAYMENT VENDORS
            </h4>
            <div style={{ display: 'flex', gap: '20px', alignItems: 'center', flexWrap: 'wrap' }}>
              {/* VISA */}
              <div style={{ color: '#00579F', fontWeight: '900', fontSize: '20px', fontStyle: 'italic', display: 'flex', alignItems: 'center' }}>
                VISA
              </div>

              {/* Mastercard */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <div style={{ display: 'flex', position: 'relative', width: '28px', height: '18px' }}>
                  <div style={{ width: '18px', height: '18px', borderRadius: '50%', backgroundColor: '#EB001B', position: 'absolute', left: 0 }} />
                  <div style={{ width: '18px', height: '18px', borderRadius: '50%', backgroundColor: '#F79E1B', position: 'absolute', right: 0, opacity: 0.85 }} />
                </div>
                <span style={{ color: '#ffffff', fontSize: '9px', fontWeight: '700', textTransform: 'lowercase' }}>mastercard</span>
              </div>

              {/* Trust Payments */}
              <div style={{
                backgroundColor: '#000000',
                borderRadius: '4px',
                padding: '6px 12px',
                color: '#ffffff',
                fontWeight: '700',
                fontSize: '11px',
                display: 'flex',
                alignItems: 'center',
                gap: '2px',
                border: '1px solid rgba(255,255,255,0.1)'
              }}>
                <span style={{ color: '#00c3b6' }}>⯁</span> trust payments
              </div>

              {/* Trustly */}
              <div style={{ color: '#00D161', fontWeight: '900', fontSize: '18px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <span style={{ fontSize: '14px' }}>★</span> Trustly
              </div>

              {/* Banks circle bubbles */}
              <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                {['#00aeef', '#ff0000', '#0a2f64', '#002f6c', '#009a44'].map((col, idx) => (
                  <div key={idx} style={{
                    width: '18px',
                    height: '18px',
                    borderRadius: '50%',
                    backgroundColor: col,
                    border: '1px solid rgba(255,255,255,0.2)'
                  }} />
                ))}
                {/* Black + Bubble */}
                <div style={{
                  width: '18px',
                  height: '18px',
                  borderRadius: '50%',
                  backgroundColor: '#000000',
                  color: '#ffffff',
                  fontSize: '10px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: '900',
                  border: '1px solid rgba(255,255,255,0.2)'
                }}>+</div>
              </div>
            </div>
          </div>

          {/* REGULATOR LOGOS ROW (Matching screenshot 2 exactly!) */}
          <div style={{
            display: 'flex',
            gap: '24px',
            alignItems: 'center',
            flexWrap: 'wrap',
            paddingTop: '10px',
            borderTop: '1px solid rgba(255,255,255,0.1)'
          }}>
            {/* IBAS */}
            <div style={{
              backgroundColor: 'rgba(255,255,255,0.1)',
              padding: '6px 14px',
              border: '1.5px solid rgba(255,255,255,0.3)',
              color: '#ffffff',
              fontWeight: '900',
              fontSize: '11px',
              borderRadius: '4px',
              letterSpacing: '2px'
            }}>
              I·B·A·S
            </div>

            {/* GamCare */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{
                width: '28px',
                height: '28px',
                borderRadius: '50%',
                backgroundColor: '#ffffff',
                color: '#00020A',
                fontWeight: '900',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '18px'
              }}>G</div>
              <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1 }}>
                <span style={{ fontSize: '11px', fontWeight: '900', color: '#ffffff' }}>GamCare</span>
                <span style={{ fontSize: '7px', color: 'rgba(255,255,255,0.6)' }}>Gambling Support Starts Here</span>
              </div>
            </div>

            {/* GambleAware */}
            <div style={{
              color: '#ffffff',
              fontSize: '12px',
              fontWeight: '700',
              letterSpacing: '0.2px'
            }}>
              Gamble<span style={{ fontWeight: '400', opacity: 0.8 }}>Aware.org</span>
            </div>

            {/* GAMSTOP */}
            <div style={{
              backgroundColor: '#ffffff',
              color: '#000000',
              padding: '6px 14px',
              borderRadius: '4px',
              fontWeight: '900',
              fontSize: '11px',
              letterSpacing: '0.5px'
            }}>
              GAM STOP <span style={{ fontSize: '8px', fontWeight: '400', opacity: 0.7 }}>ONLINE</span>
            </div>

            {/* Gambling Commission */}
            <div style={{
              fontSize: '10px',
              fontWeight: '300',
              color: 'rgba(255,255,255,0.6)',
              display: 'flex',
              flexDirection: 'column'
            }}>
              <span style={{ fontSize: '11px', fontWeight: '900', color: '#ffffff' }}>GAMBLING</span>
              <span>COMMISSION</span>
            </div>

            {/* 18+ circle */}
            <div style={{
              width: '28px',
              height: '28px',
              borderRadius: '50%',
              border: '2px solid #ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: '900',
              fontSize: '11px',
              color: '#ffffff'
            }}>
              18+
            </div>
          </div>

          {/* LOWER SECTION: License Descriptions & Download App Column */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 320px',
            gap: '32px',
            borderTop: '1px solid rgba(255,255,255,0.1)',
            paddingTop: '24px'
          }}>
            {/* Left Side: Legal Disclaimers */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', color: 'rgba(255,255,255,0.6)', lineHeight: '1.6' }}>
              <p>
                <strong>Sports:</strong> Please be aware that any data (such as current scores or elapsed time) that is displayed on the website or on our text screens is sourced from a “live feed” provided by a third party and may be subject to time delay and/or be inaccurate. If you rely on this data to place bets, you do entirely at your own risk, and we accept no responsibility for any loss (direct or indirect) suffered by you as a result of your reliance on it.
              </p>
              <p>
                <strong>Casino:</strong> If you use our Gaming Facilities, any additional rules which appear within a Game, including within a Game’s “Help” or “Game Info” tabs, including rules relating to minimum/maximum bets, maximum payouts, jackpots, disconnections and system malfunctions will apply (“Game Rules”).
              </p>
              <p>
                BetTom is a brand owned and operated by Bet Tom Ltd, Company number 15228173, registered address at 3a Kingfisher Court, Uckfield, England, TN22 1QQ. Bet Tom Ltd is licensed and regulated in Great Britain by the Gambling Commission under account number <a href="#" style={{ color: '#ffffff', textDecoration: 'underline' }}>64959</a>. Over 18s only. Underage gambling is a criminal offence.
              </p>
              <p style={{ marginTop: '8px', fontSize: '11px' }}>
                © 2026. All rights reserved. Registered trademark. All rights reserved.
              </p>
            </div>

            {/* Right Side: Mobile download box */}
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
              backgroundColor: 'rgba(255,255,255,0.02)',
              padding: '20px',
              borderRadius: '8px',
              border: '1.5px solid rgba(255,255,255,0.05)',
              alignSelf: 'flex-start'
            }}>
              <span style={{ fontWeight: '900', color: '#ffffff', fontSize: '11px', letterSpacing: '0.5px' }}>
                DOWNLOAD OUR MOBILE APP
              </span>
              <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '11px', lineHeight: '1.4' }}>
                Enjoy the full betting experience anywhere, with our mobile app for iOS & Android.
              </p>
              
              <div style={{ display: 'flex', gap: '8px', marginTop: '4px' }}>
                <a 
                  href="#"
                  style={{
                    flex: 1,
                    backgroundColor: '#000000',
                    color: '#ffffff',
                    border: '1px solid rgba(255,255,255,0.2)',
                    borderRadius: '4px',
                    padding: '8px 12px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '9px',
                    fontWeight: '700',
                    textAlign: 'center'
                  }}
                >
                  <span style={{ fontSize: '7px', opacity: 0.6, textTransform: 'uppercase' }}>GET IT ON</span>
                  Google Play
                </a>
                <a 
                  href="#"
                  style={{
                    flex: 1,
                    backgroundColor: '#000000',
                    color: '#ffffff',
                    border: '1px solid rgba(255,255,255,0.2)',
                    borderRadius: '4px',
                    padding: '8px 12px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '9px',
                    fontWeight: '700',
                    textAlign: 'center'
                  }}
                >
                  <span style={{ fontSize: '7px', opacity: 0.6, textTransform: 'uppercase' }}>Download on the</span>
                  App Store
                </a>
              </div>

              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                borderTop: '1px solid rgba(255,255,255,0.05)',
                paddingTop: '12px',
                marginTop: '4px',
                fontSize: '11px',
                color: 'rgba(255,255,255,0.5)'
              }}>
                <span>Trustpilot Rating ★★★★☆</span>
                <span style={{ color: '#ffffff', fontWeight: '900', letterSpacing: '0.2px' }}>EveryMatrix</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
