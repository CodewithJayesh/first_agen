import time
import secrets
from datetime import datetime, timezone
from fastapi import FastAPI, status
from fastapi.responses import JSONResponse
from fastapi.middleware.cors import CORSMiddleware
import uvicorn

from ..config.servers_config import SERVERS_CONFIG, FRONTEND_URL
from ..models.contact import ContactRequest, ConsultRequest, NewsletterRequest

PORT = SERVERS_CONFIG['contact']['port']
START_TIME = time.time()

app = FastAPI(
    title="Aura Nexus Contact & Inquiries Service",
    description="Contact, lead intake, consultation booking, and newsletter subscription microservice.",
    version="2.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*", FRONTEND_URL],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

in_memory_submissions = {
    'contacts': [],
    'consultations': [],
    'newsletter': []
}

@app.get("/health")
async def health():
    uptime_sec = int(time.time() - START_TIME)
    return {
        "service": "Contact & Inquiries Service",
        "port": PORT,
        "status": "ONLINE",
        "totalContactsReceived": len(in_memory_submissions['contacts']),
        "totalConsultations": len(in_memory_submissions['consultations']),
        "totalSubscribers": len(in_memory_submissions['newsletter']),
        "uptime": f"{uptime_sec}s",
        "timestamp": datetime.now(timezone.utc).isoformat()
    }

@app.post("/api/contact")
async def handle_contact(payload: ContactRequest):
    if not payload.name or not payload.email or not payload.message:
        return JSONResponse(
            status_code=status.HTTP_400_BAD_REQUEST,
            content={
                "success": False,
                "error": "Name, email, and message are required fields."
            }
        )

    record_id = f"msg_{int(time.time() * 1000)}_{secrets.token_hex(2)}"
    record = {
        "id": record_id,
        "name": payload.name,
        "email": payload.email,
        "category": payload.category or "general",
        "budget": payload.budget or "not-specified",
        "message": payload.message,
        "receivedAt": datetime.now(timezone.utc).isoformat()
    }

    in_memory_submissions['contacts'].append(record)
    short_msg = payload.message[:40] if payload.message else ""
    print(f"\x1b[35m[Contact Server]\x1b[0m 📩 New Inquiry from \"{payload.name}\" <{payload.email}>: \"{short_msg}...\"")

    return JSONResponse(
        status_code=status.HTTP_201_CREATED,
        content={
            "success": True,
            "message": "Your project inquiry has been securely registered in Nexus. Our lead solutions architect will contact you within 24 hours.",
            "submissionId": record["id"]
        }
    )

@app.post("/api/consult")
async def handle_consult(payload: ConsultRequest):
    if not payload.name or not payload.email:
        return JSONResponse(
            status_code=status.HTTP_400_BAD_REQUEST,
            content={
                "success": False,
                "error": "Name and email are required."
            }
        )

    consult_id = f"csl_{int(time.time() * 1000)}"
    consult_record = {
        "id": consult_id,
        "name": payload.name,
        "email": payload.email,
        "serviceInterest": payload.serviceInterest or "Full-Stack React Engineering",
        "notes": payload.notes or "",
        "scheduledAt": datetime.now(timezone.utc).isoformat()
    }

    in_memory_submissions['consultations'].append(consult_record)
    print(f"\x1b[35m[Contact Server]\x1b[0m ✨ Consultation Booked for \"{payload.name}\" <{payload.email}> ({consult_record['serviceInterest']})")

    return JSONResponse(
        status_code=status.HTTP_201_CREATED,
        content={
            "success": True,
            "message": "Consultation request received and queue scheduled.",
            "consultationId": consult_record["id"]
        }
    )

@app.post("/api/newsletter")
async def handle_newsletter(payload: NewsletterRequest):
    if not payload.email or "@" not in payload.email:
        return JSONResponse(
            status_code=status.HTTP_400_BAD_REQUEST,
            content={
                "success": False,
                "error": "A valid email address is required."
            }
        )

    if payload.email not in in_memory_submissions['newsletter']:
        in_memory_submissions['newsletter'].append(payload.email)

    print(f"\x1b[35m[Contact Server]\x1b[0m 📰 New Newsletter Subscriber: <{payload.email}>")

    return JSONResponse(
        status_code=status.HTTP_200_OK,
        content={
            "success": True,
            "message": "Subscribed to Aura Nexus technical dispatches."
        }
    )

def start_contact_server():
    print(f"\x1b[35m[Contact Server]\x1b[0m 🚀 Running on http://localhost:{PORT}")
    uvicorn.run(app, host="0.0.0.0", port=PORT, log_level="info")

if __name__ == "__main__":
    start_contact_server()
