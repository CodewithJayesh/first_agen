import express from 'express';
import cors from 'cors';
import { SERVERS_CONFIG } from '../config/serversConfig.js';

const app = express();
const PORT = SERVERS_CONFIG.contact.port;

app.use(cors());
app.use(express.json());

// In-Memory Storage for Received Inquiries
const inMemorySubmissions = {
  contacts: [],
  consultations: [],
  newsletter: []
};

// Routes
app.get('/health', (req, res) => {
  res.json({
    service: 'Contact & Inquiries Service',
    port: PORT,
    status: 'ONLINE',
    totalContactsReceived: inMemorySubmissions.contacts.length,
    totalConsultations: inMemorySubmissions.consultations.length,
    totalSubscribers: inMemorySubmissions.newsletter.length,
    uptime: `${Math.floor(process.uptime())}s`,
    timestamp: new Date().toISOString()
  });
});

// Contact Form Endpoint
app.post('/api/contact', (req, res) => {
  const { name, email, category, budget, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({
      success: false,
      error: 'Name, email, and message are required fields.'
    });
  }

  const record = {
    id: `msg_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
    name,
    email,
    category: category || 'general',
    budget: budget || 'not-specified',
    message,
    receivedAt: new Date().toISOString()
  };

  inMemorySubmissions.contacts.push(record);
  console.log(`\x1b[35m[Contact Server]\x1b[0m 📩 New Inquiry from "${name}" <${email}>: "${message.slice(0, 40)}..."`);

  res.status(201).json({
    success: true,
    message: 'Your project inquiry has been securely registered in Nexus. Our lead solutions architect will contact you within 24 hours.',
    submissionId: record.id
  });
});

// Consultation Session Endpoint
app.post('/api/consult', (req, res) => {
  const { name, email, serviceInterest, notes } = req.body;

  if (!name || !email) {
    return res.status(400).json({
      success: false,
      error: 'Name and email are required.'
    });
  }

  const consultRecord = {
    id: `csl_${Date.now()}`,
    name,
    email,
    serviceInterest: serviceInterest || 'Full-Stack React Engineering',
    notes: notes || '',
    scheduledAt: new Date().toISOString()
  };

  inMemorySubmissions.consultations.push(consultRecord);
  console.log(`\x1b[35m[Contact Server]\x1b[0m ✨ Consultation Booked for "${name}" <${email}> (${consultRecord.serviceInterest})`);

  res.status(201).json({
    success: true,
    message: 'Consultation request received and queue scheduled.',
    consultationId: consultRecord.id
  });
});

// Newsletter Subscription Endpoint
app.post('/api/newsletter', (req, res) => {
  const { email } = req.body;

  if (!email || !email.includes('@')) {
    return res.status(400).json({
      success: false,
      error: 'A valid email address is required.'
    });
  }

  if (!inMemorySubmissions.newsletter.includes(email)) {
    inMemorySubmissions.newsletter.push(email);
  }

  console.log(`\x1b[35m[Contact Server]\x1b[0m 📰 New Newsletter Subscriber: <${email}>`);

  res.status(200).json({
    success: true,
    message: 'Subscribed to Aura Nexus technical dispatches.'
  });
});

export function startContactServer() {
  return app.listen(PORT, () => {
    console.log(`\x1b[35m[Contact Server]\x1b[0m 🚀 Running on http://localhost:${PORT}`);
  });
}

// Allow direct run via node
if (process.argv[1] && process.argv[1].endsWith('contactServer.js')) {
  startContactServer();
}

export default app;
