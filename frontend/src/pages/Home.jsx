import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Sparkles, 
  ArrowRight, 
  Terminal, 
  Zap, 
  Cpu, 
  ShieldCheck, 
  Globe2, 
  Layers, 
  Activity, 
  CheckCircle2, 
  Lock, 
  Code2 
} from 'lucide-react';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import GlassCard from '../components/common/GlassCard';
import StatCard from '../components/common/StatCard';
import FeatureCard from '../components/common/FeatureCard';
import './Home.css';

export default function Home({ onOpenConsultModal }) {
  const [activeTab, setActiveTab] = useState('react');
  const navigate = useNavigate();

  const demoSnippets = {
    react: {
      title: 'React + Vite Glassmorphic Architecture',
      desc: 'Blazing fast instant HMR with zero-bundle bloat, native ES modules, and GPU-accelerated backdrop blur shaders.',
      code: `// Nexus Ultra-Transparent Glass Component
export const AuraGlassCard = ({ children }) => {
  return (
    <div className="glass-panel" 
         style={{ backdropFilter: 'blur(20px)', opacity: 1 }}>
      <div className="aurora-ambient-glow" />
      {children}
    </div>
  );
};`
    },
    ai: {
      title: 'Autonomous Intelligent Agents',
      desc: 'Orchestrating multi-agent systems with real-time vector memory, automated code synthesis, and structured reasoning.',
      code: `// Multi-Agent Execution Pipeline
const agentCoordinator = new NexusAgent({
  role: 'Architect',
  memory: 'SemanticVectorStore',
  transparency: 1.0,
  latency: '<120ms'
});
await agentCoordinator.orchestrateWorkflow();`
    },
    cloud: {
      title: 'Edge Microservice Cloud',
      desc: 'Globally replicated node clusters with instant failover, distributed edge caching, and zero cold starts.',
      code: `// Global Edge Mesh Network
export default {
  region: 'global-edge-mesh',
  compression: 'brotli',
  encryption: 'AES-256-GCM',
  status: 'operational_100%'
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
              <Badge variant="cyan" dot={true}>
                Next-Generation Digital Infrastructure 2026
              </Badge>
            </div>

            <h1 className="hero-title">
              Engineering the Future of <br />
              <span className="text-gradient">Transparent Web & AI</span> Systems
            </h1>

            <p className="hero-subtitle">
              Ultra-fast React + Vite micro-frontends with pure transparent glass aesthetics, 
              zero-latency cloud backends, and intelligent autonomous workflows.
            </p>

            <div className="hero-cta-group">
              <Button 
                variant="primary" 
                size="lg" 
                icon={Sparkles}
                onClick={() => navigate('/services')}
                id="hero-explore-btn"
              >
                Explore Solutions
              </Button>
              <Button 
                variant="glass" 
                size="lg" 
                icon={ArrowRight}
                iconPosition="right"
                onClick={() => navigate('/portfolio')}
                id="hero-portfolio-btn"
              >
                View Live Projects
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
                    vite.react.jsx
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
                    edge.cluster.json
                  </button>
                </div>
                <Badge variant="emerald" dot={true} style={{ fontSize: '0.72rem' }}>
                  Live Core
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
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.88rem', color: 'var(--accent-indigo)' }}>
                      <CheckCircle2 size={16} color="#34d399" />
                      <span>Zero-bundle overhead & sub-50ms HMR update</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.88rem', color: 'var(--accent-indigo)' }}>
                      <CheckCircle2 size={16} color="#34d399" />
                      <span>Hardware-accelerated CSS glassmorphism</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.88rem', color: 'var(--accent-indigo)' }}>
                      <CheckCircle2 size={16} color="#34d399" />
                      <span>Production-ready scalable modular architecture</span>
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

      {/* 2. Key Metrics Stats Section */}
      <section className="section">
        <div className="container">
          <div className="stats-grid">
            <StatCard 
              value="99.99%" 
              label="System Availability & SLA" 
              trend="+0.04%" 
              trendPositive={true}
              icon={Activity}
              color="cyan"
            />
            <StatCard 
              value="< 85ms" 
              label="Global Edge API Latency" 
              trend="-42ms" 
              trendPositive={true}
              icon={Zap}
              color="indigo"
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
              color="cyan"
            />
          </div>
        </div>
      </section>

      {/* 3. Core Features Section */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div className="section-tag">Core Capabilities</div>
            <h2 className="section-title">Built from the Ground Up for Modern Web Demands</h2>
            <p className="section-desc">
              Every component and architectural layer is crafted for maximum speed, transparent beauty, and modular scalability.
            </p>
          </div>

          <div className="features-grid">
            <FeatureCard 
              title="Vite Module Bundler"
              description="Native ESM-based instant dev server with optimized rollup production builds and lightning hot reloading."
              icon={Zap}
              color="cyan"
              onAction={() => navigate('/services')}
            />
            <FeatureCard 
              title="0-Opacity Glassmorphism"
              description="Complete transparent UI elements layered seamlessly over dynamic ambient glow orbs with backdrop filters."
              icon={Layers}
              color="indigo"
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

      {/* 4. Call To Action Glass Ribbon */}
      <section className="section">
        <div className="container">
          <div className="cta-banner-card">
            <Badge variant="indigo" dot={true} style={{ marginBottom: '1.25rem' }}>
              Launch With Us
            </Badge>
            <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)', color: 'var(--text-highlight)', marginBottom: '1rem' }}>
              Ready to Transform Your Digital Infrastructure?
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto 2.5rem auto' }}>
              Deploy modern transparent web applications and intelligent systems engineered to outshine industry standards.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
              <Button 
                variant="primary" 
                size="lg" 
                icon={Sparkles}
                onClick={onOpenConsultModal}
              >
                Schedule Architecture Review
              </Button>
              <Button 
                variant="glass" 
                size="lg" 
                icon={ArrowRight}
                iconPosition="right"
                onClick={() => navigate('/contact')}
              >
                Contact Engineers
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
