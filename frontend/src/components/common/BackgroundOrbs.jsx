import React from 'react';
import './BackgroundOrbs.css';

export default function BackgroundOrbs() {
  return (
    <div className="ambient-backdrop" aria-hidden="true">
      <div className="aurora-orb orb-1"></div>
      <div className="aurora-orb orb-2"></div>
      <div className="aurora-orb orb-3"></div>
      <div className="aurora-orb orb-4"></div>
      <div className="grid-mesh"></div>
      <div className="noise-layer"></div>
    </div>
  );
}
