import express from 'express';
import cors from 'cors';
import { SERVERS_CONFIG } from '../config/serversConfig.js';

const app = express();
const PORT = SERVERS_CONFIG.core.port;

app.use(cors());
app.use(express.json());

// Mock Services Data
const servicesData = [
  {
    id: 'web-engineering',
    title: 'Full-Stack React & Vite Engineering',
    desc: 'Blazing fast ESM web applications built with Vite, React, and modular micro-frontends.',
    category: 'Frontend',
    icon: 'Code2',
    tags: ['React', 'Vite', 'Vanilla CSS', 'WebSockets', 'PWA']
  },
  {
    id: 'ai-agents',
    title: 'Autonomous Multi-Agent AI Ecosystems',
    desc: 'Custom-tailored generative AI agents with tool-calling capabilities and reasoning loops.',
    category: 'AI',
    icon: 'Sparkles',
    tags: ['Python/Node.js', 'LLM Agents', 'Vector Memory', 'Tool Use']
  },
  {
    id: 'cloud-microservices',
    title: 'Distributed Cloud Microservices',
    desc: 'Multi-server backend architectures engineered for high-throughput concurrency and zero-downtime.',
    category: 'Cloud',
    icon: 'Cloud',
    tags: ['Node.js', 'Express', 'Redis', 'Docker', 'PostgreSQL']
  },
  {
    id: 'glass-design-systems',
    title: '0-Opacity Transparent Glass Design',
    desc: 'Ultra-modern translucent UI systems with GPU-accelerated backdrop blur and kinetic physics.',
    category: 'Design',
    icon: 'Layers',
    tags: ['Glassmorphism', 'Design Tokens', 'Figma', 'UI Physics']
  }
];

// Mock Projects Data
const projectsData = [
  {
    id: 1,
    title: 'Nebula Cloud Telemetry',
    category: 'cloud',
    desc: 'Distributed real-time cluster monitoring platform streaming metrics from 50,000+ nodes.',
    metric: '99.999% SLA • <30ms Latency',
    tech: ['React', 'Vite', 'Node.js', 'WebSockets', 'Chart.js']
  },
  {
    id: 2,
    title: 'Aura AI Multi-Agent Studio',
    category: 'ai',
    desc: 'Collaborative development environment where engineers pair-program alongside autonomous AI agents.',
    metric: '4.8x Dev Velocity Boost',
    tech: ['React 18', 'Vite', 'Python Engine', 'Vector Memory', 'FastAPI']
  },
  {
    id: 3,
    title: 'Luminary Quantum FinTech Core',
    category: 'web',
    desc: 'Institutional cryptocurrency and high-frequency asset trading terminal with zero latency.',
    metric: '$250M+ Daily Volume',
    tech: ['React', 'Vite', 'Express', 'Redis', 'Tailored CSS']
  },
  {
    id: 4,
    title: 'Pulse CyberSec Radar',
    category: 'cloud',
    desc: 'Zero-trust intrusion detection and automated threat remediation suite for modern hybrid clouds.',
    metric: 'Zero Breaches • Real-Time',
    tech: ['Node.js', 'Express', 'React', 'eBPF', 'Docker']
  }
];

// Routes
app.get('/health', (req, res) => {
  res.json({
    service: 'Core Content Service',
    port: PORT,
    status: 'ONLINE',
    uptime: `${Math.floor(process.uptime())}s`,
    timestamp: new Date().toISOString()
  });
});

app.get('/api/services', (req, res) => {
  res.json({
    success: true,
    count: servicesData.length,
    data: servicesData
  });
});

app.get('/api/projects', (req, res) => {
  const { category } = req.query;
  const filtered = category && category !== 'all'
    ? projectsData.filter(p => p.category === category)
    : projectsData;

  res.json({
    success: true,
    count: filtered.length,
    data: filtered
  });
});

export function startCoreServer() {
  return app.listen(PORT, () => {
    console.log(`\x1b[34m[Core Server]\x1b[0m 🚀 Running on http://localhost:${PORT}`);
  });
}

// Allow direct run via node
if (process.argv[1] && process.argv[1].endsWith('coreServer.js')) {
  startCoreServer();
}

export default app;
