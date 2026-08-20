import { startGatewayServer } from './servers/gatewayServer.js';
import { startCoreServer } from './servers/coreServer.js';
import { startContactServer } from './servers/contactServer.js';
import { startAiServer } from './servers/aiServer.js';
import { SERVERS_CONFIG } from './config/serversConfig.js';

console.log('\n=============================================================');
console.log('⚡ \x1b[1m\x1b[36mAURA NEXUS MULTI-SERVER CLUSTER ORCHESTRATOR\x1b[0m ⚡');
console.log('=============================================================\n');

try {
  // Boot microservices first
  const coreInstance = startCoreServer();
  const contactInstance = startContactServer();
  const aiInstance = startAiServer();

  // Boot gateway router
  const gatewayInstance = startGatewayServer();

  console.log('\n-------------------------------------------------------------');
  console.log('✨ \x1b[32mAll 4 Backend Microservers successfully initialized:\x1b[0m');
  console.log(` 1. Gateway Server  : \x1b[36mhttp://localhost:${SERVERS_CONFIG.gateway.port}\x1b[0m (Unified Ingress)`);
  console.log(` 2. Core Service    : \x1b[34mhttp://localhost:${SERVERS_CONFIG.core.port}\x1b[0m (Catalog & Content)`);
  console.log(` 3. Contact Service : \x1b[35mhttp://localhost:${SERVERS_CONFIG.contact.port}\x1b[0m (Inquiries & Dispatch)`);
  console.log(` 4. AI Node Service : \x1b[32mhttp://localhost:${SERVERS_CONFIG.ai.port}\x1b[0m (AI Reasoning & Telemetry)`);
  console.log('-------------------------------------------------------------\n');

  // Graceful shutdown
  const shutdown = () => {
    console.log('\n🛑 Shutting down all cluster servers gracefully...');
    gatewayInstance.close();
    coreInstance.close();
    contactInstance.close();
    aiInstance.close();
    process.exit(0);
  };

  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);

} catch (err) {
  console.error('❌ Failed to initialize cluster servers:', err);
  process.exit(1);
}
