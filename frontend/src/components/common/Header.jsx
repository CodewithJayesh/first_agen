import React, { useState } from 'react';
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
  activePage, 
  onNavigate, 
  onOpenConsultModal,
  theme,
  onToggleTheme
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'about', label: 'About Us', icon: Users },
    { id: 'services', label: 'Services', icon: Layers },
    { id: 'portfolio', label: 'Portfolio', icon: Briefcase },
    { id: 'contact', label: 'Contact', icon: Mail }
  ];

  const handleNavClick = (pageId) => {
    onNavigate(pageId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="header-wrapper">
      <nav className="header-nav" aria-label="Main Navigation">
        {/* Brand Identity */}
        <div className="brand-logo" onClick={() => handleNavClick('home')}>
          <div className="brand-icon-box">
            <Compass size={20} />
          </div>
          <div className="brand-name">
            AURA <span>//</span> NEXUS
          </div>
        </div>

        {/* Desktop Menubar Links */}
        <ul className="nav-menu">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;
            return (
              <li key={item.id}>
                <button
                  id={`nav-link-${item.id}`}
                  className={`nav-item-btn ${isActive ? 'active' : ''}`}
                  onClick={() => handleNavClick(item.id)}
                >
                  <Icon size={15} />
                  <span>{item.label}</span>
                </button>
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
            Launch Nexus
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
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                className={`mobile-nav-btn ${isActive ? 'active' : ''}`}
                onClick={() => handleNavClick(item.id)}
                role="menuitem"
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <Icon size={18} />
                  <span>{item.label}</span>
                </div>
                <ChevronRight size={16} opacity={0.6} />
              </button>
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
              Launch Nexus
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
