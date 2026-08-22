import React from 'react';
import './Skeleton.css';

/**
 * Base Spatial Skeleton Primitive
 */
export default function Skeleton({
  variant = 'text', // 'text', 'title', 'avatar', 'button', 'badge', 'card', 'box'
  width,
  height,
  borderRadius,
  className = '',
  style = {},
  count = 1,
  ...props
}) {
  const elements = Array.from({ length: count });

  const renderSingleSkeleton = (key) => (
    <div
      key={key}
      className={`spatial-skeleton spatial-skeleton--${variant} ${className}`}
      style={{
        width: width || undefined,
        height: height || undefined,
        borderRadius: borderRadius || undefined,
        ...style
      }}
      aria-hidden="true"
      {...props}
    >
      {/* Bright Specular Shimmer Wave */}
      <div className="spatial-skeleton-shimmer" />
    </div>
  );

  if (count > 1) {
    return (
      <div className="spatial-skeleton-group">
        {elements.map((_, index) => renderSingleSkeleton(index))}
      </div>
    );
  }

  return renderSingleSkeleton(0);
}

/**
 * Pre-composed Spatial Stat Card Skeleton
 */
export function StatCardSkeleton() {
  return (
    <div className="skeleton-card-container">
      <div className="skeleton-card-header">
        <Skeleton variant="box" width="48px" height="48px" borderRadius="var(--radius-md)" />
        <Skeleton variant="badge" width="68px" height="24px" />
      </div>
      <Skeleton variant="title" width="60%" height="38px" style={{ margin: '0.75rem 0 0.5rem 0' }} />
      <Skeleton variant="text" width="85%" height="16px" />
    </div>
  );
}

/**
 * Pre-composed Spatial Feature Card Skeleton
 */
export function FeatureCardSkeleton() {
  return (
    <div className="skeleton-card-container">
      <Skeleton variant="box" width="56px" height="56px" borderRadius="var(--radius-md)" style={{ marginBottom: '1.5rem' }} />
      <Skeleton variant="title" width="70%" height="24px" style={{ marginBottom: '1rem' }} />
      <Skeleton variant="text" width="100%" height="14px" style={{ marginBottom: '0.5rem' }} />
      <Skeleton variant="text" width="90%" height="14px" style={{ marginBottom: '0.5rem' }} />
      <Skeleton variant="text" width="65%" height="14px" style={{ marginBottom: '1.75rem' }} />
      <Skeleton variant="button" width="110px" height="28px" borderRadius="var(--radius-full)" />
    </div>
  );
}

/**
 * Pre-composed Spatial Portfolio Card Skeleton
 */
export function PortfolioCardSkeleton() {
  return (
    <div className="skeleton-card-container" style={{ padding: 0, overflow: 'hidden' }}>
      {/* Preview Box Shimmer */}
      <Skeleton variant="box" width="100%" height="210px" borderRadius="0" style={{ borderBottom: 'var(--glass-border-white)' }} />
      
      <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Skeleton variant="badge" width="90px" height="24px" />
          <Skeleton variant="badge" width="110px" height="24px" />
        </div>

        <Skeleton variant="title" width="75%" height="26px" />
        <Skeleton variant="text" width="100%" height="14px" />
        <Skeleton variant="text" width="85%" height="14px" />

        <div style={{ display: 'flex', gap: '0.5rem', margin: '0.5rem 0' }}>
          <Skeleton variant="badge" width="55px" height="20px" />
          <Skeleton variant="badge" width="60px" height="20px" />
          <Skeleton variant="badge" width="50px" height="20px" />
        </div>

        <Skeleton variant="button" width="140px" height="34px" borderRadius="var(--radius-full)" />
      </div>
    </div>
  );
}

/**
 * Pre-composed Spatial Service Card Skeleton
 */
export function ServiceCardSkeleton() {
  return (
    <div className="skeleton-card-container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <Skeleton variant="box" width="56px" height="56px" borderRadius="var(--radius-md)" />
        <Skeleton variant="badge" width="80px" height="24px" />
      </div>

      <Skeleton variant="title" width="80%" height="26px" style={{ marginBottom: '0.75rem' }} />
      <Skeleton variant="text" width="100%" height="14px" style={{ marginBottom: '0.5rem' }} />
      <Skeleton variant="text" width="90%" height="14px" style={{ marginBottom: '1.5rem' }} />

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.75rem' }}>
        <Skeleton variant="text" width="85%" height="14px" />
        <Skeleton variant="text" width="95%" height="14px" />
        <Skeleton variant="text" width="75%" height="14px" />
      </div>

      <Skeleton variant="button" width="100%" height="42px" borderRadius="var(--radius-full)" />
    </div>
  );
}

/**
 * Pre-composed Spatial Cluster Node Skeleton
 */
export function ClusterNodeSkeleton() {
  return (
    <div 
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '1rem 1.25rem',
        background: 'var(--glass-0-bg)',
        border: 'var(--glass-border-white)',
        borderRadius: 'var(--radius-md)',
        backdropFilter: 'var(--glass-blur)'
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
        <Skeleton variant="box" width="36px" height="36px" borderRadius="var(--radius-sm)" />
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
          <Skeleton variant="text" width="160px" height="16px" />
          <Skeleton variant="text" width="120px" height="12px" />
        </div>
      </div>
      <Skeleton variant="badge" width="70px" height="22px" />
    </div>
  );
}
