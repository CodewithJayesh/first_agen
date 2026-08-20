import time
import random
import os
import psutil
from datetime import datetime, timezone
from fastapi import FastAPI, status
from fastapi.responses import JSONResponse
from fastapi.middleware.cors import CORSMiddleware
import uvicorn

from ..config.servers_config import SERVERS_CONFIG, FRONTEND_URL
from ..models.ai import AskRequest

PORT = SERVERS_CONFIG['ai']['port']
START_TIME = time.time()
PROCESS = psutil.Process(os.getpid())

app = FastAPI(
    title="Aura Nexus AI Agent & Telemetry Service",
    description="Simulated AI reasoning node and real-time system performance telemetry.",
    version="2.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*", FRONTEND_URL],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

RESPONSES = {
    'glassmorphism': 'Aura Nexus leverages hardware-accelerated backdrop filters, CSS custom property tokens, and sub-pixel border highlights to achieve pure 0-opacity transparent visual ergonomics.',
    'vite': 'Vite leverages native browser ES Modules (ESM) during local development to achieve sub-50ms Hot Module Replacement without bundle overhead.',
    'architecture': 'The system runs a 4-microserver cluster (Gateway :5000, Core :5001, Contact :5002, AI :5003) orchestrated with zero-overhead reverse proxying.',
    'default': 'Aura Nexus AI Agent synthesized analysis for: "{query}". All node clusters are operational with optimal sub-100ms latency.'
}

@app.get("/health")
async def health():
    uptime_sec = int(time.time() - START_TIME)
    try:
        mem_info = PROCESS.memory_info()
        mem_mb = round(mem_info.rss / 1024 / 1024)
    except Exception:
        mem_mb = 45

    return {
        "service": "AI Agent & Telemetry Service",
        "port": PORT,
        "status": "ONLINE",
        "aiEngine": "Nexus Reasoning Core v2.4",
        "activeAgentThreads": 4,
        "memoryUsageMB": mem_mb,
        "uptime": f"{uptime_sec}s",
        "timestamp": datetime.now(timezone.utc).isoformat()
    }

@app.post("/api/ai/ask")
async def handle_ask(payload: AskRequest):
    if not payload.query:
        return JSONResponse(
            status_code=status.HTTP_400_BAD_REQUEST,
            content={"success": False, "error": "Query parameter is required."}
        )

    lower = payload.query.lower()
    if 'glass' in lower or 'transparent' in lower:
        answer = RESPONSES['glassmorphism']
    elif 'vite' in lower or 'react' in lower:
        answer = RESPONSES['vite']
    elif 'architecture' in lower or 'server' in lower or 'backend' in lower:
        answer = RESPONSES['architecture']
    else:
        answer = RESPONSES['default'].format(query=payload.query)

    print(f"\x1b[32m[AI Server]\x1b[0m 🧠 Processed query: \"{payload.query[:35]}...\"")

    return {
        "success": True,
        "agent": "Aura Nexus Autonomous Node",
        "query": payload.query,
        "response": answer,
        "latencyMs": random.randint(30, 54),
        "timestamp": datetime.now(timezone.utc).isoformat()
    }

@app.get("/api/ai/telemetry")
async def get_telemetry():
    try:
        mem_info = PROCESS.memory_info()
        heap_used = round(mem_info.rss / 1024 / 1024)
        total_mem = round(psutil.virtual_memory().total / 1024 / 1024)
    except Exception:
        heap_used = 48
        total_mem = 16384

    return {
        "success": True,
        "timestamp": datetime.now(timezone.utc).isoformat(),
        "telemetry": {
            "activeClusterNodes": 4,
            "clusterHealth": "100% HEALTHY",
            "throughputRequestsSec": f"{random.uniform(850, 970):.1f}",
            "avgLatencyMs": random.randint(22, 31),
            "memory": {
                "heapUsedMB": heap_used,
                "heapTotalMB": total_mem
            }
        }
    }

def start_ai_server():
    print(f"\x1b[32m[AI Server]\x1b[0m 🚀 Running on http://localhost:{PORT}")
    uvicorn.run(app, host="0.0.0.0", port=PORT, log_level="info")

if __name__ == "__main__":
    start_ai_server()
