import React from 'react';

/**
 * Skeleton Loader Component matching UserCard structure
 */
export default function UserSkeletonCard() {
  return (
    <article className="user-card skeleton-card" aria-hidden="true">
      <div className="user-card-header">
        <div className="skeleton-avatar skeleton-shimmer"></div>
        <div className="user-identity" style={{ flex: 1 }}>
          <div className="skeleton-line skeleton-shimmer" style={{ width: '70%', height: '18px', marginBottom: '8px' }}></div>
          <div className="skeleton-line skeleton-shimmer" style={{ width: '40%', height: '14px' }}></div>
        </div>
      </div>

      <div className="user-company-box" style={{ background: 'var(--color-surface-container)' }}>
        <div className="skeleton-line skeleton-shimmer" style={{ width: '50%', height: '14px', marginBottom: '6px' }}></div>
        <div className="skeleton-line skeleton-shimmer" style={{ width: '85%', height: '12px' }}></div>
      </div>

      <div className="user-details-list">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="user-detail-row">
            <div className="skeleton-icon skeleton-shimmer"></div>
            <div className="detail-content" style={{ flex: 1 }}>
              <div className="skeleton-line skeleton-shimmer" style={{ width: '30%', height: '10px', marginBottom: '6px' }}></div>
              <div className="skeleton-line skeleton-shimmer" style={{ width: '75%', height: '14px' }}></div>
            </div>
          </div>
        ))}
      </div>

      <div className="user-card-footer">
        <div className="skeleton-line skeleton-shimmer" style={{ width: '100%', height: '36px', borderRadius: 'var(--radius-md)' }}></div>
      </div>
    </article>
  );
}
