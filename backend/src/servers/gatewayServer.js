import express from 'express';
import cors from 'cors';
import { SERVERS_CONFIG } from '../config/serversConfig.js';

const app = express();
const PORT = SERVERS_CONFIG.gateway.port;

app.use(cors());
app.use(express.json());

// Forwarding helper using native fetch
async function proxyRequest(targetBaseUrl, path, req, res) {
  const targetUrl = `${targetBaseUrl}${path}`;
  try {
    const fetchOptions = {
      method: req.method,
      headers: {
        'Content-Type': 'application/json',
        'X-Forwarded-By': 'Nexus-Gateway-5000'
      }
    };

    if (['POST', 'PUT', 'PATCH'].includes(req.method) && Object.keys(req.body || {}).length > 0) {
      fetchOptions.body = JSON.stringify(req.body);
    }

    const response = await fetch(targetUrl, fetchOptions);
    const data = await response.json();
    res.status(response.status).json(data);
  } catch (error) {
    console.error(`\x1b[31m[Gateway Error]\x1b[0m Failed to reach downstream ${targetUrl}:`, error.message);
    res.status(502).json({
      success: false,
      error: 'Bad Gateway - Target Microservice Unavailable',
      target: targetUrl,
      hint: 'Ensure all backend cluster microservices are running.'
    });
  }
}

// 1. Gateway Root Overview
app.get('/', (req, res) => {
  res.json({
    name: 'Aura Nexus API Gateway',
    version: '2.0.0',
    mode: 'Multi-Server Microservice Cluster',
    gatewayPort: PORT,
    clusterNodes: {
      gateway: `http://localhost:${SERVERS_CONFIG.gateway.port}`,
      coreCatalogService: `http://localhost:${SERVERS_CONFIG.core.port}`,
      contactInquiryService: `http://localhost:${SERVERS_CONFIG.contact.port}`,
      aiTelemetryService: `http://localhost:${SERVERS_CONFIG.ai.port}`
    },
    unifiedEndpoints: {
      clusterStatus: '/api/cluster/status',
      services: '/api/services',
      projects: '/api/projects',
      contact: '/api/contact',
      consult: '/api/consult',
      newsletter: '/api/newsletter',
      aiAsk: '/api/ai/ask',
      aiTelemetry: '/api/ai/telemetry'
    }
  });
});

// 2. Cluster Health & Status Aggregator
app.get('/api/cluster/status', async (req, res) => {
  const checkService = async (key, config) => {
    try {
      const response = await fetch(`http://localhost:${config.port}/health`);
      const data = await response.json();
      return {
        key,
        name: config.name,
        port: config.port,
        status: 'ONLINE',
        data
      };
    } catch {
      return {
        key,
        name: config.name,
        port: config.port,
        status: 'OFFLINE'
      };
    }
  };

  const results = await Promise.all([
    checkService('core', SERVERS_CONFIG.core),
    checkService('contact', SERVERS_CONFIG.contact),
    checkService('ai', SERVERS_CONFIG.ai)
  ]);

  const allOnline = results.every(s => s.status === 'ONLINE');

  res.json({
    cluster: 'Aura Nexus Multi-Server Network',
    gatewayStatus: 'ONLINE',
    gatewayPort: PORT,
    overallHealth: allOnline ? '100% HEALTHY' : 'DEGRADED',
    timestamp: new Date().toISOString(),
    nodes: [
      {
        key: 'gateway',
        name: SERVERS_CONFIG.gateway.name,
        port: PORT,
        status: 'ONLINE'
      },
      ...results
    ]
  });
});

// 3. Downstream Service Routing
// Core Server (:5001)
app.use('/api/services', (req, res) => {
  proxyRequest(`http://localhost:${SERVERS_CONFIG.core.port}`, `/api/services${req.url}`, req, res);
});
app.use('/api/projects', (req, res) => {
  proxyRequest(`http://localhost:${SERVERS_CONFIG.core.port}`, `/api/projects${req.url}`, req, res);
});

// Contact Server (:5002)
app.use('/api/contact', (req, res) => {
  proxyRequest(`http://localhost:${SERVERS_CONFIG.contact.port}`, `/api/contact${req.url}`, req, res);
});
app.use('/api/consult', (req, res) => {
  proxyRequest(`http://localhost:${SERVERS_CONFIG.contact.port}`, `/api/consult${req.url}`, req, res);
});
app.use('/api/newsletter', (req, res) => {
  proxyRequest(`http://localhost:${SERVERS_CONFIG.contact.port}`, `/api/newsletter${req.url}`, req, res);
});

// AI Server (:5003)
app.use('/api/ai', (req, res) => {
  proxyRequest(`http://localhost:${SERVERS_CONFIG.ai.port}`, `/api/ai${req.url}`, req, res);
});

export function startGatewayServer() {
  return app.listen(PORT, () => {
    console.log(`\x1b[36m[Gateway Server]\x1b[0m 🚀 Running on http://localhost:${PORT}`);
  });
}

// Allow direct run via node
if (process.argv[1] && process.argv[1].endsWith('gatewayServer.js')) {
  startGatewayServer();
}

export default app;
