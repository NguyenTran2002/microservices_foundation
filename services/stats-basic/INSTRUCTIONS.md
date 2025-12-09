# Build Me: stats-basic

**Your mission:** Calculate basic statistics for The Unusual Office coworkers!

Ever wondered what the average coffee consumption is at The Unusual Office? Or which number of dad jokes appears most often? This service will answer those questions.

---

## Step 1: Update the Dockerfile

Replace the placeholder Dockerfile with a real one:

```dockerfile
FROM python:3.11-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY main.py .

CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

**Why 0.0.0.0?** Inside Docker, `localhost` means "this container only". Use `0.0.0.0` to accept connections from outside the container.

---

## Step 2: Implement main.py

Create a FastAPI app with these endpoints:

| Endpoint | Method | Input | Output | Example Use |
|----------|--------|-------|--------|-------------|
| `/health` | GET | - | `{"status": "ok"}` | Check if service is running |
| `/mean` | POST | `{"values": [1,2,3]}` | `{"result": 2.0}` | Average coffee cups per day |
| `/median` | POST | `{"values": [1,2,3]}` | `{"result": 2.0}` | Middle value of ages |
| `/mode` | POST | `{"values": [1,1,2]}` | `{"result": 1}` | Most common plant count |

### Starter Code

```python
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI()

# Enable CORS so the browser can talk to this service
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ValuesRequest(BaseModel):
    values: list[float]

@app.get("/health")
def health():
    return {"status": "ok"}

@app.post("/mean")
def mean(data: ValuesRequest):
    result = sum(data.values) / len(data.values)
    return {"result": result}

# TODO: Add /median and /mode endpoints
```

**Why CORS?** The frontend runs on port 8900, but this service runs on port 8901. Browsers block requests between different ports by default (same-origin policy). CORS middleware tells the browser "it's okay to accept responses from this server."

---

**Stop and Rebuild!**

Before moving to the next endpoint, test what you just built:

1. Press **Ctrl+C** in the terminal running docker compose
2. Run: `docker compose up --build`
3. Check the Dashboard at http://localhost:8900
4. Verify the endpoint shows as working before continuing

---

## Step 3: Rebuild and Test

```bash
# First, stop the running containers (Ctrl+C in the terminal running docker compose)
# Then rebuild and start:
docker compose up --build
```

Open http://localhost:8900 and check the Dashboard - your test tubes should start filling!

**Tip:** To view logs for just your service, open a **second terminal** and run:
```bash
docker compose logs -f stats-basic
```

---

## Quick Reference

**Mean:** Sum of all values divided by count
```
mean([4, 6, 0, 8, 2]) = 20 / 5 = 4.0
```

**Median:** Middle value when sorted (average of two middle values if even count)
```
median([4, 6, 0, 8, 2]) = median([0, 2, 4, 6, 8]) = 4
```

**Mode:** Most frequently occurring value
```
mode([4, 4, 6, 8, 4]) = 4
```

---

## Hints

<details>
<summary>Hint 1: Median implementation</summary>

```python
@app.post("/median")
def median(data: ValuesRequest):
    sorted_values = sorted(data.values)
    n = len(sorted_values)
    mid = n // 2

    if n % 2 == 0:
        result = (sorted_values[mid - 1] + sorted_values[mid]) / 2
    else:
        result = sorted_values[mid]

    return {"result": result}
```
</details>

---

**Stop and Rebuild!**

Before moving to the next endpoint, test what you just built:

1. Press **Ctrl+C** in the terminal running docker compose
2. Run: `docker compose up --build`
3. Check the Dashboard at http://localhost:8900
4. Verify the endpoint shows as working before continuing

---

<details>
<summary>Hint 2: Mode implementation</summary>

```python
from collections import Counter

@app.post("/mode")
def mode(data: ValuesRequest):
    counts = Counter(data.values)
    result = counts.most_common(1)[0][0]
    return {"result": result}
```
</details>

---

**Stop and Rebuild!**

Before moving to the next endpoint, test what you just built:

1. Press **Ctrl+C** in the terminal running docker compose
2. Run: `docker compose up --build`
3. Check the Dashboard at http://localhost:8900
4. Verify the endpoint shows as working before continuing

---

<details>
<summary>Hint 3: Use Python's statistics module</summary>

```python
from statistics import mean as calc_mean, median as calc_median, mode as calc_mode

@app.post("/mean")
def mean(data: ValuesRequest):
    return {"result": calc_mean(data.values)}
```
</details>

---

## Test It Yourself

Open a **second terminal** to run these tests while docker compose is running:

```bash
# Test mean
curl -X POST http://localhost:8901/mean \
  -H "Content-Type: application/json" \
  -d '{"values": [4, 6, 0, 8, 2]}'
# Expected: {"result": 4.0}

# Test median
curl -X POST http://localhost:8901/median \
  -H "Content-Type: application/json" \
  -d '{"values": [4, 6, 0, 8, 2]}'
# Expected: {"result": 4.0}
```

---

## Next Up

Once all endpoints are green on the Dashboard, move on to **stats-spread** to calculate spread statistics like min, max, range, and standard deviation!
