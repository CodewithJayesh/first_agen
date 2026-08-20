import React from 'react';
import GlassCard from './GlassCard';
import { ArrowUpRight } from 'lucide-react';
import './StatCard.css';

export default function StatCard({
  value,
  label,
  trend,
  trendPositive = true,
  icon: Icon,
  color = 'cyan'
}) {
  return (
    <GlassCard color={color} className="stat-card" hover={true}>
      <div className="stat-card-header">
        {Icon && (
          <div className={`stat-icon-wrapper stat-icon--${color}`}>
            <Icon size={22} />
          </div>
        )}
        {trend && (
          <span className={`stat-trend ${trendPositive ? 'stat-trend--pos' : 'stat-trend--neg'}`}>
            {trend}
            <ArrowUpRight size={14} />
          </span>
        )}
      </div>
      <div className="stat-value">{value}</div>
      <div className="stat-label">{label}</div>
    </GlassCard>
  );
}
