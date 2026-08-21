import sys
import os
import time
import signal
import multiprocessing
from pathlib import Path
import uvicorn
import colorama

# Configure stdout/stderr for utf-8 on Windows
if hasattr(sys.stdout, 'reconfigure'):
    sys.stdout.reconfigure(encoding='utf-8', errors='replace')
if hasattr(sys.stderr, 'reconfigure'):
    sys.stderr.reconfigure(encoding='utf-8', errors='replace')

# Initialize colorama for Windows terminal colors
colorama.init(autoreset=True)

# Add parent directory to sys.path so imports work seamlessly
backend_dir = Path(__file__).resolve().parent.parent
if str(backend_dir) not in sys.path:
    sys.path.insert(0, str(backend_dir))

import socket
from src.config.servers_config import SERVERS_CONFIG

def is_port_in_use(port: int) -> bool:
    """Check if a local port is already bound."""
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
        s.settimeout(0.5)
        return s.connect_ex(('127.0.0.1', port)) == 0

def run_gateway():
    from src.servers.gateway_server import app
    port = SERVERS_CONFIG['gateway']['port']
    uvicorn.run(app, host="0.0.0.0", port=port, log_level="warning")

def run_core():
    from src.servers.core_server import app
    port = SERVERS_CONFIG['core']['port']
    uvicorn.run(app, host="0.0.0.0", port=port, log_level="warning")

def run_contact():
    from src.servers.contact_server import app
    port = SERVERS_CONFIG['contact']['port']
    uvicorn.run(app, host="0.0.0.0", port=port, log_level="warning")

def run_ai():
    from src.servers.ai_server import app
    port = SERVERS_CONFIG['ai']['port']
    uvicorn.run(app, host="0.0.0.0", port=port, log_level="warning")

def main():
    print('\n=============================================================')
    print('⚡ \x1b[1m\x1b[36mAURA NEXUS MULTI-SERVER CLUSTER ORCHESTRATOR (PYTHON)\x1b[0m ⚡')
    print('=============================================================\n')

    # 1. Pre-check port availability
    busy_ports = [
        (name, cfg['port'])
        for name, cfg in SERVERS_CONFIG.items()
        if is_port_in_use(cfg['port'])
    ]
    if busy_ports:
        print('\x1b[31m[Port Conflict Error]\x1b[0m The following ports are already in use:')
        for name, port in busy_ports:
            print(f"  • {name.capitalize()} Service (Port {port})")
        print('\n💡 Hint: Another instance of the backend is already running.')
        print('   Stop the previous process before starting a new cluster.\n')
        sys.exit(1)

    processes = []
    try:
        # Start microservices in separate processes
        p_core = multiprocessing.Process(target=run_core, name="CoreServer")
        p_contact = multiprocessing.Process(target=run_contact, name="ContactServer")
        p_ai = multiprocessing.Process(target=run_ai, name="AiServer")
        p_gateway = multiprocessing.Process(target=run_gateway, name="GatewayServer")

        processes = [p_core, p_contact, p_ai, p_gateway]

        for p in processes:
            p.daemon = True
            p.start()

        # Allow servers brief moment to bind sockets
        time.sleep(0.8)

        print('-------------------------------------------------------------')
        print('✨ \x1b[32mAll 4 Backend Microservers successfully initialized:\x1b[0m')
        print(f" 1. Gateway Server  : \x1b[36mhttp://localhost:{SERVERS_CONFIG['gateway']['port']}\x1b[0m (Unified Ingress)")
        print(f" 2. Core Service    : \x1b[34mhttp://localhost:{SERVERS_CONFIG['core']['port']}\x1b[0m (Catalog & Content)")
        print(f" 3. Contact Service : \x1b[35mhttp://localhost:{SERVERS_CONFIG['contact']['port']}\x1b[0m (Inquiries & Dispatch)")
        print(f" 4. AI Node Service : \x1b[32mhttp://localhost:{SERVERS_CONFIG['ai']['port']}\x1b[0m (AI Reasoning & Telemetry)")
        print('-------------------------------------------------------------\n')
        print('💡 Interactive API Docs (Swagger UI) available at:')
        print(f"    • Gateway : http://localhost:{SERVERS_CONFIG['gateway']['port']}/docs")
        print(f"    • Core    : http://localhost:{SERVERS_CONFIG['core']['port']}/docs")
        print(f"    • Contact : http://localhost:{SERVERS_CONFIG['contact']['port']}/docs")
        print(f"    • AI      : http://localhost:{SERVERS_CONFIG['ai']['port']}/docs\n")
        print('Press Ctrl+C to stop all cluster servers.\n')

        # Monitor processes cleanly
        stopped_processes = set()
        while True:
            time.sleep(1)
            for p in processes:
                if not p.is_alive() and p.name not in stopped_processes:
                    stopped_processes.add(p.name)
                    print(f"\x1b[31m[Cluster Alert]\x1b[0m Process {p.name} stopped (exit code: {p.exitcode}).")
            if len(stopped_processes) == len(processes):
                print("\n🛑 All cluster processes have exited.")
                break

    except (KeyboardInterrupt, SystemExit):
        print('\n🛑 Shutting down all cluster servers gracefully...')
        for p in processes:
            if p.is_alive():
                p.terminate()
                p.join(timeout=2)
        print('✅ All cluster servers stopped.\n')

if __name__ == '__main__':
    multiprocessing.freeze_support()
    main()
