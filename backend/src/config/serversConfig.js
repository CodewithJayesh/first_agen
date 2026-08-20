import dotenv from 'dotenv';
dotenv.config();

export const SERVERS_CONFIG = {
  gateway: {
    name: 'API Gateway & Cluster Router',
    port: process.env.PORT_GATEWAY || 5000,
    prefix: '/api',
    color: '\x1b[36m' // Cyan
  },
  core: {
    name: 'Core Content & Catalog Service',
    port: process.env.PORT_CORE || 5001,
    prefix: '/api/core',
    color: '\x1b[34m' // Blue
  },
  contact: {
    name: 'Contact & Inquiries Service',
    port: process.env.PORT_CONTACT || 5002,
    prefix: '/api/contact',
    color: '\x1b[35m' // Magenta
  },
  ai: {
    name: 'AI Agent & Telemetry Service',
    port: process.env.PORT_AI || 5003,
    prefix: '/api/ai',
    color: '\x1b[32m' // Green
  }
};
