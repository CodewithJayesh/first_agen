import express from 'express';

const router = express.Router();

// Health Check
router.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// Mock Services Data
router.get('/services', (req, res) => {
  res.json({
    success: true,
    data: [
      {
        id: 'web-dev',
        title: 'Full-Stack Web Engineering',
        description: 'Blazing fast, reactive web applications built with modern architectures, micro-frontends, and cloud scalability.',
        icon: 'Code2',
        tags: ['React', 'Node.js', 'Vite', 'Next.js']
      },
      {
        id: 'cloud-dev',
        title: 'Cloud Architecture & DevOps',
        description: 'Robust cloud infrastructure, automated CI/CD pipelines, container orchestration, and serverless computing.',
        icon: 'Cloud',
        tags: ['AWS', 'GCP', 'Docker', 'Kubernetes']
      },
      {
        id: 'ai-ml',
        title: 'Generative AI & Machine Learning',
        description: 'Custom AI agent systems, intelligent embeddings, LLM orchestration, and smart automation pipelines.',
        icon: 'Sparkles',
        tags: ['AI Agents', 'LLMs', 'Vector DB', 'Python']
      },
      {
        id: 'ui-ux',
        title: 'Futuristic UI/UX Design',
        description: 'Glassmorphic, high-conversion, intuitive design systems with pixel-perfect responsive micro-interactions.',
        icon: 'Layers',
        tags: ['Figma', 'Glassmorphism', 'Design Systems']
      }
    ]
  });
});

// Mock Projects Data
router.get('/projects', (req, res) => {
  res.json({
    success: true,
    data: [
      {
        id: 1,
        title: 'Nebula Cloud Portal',
        category: 'Cloud',
        description: 'Next-generation cloud telemetry and resource orchestration dashboard with real-time glass charts.',
        metrics: '99.99% Uptime | <50ms Latency',
        technologies: ['React', 'Vite', 'Node.js', 'GraphQL']
      },
      {
        id: 2,
        title: 'Aura AI Workspace',
        category: 'AI',
        description: 'Collaborative autonomous multi-agent development environment with conversational intelligence.',
        metrics: '10x Productivity Boost',
        technologies: ['Python', 'FastAPI', 'React', 'Tailwind/Vanilla']
      },
      {
        id: 3,
        title: 'Luminary FinTech Core',
        category: 'Web',
        description: 'Zero-latency institutional crypto and currency trading engine with transparent analytics suite.',
        metrics: '$120M+ Processed Daily',
        technologies: ['React', 'WebSockets', 'Express', 'Redis']
      }
    ]
  });
});

// Contact Form Endpoint
router.post('/contact', (req, res) => {
  const { name, email, subject, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({
      success: false,
      error: 'Name, email, and message are required fields.'
    });
  }

  // Simulated save or dispatch
  console.log(`📩 New message received from ${name} (${email}):`, { subject, message });

  res.status(201).json({
    success: true,
    message: 'Thank you! Your message has been securely received. Our team will reach out within 24 hours.'
  });
});

export default router;
