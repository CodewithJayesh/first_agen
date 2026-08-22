import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Compass, 
  Send, 
  ArrowUp,
  Activity
} from 'lucide-react';
import { GithubIcon, TwitterIcon, LinkedinIcon, DiscordIcon } from './SocialIcons';
import Modal from './Modal';
import { ClusterNodeSkeleton } from './Skeleton';
import './Footer.css';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [telemetryModalOpen, setTelemetryModalOpen] = useState(false);
  const [telemetryLoading, setTelemetryLoading] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  const openTelemetryModal = () => {
    setTelemetryModalOpen(true);
    setTelemetryLoading(true);
    setTimeout(() => {
      setTelemetryLoading(false);
    }, 1200);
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
                AURA <span>//</span> ATELIER
              </div>
            </Link>
            <p className="footer-desc">
              Pioneering next-generation Spatial UI web architectures with 0-opacity glassmorphism, 1.5px solid white borders, and bright oil paint harmonies.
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
            <h4 className="footer-col-title">Spatial Solutions</h4>
            <ul className="footer-links-list">
              <li><Link to="/services" className="footer-link">Spatial React Architecture</Link></li>
              <li><Link to="/services" className="footer-link">Autonomous Multi-Agent AI</Link></li>
              <li><Link to="/services" className="footer-link">0-Opacity Glass Systems</Link></li>
              <li><Link to="/services" className="footer-link">High-Speed Edge Mesh</Link></li>
              <li>
                <button 
                  onClick={openTelemetryModal}
                  className="footer-link"
                  style={{ background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left', padding: 0 }}
                >
                  Cluster Health Diagnostics →
                </button>
              </li>
            </ul>
          </div>

          {/* Newsletter Col */}
          <div>
            <h4 className="footer-col-title">Spatial Atelier Dispatch</h4>
            <p className="footer-desc" style={{ marginBottom: '1.25rem' }}>
              Subscribe to our research journal for spatial computing, Vite architecture, and AI agents.
            </p>
            <form onSubmit={handleSubscribe} className="newsletter-form">
              <input
                type="email"
                placeholder="Enter your email address..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="newsletter-input"
                id="newsletter-email-input"
              />
              <button type="submit" className="newsletter-submit-btn" aria-label="Subscribe">
                <Send size={16} />
              </button>
            </form>
            {subscribed && (
              <p style={{ color: 'var(--accent-emerald)', fontSize: '0.85rem', marginTop: '0.6rem' }}>
                ✓ Subscribed to Spatial Atelier! Welcome aboard.
              </p>
            )}
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div className="footer-bottom-row">
          <p className="footer-copyright">
            © {new Date().getFullYear()} Aura Atelier. Engineered with 0-opacity Glassmorphism & Bright Oil Paint 60-30-10 Palette.
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-dim)' }}>
              Latency: <strong style={{ color: 'var(--oil-gold-bright)' }}>42ms</strong> • SLA: <strong style={{ color: 'var(--accent-emerald)' }}>99.99%</strong>
            </span>
            <button 
              className="scroll-top-btn" 
              onClick={scrollToTop} 
              aria-label="Scroll back to top"
              id="footer-scroll-top-btn"
            >
              <ArrowUp size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Live Cluster Diagnostics Modal with Skeleton Loading */}
      <Modal
        isOpen={telemetryModalOpen}
        onClose={() => setTelemetryModalOpen(false)}
        title="Live Spatial Cluster Telemetry"
        maxWidth="640px"
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
              Real-time monitoring of all active microservices and spatial compute nodes.
            </p>
            <button 
              onClick={() => {
                setTelemetryLoading(true);
                setTimeout(() => setTelemetryLoading(false), 900);
              }}
              style={{
                background: 'var(--glass-0-bg)',
                border: 'var(--glass-border-white)',
                color: 'var(--oil-gold-bright)',
                padding: '0.35rem 0.85rem',
                borderRadius: 'var(--radius-full)',
                fontSize: '0.8rem',
                fontWeight: 700,
                cursor: 'pointer',
                backdropFilter: 'var(--glass-blur)'
              }}
            >
              ⟳ Refresh Nodes
            </button>
          </div>

          {telemetryLoading ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <ClusterNodeSkeleton />
              <ClusterNodeSkeleton />
              <ClusterNodeSkeleton />
              <ClusterNodeSkeleton />
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              {[
                { name: 'Gateway Proxy Node (:5000)', latency: '12ms', status: 'Healthy', color: '#10b981' },
                { name: 'Core Catalog Service (:5001)', latency: '18ms', status: 'Optimal', color: '#10b981' },
                { name: 'Contact Inquiries Service (:5002)', latency: '24ms', status: 'Optimal', color: '#10b981' },
                { name: 'AI & Telemetry Engine (:5003)', latency: '42ms', status: 'Active', color: '#facc15' }
              ].map((node, i) => (
                <div 
                  key={i}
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
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <Activity size={18} color={node.color} />
                    <div>
                      <div style={{ fontWeight: 700, color: 'var(--text-highlight)', fontSize: '0.95rem' }}>{node.name}</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Response: {node.latency}</div>
                    </div>
                  </div>
                  <span 
                    style={{
                      fontSize: '0.78rem',
                      fontWeight: 700,
                      color: node.color,
                      background: 'var(--glass-0-bg)',
                      border: 'var(--glass-border-white)',
                      padding: '0.25rem 0.75rem',
                      borderRadius: 'var(--radius-full)'
                    }}
                  >
                    ✓ {node.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </Modal>
    </footer>
  );
}
