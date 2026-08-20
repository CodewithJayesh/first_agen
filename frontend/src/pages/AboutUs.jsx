import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Eye, 
  Zap, 
  Bot, 
  ShieldCheck, 
  Target, 
  Sparkles, 
  Award
} from 'lucide-react';
import { GithubIcon, TwitterIcon, LinkedinIcon } from '../components/common/SocialIcons';
import Badge from '../components/common/Badge';
import GlassCard from '../components/common/GlassCard';
import Button from '../components/common/Button';
import './AboutUs.css';

export default function AboutUs({ onOpenConsultModal }) {
  const navigate = useNavigate();

  const values = [
    {
      title: 'Radical Transparency',
      desc: 'No hidden layers, opaque abstractions, or vendor locks. Everything is engineered with clear telemetry and inspectable code.',
      icon: Eye,
      color: 'cyan'
    },
    {
      title: 'Zero-Latency Core',
      desc: 'Optimized at the byte level with modern ESM bundles, hardware-accelerated shaders, and distributed edge edge-points.',
      icon: Zap,
      color: 'indigo'
    },
    {
      title: 'Autonomous Intelligence',
      desc: 'Pioneering human-in-the-loop multi-agent AI ecosystems that multiply engineering output with dependable safety rails.',
      icon: Bot,
      color: 'pink'
    },
    {
      title: 'Uncompromised Integrity',
      desc: 'Zero-trust architecture, automated security auditing, and continuous vulnerability scanning across all modules.',
      icon: ShieldCheck,
      color: 'emerald'
    }
  ];

  const milestones = [
    {
      year: '2024',
      title: 'The Foundation & Core Architecture',
      desc: 'Launched the initial transparent glass component system with custom Vite modular pipelines and micro-frontends.'
    },
    {
      year: '2025',
      title: 'Autonomous Multi-Agent AI Engine',
      desc: 'Integrated enterprise AI orchestrator nodes and low-latency Node/Express edge gateways processing over 10M API requests.'
    },
    {
      year: '2026',
      title: 'Aura Nexus 2.0 Global Scale',
      desc: 'Rolled out next-generation 0-opacity glass visual computing design with automated full-stack generation.'
    }
  ];

  const team = [
    {
      name: 'Alex Vance',
      role: 'Chief Architect & Founder',
      bio: 'Former distributed systems lead with 12+ years in high-throughput frontend compilers and cloud infrastructure.',
      avatar: '⚡'
    },
    {
      name: 'Dr. Maya Lin',
      role: 'Head of AI Research',
      bio: 'PhD in Neuro-symbolic AI and agentic reasoning architectures with multiple open-source contributions.',
      avatar: '🔮'
    },
    {
      name: 'Julian Hayes',
      role: 'Lead UI/UX Systems Designer',
      bio: 'Award-winning visual engineer passionate about glassmorphism, micro-interactions, and visual ergonomics.',
      avatar: '✨'
    },
    {
      name: 'Elena Rostova',
      role: 'VP of Cloud & Security',
      bio: 'Specialist in zero-trust edge computing, hardened container meshes, and high-availability infrastructure.',
      avatar: '🛡️'
    }
  ];

  return (
    <div className="about-page">
      {/* Hero */}
      <section className="about-hero">
        <div className="container">
          <Badge variant="indigo" dot={true} style={{ marginBottom: '1.25rem' }}>
            Our Mission & DNA
          </Badge>
          <h1 className="section-title">
            Pioneering the Next Era of <br />
            <span className="text-gradient">Transparent Digital Systems</span>
          </h1>
          <p className="section-desc" style={{ maxWidth: '750px', margin: '0 auto' }}>
            We believe the future of software lies at the intersection of radical aesthetic transparency, 
            lightning-fast compilation, and human-amplified artificial intelligence.
          </p>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="about-grid-2">
            <GlassCard color="cyan" hover={true} style={{ padding: '2.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                <Target size={28} color="var(--accent-cyan)" />
                <h3 style={{ fontSize: '1.5rem', color: 'var(--text-highlight)' }}>Our Core Mission</h3>
              </div>
              <p style={{ color: 'var(--text-muted)', lineHeight: '1.7', fontSize: '1rem' }}>
                To empower developers, modern teams, and visionary enterprises with ultra-fast web architectures 
                and completely transparent design systems that combine aesthetic elegance with uncompromised engineering power.
              </p>
            </GlassCard>

            <GlassCard color="pink" hover={true} style={{ padding: '2.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                <Sparkles size={28} color="var(--accent-pink)" />
                <h3 style={{ fontSize: '1.5rem', color: 'var(--text-highlight)' }}>Our Future Vision</h3>
              </div>
              <p style={{ color: 'var(--text-muted)', lineHeight: '1.7', fontSize: '1rem' }}>
                A digital universe where software is fluid, luminous, and instantaneous—where complex AI agents 
                and modular frontends operate collaboratively in real time with 100% clarity and zero friction.
              </p>
            </GlassCard>
          </div>

          {/* Core Values */}
          <div className="section-header">
            <div className="section-tag">Guiding Principles</div>
            <h2 className="section-title">What Powers Aura Nexus</h2>
          </div>

          <div className="values-grid">
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <GlassCard key={i} color={v.color} hover={true} className="value-box">
                  <div className={`value-icon stat-icon--${v.color}`}>
                    <Icon size={22} />
                  </div>
                  <h4 style={{ fontSize: '1.2rem', color: 'var(--text-highlight)', marginBottom: '0.5rem' }}>{v.title}</h4>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', lineHeight: '1.6' }}>{v.desc}</p>
                </GlassCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* Milestones Timeline */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div className="section-tag">Evolution</div>
            <h2 className="section-title">Our Journey & Milestones</h2>
          </div>

          <div className="timeline-track">
            {milestones.map((m, i) => (
              <div key={i} className="timeline-item">
                <div className="timeline-dot" />
                <GlassCard hover={true} className="timeline-content">
                  <Badge variant="cyan" style={{ marginBottom: '0.5rem' }}>{m.year}</Badge>
                  <h4 style={{ fontSize: '1.25rem', color: 'var(--text-highlight)', marginBottom: '0.5rem' }}>{m.title}</h4>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>{m.desc}</p>
                </GlassCard>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Showcase */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div className="section-tag">Leadership</div>
            <h2 className="section-title">Meet the Minds Behind the Platform</h2>
            <p className="section-desc">A passionate crew of architects, AI specialists, and interface craftsmen.</p>
          </div>

          <div className="team-grid">
            {team.map((member, i) => (
              <GlassCard key={i} hover={true} className="team-card">
                <div className="team-avatar-box">
                  <span>{member.avatar}</span>
                </div>
                <h4 className="team-name" style={{ color: 'var(--text-highlight)' }}>{member.name}</h4>
                <div className="team-role">{member.role}</div>
                <p className="team-bio">{member.bio}</p>
                <div style={{ display: 'flex', gap: '0.6rem' }}>
                  <a href="#github" className="social-icon-btn" aria-label="GitHub"><GithubIcon size={15} /></a>
                  <a href="#twitter" className="social-icon-btn" aria-label="Twitter"><TwitterIcon size={15} /></a>
                  <a href="#linkedin" className="social-icon-btn" aria-label="LinkedIn"><LinkedinIcon size={15} /></a>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
