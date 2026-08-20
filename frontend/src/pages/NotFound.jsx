import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, ArrowLeft, AlertTriangle } from 'lucide-react';
import GlassCard from '../components/common/GlassCard';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import './NotFound.css';

export default function NotFound() {
  const location = useLocation();

  return (
    <section className="notfound-section">
      <GlassCard color="pink" hover={false} className="notfound-card">
        <Badge variant="pink" dot={true} style={{ marginBottom: '1.5rem' }}>
          Error 404 // Route Desync
        </Badge>

        <div className="notfound-code text-gradient-pink">
          404
        </div>

        <h1 className="notfound-title">
          Coordinate Not Found in Nexus
        </h1>

        <div className="notfound-path-box">
          Route: {location.pathname}
        </div>

        <p className="notfound-desc">
          The quantum node or page you are attempting to access does not exist or has been relocated across the edge cluster.
        </p>

        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
          <Link to="/" style={{ textDecoration: 'none' }}>
            <Button variant="primary" size="md" icon={Home}>
              Return to Nexus Core
            </Button>
          </Link>
          <Button 
            variant="glass" 
            size="md" 
            icon={ArrowLeft}
            onClick={() => window.history.back()}
          >
            Go Back
          </Button>
        </div>
      </GlassCard>
    </section>
  );
}
