import React from 'react';

const BackButton = ({ onClick }) => {
  return (
    <button 
      className="back-button-fab circular" 
      onClick={onClick} 
      title="Back to Portfolio"
      style={{ backfaceVisibility: 'visible' }}
    >
      <div className="fab-inner">
        <span style={{ color: "white", fontSize: 24 }}>←</span>
      </div>
    </button>
  );
};

export default BackButton;
