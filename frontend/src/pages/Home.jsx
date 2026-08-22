import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Sparkles, 
  ArrowRight, 
  Zap, 
  Cpu, 
  ShieldCheck, 
  Globe2, 
  Layers, 
  Activity, 
  CheckCircle2, 
  Lock, 
  Code2,
  Compass,
  Sliders
} from 'lucide-react';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import StatCard from '../components/common/StatCard';
import FeatureCard from '../components/common/FeatureCard';
import Skeleton from '../components/common/Skeleton';
import './Home.css';

export default function Home({ onOpenConsultModal }) {
  const [activeTab, setActiveTab] = useState('react');
  const [spatialDepth, setSpatialDepth] = useState(38);
  const [spatialRotation, setSpatialRotation] = useState(-12);
  const [activeLayer, setActiveLayer] = useState('all');
  const navigate = useNavigate();

  const demoSnippets = {
    react: {
      title: 'React + Vite Spatial Architecture',
      desc: 'Hardware-accelerated 0-opacity glassmorphism with 1.5px solid crystalline borders, sub-50ms instant HMR, and bright oil paint 60-30-10 color balance.',
      code: `// Spatial 0-Opacity Glass Component System
export const SpatialPlane = ({ children, depth = 38 }) => {
  return (
    <div className="spatial-glass-plane" 
         style={{
           background: 'rgba(255, 255, 255, 0)',
           border: '1.5px solid #ffffff',
           backdropFilter: 'blur(22px) saturate(190%)',
           transform: \`translateZ(\${depth}px)\`
         }}>
      <div className="spatial-specular-gleam" />
      {children}
    </div>
  );
};`
    },
    ai: {
      title: 'Autonomous Multi-Agent AI Atelier',
      desc: 'Orchestrating multi-agent systems with real-time vector memory, automated code synthesis, and structured spatial telemetry.',
      code: `// Autonomous Spatial Agent Orchestrator
const spatialAgent = new AtelierAgent({
  role: 'SpatialArchitect',
  colorRule: 'BrightOil_60_30_10',
  glassOpacity: 0.0,
  borderWidth: '1.5px solid #ffffff',
  accent: 'CadmiumGold_LapisAzure'
});
await spatialAgent.synthesizeSpatialInterface();`
    },
    cloud: {
      title: 'Distributed Edge Mesh Network',
      desc: 'Globally replicated node clusters with instant failover, distributed edge caching, and zero cold starts.',
      code: `// Global Edge Mesh Configuration
export default {
  topology: 'spatial-edge-cluster',
  glassmorphism: { opacity: 0, border: '1.5px solid #ffffff' },
  colorBalance: { dominant: '60%', structural: '30%', accent: '10%' },
  pigmentAccents: ['#facc15', '#38bdf8', '#fb7185', '#34d399']
};`
    }
  };

  return (
    <div className="home-page">
      {/* 1. Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-content">
            <div className="hero-badge-wrap">
              <Badge variant="amber" dot={true}>
                Spatial UI Computing & Bright Oil Paint Palette 2026
              </Badge>
            </div>

            <h1 className="hero-title">
              Crafting Next-Gen <br />
              <span className="text-gradient">Spatial Computing & Atelier</span> Systems
            </h1>

            <p className="hero-subtitle">
              Pure 0-opacity crystalline glass interfaces with 1.5px solid white borders, 
              orchestrated by the 60-30-10 color balance rule and bright oil paint pigments.
            </p>

            <div className="hero-cta-group">
              <Button 
                variant="primary" 
                size="lg" 
                icon={Sparkles}
                onClick={() => navigate('/services')}
                id="hero-explore-btn"
              >
                Explore Spatial Atelier
              </Button>
              <Button 
                variant="glass" 
                size="lg" 
                icon={ArrowRight}
                iconPosition="right"
                onClick={() => navigate('/portfolio')}
                id="hero-portfolio-btn"
              >
                Inspect Selected Works
              </Button>
            </div>
          </div>

          {/* Interactive Live Architecture Terminal Box */}
          <div className="hero-interactive-frame">
            <div className="demo-glass-box">
              <div className="demo-top-bar">
                <div className="demo-window-dots">
                  <span className="window-dot dot-red" />
                  <span className="window-dot dot-yellow" />
                  <span className="window-dot dot-green" />
                </div>
                <div className="demo-tabs">
                  <button 
                    className={`demo-tab-btn ${activeTab === 'react' ? 'active' : ''}`}
                    onClick={() => setActiveTab('react')}
                  >
                    spatial.react.jsx
                  </button>
                  <button 
                    className={`demo-tab-btn ${activeTab === 'ai' ? 'active' : ''}`}
                    onClick={() => setActiveTab('ai')}
                  >
                    agent.engine.ts
                  </button>
                  <button 
                    className={`demo-tab-btn ${activeTab === 'cloud' ? 'active' : ''}`}
                    onClick={() => setActiveTab('cloud')}
                  >
                    edge.mesh.json
                  </button>
                </div>
                <Badge variant="amber" dot={true} style={{ fontSize: '0.72rem' }}>
                  Live Spatial Studio
                </Badge>
              </div>

              <div className="demo-content-body">
                <div>
                  <h3 style={{ fontSize: '1.4rem', color: 'var(--text-highlight)', marginBottom: '0.75rem' }}>
                    {demoSnippets[activeTab].title}
                  </h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: '1.6', marginBottom: '1.5rem' }}>
                    {demoSnippets[activeTab].desc}
                  </p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.88rem', color: 'var(--oil-gold-bright)' }}>
                      <CheckCircle2 size={16} color="#facc15" />
                      <span>Strict 0-opacity backdrop blur + 1.5px solid white border</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.88rem', color: 'var(--oil-gold-bright)' }}>
                      <CheckCircle2 size={16} color="#facc15" />
                      <span>Bright oil paint 60-30-10 color balance (Gold, Azure, Vermilion)</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.88rem', color: 'var(--oil-gold-bright)' }}>
                      <CheckCircle2 size={16} color="#facc15" />
                      <span>Hardware-accelerated 3D mouse parallax tilt physics</span>
                    </div>
                  </div>
                </div>

                <div className="code-preview-pane">
                  <pre>{demoSnippets[activeTab].code}</pre>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Interactive Spatial Depth Visualizer (Sandbox) */}
      <section className="section" style={{ paddingTop: '2rem' }}>
        <div className="container">
          <div className="section-header">
            <div className="section-tag">Interactive Spatial Sandbox</div>
            <h2 className="section-title">Experience True 3D Spatial Computing Depth</h2>
            <p className="section-desc">
              Inspect how 0-opacity glass planes float across depth axes with 1.5px solid white borders and bright impasto oil glazes.
            </p>
          </div>

          <div className="spatial-sandbox-container">
            {/* Controls Bar */}
            <div className="spatial-controls-bar">
              <div className="control-item">
                <Sliders size={15} color="#facc15" />
                <span>Z-Axis Depth: {spatialDepth}px</span>
                <input 
                  type="range" 
                  min="10" 
                  max="80" 
                  value={spatialDepth} 
                  onChange={(e) => setSpatialDepth(parseInt(e.target.value))}
                  className="cyber-range" 
                />
              </div>

              <div className="control-item">
                <Compass size={15} color="#facc15" />
                <span>Perspective Angle: {spatialRotation}°</span>
                <input 
                  type="range" 
                  min="-35" 
                  max="35" 
                  value={spatialRotation} 
                  onChange={(e) => setSpatialRotation(parseInt(e.target.value))}
                  className="cyber-range" 
                />
              </div>

              <div className="layer-filter-buttons">
                {['all', 'ui', 'telemetry', 'core', 'skeleton'].map((l) => (
                  <button 
                    key={l}
                    className={`layer-btn ${activeLayer === l ? 'active' : ''}`}
                    onClick={() => setActiveLayer(l)}
                  >
                    {l === 'skeleton' ? '✨ SKELETON' : l.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            {/* 3D Spatial Stage */}
            <div 
              className="spatial-stage-viewport"
              style={{
                transform: `perspective(1200px) rotateX(12deg) rotateY(${spatialRotation}deg)`
              }}
            >
              {activeLayer === 'skeleton' ? (
                /* Interactive 3D Skeleton Shimmer Preview Stage */
                <div 
                  className="spatial-plane-layer layer-glass-structure"
                  style={{
                    transform: `translateZ(${spatialDepth}px)`,
                    opacity: 1,
                    maxWidth: '560px'
                  }}
                >
                  <div className="layer-tag">✨ SPATIAL SKELETON SHIMMER (0-OPACITY + 1.5PX BORDER)</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Skeleton variant="box" width="46px" height="46px" borderRadius="var(--radius-md)" />
                      <Skeleton variant="badge" width="80px" height="24px" />
                    </div>
                    <Skeleton variant="title" width="70%" height="22px" />
                    <Skeleton variant="text" width="100%" height="12px" />
                    <Skeleton variant="text" width="85%" height="12px" />
                    <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
                      <Skeleton variant="button" width="120px" height="32px" borderRadius="var(--radius-full)" />
                      <Skeleton variant="badge" width="70px" height="32px" borderRadius="var(--radius-full)" />
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  {/* Layer 1: 60% Dominant Space Canvas Grid */}
                  <div 
                    className="spatial-plane-layer layer-canvas"
                    style={{
                      transform: `translateZ(0px)`,
                      opacity: activeLayer === 'all' || activeLayer === 'core' ? 1 : 0.25
                    }}
                  >
                    <div className="layer-tag">60% DOMINANT CANVAS BASE (Z: 0px)</div>
                    <div className="canvas-grid-pattern" />
                  </div>

                  {/* Layer 2: 30% Structural 0-Opacity Glass Panel */}
                  <div 
                    className="spatial-plane-layer layer-glass-structure"
                    style={{
                      transform: `translateZ(${spatialDepth}px)`,
                      opacity: activeLayer === 'all' || activeLayer === 'ui' ? 1 : 0.25
                    }}
                  >
                    <div className="layer-tag">30% STRUCTURAL 0-OPACITY GLASS (Z: +{spatialDepth}px)</div>
                    <div className="layer-glass-card">
                      <div className="card-mock-header">
                        <span className="window-dot dot-green" />
                        <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#ffffff' }}>Spatial Computing Window</span>
                        <span style={{ fontSize: '0.75rem', color: '#facc15', fontFamily: 'monospace' }}>border: 1.5px solid #fff</span>
                      </div>
                      <div className="card-mock-body">
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                          Crystal transparent backdrop with zero opacity base. Lighting passes naturally through the structural glass plane.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Layer 3: 10% Luminous Spatial Floating HUD */}
                  <div 
                    className="spatial-plane-layer layer-accent-telemetry"
                    style={{
                      transform: `translateZ(${spatialDepth * 2}px)`,
                      opacity: activeLayer === 'all' || activeLayer === 'telemetry' ? 1 : 0.25
                    }}
                  >
                    <div className="layer-tag">10% LUMINOUS SPATIAL HUD (Z: +{spatialDepth * 2}px)</div>
                    <div className="hud-floating-pills">
                      <div className="hud-pill cyan">
                        <Zap size={14} />
                        <span>85ms Ultra-Low Latency</span>
                      </div>
                      <div className="hud-pill indigo">
                        <Cpu size={14} />
                        <span>Neural Vector Core</span>
                      </div>
                      <div className="hud-pill pink">
                        <ShieldCheck size={14} />
                        <span>Zero-Trust Shield</span>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Key Metrics Stats Section */}
      <section className="section">
        <div className="container">
          <div className="stats-grid">
            <StatCard 
              value="99.99%" 
              label="System Availability & SLA" 
              trend="+0.04%" 
              trendPositive={true}
              icon={Activity}
              color="amber"
            />
            <StatCard 
              value="< 85ms" 
              label="Global Edge API Latency" 
              trend="-42ms" 
              trendPositive={true}
              icon={Zap}
              color="cyan"
            />
            <StatCard 
              value="12.4x" 
              label="Development Velocity" 
              trend="+380%" 
              trendPositive={true}
              icon={Cpu}
              color="pink"
            />
            <StatCard 
              value="100%" 
              label="Zero-Trust Transparency" 
              trend="Audited" 
              trendPositive={true}
              icon={ShieldCheck}
              color="emerald"
            />
          </div>
        </div>
      </section>

      {/* 4. Core Features Section */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div className="section-tag">Core Capabilities</div>
            <h2 className="section-title">Built from the Ground Up for Modern Spatial Demands</h2>
            <p className="section-desc">
              Every component and architectural layer is crafted for maximum speed, transparent beauty, and modular scalability.
            </p>
          </div>

          <div className="features-grid">
            <FeatureCard 
              title="Vite Module Bundler"
              description="Native ESM-based instant dev server with optimized rollup production builds and lightning hot reloading."
              icon={Zap}
              color="amber"
              onAction={() => navigate('/services')}
            />
            <FeatureCard 
              title="0-Opacity Glassmorphism"
              description="Complete transparent UI elements layered seamlessly over dynamic ambient glow pigments with 1.5px solid white borders."
              icon={Layers}
              color="cyan"
              onAction={() => navigate('/about')}
            />
            <FeatureCard 
              title="Autonomous AI Integration"
              description="Custom intelligent agent orchestrations, automated pipelines, and generative conversational interfaces."
              icon={Cpu}
              color="pink"
              onAction={() => navigate('/services')}
            />
            <FeatureCard 
              title="End-to-End Security"
              description="Isolated sandboxes, zero-trust token validation, role-based access control, and encrypted communication channels."
              icon={Lock}
              color="purple"
              onAction={() => navigate('/about')}
            />
            <FeatureCard 
              title="Full-Stack Node/Express API"
              description="Clean modular REST backend architecture with route controllers, CORS protection, and instant extensibility."
              icon={Code2}
              color="cyan"
              onAction={() => navigate('/services')}
            />
            <FeatureCard 
              title="Global Edge Deployment"
              description="High-availability content delivery and serverless edge functions providing ultra-low worldwide latency."
              icon={Globe2}
              color="indigo"
              onAction={() => navigate('/portfolio')}
            />
          </div>
        </div>
      </section>

      {/* 5. Call To Action Glass Ribbon */}
      <section className="section">
        <div className="container">
          <div className="cta-banner-card">
            <Badge variant="amber" dot={true} style={{ marginBottom: '1.25rem' }}>
              Launch With Us
            </Badge>
            <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)', color: 'var(--text-highlight)', marginBottom: '1rem' }}>
              Ready to Transform Your Digital Infrastructure?
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto 2.5rem auto' }}>
              Schedule a consultation with our lead spatial systems architects and deploy in days.
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Button 
                variant="primary" 
                size="lg" 
                icon={Sparkles}
                onClick={onOpenConsultModal}
                id="cta-consult-btn"
              >
                Schedule Architecture Review
              </Button>
              <Button 
                variant="glass" 
                size="lg" 
                onClick={() => navigate('/contact')}
                id="cta-contact-btn"
              >
                Contact Sales Team
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
