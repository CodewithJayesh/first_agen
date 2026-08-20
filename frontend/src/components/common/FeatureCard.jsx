import React from 'react';
import GlassCard from './GlassCard';
import { ArrowRight } from 'lucide-react';
import './FeatureCard.css';

export default function FeatureCard({
  title,
  description,
  icon: Icon,
  color = 'cyan',
  actionText = 'Learn more',
  onAction
}) {
  return (
    <GlassCard color={color} className="feature-card" hover={true}>
      {Icon && (
        <div className={`feature-icon-box feature-icon--${color}`}>
          <Icon size={26} />
        </div>
      )}
      <h3 className="feature-title">{title}</h3>
      <p className="feature-desc">{description}</p>
      {actionText && (
        <div className="feature-footer" onClick={onAction}>
          <span>{actionText}</span>
          <ArrowRight size={16} />
        </div>
      )}
    </GlassCard>
  );
}
