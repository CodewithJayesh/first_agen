import React, { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/common/Header';
import Footer from './components/common/Footer';
import BackgroundOrbs from './components/common/BackgroundOrbs';
import ScrollToTop from './components/common/ScrollToTop';
import Modal from './components/common/Modal';
import Button from './components/common/Button';
import GestureController from './components/gesture/GestureController';
import Home from './pages/Home';
import AboutUs from './pages/AboutUs';
import Services from './pages/Services';
import Portfolio from './pages/Portfolio';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';
import { Sparkles, CheckCircle2 } from 'lucide-react';
import './App.css';

export default function App() {
  const location = useLocation();

  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('aura_theme');
    if (savedTheme === 'light' || savedTheme === 'dark') {
      return savedTheme;
    }
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches 
      ? 'light' 
      : 'dark';
  });

  const [isConsultModalOpen, setIsConsultModalOpen] = useState(false);
  const [consultSubmitted, setConsultSubmitted] = useState(false);
  const [consultForm, setConsultForm] = useState({
    name: '',
    email: '',
    serviceInterest: 'Spatial React Architecture',
    notes: ''
  });

  // Apply theme to document root and persist
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('aura_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'dark' ? 'light' : 'dark'));
  };

  const handleConsultSubmit = (e) => {
    e.preventDefault();
    setConsultSubmitted(true);
    setTimeout(() => {
      setConsultSubmitted(false);
      setIsConsultModalOpen(false);
      setConsultForm({
        name: '',
        email: '',
        serviceInterest: 'Spatial React Architecture',
        notes: ''
      });
    }, 2500);
  };

  return (
    <div className="app-layout">
      {/* Dynamic Ambient Aurora Canvas & Orbs */}
      <BackgroundOrbs />

      {/* Spatial Vision HUD Optical Reticle & Controls */}
      <GestureController />

      {/* Auto Scroll To Top on Route Transition */}
      <ScrollToTop />

      {/* Responsive Floating Menubar & Header */}
      <Header 
        onOpenConsultModal={() => setIsConsultModalOpen(true)} 
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      {/* Main Routed Page Content with Keyed Route Fade */}
      <main className="main-content page-fade-in" key={location.pathname}>
        <Routes>
          <Route path="/" element={<Home onOpenConsultModal={() => setIsConsultModalOpen(true)} />} />
          <Route path="/about" element={<AboutUs onOpenConsultModal={() => setIsConsultModalOpen(true)} />} />
          <Route path="/services" element={<Services onOpenConsultModal={() => setIsConsultModalOpen(true)} />} />
          <Route path="/portfolio" element={<Portfolio onOpenConsultModal={() => setIsConsultModalOpen(true)} />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      {/* Frosted Multi-Column Footer */}
      <Footer />

      {/* Global Quick Atelier Consultation Modal */}
      <Modal
        isOpen={isConsultModalOpen}
        onClose={() => setIsConsultModalOpen(false)}
        title="✨ Initialize Spatial Atelier Architecture"
      >
        {consultSubmitted ? (
          <div style={{ textAlign: 'center', padding: '2rem 1rem' }}>
            <div style={{ 
              width: '60px', 
              height: '60px', 
              borderRadius: '50%', 
              background: 'rgba(16, 185, 129, 0.15)', 
              border: '1px solid rgba(16, 185, 129, 0.4)',
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              margin: '0 auto 1.25rem auto'
            }}>
              <CheckCircle2 size={32} color="#34d399" />
            </div>
            <h3 style={{ color: 'var(--text-highlight)', fontSize: '1.4rem', marginBottom: '0.5rem' }}>
              Project Session Initialized!
            </h3>
            <p style={{ color: 'var(--text-muted)' }}>
              Thank you, {consultForm.name || 'Friend'}. Our senior architecture team will contact you via {consultForm.email || 'your email'} within 24 hours.
            </p>
          </div>
        ) : (
          <form onSubmit={handleConsultSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', lineHeight: '1.5' }}>
              Initialize your project pipeline. Share your details and our technical leads will tailor an implementation architecture for you.
            </p>

            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-main)', marginBottom: '0.4rem', fontWeight: 600 }}>
                Full Name
              </label>
              <input 
                type="text" 
                required 
                placeholder="Alex Morgan" 
                className="form-input"
                value={consultForm.name}
                onChange={(e) => setConsultForm({ ...consultForm, name: e.target.value })}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-main)', marginBottom: '0.4rem', fontWeight: 600 }}>
                Corporate / Work Email
              </label>
              <input 
                type="email" 
                required 
                placeholder="alex@company.com" 
                className="form-input"
                value={consultForm.email}
                onChange={(e) => setConsultForm({ ...consultForm, email: e.target.value })}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-main)', marginBottom: '0.4rem', fontWeight: 600 }}>
                Focus Area
              </label>
              <select 
                className="form-select"
                value={consultForm.serviceInterest}
                onChange={(e) => setConsultForm({ ...consultForm, serviceInterest: e.target.value })}
              >
                <option value="Full-Stack React Engineering">Full-Stack React & Vite Engineering</option>
                <option value="Autonomous AI Multi-Agents">Autonomous AI Multi-Agent Systems</option>
                <option value="Node/Express Cloud APIs">Node.js / Express Microservice APIs</option>
                <option value="Glassmorphic Design Systems">Custom 0-Opacity Glass Design System</option>
              </select>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-main)', marginBottom: '0.4rem', fontWeight: 600 }}>
                Project Objectives / Notes
              </label>
              <textarea 
                rows={3} 
                placeholder="Briefly describe what you're building..."
                className="form-textarea"
                value={consultForm.notes}
                onChange={(e) => setConsultForm({ ...consultForm, notes: e.target.value })}
              />
            </div>

            <Button 
              type="submit" 
              variant="primary" 
              size="lg" 
              icon={Sparkles} 
              style={{ width: '100%', marginTop: '0.5rem' }}
            >
              Confirm Project Initialization
            </Button>
          </form>
        )}
      </Modal>
    </div>
  );
}
