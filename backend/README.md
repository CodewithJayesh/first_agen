# Aura Nexus Python Microservices Backend Architecture

High-performance, asynchronous Multi-Server Microservice Cluster built with **FastAPI**, **Uvicorn**, **Pydantic**, and **HTTPX**.

---

## 🏛 Architecture Overview

| Microservice | Port | Role / Responsibilities | Interactive Docs |
|---|---|---|---|
| **Gateway Server** | `5000` | Unified API Gateway, reverse proxying, cluster health aggregation | [`/docs`](http://localhost:5000/docs) |
| **Core Service** | `5001` | Content, Services catalog, and Portfolio projects | [`/docs`](http://localhost:5001/docs) |
| **Contact Service** | `5002` | Project inquiries, Consultation bookings, and Newsletter subscriptions | [`/docs`](http://localhost:5002/docs) |
| **AI Node Service** | `5003` | Simulated AI reasoning node and real-time system performance telemetry | [`/docs`](http://localhost:5003/docs) |

---

## 🚀 Quickstart

### 1. Set Up Virtual Environment

```bash
# Windows
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt

# Linux / macOS
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

### 2. Launch the Entire Cluster (All 4 Servers)

```bash
# Run orchestrator (Boots Gateway :5000, Core :5001, Contact :5002, AI :5003)
python run.py

# Or directly:
python src/orchestrator.py
```

### 3. Launch Individual Microservices (Optional)

```bash
python run.py --server gateway    # Port 5000
python run.py --server core       # Port 5001
python run.py --server contact    # Port 5002
python run.py --server ai         # Port 5003
python run.py --server standalone # Port 5000 (Monolithic single-process)
```

---

## 🔌 API Endpoints Summary

### Gateway (`http://localhost:5000`)
- `GET /` - Gateway overview & cluster node discovery
- `GET /api/cluster/status` - Aggregated live health of all cluster microservices
- `GET /api/services` -> Proxied to Core (:5001)
- `GET /api/projects` -> Proxied to Core (:5001)
- `POST /api/contact` -> Proxied to Contact (:5002)
- `POST /api/consult` -> Proxied to Contact (:5002)
- `POST /api/newsletter` -> Proxied to Contact (:5002)
- `POST /api/ai/ask` -> Proxied to AI (:5003)
- `GET /api/ai/telemetry` -> Proxied to AI (:5003)
