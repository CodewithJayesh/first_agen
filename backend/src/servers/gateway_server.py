import asyncio
import sys

if hasattr(sys.stdout, 'reconfigure'):
    sys.stdout.reconfigure(encoding='utf-8', errors='replace')
if hasattr(sys.stderr, 'reconfigure'):
    sys.stderr.reconfigure(encoding='utf-8', errors='replace')
from datetime import datetime, timezone
from fastapi import FastAPI, Request, Response
from fastapi.responses import JSONResponse
from fastapi.middleware.cors import CORSMiddleware
import httpx
import uvicorn

from ..config.servers_config import SERVERS_CONFIG, FRONTEND_URL

PORT = SERVERS_CONFIG['gateway']['port']
CORE_PORT = SERVERS_CONFIG['core']['port']
CONTACT_PORT = SERVERS_CONFIG['contact']['port']
AI_PORT = SERVERS_CONFIG['ai']['port']

app = FastAPI(
    title="Aura Nexus API Gateway & Cluster Router",
    description="Unified API Gateway routing traffic across backend microservices.",
    version="2.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*", FRONTEND_URL],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

async def proxy_request(target_base_url: str, path: str, request: Request) -> Response:
    """Async proxy forwarding helper using httpx."""
    # Ensure proper query param forwarding
    query_string = request.url.query
    target_url = f"{target_base_url}{path}"
    if query_string:
        target_url = f"{target_url}?{query_string}"

    try:
        body = await request.body()
        headers = dict(request.headers)
        # Clean host and content-length for proxying
        headers.pop('host', None)
        headers.pop('content-length', None)
        headers['X-Forwarded-By'] = 'Nexus-Gateway-5000'

        async with httpx.AsyncClient(timeout=10.0) as client:
            response = await client.request(
                method=request.method,
                url=target_url,
                headers=headers,
                content=body if body else None
            )

            # Try to return as JSONResponse if content-type is json
            content_type = response.headers.get('content-type', '')
            if 'application/json' in content_type:
                try:
                    return JSONResponse(status_code=response.status_code, content=response.json())
                except Exception:
                    pass

            return Response(
                content=response.content,
                status_code=response.status_code,
                media_type=response.headers.get('content-type', 'application/json')
            )
    except Exception as e:
        print(f"\x1b[31m[Gateway Error]\x1b[0m Failed to reach downstream {target_url}: {str(e)}")
        return JSONResponse(
            status_code=502,
            content={
                "success": False,
                "error": "Bad Gateway - Target Microservice Unavailable",
                "target": target_url,
                "hint": "Ensure all backend cluster microservices are running."
            }
        )

# 1. Gateway Root Overview
@app.get("/")
async def root_overview():
    return {
        "name": "Aura Nexus API Gateway",
        "version": "2.0.0",
        "mode": "Multi-Server Microservice Cluster (Python/FastAPI)",
        "gatewayPort": PORT,
        "clusterNodes": {
            "gateway": f"http://localhost:{PORT}",
            "coreCatalogService": f"http://localhost:{CORE_PORT}",
            "contactInquiryService": f"http://localhost:{CONTACT_PORT}",
            "aiTelemetryService": f"http://localhost:{AI_PORT}"
        },
        "unifiedEndpoints": {
            "clusterStatus": "/api/cluster/status",
            "services": "/api/services",
            "projects": "/api/projects",
            "contact": "/api/contact",
            "consult": "/api/consult",
            "newsletter": "/api/newsletter",
            "aiAsk": "/api/ai/ask",
            "aiTelemetry": "/api/ai/telemetry"
        }
    }

# 2. Cluster Health & Status Aggregator
@app.get("/api/cluster/status")
async def cluster_status():
    async def check_service(key: str, config: dict):
        url = f"http://localhost:{config['port']}/health"
        try:
            async with httpx.AsyncClient(timeout=3.0) as client:
                res = await client.get(url)
                if res.status_code == 200:
                    return {
                        "key": key,
                        "name": config['name'],
                        "port": config['port'],
                        "status": "ONLINE",
                        "data": res.json()
                    }
        except Exception:
            pass
        return {
            "key": key,
            "name": config['name'],
            "port": config['port'],
            "status": "OFFLINE"
        }

    results = await asyncio.gather(
        check_service('core', SERVERS_CONFIG['core']),
        check_service('contact', SERVERS_CONFIG['contact']),
        check_service('ai', SERVERS_CONFIG['ai'])
    )

    all_online = all(s.get('status') == 'ONLINE' for s in results)

    return {
        "cluster": "Aura Nexus Multi-Server Network",
        "gatewayStatus": "ONLINE",
        "gatewayPort": PORT,
        "overallHealth": "100% HEALTHY" if all_online else "DEGRADED",
        "timestamp": datetime.now(timezone.utc).isoformat(),
        "nodes": [
            {
                "key": "gateway",
                "name": SERVERS_CONFIG['gateway']['name'],
                "port": PORT,
                "status": "ONLINE"
            },
            *results
        ]
    }

# 3. Downstream Proxy Routes
# Core Server (:5001)
@app.api_route("/api/services", methods=["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS", "HEAD"])
@app.api_route("/api/services/{path:path}", methods=["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS", "HEAD"])
async def route_services(request: Request, path: str = ""):
    subpath = f"/{path}" if path else ""
    return await proxy_request(f"http://localhost:{CORE_PORT}", f"/api/services{subpath}", request)

@app.api_route("/api/projects", methods=["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS", "HEAD"])
@app.api_route("/api/projects/{path:path}", methods=["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS", "HEAD"])
async def route_projects(request: Request, path: str = ""):
    subpath = f"/{path}" if path else ""
    return await proxy_request(f"http://localhost:{CORE_PORT}", f"/api/projects{subpath}", request)

# Contact Server (:5002)
@app.api_route("/api/contact", methods=["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS", "HEAD"])
@app.api_route("/api/contact/{path:path}", methods=["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS", "HEAD"])
async def route_contact(request: Request, path: str = ""):
    subpath = f"/{path}" if path else ""
    return await proxy_request(f"http://localhost:{CONTACT_PORT}", f"/api/contact{subpath}", request)

@app.api_route("/api/consult", methods=["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS", "HEAD"])
@app.api_route("/api/consult/{path:path}", methods=["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS", "HEAD"])
async def route_consult(request: Request, path: str = ""):
    subpath = f"/{path}" if path else ""
    return await proxy_request(f"http://localhost:{CONTACT_PORT}", f"/api/consult{subpath}", request)

@app.api_route("/api/newsletter", methods=["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS", "HEAD"])
@app.api_route("/api/newsletter/{path:path}", methods=["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS", "HEAD"])
async def route_newsletter(request: Request, path: str = ""):
    subpath = f"/{path}" if path else ""
    return await proxy_request(f"http://localhost:{CONTACT_PORT}", f"/api/newsletter{subpath}", request)

# AI Server (:5003)
@app.api_route("/api/ai", methods=["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS", "HEAD"])
@app.api_route("/api/ai/{path:path}", methods=["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS", "HEAD"])
async def route_ai(request: Request, path: str = ""):
    subpath = f"/{path}" if path else ""
    return await proxy_request(f"http://localhost:{AI_PORT}", f"/api/ai{subpath}", request)

def start_gateway_server():
    print(f"\x1b[36m[Gateway Server]\x1b[0m 🚀 Running on http://localhost:{PORT}")
    uvicorn.run(app, host="0.0.0.0", port=PORT, log_level="info")

if __name__ == "__main__":
    start_gateway_server()
