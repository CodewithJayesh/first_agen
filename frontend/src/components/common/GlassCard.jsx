import React, { useRef, useState, useCallback } from 'react';
import './GlassCard.css';

export default function GlassCard({
  children,
  className = '',
  variant = 'default', // 'default', 'transparent', 'highlight'
  color = '',          // '', 'amber', 'cyan', 'indigo', 'pink', 'emerald'
  hover = true,
  tilt = true,         // Enable 3D spatial tilt physics
  onClick,
  style = {},
  ...props
}) {
  const cardRef = useRef(null);
  const [transformStyle, setTransformStyle] = useState('');
  const [gleamPos, setGleamPos] = useState({ x: 50, y: 50, opacity: 0 });

  // 3D Spatial Tilt Physics
  const handleMouseMove = useCallback((e) => {
    if (!tilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Calculate rotation (-8deg to +8deg)
    const rotateX = ((y - centerY) / centerY) * -7;
    const rotateY = ((x - centerX) / centerX) * 7;

    setTransformStyle(`perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(10px)`);
    setGleamPos({
      x: ((x / rect.width) * 100).toFixed(1),
      y: ((y / rect.height) * 100).toFixed(1),
      opacity: 0.7
    });
  }, [tilt]);

  const handleMouseLeave = useCallback(() => {
    if (!tilt) return;
    setTransformStyle('perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)');
    setGleamPos((prev) => ({ ...prev, opacity: 0 }));
  }, [tilt]);

  const variantClass = variant === 'transparent' 
    ? 'glass-card--transparent' 
    : variant === 'highlight' 
      ? 'glass-card--highlight' 
      : '';
      
  const colorClass = color ? `glass-card--${color}` : '';
  const hoverClass = hover ? 'glass-card--hover' : '';

  return (
    <div 
      ref={cardRef}
      className={`glass-card ${variantClass} ${colorClass} ${hoverClass} ${className}`}
      style={{
        transform: transformStyle || undefined,
        ...style
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      {...props}
    >
      {/* Specular Interactive Gleam */}
      <div 
        className="glass-card-gleam"
        style={{
          background: `radial-gradient(circle at ${gleamPos.x}% ${gleamPos.y}%, rgba(255, 255, 255, 0.22) 0%, transparent 60%)`,
          opacity: gleamPos.opacity
        }}
      />
      <div className="glass-card-sheen" />
      <div className="glass-card-content">
        {children}
      </div>
    </div>
  );
}
