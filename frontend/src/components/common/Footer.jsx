import React, { useState } from 'react';
import { 
  Compass, 
  Send, 
  ArrowUp
} from 'lucide-react';
import { GithubIcon, TwitterIcon, LinkedinIcon, DiscordIcon } from './SocialIcons';
import './Footer.css';

export default function Footer({ onNavigate }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer-section">
      <div className="container">
        <div className="footer-top-grid">
          {/* Brand Col */}
          <div className="footer-brand-info">
            <div className="footer-brand-logo">
              <div className="brand-icon-box">
                <Compass size={20} />
              </div>
              <div className="brand-name">
                AURA <span>//</span> NEXUS
              </div>
            </div>
            <p className="footer-desc">
              Pioneering hyper-speed web platforms, cloud micro-architectures, and transparent intelligent agent systems for modern enterprises.
            </p>
            <div className="footer-social-links">
              <a href="#github" className="social-icon-btn" aria-label="GitHub">
                <GithubIcon size={18} />
              </a>
              <a href="#twitter" className="social-icon-btn" aria-label="Twitter">
                <TwitterIcon size={18} />
              </a>
              <a href="#linkedin" className="social-icon-btn" aria-label="LinkedIn">
                <LinkedinIcon size={18} />
              </a>
              <a href="#discord" className="social-icon-btn" aria-label="Discord">
                <DiscordIcon size={18} />
              </a>
            </div>
          </div>

          {/* Nav Col 1 */}
          <div>
            <h4 className="footer-col-title">Navigation</h4>
            <ul className="footer-links-list">
              <li>
                <button className="footer-link" onClick={() => onNavigate('home')}>
                  Home
                </button>
              </li>
              <li>
                <button className="footer-link" onClick={() => onNavigate('about')}>
                  About Us
                </button>
              </li>
              <li>
                <button className="footer-link" onClick={() => onNavigate('services')}>
                  Services & Solutions
                </button>
              </li>
              <li>
                <button className="footer-link" onClick={() => onNavigate('portfolio')}>
                  Case Studies & Work
                </button>
              </li>
              <li>
                <button className="footer-link" onClick={() => onNavigate('contact')}>
                  Contact & Support
                </button>
              </li>
            </ul>
          </div>

          {/* Solutions Col */}
          <div>
            <h4 className="footer-col-title">Solutions</h4>
            <ul className="footer-links-list">
              <li><span className="footer-link">Full-Stack React Engineering</span></li>
              <li><span className="footer-link">Autonomous Agent Orchestration</span></li>
              <li><span className="footer-link">Zero-Latency Cloud API</span></li>
              <li><span className="footer-link">Glassmorphic Design Systems</span></li>
              <li><span className="footer-link">Distributed Micro-Frontends</span></li>
            </ul>
          </div>

          {/* Newsletter Col */}
          <div className="footer-newsletter">
            <h4 className="footer-col-title">Stay Connected</h4>
            <p className="footer-desc" style={{ fontSize: '0.88rem' }}>
              Subscribe to get curated insights on modern web development and AI agent architectures.
            </p>
            <form onSubmit={handleSubscribe} className="newsletter-form">
              <input
                type="email"
                required
                placeholder="Enter work email..."
                className="newsletter-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button type="submit" className="newsletter-submit-btn" aria-label="Subscribe">
                <Send size={15} />
              </button>
            </form>
            {subscribed && (
              <span className="newsletter-msg">✨ Thank you for subscribing to Aura Nexus updates!</span>
            )}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <div className="system-status-indicator">
            <span className="status-pulse-dot" />
            <span>All Nexus Cloud Systems Operational (99.99%)</span>
          </div>

          <div>
            © {new Date().getFullYear()} Aura Nexus Labs Inc. All rights reserved. Transparent Glass Architecture.
          </div>

          <button 
            onClick={scrollToTop} 
            className="social-icon-btn" 
            title="Scroll to Top"
            aria-label="Back to Top"
          >
            <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
}
