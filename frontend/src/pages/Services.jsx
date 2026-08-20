import React, { useState } from 'react';
import { 
  Code2, 
  Cloud, 
  Sparkles, 
  Layers, 
  Check, 
  ArrowRight,
  Shield,
  Smartphone,
  Cpu,
  Send
} from 'lucide-react';
import Badge from '../components/common/Badge';
import GlassCard from '../components/common/GlassCard';
import Button from '../components/common/Button';
import Modal from '../components/common/Modal';
import './Services.css';

export default function Services({ onNavigate, onOpenConsultModal }) {
  const [selectedService, setSelectedService] = useState(null);
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [quoteSubmitted, setQuoteSubmitted] = useState(false);

  const services = [
    {
      id: 'web',
      title: 'Full-Stack React & Vite Engineering',
      desc: 'Next-generation web applications built with lightning-fast Vite bundler, modular React components, and responsive zero-latency state machines.',
      icon: Code2,
      color: 'cyan',
      features: [
        'Instant HMR & Optimized Production Bundles',
        'State-of-the-art Glassmorphic Design Systems',
        'TypeScript/ESNext Modular Architecture',
        'WCAG 2.1 AA Accessibility & Lighthouse 100 Scores'
      ],
      tags: ['React 18/19', 'Vite', 'Vanilla CSS', 'WebSockets', 'PWA']
    },
    {
      id: 'ai',
      title: 'Autonomous Multi-Agent AI Ecosystems',
      desc: 'Custom-tailored generative AI agents and reasoning loops that automate complex enterprise operations, data synthesis, and workflows.',
      icon: Sparkles,
      color: 'pink',
      features: [
        'Autonomous Agent Orchestration & Tool Calling',
        'Retrieval-Augmented Generation (RAG) & Vector DBs',
        'Sub-100ms Inference Streaming Pipelines',
        'Self-Healing Execution Sandboxes'
      ],
      tags: ['Python/Node.js', 'LLM Agents', 'Vector Memory', 'Tool Use']
    },
    {
      id: 'cloud',
      title: 'Cloud Micro-Architectures & REST APIs',
      desc: 'Resilient Node.js and Express backend architectures engineered for high-throughput concurrency, automatic load balancing, and edge caching.',
      icon: Cloud,
      color: 'indigo',
      features: [
        'Secure Express & Fastify Microservice Layers',
        'Zero-Trust JWT/OAuth Authentication Engines',
        'Distributed Redis Caching & Queue Processing',
        'Dockerized Containerization & Kubernetes Ready'
      ],
      tags: ['Node.js', 'Express', 'Redis', 'Docker', 'PostgreSQL']
    },
    {
      id: 'design',
      title: 'Futuristic UI/UX & Glass Design Systems',
      desc: 'Curated 0-opacity transparent visual ergonomics that make products instantly iconic, intuitive, and engaging on any device screen.',
      icon: Layers,
      color: 'purple',
      features: [
        'Tailored CSS Design Tokens & Kinetic Animations',
        'Multi-Theme Dark/Glass Dynamic Mesh Canvases',
        'Interactive Prototyping & Design Systems',
        'Micro-Interactions and Sound-FX ready feedback'
      ],
      tags: ['Glassmorphism', 'Design Tokens', 'Figma', 'UI Physics']
    }
  ];

  const pricingTiers = [
    {
      name: 'Starter Nexus',
      price: '$2,499',
      period: '/project',
      desc: 'Ideal for modern startups launching a high-impact MVP or product prototype.',
      features: [
        'React + Vite Frontend Scaffolding',
        'Complete Glassmorphism Component Suite',
        'Express REST Backend Integration',
        'Up to 5 Custom High-Conversion Pages',
        'SEO & Performance Optimization'
      ],
      popular: false,
      color: 'cyan'
    },
    {
      name: 'Enterprise Scale',
      price: '$5,999',
      period: '/project',
      desc: 'Full-fledged custom web ecosystem with AI agent orchestration and cloud backend.',
      features: [
        'Everything in Starter Nexus',
        'Autonomous Multi-Agent AI Integration',
        'Full REST API + Real-Time WebSockets',
        '10+ Custom Modular Pages & Dashboards',
        'Zero-Trust Security & Cloud Deployment',
        'Dedicated 24/7 Priority Support'
      ],
      popular: true,
      color: 'indigo'
    },
    {
      name: 'Custom Ecosystem',
      price: 'Custom',
      period: '',
      desc: 'Bespoke enterprise-grade platforms, high-throughput architectures, and custom LLMs.',
      features: [
        'Tailored Architecture Consulting',
        'Custom Private LLM Model Training',
        'Multi-Region Cloud Infrastructure',
        'SLA 99.99% Availability Guarantee',
        'Custom Security & Compliance Auditing'
      ],
      popular: false,
      color: 'pink'
    }
  ];

  const handleOpenDetails = (service) => {
    setSelectedService(service);
    setIsQuoteModalOpen(true);
  };

  const handleSubmitQuote = (e) => {
    e.preventDefault();
    setQuoteSubmitted(true);
    setTimeout(() => {
      setQuoteSubmitted(false);
      setIsQuoteModalOpen(false);
    }, 2000);
  };

  return (
    <div className="services-page">
      {/* Hero */}
      <section className="services-hero">
        <div className="container">
          <Badge variant="cyan" dot={true} style={{ marginBottom: '1.25rem' }}>
            Capabilities & Solutions
          </Badge>
          <h1 className="section-title">
            Engineered for Unmatched <br />
            <span className="text-gradient">Performance & Elegance</span>
          </h1>
          <p className="section-desc" style={{ maxWidth: '720px', margin: '0 auto' }}>
            From high-speed React frontends to autonomous multi-agent backend systems, 
            we build infrastructure that accelerates your company's growth.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="services-grid">
            {services.map((s) => {
              const Icon = s.icon;
              return (
                <GlassCard key={s.id} color={s.color} hover={true} className="service-card">
                  <div className="service-header-row">
                    <div className={`feature-icon-box feature-icon--${s.color}`} style={{ marginBottom: 0 }}>
                      <Icon size={24} />
                    </div>
                    <Badge variant={s.color} dot={false}>{s.tags[0]}</Badge>
                  </div>

                  <h3 style={{ fontSize: '1.35rem', color: '#ffffff', marginBottom: '0.75rem' }}>{s.title}</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: '1.6' }}>{s.desc}</p>

                  <ul className="service-feature-list">
                    {s.features.map((f, i) => (
                      <li key={i} className="service-feature-item">
                        <Check size={16} color="#22d3ee" style={{ flexShrink: 0 }} />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="service-tags-wrap">
                    {s.tags.map((t, i) => (
                      <span key={i} style={{ 
                        fontSize: '0.75rem', 
                        padding: '0.2rem 0.6rem', 
                        background: 'rgba(255,255,255,0.03)', 
                        border: '1px solid rgba(255,255,255,0.08)',
                        borderRadius: 'var(--radius-full)',
                        color: 'var(--text-muted)'
                      }}>
                        {t}
                      </span>
                    ))}
                  </div>

                  <Button 
                    variant={s.color === 'cyan' ? 'cyan' : 'primary'} 
                    size="md" 
                    icon={ArrowRight}
                    iconPosition="right"
                    onClick={() => handleOpenDetails(s)}
                  >
                    Select Solution
                  </Button>
                </GlassCard>
              );
            })}
          </div>

          {/* Pricing Section */}
          <div className="section-header">
            <div className="section-tag">Investment Packages</div>
            <h2 className="section-title">Transparent, Scalable Pricing</h2>
            <p className="section-desc">Clear scopes with zero hidden fees. Choose the model that fits your goals.</p>
          </div>

          <div className="pricing-grid">
            {pricingTiers.map((tier, i) => (
              <GlassCard 
                key={i} 
                color={tier.color} 
                hover={true} 
                className={`pricing-card ${tier.popular ? 'featured' : ''}`}
              >
                {tier.popular && (
                  <Badge variant="indigo" dot={true} style={{ position: 'absolute', top: '1.25rem', right: '1.25rem' }}>
                    Most Popular
                  </Badge>
                )}
                <h3 style={{ fontSize: '1.4rem', color: '#ffffff' }}>{tier.name}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', marginTop: '0.35rem' }}>{tier.desc}</p>

                <div className="price-val">
                  {tier.price} <span>{tier.period}</span>
                </div>

                <ul className="service-feature-list" style={{ margin: '1.5rem 0 2rem 0' }}>
                  {tier.features.map((feat, idx) => (
                    <li key={idx} className="service-feature-item">
                      <Check size={16} color="#34d399" style={{ flexShrink: 0 }} />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <Button 
                  variant={tier.popular ? 'primary' : 'glass'} 
                  size="md" 
                  style={{ width: '100%', marginTop: 'auto' }}
                  onClick={onOpenConsultModal}
                >
                  {tier.price === 'Custom' ? 'Contact Solutions Team' : 'Get Started Now'}
                </Button>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Service Consultation Modal */}
      <Modal
        isOpen={isQuoteModalOpen}
        onClose={() => setIsQuoteModalOpen(false)}
        title={selectedService ? `Inquire: ${selectedService.title}` : 'Request Architecture Consultation'}
      >
        {quoteSubmitted ? (
          <div style={{ textAlign: 'center', padding: '2rem 1rem' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>✨</div>
            <h3 style={{ color: '#ffffff', fontSize: '1.4rem', marginBottom: '0.5rem' }}>Consultation Request Received!</h3>
            <p style={{ color: 'var(--text-muted)' }}>Our lead solutions engineer will review your project parameters and contact you within 24 hours.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmitQuote} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
              Fill in your contact details below to receive a detailed architectural breakdown and tailored estimation.
            </p>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', color: '#cbd5e1', marginBottom: '0.4rem' }}>Your Full Name</label>
              <input 
                type="text" 
                required 
                placeholder="e.g. Alex Morgan"
                className="newsletter-input" 
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', color: '#cbd5e1', marginBottom: '0.4rem' }}>Work Email</label>
              <input 
                type="email" 
                required 
                placeholder="alex@company.com"
                className="newsletter-input" 
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', color: '#cbd5e1', marginBottom: '0.4rem' }}>Project Scope & Notes</label>
              <textarea 
                rows={3} 
                placeholder="Briefly describe your objectives, timelines, and technical requirements..."
                className="newsletter-input"
                style={{ borderRadius: 'var(--radius-md)', resize: 'vertical' }}
              />
            </div>
            <Button variant="primary" size="md" type="submit" icon={Send} style={{ width: '100%', marginTop: '0.5rem' }}>
              Submit Architecture Request
            </Button>
          </form>
        )}
      </Modal>
    </div>
  );
}
