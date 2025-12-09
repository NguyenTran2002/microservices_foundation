# Build Me: stats-spread

**Your mission:** Calculate spread statistics for The Unusual Office coworkers!

How spread out is meeting attendance across the team? What's the range of typing speeds? This service measures variability in the data.

---

## Step 1: Update the Dockerfile

Same pattern as stats-basic:

```dockerfile
FROM python:3.11-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY main.py .

CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

---

## Step 2: Implement main.py

Create a FastAPI app with these endpoints:

| Endpoint | Method | Input | Output | Example Use |
|----------|--------|-------|--------|-------------|
| `/health` | GET | - | `{"status": "ok"}` | Check if service is running |
| `/min` | POST | `{"values": [1,2,3]}` | `{"result": 1}` | Youngest coworker age |
| `/max` | POST | `{"values": [1,2,3]}` | `{"result": 3}` | Most meetings survived |
| `/range` | POST | `{"values": [1,2,3]}` | `{"result": 2}` | Spread of coffee consumption |
| `/std` | POST | `{"values": [1,2,3]}` | `{"result": 0.816}` | Variability in typing speed |

### Starter Code

```python
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import math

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

@app.post("/min")
def minimum(data: ValuesRequest):
    return {"result": min(data.values)}

@app.post("/max")
def maximum(data: ValuesRequest):
    return {"result": max(data.values)}

# TODO: Add /range and /std endpoints
```

**Why CORS?** Same as stats-basic - browsers block cross-origin requests by default. This middleware allows the frontend (port 8900) to communicate with this service (port 8902).

---

## Step 3: Rebuild and Test

```bash
# First, stop the running containers (Ctrl+C in the terminal running docker compose)
# Then rebuild and start:
docker compose up --build
```

Check http://localhost:8900 - the stats-spread card should light up!

**Tip:** To view logs for just your service, open a **second terminal** and run:
```bash
docker compose logs -f stats-spread
```

---

## Quick Reference

**Min/Max:** Smallest and largest values
```
min([4, 6, 0, 8, 2]) = 0
max([4, 6, 0, 8, 2]) = 8
```

**Range:** Difference between max and min
```
range([4, 6, 0, 8, 2]) = 8 - 0 = 8
```

**Standard Deviation (Population):** Measure of spread around the mean
```
std([2, 4, 4, 4, 5, 5, 7, 9]) = 2.0

Formula:
1. Calculate mean: μ = 5
2. Square differences: (2-5)², (4-5)², ... = 9, 1, 1, 1, 0, 0, 4, 16
3. Average: 32/8 = 4
4. Square root: √4 = 2.0
```

**Important:** Use population standard deviation (divide by n, not n-1).

---

## Hints

<details>
<summary>Hint 1: Range is simple</summary>

```python
@app.post("/range")
def range_endpoint(data: ValuesRequest):
    result = max(data.values) - min(data.values)
    return {"result": result}
```

Note: We name it `range_endpoint` because `range` is a Python builtin.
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
<summary>Hint 2: Standard deviation from scratch</summary>

```python
import math

@app.post("/std")
def std(data: ValuesRequest):
    n = len(data.values)
    mean = sum(data.values) / n
    variance = sum((x - mean) ** 2 for x in data.values) / n
    result = math.sqrt(variance)
    return {"result": result}
```
</details>

<details>
<summary>Hint 3: Use Python's statistics module</summary>

```python
from statistics import pstdev  # population standard deviation

@app.post("/std")
def std(data: ValuesRequest):
    return {"result": pstdev(data.values)}
```

Note: Use `pstdev` (population), not `stdev` (sample).
</details>

---

**Stop and Rebuild!**

Before moving to the next endpoint, test what you just built:

1. Press **Ctrl+C** in the terminal running docker compose
2. Run: `docker compose up --build`
3. Check the Dashboard at http://localhost:8900
4. Verify the endpoint shows as working before continuing

---

## Test It Yourself

Open a **second terminal** to run these tests while docker compose is running:

```bash
# Test range
curl -X POST http://localhost:8902/range \
  -H "Content-Type: application/json" \
  -d '{"values": [3, 1, 4, 1, 5, 9]}'
# Expected: {"result": 8}

# Test std
curl -X POST http://localhost:8902/std \
  -H "Content-Type: application/json" \
  -d '{"values": [2, 4, 4, 4, 5, 5, 7, 9]}'
# Expected: {"result": 2.0}
```

---

## Next Up

Once all endpoints are green, advance to **stats-analysis** for percentiles, outlier detection, and summary statistics!
