#!/usr/bin/env python
"""
Aura Nexus Multi-Server Microservice CLI Runner
Usage:
    python run.py                     # Runs all 4 microservices via Orchestrator
    python run.py --server all        # Runs all 4 microservices via Orchestrator
    python run.py --server gateway    # Runs Gateway only (:5000)
    python run.py --server core       # Runs Core service only (:5001)
    python run.py --server contact    # Runs Contact service only (:5002)
    python run.py --server ai         # Runs AI service only (:5003)
    python run.py --server standalone # Runs monolithic single-port server (:5000)
"""

import sys
import argparse
from pathlib import Path
import multiprocessing

if hasattr(sys.stdout, 'reconfigure'):
    sys.stdout.reconfigure(encoding='utf-8', errors='replace')
if hasattr(sys.stderr, 'reconfigure'):
    sys.stderr.reconfigure(encoding='utf-8', errors='replace')

# Add backend directory to sys.path
backend_dir = Path(__file__).resolve().parent
if str(backend_dir) not in sys.path:
    sys.path.insert(0, str(backend_dir))

def main():
    parser = argparse.ArgumentParser(description="Aura Nexus Python Microservices Runner")
    parser.add_argument(
        "--server",
        type=str,
        default="all",
        choices=["all", "gateway", "core", "contact", "ai", "standalone"],
        help="Specify which server to start (default: all)"
    )

    args = parser.parse_args()

    if args.server == "all":
        from src.orchestrator import main as orchestrator_main
        orchestrator_main()
    elif args.server == "gateway":
        from src.servers.gateway_server import start_gateway_server
        start_gateway_server()
    elif args.server == "core":
        from src.servers.core_server import start_core_server
        start_core_server()
    elif args.server == "contact":
        from src.servers.contact_server import start_contact_server
        start_contact_server()
    elif args.server == "ai":
        from src.servers.ai_server import start_ai_server
        start_ai_server()
    elif args.server == "standalone":
        from src.server import start_server
        start_server()

if __name__ == '__main__':
    multiprocessing.freeze_support()
    main()
