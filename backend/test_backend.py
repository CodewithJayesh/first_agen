import sys
if hasattr(sys.stdout, 'reconfigure'):
    sys.stdout.reconfigure(encoding='utf-8', errors='replace')

import urllib.request
import json

def test(url, method='GET', data=None):
    req = urllib.request.Request(url, method=method)
    if data:
        req.add_header('Content-Type', 'application/json')
        body = json.dumps(data).encode('utf-8')
    else:
        body = None
    try:
        with urllib.request.urlopen(req, data=body, timeout=5) as res:
            res_data = json.loads(res.read().decode('utf-8'))
            print(f"[SUCCESS {res.status}] {method} {url}")
            print("   Response:", json.dumps(res_data, indent=2)[:200], "...\n")
            return True
    except Exception as e:
        print(f"[FAIL] {method} {url} Error: {e}\n")
        return False

print("=== VERIFYING PYTHON FASTAPI MICROSERVICE CLUSTER ===\n")

all_passed = True
all_passed &= test("http://localhost:5000/")
all_passed &= test("http://localhost:5000/api/cluster/status")
all_passed &= test("http://localhost:5000/api/services")
all_passed &= test("http://localhost:5000/api/projects?category=cloud")
all_passed &= test("http://localhost:5000/api/contact", "POST", {
    "name": "Alex Vance",
    "email": "alex@example.com",
    "category": "ai-agents",
    "budget": "$15k - $50k",
    "message": "We need an autonomous AI backend cluster built in Python."
})
all_passed &= test("http://localhost:5000/api/consult", "POST", {
    "name": "Sarah Connor",
    "email": "sarah@example.com",
    "serviceInterest": "Autonomous Multi-Agent AI Ecosystems",
    "notes": "Urgent timeline"
})
all_passed &= test("http://localhost:5000/api/newsletter", "POST", {
    "email": "subscriber@nexus.dev"
})
all_passed &= test("http://localhost:5000/api/ai/ask", "POST", {
    "query": "Explain the multi-server microservice architecture"
})
all_passed &= test("http://localhost:5000/api/ai/telemetry")
all_passed &= test("http://localhost:5000/api/vision/status")

# Also test direct ports
print("=== VERIFYING DIRECT MICROSERVICE PORTS ===")
all_passed &= test("http://localhost:5001/health")
all_passed &= test("http://localhost:5002/health")
all_passed &= test("http://localhost:5003/health")
all_passed &= test("http://localhost:5004/health")

if all_passed:
    print("\n🎉 ALL TESTS PASSED SUCCESSFULLY! Python backend is 100% operational.")
else:
    print("\n⚠️ SOME TESTS FAILED.")
