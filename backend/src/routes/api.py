import time
from datetime import datetime, timezone
from typing import Optional
from fastapi import APIRouter, status, Query
from fastapi.responses import JSONResponse
from pydantic import BaseModel

router = APIRouter()
START_TIME = time.time()

class ContactSubmission(BaseModel):
    name: Optional[str] = None
    email: Optional[str] = None
    subject: Optional[str] = None
    message: Optional[str] = None

# Health Check
@router.get("/health")
async def health_check():
    return {
        "status": "healthy",
        "timestamp": datetime.now(timezone.utc).isoformat(),
        "uptime": round(time.time() - START_TIME, 2)
    }

# Mock Services Data
@router.get("/services")
async def get_services():
    return {
        "success": True,
        "data": [
            {
                "id": "web-dev",
                "title": "Full-Stack Web Engineering",
                "description": "Blazing fast, reactive web applications built with modern architectures, micro-frontends, and cloud scalability.",
                "icon": "Code2",
                "tags": ["React", "Node.js", "Vite", "Next.js"]
            },
            {
                "id": "cloud-dev",
                "title": "Cloud Architecture & DevOps",
                "description": "Robust cloud infrastructure, automated CI/CD pipelines, container orchestration, and serverless computing.",
                "icon": "Cloud",
                "tags": ["AWS", "GCP", "Docker", "Kubernetes"]
            },
            {
                "id": "ai-ml",
                "title": "Generative AI & Machine Learning",
                "description": "Custom AI agent systems, intelligent embeddings, LLM orchestration, and smart automation pipelines.",
                "icon": "Sparkles",
                "tags": ["AI Agents", "LLMs", "Vector DB", "Python"]
            },
            {
                "id": "ui-ux",
                "title": "Futuristic UI/UX Design",
                "description": "Glassmorphic, high-conversion, intuitive design systems with pixel-perfect responsive micro-interactions.",
                "icon": "Layers",
                "tags": ["Figma", "Glassmorphism", "Design Systems"]
            }
        ]
    }

# Mock Projects Data
@router.get("/projects")
async def get_projects(category: Optional[str] = Query(None)):
    projects = [
        {
            "id": 1,
            "title": "Nebula Cloud Portal",
            "category": "Cloud",
            "description": "Next-generation cloud telemetry and resource orchestration dashboard with real-time glass charts.",
            "metrics": "99.99% Uptime | <50ms Latency",
            "technologies": ["React", "Vite", "Node.js", "GraphQL"]
        },
        {
            "id": 2,
            "title": "Aura AI Workspace",
            "category": "AI",
            "description": "Collaborative autonomous multi-agent development environment with conversational intelligence.",
            "metrics": "10x Productivity Boost",
            "technologies": ["Python", "FastAPI", "React", "Tailwind/Vanilla"]
        },
        {
            "id": 3,
            "title": "Luminary FinTech Core",
            "category": "Web",
            "description": "Zero-latency institutional crypto and currency trading engine with transparent analytics suite.",
            "metrics": "$120M+ Processed Daily",
            "technologies": ["React", "WebSockets", "Express", "Redis"]
        }
    ]

    if category and category.lower() != 'all':
        filtered = [p for p in projects if p.get('category', '').lower() == category.lower()]
    else:
        filtered = projects

    return {
        "success": True,
        "data": filtered
    }

# Contact Form Endpoint
@router.post("/contact")
async def post_contact(payload: ContactSubmission):
    if not payload.name or not payload.email or not payload.message:
        return JSONResponse(
            status_code=status.HTTP_400_BAD_REQUEST,
            content={
                "success": False,
                "error": "Name, email, and message are required fields."
            }
        )

    print(f"📩 New message received from {payload.name} ({payload.email}): subject={payload.subject}, message={payload.message}")

    return JSONResponse(
        status_code=status.HTTP_201_CREATED,
        content={
            "success": True,
            "message": "Thank you! Your message has been securely received. Our team will reach out within 24 hours."
        }
    )
