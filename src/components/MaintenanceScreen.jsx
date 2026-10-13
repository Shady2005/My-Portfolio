import React from 'react';
import './MaintenanceScreen.css';
import { profileData } from '../data/profileData';

/**
 * MaintenanceScreen Component
 * Displays a full-screen, responsive, modern dark-themed maintenance screen
 * with Arabic and English notices, pulsing construction tools icon, and animated badges.
 */
export function MaintenanceScreen() {
  const handleRefresh = () => {
    window.location.reload();
  };

  return (
    <div className="maintenance-wrapper" role="region" aria-label="Maintenance Mode Notice">
      <div className="maintenance-grid-overlay" aria-hidden="true" />

      <main className="maintenance-container">
        {/* Animated Badge above icon */}
        <div className="maintenance-badge" aria-label="System Maintenance Status">
          <span className="maintenance-status-dot-wrap">
            <span className="maintenance-status-pulse" />
            <span className="maintenance-status-dot" />
          </span>
          <span>وضع الصيانة • System Maintenance</span>
        </div>

        {/* Pulsing Construction / Tools Icon */}
        <div className="maintenance-icon-wrapper" aria-hidden="true">
          <div className="maintenance-icon-glow" />
          <div className="maintenance-icon-outer-ring" />
          <div className="maintenance-icon-circle">
            <i className="bi bi-tools maintenance-tools-icon" />
            <div className="maintenance-sub-gear">
              <i className="bi bi-gear-fill" />
            </div>
          </div>
        </div>

        {/* Main Arabic Heading */}
        <h1 className="maintenance-heading-ar" dir="rtl" lang="ar">
          الموقع الآن يخضع للصيانة، <span className="maintenance-heading-highlight">سنعود قريباً...</span>
        </h1>

        {/* English Translation Subtitle */}
        <p className="maintenance-subtitle-en" lang="en">
          The website is currently under maintenance, we will be back soon...
        </p>

        {/* Live Status / Upgrade Progress Card */}
        <section className="maintenance-status-card" aria-label="Maintenance Status Details">
          <div className="maintenance-progress-meta">
            <span className="d-flex align-items-center gap-2">
              <i className="bi bi-arrow-repeat text-info" />
              <span>System upgrades in progress</span>
            </span>
            <span className="badge bg-dark border border-secondary text-info-emphasis">Active</span>
          </div>

          <div className="maintenance-progress-track" aria-hidden="true">
            <div className="maintenance-progress-bar" />
          </div>
        </section>

        {/* Refresh & Quick Contact Links */}
        <div className="maintenance-actions">
          <button 
            type="button" 
            onClick={handleRefresh} 
            className="maintenance-refresh-btn"
            title="Check if maintenance has finished"
          >
            <i className="bi bi-arrow-clockwise" />
            <span>تحديث الصفحة • Refresh</span>
          </button>

          {profileData?.socialLinks && (
            <div className="maintenance-socials" aria-label="Connect with developer">
              {profileData.socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="maintenance-social-btn"
                  title={link.name}
                  aria-label={link.name}
                >
                  <i className={`bi ${link.icon}`} />
                </a>
              ))}
            </div>
          )}
        </div>

        <div className="maintenance-footer-note">
          <span>&copy; {new Date().getFullYear()} {profileData?.name || 'Shady Hawwary'}. All rights reserved.</span>
        </div>
      </main>
    </div>
  );
}

export default MaintenanceScreen;
