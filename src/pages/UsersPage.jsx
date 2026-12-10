import React, { useState, useEffect, useMemo } from 'react';
import UserCard from '../components/common/UserCard';
import UserSkeletonCard from '../components/common/UserSkeletonCard';
import { api, API_URL } from '../api/client';

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  // მომხმარებლების ჩატვირთვა ჩვენი ბექიდან axios-ით
  const fetchUsers = async () => {
    setLoading(true);
    setError(null);

    try {
      // axios თავად აგდებს შეცდომას 2xx-ისგან განსხვავებულ სტატუსზე
      const { data } = await api.get('/users');
      setUsers(data);
    } catch (err) {
      console.warn('API Fetch error:', err.message);
      setError(err.message || 'მონაცემების ჩატვირთვა ვერ მოხერხდა.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
    // Scroll to top when page opens
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Filter users based on search term across name, username, email, company, and city
  const filteredUsers = useMemo(() => {
    if (!searchTerm.trim()) return users;
    const term = searchTerm.toLowerCase().trim();

    return users.filter((user) => {
      const nameMatch = user.name?.toLowerCase().includes(term);
      const usernameMatch = user.username?.toLowerCase().includes(term);
      const emailMatch = user.email?.toLowerCase().includes(term);
      const companyMatch = user.company?.name?.toLowerCase().includes(term);
      const cityMatch = user.address?.city?.toLowerCase().includes(term);

      return nameMatch || usernameMatch || emailMatch || companyMatch || cityMatch;
    });
  }, [users, searchTerm]);

  return (
    <section className="site-section users-page-section">
      {/* Header Banner */}
      <div className="users-header-banner">
        <div className="users-header-badge-row">
          <span className="hero-status-pill">
            <span className="status-beacon">
              <span className="beacon-pulse"></span>
              <span className="beacon-core"></span>
            </span>
            <span className="label-caps">REST API • Express + Axios</span>
          </span>
        </div>

        <h1 className="users-page-title">
          მომხმარებელთა კატალოგი
        </h1>
        <p className="users-page-subtitle">
          მონაცემები დინამიურად იტვირთება <code>{API_URL}/users</code> ენდფოინთიდან. გამოიყენეთ ძებნის ველი მომხმარებლების გასაფილტრად.
        </p>

        {/* Search Bar Container */}
        <div className="search-bar-container">
          <div className="search-input-wrapper">
            <span className="material-symbols-outlined search-icon">search</span>
            <input
              type="text"
              className="search-input"
              placeholder="მოძებნეთ სახელით, @username-ით, იმეილით ან კომპანიით..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              aria-label="მომხმარებლის ძებნა"
            />
            {searchTerm && (
              <button
                type="button"
                className="search-clear-btn"
                onClick={() => setSearchTerm('')}
                aria-label="ძებნის გასუფთავება"
                title="გასუფთავება"
              >
                <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>
                  close
                </span>
              </button>
            )}
          </div>

          {/* Quick Filter Tags */}
          <div className="search-meta-row">
            <div className="search-chips-list">
              <span className="search-chip-label">სწრაფი ძებნა:</span>
              {['ნინო', 'გიორგი', 'თბილისი', 'Cloud'].map((term) => (
                <button
                  key={term}
                  type="button"
                  className={`chip chip-clickable ${searchTerm.toLowerCase() === term.toLowerCase() ? 'active' : ''}`}
                  onClick={() => setSearchTerm(term)}
                >
                  {term}
                </button>
              ))}
            </div>

            {!loading && !error && (
              <div className="search-counter">
                <span>ნაჩვენებია: <strong>{filteredUsers.length}</strong> / {users.length}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Content: Loading, Error, Empty, or Grid */}
      <div className="users-content-area">
        {/* Loading State */}
        {loading && (
          <div>
            <div className="loading-indicator-row">
              <span className="material-symbols-outlined spin-icon">sync</span>
              <span>მონაცემები იტვირთება REST API-დან...</span>
            </div>
            <div className="users-grid">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <UserSkeletonCard key={i} />
              ))}
            </div>
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div className="users-error-card">
            <span className="material-symbols-outlined error-icon">error_outline</span>
            <h3 className="error-title">მონაცემების ჩატვირთვა ვერ მოხერხდა</h3>
            <p className="error-desc">
              შეცდომა API მოთხოვნისას ({error}). შეამოწმეთ, რომ ბექის სერვერი გაშვებულია ({API_URL}) და სცადოთ ხელახლა.
            </p>
            <div className="error-actions-row">
              <button type="button" className="btn btn-primary" onClick={fetchUsers}>
                <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>
                  refresh
                </span>
                <span>სცადეთ თავიდან</span>
              </button>            </div>
          </div>
        )}

        {/* Empty Search Result State */}
        {!loading && !error && filteredUsers.length === 0 && (
          <div className="users-empty-card">
            <div className="empty-icon-circle">
              <span className="material-symbols-outlined">person_search</span>
            </div>
            <h3 className="empty-title">მომხმარებელი ვერ მოიძებნა</h3>
            <p className="empty-desc">
              საძიებო ფრაზით „<strong>{searchTerm}</strong>“ შედეგები არ მოიძებნა.
            </p>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setSearchTerm('')}
            >
              <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>
                restart_alt
              </span>
              <span>ძებნის გასუფთავება</span>
            </button>
          </div>
        )}

        {/* Users Cards Grid */}
        {!loading && !error && filteredUsers.length > 0 && (
          <div className="users-grid">
            {filteredUsers.map((user) => (
              <UserCard key={user.id} user={user} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
