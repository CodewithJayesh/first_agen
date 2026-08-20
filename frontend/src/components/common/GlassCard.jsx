import React from 'react';
import './GlassCard.css';

export default function GlassCard({
  children,
  className = '',
  variant = 'default', // 'default', 'transparent', 'highlight'
  color = '',          // '', 'cyan', 'indigo', 'pink'
  hover = true,
  onClick,
  ...props
}) {
  const variantClass = variant === 'transparent' 
    ? 'glass-card--transparent' 
    : variant === 'highlight' 
      ? 'glass-card--highlight' 
      : '';
      
  const colorClass = color ? `glass-card--${color}` : '';
  const hoverClass = hover ? 'glass-card--hover' : '';

  return (
    <div 
      className={`glass-card ${variantClass} ${colorClass} ${hoverClass} ${className}`}
      onClick={onClick}
      {...props}
    >
      <div className="glass-card-sheen" />
      {children}
    </div>
  );
}
