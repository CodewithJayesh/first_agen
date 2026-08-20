import os
from pathlib import Path
from dotenv import load_dotenv

# Load .env file from project root/backend directory
env_path = Path(__file__).resolve().parent.parent.parent / '.env'
load_dotenv(dotenv_path=env_path)

SERVERS_CONFIG = {
    'gateway': {
        'name': 'API Gateway & Cluster Router',
        'port': int(os.getenv('PORT_GATEWAY', 5000)),
        'prefix': '/api',
        'color': '\x1b[36m'  # Cyan
    },
    'core': {
        'name': 'Core Content & Catalog Service',
        'port': int(os.getenv('PORT_CORE', 5001)),
        'prefix': '/api/core',
        'color': '\x1b[34m'  # Blue
    },
    'contact': {
        'name': 'Contact & Inquiries Service',
        'port': int(os.getenv('PORT_CONTACT', 5002)),
        'prefix': '/api/contact',
        'color': '\x1b[35m'  # Magenta
    },
    'ai': {
        'name': 'AI Agent & Telemetry Service',
        'port': int(os.getenv('PORT_AI', 5003)),
        'prefix': '/api/ai',
        'color': '\x1b[32m'  # Green
    }
}

FRONTEND_URL = os.getenv('FRONTEND_URL', 'http://localhost:5173')

def get_server_config(server_key: str) -> dict:
    """Retrieve server configuration dictionary by key."""
    return SERVERS_CONFIG.get(server_key, {})
