import React, { useState } from 'react';
import { 
  Mail, 
  MapPin, 
  Phone, 
  MessageSquare, 
  Send, 
  ChevronDown, 
  Sparkles,
  CheckCircle2
} from 'lucide-react';
import Badge from '../components/common/Badge';
import GlassCard from '../components/common/GlassCard';
import Button from '../components/common/Button';
import './Contact.css';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    category: 'web-engineering',
    budget: '$5k - $15k',
    message: ''
  });

  const [formSubmitted, setFormSubmitted] = useState(false);
  const [activeFaq, setActiveFaq] = useState(0);

  const contactInfo = [
    {
      title: 'Email Engineering Team',
      desc: 'contact@auranexus.io',
      icon: Mail,
      color: 'cyan'
    },
    {
      title: 'Global Innovation Hub',
      desc: '742 Cyber Parkway, Suite 900, San Francisco, CA',
      icon: MapPin,
      color: 'indigo'
    },
    {
      title: 'Direct Telephony Line',
      desc: '+1 (800) 555-AURA (9:00 AM - 6:00 PM EST)',
      icon: Phone,
      color: 'pink'
    },
    {
      title: 'Discord Community & Support',
      desc: 'discord.gg/aura-nexus (24/7 Developer Community)',
      icon: MessageSquare,
      color: 'purple'
    }
  ];

  const faqs = [
    {
      q: 'How does the 0-opacity transparent glass design system function?',
      a: 'Our glassmorphic tokens utilize native CSS `backdrop-filter: blur()`, GPU-rendered multi-stop linear gradients, and subtle translucent border layers (`rgba(255,255,255,0.08)`). This allows dynamic glowing background orbs to shine through smoothly while keeping text readability at 100% WCAG standards.'
    },
    {
      q: 'Can the React + Vite frontend communicate with the Node.js/Express backend?',
      a: 'Yes! The project includes a dedicated `backend/` directory structured with Express, CORS middleware, REST endpoints for health checks, contact messages, and data retrieval, allowing seamless full-stack communication.'
    },
    {
      q: 'How fast is Vite compared to older bundlers?',
      a: 'Vite leverages native browser ES Modules (ESM) during development, eliminating bundling overhead during dev workflows. Hot Module Replacement (HMR) triggers in sub-50 milliseconds regardless of application size.'
    },
    {
      q: 'Is the application responsive across mobile and tablet devices?',
      a: 'Absolutely. The header includes an intuitive mobile drawer menubar, fluid typography (`clamp()`), and responsive grid layouts tested for ultra-crisp display from small phones to ultrawide monitors.'
    }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({
        name: '',
        email: '',
        category: 'web-engineering',
        budget: '$5k - $15k',
        message: ''
      });
    }, 4000);
  };

  return (
    <div className="contact-page">
      {/* Hero */}
      <section className="contact-hero">
        <div className="container">
          <Badge variant="cyan" dot={true} style={{ marginBottom: '1.25rem' }}>
            Get in Touch
          </Badge>
          <h1 className="section-title">
            Let's Build Something <br />
            <span className="text-gradient">Extraordinary Together</span>
          </h1>
          <p className="section-desc" style={{ maxWidth: '700px', margin: '0 auto' }}>
            Have a project in mind or need tailored architecture consulting? 
            Reach out directly and our lead engineers will reply within 24 hours.
          </p>
        </div>
      </section>

      {/* Main Form & Info Grid */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="contact-layout-grid">
            {/* Left Contact Cards */}
            <div className="contact-info-col">
              <h3 style={{ fontSize: '1.4rem', color: '#ffffff', marginBottom: '0.5rem' }}>
                Direct Channels
              </h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', marginBottom: '1rem' }}>
                Choose your preferred communication line or drop us a note in the form.
              </p>

              {contactInfo.map((info, i) => {
                const Icon = info.icon;
                return (
                  <GlassCard key={i} color={info.color} hover={true} className="contact-info-card">
                    <div className={`contact-icon-box stat-icon--${info.color}`}>
                      <Icon size={22} />
                    </div>
                    <div>
                      <h4 style={{ fontSize: '1.05rem', color: '#ffffff', marginBottom: '0.25rem' }}>
                        {info.title}
                      </h4>
                      <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
                        {info.desc}
                      </p>
                    </div>
                  </GlassCard>
                );
              })}
            </div>

            {/* Right Contact Form */}
            <GlassCard color="indigo" hover={false} className="contact-form-card">
              {formSubmitted ? (
                <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
                  <div style={{ 
                    width: '64px', 
                    height: '64px', 
                    borderRadius: '50%', 
                    background: 'rgba(16, 185, 129, 0.15)', 
                    border: '1px solid rgba(16, 185, 129, 0.4)',
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    margin: '0 auto 1.5rem auto'
                  }}>
                    <CheckCircle2 size={36} color="#34d399" />
                  </div>
                  <h3 style={{ fontSize: '1.6rem', color: '#ffffff', marginBottom: '0.5rem' }}>
                    Message Dispatched Successfully!
                  </h3>
                  <p style={{ color: 'var(--text-muted)', maxWidth: '450px', margin: '0 auto' }}>
                    Thank you for reaching out, {formData.name || 'Friend'}. Our engineering team has received your submission and will get back to you shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <h3 style={{ fontSize: '1.4rem', color: '#ffffff', marginBottom: '0.5rem' }}>
                    Send Direct Message
                  </h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', marginBottom: '2rem' }}>
                    Fill out the parameters of your project inquiry below.
                  </p>

                  <div className="form-row-2">
                    <div className="form-group">
                      <label className="form-label">Your Name</label>
                      <input 
                        type="text" 
                        required 
                        placeholder="John Doe" 
                        className="form-input"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Email Address</label>
                      <input 
                        type="email" 
                        required 
                        placeholder="john@example.com" 
                        className="form-input"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="form-row-2">
                    <div className="form-group">
                      <label className="form-label">Project Domain</label>
                      <select 
                        className="form-select"
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      >
                        <option value="web-engineering">Full-Stack React + Vite Web App</option>
                        <option value="ai-agents">Autonomous AI Agents / Multi-Agent</option>
                        <option value="cloud-backend">Node.js / Express Microservice API</option>
                        <option value="ui-ux">Transparent Glassmorphism UI/UX Design</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Estimated Budget</label>
                      <select 
                        className="form-select"
                        value={formData.budget}
                        onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                      >
                        <option value="$2.5k - $5k">$2,500 - $5,000</option>
                        <option value="$5k - $15k">$5,000 - $15,000</option>
                        <option value="$15k+">$15,000+ (Enterprise)</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Project Details & Requirements</label>
                    <textarea 
                      rows={4} 
                      required
                      placeholder="Tell us about what you want to build, specific goals, and timeline..." 
                      className="form-textarea"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    />
                  </div>

                  <Button 
                    type="submit" 
                    variant="primary" 
                    size="lg" 
                    icon={Send}
                    style={{ width: '100%' }}
                  >
                    Transmit Message
                  </Button>
                </form>
              )}
            </GlassCard>
          </div>

          {/* Interactive FAQ Accordion */}
          <div className="section-header">
            <div className="section-tag">Frequently Asked</div>
            <h2 className="section-title">Common Questions & Clarity</h2>
          </div>

          <div className="faq-list">
            {faqs.map((faq, i) => (
              <GlassCard 
                key={i} 
                hover={true} 
                className="faq-item"
                onClick={() => setActiveFaq(activeFaq === i ? null : i)}
              >
                <div className="faq-header">
                  <span className="faq-question">{faq.q}</span>
                  <ChevronDown 
                    size={18} 
                    style={{ 
                      transform: activeFaq === i ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform 0.25s ease',
                      flexShrink: 0
                    }} 
                  />
                </div>
                {activeFaq === i && (
                  <div className="faq-answer">
                    <p>{faq.a}</p>
                  </div>
                )}
              </GlassCard>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
