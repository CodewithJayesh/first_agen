import React, { useState } from 'react';
import { 
  ExternalLink, 
  Sparkles, 
  TrendingUp, 
  CheckCircle2
} from 'lucide-react';
import Badge from '../components/common/Badge';
import GlassCard from '../components/common/GlassCard';
import Button from '../components/common/Button';
import Modal from '../components/common/Modal';
import { PortfolioCardSkeleton } from '../components/common/Skeleton';
import './Portfolio.css';

export default function Portfolio({ onOpenConsultModal }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [activeProject, setActiveProject] = useState(null);
  const [isFiltering, setIsFiltering] = useState(false);

  const categories = [
    { id: 'all', label: 'All Works' },
    { id: 'web', label: 'Spatial Web' },
    { id: 'ai', label: 'Autonomous AI' },
    { id: 'cloud', label: 'Edge Mesh Cloud' }
  ];

  const projects = [
    {
      id: 1,
      title: 'Nebula Cloud Telemetry',
      category: 'cloud',
      categoryLabel: 'Edge Mesh Cloud',
      icon: '🌌',
      color: 'cyan',
      desc: 'Distributed real-time cluster monitoring platform streaming metrics from 50,000+ nodes with sub-50ms glass charts.',
      metric: '99.999% SLA • <30ms Latency',
      tech: ['React', 'Vite', 'Node.js', 'WebSockets', 'Chart.js'],
      details: {
        client: 'Global Telemetry Corp',
        timeline: '3 Months',
        challenge: 'Visualizing live streaming telemetry across multi-region server clusters without frame drops.',
        solution: 'Built with Vite, React virtualized lists, and custom Canvas/WebGL GPU-accelerated rendering.',
        results: ['10x faster chart rendering', 'Reduced server load by 40%', 'Eliminated memory leakage in 24/7 displays']
      }
    },
    {
      id: 2,
      title: 'Aura AI Multi-Agent Atelier',
      category: 'ai',
      categoryLabel: 'Autonomous AI',
      icon: '🧠',
      color: 'pink',
      desc: 'Collaborative development environment where human engineers pair-program alongside specialized autonomous AI agents.',
      metric: '4.8x Dev Velocity Boost',
      tech: ['React 18', 'Vite', 'Python Engine', 'Vector Memory', 'FastAPI'],
      details: {
        client: 'Synapse AI Labs',
        timeline: '4 Months',
        challenge: 'Orchestrating concurrent tool-calling loops with real-time feedback and glass visual state inspection.',
        solution: 'Implemented structured WebSocket streams with custom glassmorphism modal inspectors.',
        results: ['Over 100,000 tasks automated', 'Sub-120ms agent reply latency', 'Zero-context hallucination reduction']
      }
    },
    {
      id: 3,
      title: 'Luminary Quantum FinTech Core',
      category: 'web',
      categoryLabel: 'Spatial Web',
      icon: '⚡',
      color: 'amber',
      desc: 'Institutional cryptocurrency and high-frequency asset trading terminal with zero-latency order routing and transparent risk analysis.',
      metric: '$250M+ Daily Volume',
      tech: ['React', 'Vite', 'Express', 'Redis', 'Tailored CSS'],
      details: {
        client: 'Luminary Capital',
        timeline: '5 Months',
        challenge: 'Creating a high-frequency financial interface with instantaneous trade book updates.',
        solution: 'Engineered lightweight transparent React state hooks and optimized binary serialization.',
        results: ['Zero dropped frames under peak market load', 'Executed 2.4M transactions daily', 'Client NPS score rose to 94']
      }
    },
    {
      id: 4,
      title: 'VoxelSpatial 3D Model Explorer',
      category: 'web',
      categoryLabel: 'Spatial Web',
      icon: '🕶️',
      color: 'amber',
      desc: 'Spatial visualizer rendering millions of polygonal point clouds directly inside browser viewports with zero plugins.',
      metric: '60 FPS Ultra-Smooth',
      tech: ['React', 'Three.js', 'WebGPU', 'Vite', 'Node.js'],
      details: {
        client: 'Hyperion Urban Dynamics',
        timeline: '2.5 Months',
        challenge: 'Overlaying responsive HUD glass controls over complex 3D digital model environments.',
        solution: 'Engineered backdrop blur shaders with hardware acceleration.',
        results: ['Maintained consistent 60 FPS on mobile devices', 'Increased buyer engagement time by 320%']
      }
    },
    {
      id: 5,
      title: 'Pulse Sentinel Cloud Radar',
      category: 'cloud',
      categoryLabel: 'Edge Mesh Cloud',
      icon: '🛡️',
      color: 'cyan',
      desc: 'Zero-trust intrusion detection and automated threat remediation suite for modern hybrid cloud architectures.',
      metric: 'Zero Breaches • Real-Time',
      tech: ['Node.js', 'Express', 'React', 'eBPF', 'Docker'],
      details: {
        client: 'Aegis Defense Systems',
        timeline: '3 Months',
        challenge: 'Real-time packet inspection and automated firewall rule deployment under peak load.',
        solution: 'Built reactive NodeJS microservice cluster backed by zero-overhead transparent dashboards.',
        results: ['Detected 1,200+ threats autonomously', 'Reduced incident response time from hours to seconds']
      }
    },
    {
      id: 6,
      title: 'OmniCommerce Global Edge',
      category: 'web',
      categoryLabel: 'Spatial Web',
      icon: '💎',
      color: 'pink',
      desc: 'Headless global luxury e-commerce engine with sub-second page transitions, dynamic currency conversion, and AI recommendations.',
      metric: '+48% Conversion Lift',
      tech: ['React', 'Vite', 'GraphQL', 'Stripe', 'Node.js'],
      details: {
        client: 'Veloce Luxury Group',
        timeline: '3.5 Months',
        challenge: 'Delivering ultra-luxurious visual aesthetic without sacrificing sub-second page loads.',
        solution: 'Built custom 0-opacity glass components and pre-rendered static assets with Vite.',
        results: ['Conversion rate surged by 48%', 'Average session duration doubled to 6.2 minutes']
      }
    }
  ];

  const handleFilterChange = (catId) => {
    if (catId === activeCategory) return;
    setIsFiltering(true);
    setActiveCategory(catId);
    setTimeout(() => {
      setIsFiltering(false);
    }, 450);
  };

  const filteredProjects = activeCategory === 'all' 
    ? projects 
    : projects.filter(p => p.category === activeCategory);

  return (
    <div className="portfolio-page">
      {/* Hero */}
      <section className="portfolio-hero">
        <div className="container">
          <Badge variant="amber" dot={true} style={{ marginBottom: '1.25rem' }}>
            Proven Atelier Track Record
          </Badge>
          <h1 className="section-title">
            Featured Engineering & <br />
            <span className="text-gradient">Spatial Atelier Case Studies</span>
          </h1>
          <p className="section-desc" style={{ maxWidth: '720px', margin: '0 auto' }}>
            Explore a curated selection of full-stack spatial web applications, autonomous AI agent systems, 
            and 0-opacity crystalline glass architectures we have delivered.
          </p>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="portfolio-filters">
            {categories.map((cat) => (
              <button
                key={cat.id}
                className={`filter-pill-btn ${activeCategory === cat.id ? 'active' : ''}`}
                onClick={() => handleFilterChange(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Grid or Skeletons */}
          {isFiltering ? (
            <div className="portfolio-grid">
              <PortfolioCardSkeleton />
              <PortfolioCardSkeleton />
              <PortfolioCardSkeleton />
            </div>
          ) : (
            <div className="portfolio-grid">
              {filteredProjects.map((p) => (
                <GlassCard key={p.id} color={p.color} hover={true} className="project-card">
                  <div className="project-preview-box">
                    <span className="project-graphic-icon">{p.icon}</span>
                  </div>

                  <div className="project-body">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                      <Badge variant={p.color} dot={false}>{p.categoryLabel}</Badge>
                      <span className="project-metric-pill" style={{ margin: 0 }}>
                        <TrendingUp size={13} />
                        {p.metric}
                      </span>
                    </div>

                    <h3 style={{ fontSize: '1.35rem', color: '#ffffff', marginBottom: '0.6rem' }}>{p.title}</h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', lineHeight: '1.6', marginBottom: '1.25rem', flexGrow: 1 }}>
                      {p.desc}
                    </p>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.5rem' }}>
                      {p.tech.map((t, idx) => (
                        <span key={idx} style={{ 
                          fontSize: '0.75rem', 
                          padding: '0.2rem 0.65rem', 
                          background: 'var(--glass-0-bg)', 
                          border: 'var(--glass-border-white)',
                          borderRadius: 'var(--radius-full)',
                          color: 'var(--text-highlight)'
                        }}>
                          {t}
                        </span>
                      ))}
                    </div>

                    <Button 
                      variant="glass" 
                      size="sm" 
                      icon={ExternalLink} 
                      iconPosition="right"
                      onClick={() => setActiveProject(p)}
                    >
                      Inspect Architecture
                    </Button>
                  </div>
                </GlassCard>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Project Deep Dive Modal */}
      {activeProject && (
        <Modal
          isOpen={!!activeProject}
          onClose={() => setActiveProject(null)}
          title={`${activeProject.icon} ${activeProject.title}`}
          maxWidth="680px"
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <Badge variant={activeProject.color} dot={true}>{activeProject.categoryLabel}</Badge>
              <Badge variant="emerald" dot={false}>{activeProject.metric}</Badge>
            </div>

            <div>
              <h4 style={{ color: '#ffffff', fontSize: '1.05rem', marginBottom: '0.4rem' }}>The Challenge</h4>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', lineHeight: '1.6' }}>
                {activeProject.details.challenge}
              </p>
            </div>

            <div>
              <h4 style={{ color: '#ffffff', fontSize: '1.05rem', marginBottom: '0.4rem' }}>Engineered Solution</h4>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', lineHeight: '1.6' }}>
                {activeProject.details.solution}
              </p>
            </div>

            <div>
              <h4 style={{ color: '#ffffff', fontSize: '1.05rem', marginBottom: '0.6rem' }}>Impact & Quantified Results</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {activeProject.details.results.map((res, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', color: 'var(--text-highlight)' }}>
                    <CheckCircle2 size={16} color="#34d399" />
                    <span>{res}</span>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ paddingTop: '1.25rem', borderTop: 'var(--glass-border-white)', display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
              <Button variant="glass" size="sm" onClick={() => setActiveProject(null)}>
                Close
              </Button>
              <Button variant="primary" size="sm" icon={Sparkles} onClick={() => {
                setActiveProject(null);
                onOpenConsultModal();
              }}>
                Build Similar Solution
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
