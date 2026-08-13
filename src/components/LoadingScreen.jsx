import React from 'react';

export default function LoadingScreen() {
  return (
    <div className="nexus-loading-overlay">
      <div className="nexus-spinner-container">
        <div className="nexus-spinner"></div>
        <div className="nexus-loading-logo">
          NEXUS<span>BET</span>
        </div>
      </div>
    </div>
  );
}
