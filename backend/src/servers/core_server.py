import time
from datetime import datetime, timezone
from typing import Optional
from fastapi import FastAPI, Query
from fastapi.middleware.cors import CORSMiddleware
import uvicorn

from ..config.servers_config import SERVERS_CONFIG, FRONTEND_URL

PORT = SERVERS_CONFIG['core']['port']
START_TIME = time.time()

app = FastAPI(
    title="Aura Nexus Core Content & Catalog Service",
    description="Core microservice providing capabilities catalog and project portfolio data.",
    version="2.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*", FRONTEND_URL],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

SERVICES_DATA = [
    {
        "id": "web-engineering",
        "title": "Full-Stack React & Vite Engineering",
        "desc": "Blazing fast ESM web applications built with Vite, React, and modular micro-frontends.",
        "category": "Frontend",
        "icon": "Code2",
        "tags": ["React", "Vite", "Vanilla CSS", "WebSockets", "PWA"]
    },
    {
        "id": "ai-agents",
        "title": "Autonomous Multi-Agent AI Ecosystems",
        "desc": "Custom-tailored generative AI agents with tool-calling capabilities and reasoning loops.",
        "category": "AI",
        "icon": "Sparkles",
        "tags": ["Python/Node.js", "LLM Agents", "Vector Memory", "Tool Use"]
    },
    {
        "id": "cloud-microservices",
        "title": "Distributed Cloud Microservices",
        "desc": "Multi-server backend architectures engineered for high-throughput concurrency and zero-downtime.",
        "category": "Cloud",
        "icon": "Cloud",
        "tags": ["Node.js", "Express", "Redis", "Docker", "PostgreSQL"]
    },
    {
        "id": "glass-design-systems",
        "title": "0-Opacity Transparent Glass Design",
        "desc": "Ultra-modern translucent UI systems with GPU-accelerated backdrop blur and kinetic physics.",
        "category": "Design",
        "icon": "Layers",
        "tags": ["Glassmorphism", "Design Tokens", "Figma", "UI Physics"]
    }
]

PROJECTS_DATA = [
    {
        "id": 1,
        "title": "Nebula Cloud Telemetry",
        "category": "cloud",
        "desc": "Distributed real-time cluster monitoring platform streaming metrics from 50,000+ nodes.",
        "metric": "99.999% SLA • <30ms Latency",
        "tech": ["React", "Vite", "Node.js", "WebSockets", "Chart.js"]
    },
    {
        "id": 2,
        "title": "Aura AI Multi-Agent Studio",
        "category": "ai",
        "desc": "Collaborative development environment where engineers pair-program alongside autonomous AI agents.",
        "metric": "4.8x Dev Velocity Boost",
        "tech": ["React 18", "Vite", "Python Engine", "Vector Memory", "FastAPI"]
    },
    {
        "id": 3,
        "title": "Luminary Quantum FinTech Core",
        "category": "web",
        "desc": "Institutional cryptocurrency and high-frequency asset trading terminal with zero latency.",
        "metric": "$250M+ Daily Volume",
        "tech": ["React", "Vite", "Express", "Redis", "Tailored CSS"]
    },
    {
        "id": 4,
        "title": "Pulse CyberSec Radar",
        "category": "cloud",
        "desc": "Zero-trust intrusion detection and automated threat remediation suite for modern hybrid clouds.",
        "metric": "Zero Breaches • Real-Time",
        "tech": ["Node.js", "Express", "React", "eBPF", "Docker"]
    }
]

@app.get("/health")
async def health():
    uptime_sec = int(time.time() - START_TIME)
    return {
        "service": "Core Content Service",
        "port": PORT,
        "status": "ONLINE",
        "uptime": f"{uptime_sec}s",
        "timestamp": datetime.now(timezone.utc).isoformat()
    }

@app.get("/api/services")
async def get_services():
    return {
        "success": True,
        "count": len(SERVICES_DATA),
        "data": SERVICES_DATA
    }

@app.get("/api/projects")
async def get_projects(category: Optional[str] = Query(None)):
    if category and category != 'all':
        filtered = [p for p in PROJECTS_DATA if p.get('category') == category]
    else:
        filtered = PROJECTS_DATA

    return {
        "success": True,
        "count": len(filtered),
        "data": filtered
    }

def start_core_server():
    print(f"\x1b[34m[Core Server]\x1b[0m 🚀 Running on http://localhost:{PORT}")
    uvicorn.run(app, host="0.0.0.0", port=PORT, log_level="info")

if __name__ == "__main__":
    start_core_server()
