import React, { useState, useEffect, useRef } from 'react';
import { Eye, Hand, Sparkles, Volume2, Shield } from 'lucide-react';
import './GestureController.css';

export default function GestureController() {
  const [reticlePos, setReticlePos] = useState({ x: -100, y: -100 });
  const [reticleActive, setReticleActive] = useState(false);
  const [isPinching, setIsPinching] = useState(false);
  const [studioDockOpen, setStudioDockOpen] = useState(false);
  const [spatialAudio, setSpatialAudio] = useState(true);
  const [eyeTracking, setEyeTracking] = useState(true);
  const [specularFocal, setSpecularFocal] = useState(true);

  const containerRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setReticlePos({ x: e.clientX, y: e.clientY });
      if (!reticleActive) setReticleActive(true);
    };

    const handleMouseDown = () => {
      setIsPinching(true);
    };

    const handleMouseUp = () => {
      setIsPinching(false);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [reticleActive]);

  if (!eyeTracking) return null;

  return (
    <div className="spatial-vision-root" ref={containerRef}>
      {/* Crystalline Optical Lens Reticle */}
      <div 
        className={`spatial-lens-reticle ${isPinching ? 'pinching' : ''} ${reticleActive ? 'visible' : ''}`}
        style={{
          transform: `translate3d(${reticlePos.x}px, ${reticlePos.y}px, 0)`
        }}
      >
        <div className="lens-outer-ring" />
        <div className="lens-inner-aperture" />
        <div className="lens-focal-dot" />
        {isPinching && <div className="lens-pinch-ripple" />}
      </div>

      {/* Floating Spatial Studio HUD Dock (Bottom Left) */}
      <div className="spatial-studio-hud">
        {studioDockOpen ? (
          <div className="spatial-hud-panel">
            <div className="hud-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Eye size={16} color="#facc15" />
                <span className="hud-title">Spatial Studio Vision</span>
              </div>
              <button 
                className="hud-close-btn"
                onClick={() => setStudioDockOpen(false)}
                aria-label="Close Studio Dock"
              >
                ✕
              </button>
            </div>

            <div className="hud-controls-list">
              <div className="hud-toggle-row">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Hand size={14} color="#38bdf8" />
                  <span>Optical Reticle</span>
                </div>
                <input 
                  type="checkbox" 
                  checked={eyeTracking} 
                  onChange={(e) => setEyeTracking(e.target.checked)}
                  className="hud-switch"
                />
              </div>

              <div className="hud-toggle-row">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Sparkles size={14} color="#facc15" />
                  <span>Specular Gleam</span>
                </div>
                <input 
                  type="checkbox" 
                  checked={specularFocal} 
                  onChange={(e) => setSpecularFocal(e.target.checked)}
                  className="hud-switch"
                />
              </div>

              <div className="hud-toggle-row">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Volume2 size={14} color="#fb7185" />
                  <span>Spatial Soundscape</span>
                </div>
                <input 
                  type="checkbox" 
                  checked={spatialAudio} 
                  onChange={(e) => setSpatialAudio(e.target.checked)}
                  className="hud-switch"
                />
              </div>
            </div>

            <div className="hud-footer-tag">
              <Shield size={12} color="#34d399" />
              <span>0-Opacity Glass • 1.5px White Border</span>
            </div>
          </div>
        ) : (
          <button 
            className="spatial-hud-trigger"
            onClick={() => setStudioDockOpen(true)}
            aria-label="Open Spatial Studio Vision"
          >
            <Eye size={18} />
            <span>Spatial HUD</span>
          </button>
        )}
      </div>
    </div>
  );
}
