import React, { useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { 
  Compass, 
  Menu, 
  X, 
  Sparkles, 
  Home, 
  Users, 
  Layers, 
  Briefcase, 
  Mail,
  ChevronRight
} from 'lucide-react';
import Button from './Button';
import ThemeToggle from './ThemeToggle';
import './Header.css';

export default function Header({ 
  onOpenConsultModal,
  theme,
  onToggleTheme
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Home', icon: Home },
    { path: '/about', label: 'About Us', icon: Users },
    { path: '/services', label: 'Services', icon: Layers },
    { path: '/portfolio', label: 'Portfolio', icon: Briefcase },
    { path: '/contact', label: 'Contact', icon: Mail }
  ];

  return (
    <header className="header-wrapper">
      <nav className="header-nav" aria-label="Main Navigation">
        {/* Brand Identity */}
        <Link to="/" className="brand-logo" onClick={() => setMobileMenuOpen(false)}>
          <div className="brand-icon-box">
            <Compass size={20} />
          </div>
          <div className="brand-name">
            AURA <span>//</span> ATELIER
          </div>
        </Link>

        {/* Desktop Menubar Links */}
        <ul className="nav-menu">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  id={`nav-link-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                  className={`nav-item-btn ${isActive ? 'active' : ''}`}
                >
                  <Icon size={15} />
                  <span>{item.label}</span>
                </NavLink>
              </li>
            );
          })}
        </ul>

        {/* Right Header Actions */}
        <div className="header-actions">
          {/* Dark / Light Mode Toggle */}
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />

          <Button 
            variant="primary" 
            size="sm" 
            icon={Sparkles}
            className="btn-desktop"
            onClick={onOpenConsultModal}
            id="header-cta-btn"
          >
            Spatial Atelier
          </Button>

          <button 
            className="mobile-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
            id="mobile-nav-toggle"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="mobile-drawer" role="menu">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={`mobile-nav-btn ${isActive ? 'active' : ''}`}
                onClick={() => setMobileMenuOpen(false)}
                role="menuitem"
                style={{ textDecoration: 'none' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <Icon size={18} />
                  <span>{item.label}</span>
                </div>
                <ChevronRight size={16} opacity={0.6} />
              </NavLink>
            );
          })}
          <div style={{ marginTop: '0.5rem', display: 'flex', gap: '0.75rem' }}>
            <Button 
              variant="primary" 
              size="md" 
              icon={Sparkles} 
              style={{ flexGrow: 1 }}
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenConsultModal();
              }}
            >
              Spatial Atelier
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
