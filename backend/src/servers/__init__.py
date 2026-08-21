from .gateway_server import app as gateway_app, start_gateway_server
from .core_server import app as core_app, start_core_server
from .contact_server import app as contact_app, start_contact_server
from .ai_server import app as ai_app, start_ai_server

__all__ = [
    'gateway_app', 'start_gateway_server',
    'core_app', 'start_core_server',
    'contact_app', 'start_contact_server',
    'ai_app', 'start_ai_server'
]
