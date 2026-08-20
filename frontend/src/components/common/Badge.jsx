import React from 'react';
import './Badge.css';

export default function Badge({
  children,
  variant = 'cyan', // 'cyan', 'indigo', 'pink', 'emerald', 'glass'
  dot = true,
  className = '',
  ...props
}) {
  return (
    <span className={`badge badge--${variant} ${className}`} {...props}>
      {dot && <span className="badge-dot" />}
      <span>{children}</span>
    </span>
  );
}
