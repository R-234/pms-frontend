import React, { useState, useEffect } from 'react';
import './OfferSection.css'; // We'll create this CSS file

const OfferSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    
    // Add scroll animation for elements
    const handleScroll = () => {
      const elements = document.querySelectorAll('.offer_feature-item, .offer_action-btn');
      elements.forEach(el => {
        const elementTop = el.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        if (elementTop < windowHeight - 100) {
          el.classList.add('animate');
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div className="offer_container">
      {/* Animated background elements */}
      <div className="offer_animated-bg">
        <div className="offer_bg-circle offer_bg-circle-1"></div>
        <div className="offer_bg-circle offer_bg-circle-2"></div>
        <div className="offer_bg-circle offer_bg-circle-3"></div>
        <div className="offer_bg-circle offer_bg-circle-4"></div>
      </div>
      
      <div className={`offer_content ${isVisible ? 'offer_fade-in' : ''}`}>
        <div className="offer_header">
          <h1 className="offer_title">
            <span className="offer_title-line">SPEED MEETS</span>
            <span className="offer_title-line offer_accent">ACCURACY</span>
          </h1>
          <p className="offer_subtitle">
            Efficient, Reliable Estimates to Keep Your Projects on Track.
          </p>
          <div className="offer_buttons">
            <button className="offer_btn offer_primary">
              <i className="fas fa-blueprint"></i>
              SEND BLUEPRINTS
            </button>
            <button className="offer_btn offer_secondary">
              <i className="fas fa-calendar"></i>
              SCHEDULE A MEETING
            </button>
          </div>
        </div>

        <div className="offer_features">
          <div className="offer_feature-grid">
            <div className="offer_feature-item">
              <div className="offer_feature-icon">
                <i className="fas fa-binoculars"></i>
              </div>
              <h3 className="offer_feature-title">CLARITY</h3>
              <p className="offer_feature-desc">Transparent estimates, no hidden surprises.</p>
            </div>
            <div className="offer_feature-item">
              <div className="offer_feature-icon">
                <i className="fas fa-gem"></i>
              </div>
              <h3 className="offer_feature-title">QUALITY</h3>
              <p className="offer_feature-desc">Not just what we do - It's who we are.</p>
            </div>
            <div className="offer_feature-item">
              <div className="offer_feature-icon">
                <i className="fas fa-bullseye"></i>
              </div>
              <h3 className="offer_feature-title">ACCURACY</h3>
              <p className="offer_feature-desc">Every detail, on time. Every time.</p>
            </div>
            <div className="offer_feature-item">
              <div className="offer_feature-icon">
                <i className="fas fa-handshake"></i>
              </div>
              <h3 className="offer_feature-title">TRUST</h3>
              <p className="offer_feature-desc">Your project, our promise.</p>
            </div>
          </div>
        </div>

        <div className="offer_actions">
          <button className="offer_action-btn">
            <i className="fas fa-book-open"></i>
            LEARN MORE
          </button>
          <button className="offer_action-btn">
            <i className="fas fa-cogs"></i>
            EXPLORE SERVICES
          </button>
          <button className="offer_action-btn">
            <i className="fas fa-project-diagram"></i>
            SEE PROCESS
          </button>
          <button className="offer_action-btn offer_accent">
            <i className="fas fa-star"></i>
            WHY CHOOSE US
          </button>
        </div>
      </div>
    </div>
  );
};

export default OfferSection;