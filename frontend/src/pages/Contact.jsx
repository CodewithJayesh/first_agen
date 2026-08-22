import React, { useState, useEffect } from 'react';
import { 
  Mail, 
  MapPin, 
  Phone, 
  MessageSquare, 
  Send, 
  ChevronDown, 
  CheckCircle2,
  AlertCircle,
  Activity
} from 'lucide-react';
import Badge from '../components/common/Badge';
import GlassCard from '../components/common/GlassCard';
import Button from '../components/common/Button';
import api from '../services/api';
import './Contact.css';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    category: 'web-engineering',
    budget: '$5k - $15k',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [submissionResult, setSubmissionResult] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');
  const [activeFaq, setActiveFaq] = useState(0);
  const [backendOnline, setBackendOnline] = useState(null);

  // Check live API Gateway status on mount
  useEffect(() => {
    let isMounted = true;
    api.getClusterStatus()
      .then((res) => {
        if (isMounted) {
          setBackendOnline(res?.gatewayStatus === 'ONLINE');
        }
      })
      .catch(() => {
        if (isMounted) setBackendOnline(false);
      });
    return () => {
      isMounted = false;
    };
  }, []);

  const contactInfo = [
    {
      title: 'Email Studio Team',
      desc: 'contact@auraatelier.io',
      icon: Mail,
      color: 'cyan'
    },
    {
      title: 'Spatial Studio & Innovation Hub',
      desc: '742 Spatial Arts Parkway, Suite 900, San Francisco, CA',
      icon: MapPin,
      color: 'amber'
    },
    {
      title: 'Direct Studio Line',
      desc: '+1 (800) 555-AURA (9:00 AM - 6:00 PM EST)',
      icon: Phone,
      color: 'pink'
    },
    {
      title: 'Community & Atelier Support',
      desc: 'discord.gg/aura-atelier (24/7 Developer Community)',
      icon: MessageSquare,
      color: 'purple'
    }
  ];

  const faqs = [
    {
      q: 'How does the 0-opacity transparent glass design system function?',
      a: 'Our glassmorphic tokens utilize native CSS `backdrop-filter: blur(22px) saturate(190%)`, GPU-rendered multi-stop linear gradients, and strict 1.5px solid white border layers. This allows dynamic glowing background orbs to shine through smoothly while keeping text readability at 100% WCAG standards.'
    },
    {
      q: 'How does the React frontend communicate with the Python backend cluster?',
      a: 'The Vite development server routes `/api/*` calls directly to the unified Python FastAPI Gateway on `:5000`, which asynchronously forwards requests to downstream microservices (:5001 Core, :5002 Contact, :5003 AI Telemetry) with sub-20ms latency.'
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage('');

    try {
      // Direct Live API integration with Python FastAPI Contact Server (:5002 via Gateway :5000)
      const res = await api.submitContact(formData);
      
      setSubmissionResult(res);
      setFormSubmitted(true);
      setFormData({
        name: '',
        email: '',
        category: 'web-engineering',
        budget: '$5k - $15k',
        message: ''
      });
    } catch (err) {
      console.error('Contact submission failed:', err);
      setErrorMessage(
        err.message || 'Unable to transmit inquiry. Please verify the backend cluster is active.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="contact-page">
      {/* Hero */}
      <section className="contact-hero">
        <div className="container">
          <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '1.25rem' }}>
            <Badge variant="amber" dot={true}>
              Get in Touch
            </Badge>
            {backendOnline !== null && (
              <Badge variant={backendOnline ? 'emerald' : 'pink'} dot={true}>
                <Activity size={12} style={{ marginRight: '4px' }} />
                {backendOnline ? 'Python API Gateway Online (:5000)' : 'Gateway Offline'}
              </Badge>
            )}
          </div>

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

              {contactInfo.map((info, idx) => {
                const Icon = info.icon;
                return (
                  <GlassCard key={idx} color={info.color} hover={true} className="contact-info-card">
                    <div className="contact-icon-box">
                      <Icon size={22} color={info.color === 'amber' ? 'var(--oil-gold-bright)' : info.color === 'cyan' ? 'var(--oil-lapis-bright)' : 'var(--oil-vermilion)'} />
                    </div>
                    <div>
                      <div style={{ fontWeight: 700, color: 'var(--text-highlight)', fontSize: '1.05rem', marginBottom: '0.2rem' }}>
                        {info.title}
                      </div>
                      <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                        {info.desc}
                      </div>
                    </div>
                  </GlassCard>
                );
              })}
            </div>

            {/* Right Contact Form Card */}
            <GlassCard color="amber" hover={false} className="contact-form-card">
              {formSubmitted ? (
                <div style={{ textAlign: 'center', padding: '3.5rem 1.5rem' }}>
                  <div style={{ 
                    width: '68px', 
                    height: '68px', 
                    borderRadius: '50%', 
                    background: 'var(--glass-0-bg)', 
                    border: 'var(--glass-border-white)',
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    margin: '0 auto 1.5rem auto',
                    boxShadow: '0 0 25px rgba(52, 211, 153, 0.5)',
                    backdropFilter: 'var(--glass-blur)'
                  }}>
                    <CheckCircle2 size={36} color="#34d399" />
                  </div>
                  <h3 style={{ color: 'var(--text-highlight)', fontSize: '1.6rem', marginBottom: '0.75rem' }}>
                    Inquiry Received by Backend!
                  </h3>
                  <p style={{ color: 'var(--text-muted)', maxWidth: '440px', margin: '0 auto 1.5rem auto', lineHeight: '1.65' }}>
                    {submissionResult?.message || 'Your message has been securely registered in the Python microservices database.'}
                  </p>
                  {submissionResult?.submissionId && (
                    <div style={{ 
                      display: 'inline-block', 
                      padding: '0.4rem 1rem', 
                      borderRadius: 'var(--radius-full)', 
                      background: 'var(--glass-0-bg)', 
                      border: 'var(--glass-border-white)',
                      fontSize: '0.8rem',
                      fontFamily: 'var(--font-mono)',
                      color: 'var(--oil-gold-bright)',
                      marginBottom: '2rem'
                    }}>
                      Tracking ID: {submissionResult.submissionId}
                    </div>
                  )}
                  <div>
                    <Button 
                      variant="glass" 
                      size="sm" 
                      onClick={() => setFormSubmitted(false)}
                    >
                      Send Another Message
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div style={{ marginBottom: '1.75rem' }}>
                    <h3 style={{ fontSize: '1.45rem', color: '#ffffff', marginBottom: '0.4rem' }}>
                      Transmit Project Inquiry
                    </h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
                      Submit your requirements directly to our Python FastAPI Microservice cluster.
                    </p>
                  </div>

                  {errorMessage && (
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.75rem',
                      padding: '0.85rem 1.25rem',
                      borderRadius: 'var(--radius-md)',
                      background: 'rgba(244, 63, 94, 0.12)',
                      border: '1.5px solid #f43f5e',
                      color: '#fb7185',
                      fontSize: '0.9rem',
                      marginBottom: '1.5rem'
                    }}>
                      <AlertCircle size={18} style={{ flexShrink: 0 }} />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <div className="form-row-2">
                    <div className="form-group">
                      <label className="form-label">Full Name</label>
                      <input 
                        type="text" 
                        required 
                        placeholder="e.g. Alex Morgan" 
                        className="form-input"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        disabled={isSubmitting}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Email Address</label>
                      <input 
                        type="email" 
                        required 
                        placeholder="alex@example.com" 
                        className="form-input"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        disabled={isSubmitting}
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
                        disabled={isSubmitting}
                      >
                        <option value="web-engineering">Full-Stack React + Vite Spatial Web</option>
                        <option value="ai-agents">Autonomous AI Agents / Multi-Agent</option>
                        <option value="cloud-backend">FastAPI Python Microservices</option>
                        <option value="ui-ux">0-Opacity Glassmorphism Spatial UI</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Estimated Budget</label>
                      <select 
                        className="form-select"
                        value={formData.budget}
                        onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                        disabled={isSubmitting}
                      >
                        <option value="$2.5k - $5k">$2,500 - $5,000</option>
                        <option value="$5k - $15k">$5,000 - $15,000</option>
                        <option value="$15k+">$15,000+ (Enterprise Scale)</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Project Details & Objectives</label>
                    <textarea 
                      rows={4} 
                      required
                      placeholder="Tell us about what you want to build, specific goals, and timeline..." 
                      className="form-textarea"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      disabled={isSubmitting}
                    />
                  </div>

                  <Button 
                    type="submit" 
                    variant="primary" 
                    size="lg" 
                    icon={Send}
                    style={{ width: '100%' }}
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Transmitting to FastAPI Cluster...' : 'Transmit Message to Backend'}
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
                <div className="faq-question-row">
                  <span className="faq-question">{faq.q}</span>
                  <ChevronDown 
                    size={18} 
                    className="faq-icon"
                    style={{ 
                      transform: activeFaq === i ? 'rotate(180deg)' : 'rotate(0deg)'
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
