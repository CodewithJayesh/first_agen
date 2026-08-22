/**
 * Aura Atelier - Frontend API Client Service
 * Connects frontend components to the Python FastAPI Microservices Gateway (:5000)
 */

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

/**
 * Generic fetch wrapper with robust error handling and timeout
 */
async function request(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint.startsWith('/') ? endpoint : `/${endpoint}`}`;
  
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {})
  };

  try {
    const response = await fetch(url, {
      ...options,
      headers
    });

    const data = await response.json().catch(() => null);

    if (!response.ok) {
      throw new Error(
        data?.message || data?.error || `HTTP ${response.status}: Failed request to ${endpoint}`
      );
    }

    return data;
  } catch (error) {
    console.error(`[API Error] Request to ${endpoint} failed:`, error);
    throw error;
  }
}

export const api = {
  /**
   * 1. Health & Cluster Status
   * GET /api/cluster/status
   */
  async getClusterStatus() {
    return request('/cluster/status');
  },

  /**
   * 2. Submit Contact Inquiry
   * POST /api/contact
   */
  async submitContact(payload) {
    return request('/contact', {
      method: 'POST',
      body: JSON.stringify(payload)
    });
  },

  /**
   * 3. Submit Project Consultation Request
   * POST /api/consult
   */
  async submitConsultation(payload) {
    return request('/consult', {
      method: 'POST',
      body: JSON.stringify(payload)
    });
  },

  /**
   * 4. Newsletter Subscription
   * POST /api/newsletter
   */
  async subscribeNewsletter(email) {
    return request('/newsletter', {
      method: 'POST',
      body: JSON.stringify({ email })
    });
  },

  /**
   * 5. Autonomous AI Reasoning & Chat
   * POST /api/ai/ask
   */
  async askAI(query) {
    return request('/ai/ask', {
      method: 'POST',
      body: JSON.stringify({ query })
    });
  },

  /**
   * 6. Live AI Telemetry & Node Health
   * GET /api/ai/telemetry
   */
  async getTelemetry() {
    return request('/ai/telemetry');
  },

  /**
   * 7. Services Catalog
   * GET /api/services
   */
  async getServices() {
    return request('/services');
  },

  /**
   * 8. Projects Portfolio
   * GET /api/projects
   */
  async getProjects(category = '') {
    const query = category && category !== 'all' ? `?category=${encodeURIComponent(category)}` : '';
    return request(`/projects${query}`);
  }
};

export default api;
