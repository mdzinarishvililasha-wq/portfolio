import React from 'react';

/**
 * Reusable User Card Component for displaying JSONPlaceholder users
 * @param {Object} props
 * @param {Object} props.user - JSONPlaceholder user object
 */
export default function UserCard({ user }) {
  const { name, username, email, phone, website, company, address } = user;

  // Generate consistent vibrant gradient based on user ID
  const avatarGradients = [
    'linear-gradient(135deg, #0051d5 0%, #316bf3 100%)',
    'linear-gradient(135deg, #002f2a 0%, #28a094 100%)',
    'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
    'linear-gradient(135deg, #0284c7 0%, #06b6d4 100%)',
    'linear-gradient(135deg, #0f766e 0%, #14b8a6 100%)',
    'linear-gradient(135deg, #1e293b 0%, #475569 100%)'
  ];
  const gradient = avatarGradients[(user.id - 1) % avatarGradients.length];

  // Initials for avatar
  const initials = name
    ? name
        .split(' ')
        .map((n) => n[0])
        .slice(0, 2)
        .join('')
        .toUpperCase()
    : 'U';

  // Format clean website URL
  const webUrl = website ? (website.startsWith('http') ? website : `https://${website}`) : '#';

  return (
    <article className="user-card">
      {/* Top Banner & Avatar Header */}
      <div className="user-card-header">
        <div className="user-avatar" style={{ background: gradient }}>
          <span>{initials}</span>
          <span className="user-avatar-badge" title="აქტიური მომხმარებელი"></span>
        </div>
        <div className="user-identity">
          <div className="user-name-row">
            <h3 className="user-name">{name}</h3>
            <span className="user-id-tag">ID: #{user.id}</span>
          </div>
          <p className="user-username">@{username}</p>
        </div>
      </div>

      {/* Company Section */}
      {company && (
        <div className="user-company-box">
          <div className="user-company-header">
            <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>
              business
            </span>
            <span className="user-company-name">{company.name}</span>
          </div>
          {company.catchPhrase && (
            <p className="user-company-catchphrase">"{company.catchPhrase}"</p>
          )}
        </div>
      )}

      {/* Contact Info List */}
      <div className="user-details-list">
        {/* Email */}
        <div className="user-detail-row">
          <span className="material-symbols-outlined detail-icon">mail</span>
          <div className="detail-content">
            <span className="detail-label">ელ-ფოსტა</span>
            <a href={`mailto:${email}`} className="detail-value link-accent">
              {email}
            </a>
          </div>
        </div>

        {/* Phone */}
        <div className="user-detail-row">
          <span className="material-symbols-outlined detail-icon">call</span>
          <div className="detail-content">
            <span className="detail-label">ტელეფონი</span>
            <a href={`tel:${phone}`} className="detail-value">
              {phone}
            </a>
          </div>
        </div>

        {/* Website */}
        <div className="user-detail-row">
          <span className="material-symbols-outlined detail-icon">language</span>
          <div className="detail-content">
            <span className="detail-label">ვებ-საიტი</span>
            <a
              href={webUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="detail-value link-external"
            >
              <span>{website}</span>
              <span className="material-symbols-outlined external-icon">open_in_new</span>
            </a>
          </div>
        </div>

        {/* Location / Address */}
        {address && (
          <div className="user-detail-row">
            <span className="material-symbols-outlined detail-icon">location_on</span>
            <div className="detail-content">
              <span className="detail-label">მისამართი</span>
              <span className="detail-value">
                {address.city}, {address.street}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Card Footer Action */}
      <div className="user-card-footer">
        <a href={`mailto:${email}`} className="btn btn-secondary btn-sm btn-block">
          <span className="material-symbols-outlined" style={{ fontSize: '15px' }}>
            send
          </span>
          <span>შეტყობინების გაგზავნა</span>
        </a>
      </div>
    </article>
  );
}
