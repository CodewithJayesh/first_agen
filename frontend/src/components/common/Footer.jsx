import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Compass, 
  Send, 
  ArrowUp
} from 'lucide-react';
import { GithubIcon, TwitterIcon, LinkedinIcon, DiscordIcon } from './SocialIcons';
import './Footer.css';

export default function Footer() {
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
            <Link to="/" className="footer-brand-logo" style={{ textDecoration: 'none' }}>
              <div className="brand-icon-box">
                <Compass size={20} />
              </div>
              <div className="brand-name">
                AURA <span>//</span> NEXUS
              </div>
            </Link>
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
                <Link to="/" className="footer-link">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="footer-link">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="footer-link">
                  Services & Solutions
                </Link>
              </li>
              <li>
                <Link to="/portfolio" className="footer-link">
                  Case Studies & Work
                </Link>
              </li>
              <li>
                <Link to="/contact" className="footer-link">
                  Contact & Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Solutions Col */}
          <div>
            <h4 className="footer-col-title">Solutions</h4>
            <ul className="footer-links-list">
              <li><Link to="/services" className="footer-link">Full-Stack React Engineering</Link></li>
              <li><Link to="/services" className="footer-link">Autonomous Agent Orchestration</Link></li>
              <li><Link to="/services" className="footer-link">Zero-Latency Cloud API</Link></li>
              <li><Link to="/services" className="footer-link">Glassmorphic Design Systems</Link></li>
              <li><Link to="/services" className="footer-link">Distributed Micro-Frontends</Link></li>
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
