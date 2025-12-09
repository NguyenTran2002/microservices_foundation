# Build Me: stats-analysis

**Your mission:** Advanced statistical analysis for The Unusual Office!

Who's in the top 10% for dad jokes? Which coworkers are statistical outliers? This service handles the complex stuff.

---

## Step 1: Update the Dockerfile

Same pattern as before:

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
| `/percentile` | POST | `{"values": [...], "p": 90}` | `{"result": 7.5}` | 90th percentile of coffee |
| `/outliers` | POST | `{"values": [...]}` | `{"result": [156]}` | Find outlier dad joke counts |
| `/summary` | POST | `{"values": [...]}` | `{count, min, max, mean, std}` | Full stats summary |

### Starter Code

```python
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from statistics import mean, pstdev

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

class PercentileRequest(BaseModel):
    values: list[float]
    p: float  # Percentile (0-100)

@app.get("/health")
def health():
    return {"status": "ok"}

# TODO: Add /percentile, /outliers, and /summary endpoints
```

**Why CORS?** Same as the other services - browsers block cross-origin requests by default. This middleware allows the frontend (port 8900) to communicate with this service (port 8903).

---

## Step 3: Rebuild and Test

```bash
# First, stop the running containers (Ctrl+C in the terminal running docker compose)
# Then rebuild and start:
docker compose up --build
```

Check http://localhost:8900 - you're almost done with the whole project!

**Tip:** To view logs for just your service, open a **second terminal** and run:
```bash
docker compose logs -f stats-analysis
```

---

## Quick Reference

### Percentile
The p-th percentile is the value below which p% of data falls.

```
values = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
percentile(values, 50) = 5.5  (median)
percentile(values, 90) = 9.1
```

### Outliers (IQR Method)
1. Calculate Q1 (25th percentile) and Q3 (75th percentile)
2. IQR = Q3 - Q1
3. Lower bound = Q1 - 1.5 × IQR
4. Upper bound = Q3 + 1.5 × IQR
5. Values outside these bounds are outliers

```
values = [1, 2, 3, 4, 5, 100]
Q1 = 2, Q3 = 5, IQR = 3
Lower = 2 - 4.5 = -2.5
Upper = 5 + 4.5 = 9.5
Outliers: [100]  (100 > 9.5)
```

### Summary
Return all key statistics in one response:
```json
{
  "count": 20,
  "min": 24,
  "max": 55,
  "mean": 35.1,
  "std": 8.42
}
```

---

## Hints

<details>
<summary>Hint 1: Percentile calculation</summary>

```python
@app.post("/percentile")
def percentile(data: PercentileRequest):
    sorted_values = sorted(data.values)
    n = len(sorted_values)

    # Calculate index
    index = (data.p / 100) * (n - 1)
    lower = int(index)
    upper = lower + 1
    fraction = index - lower

    if upper >= n:
        result = sorted_values[lower]
    else:
        result = sorted_values[lower] + fraction * (sorted_values[upper] - sorted_values[lower])

    return {"result": result}
```
</details>

<details>
<summary>Hint 2: Outliers with IQR</summary>

```python
@app.post("/outliers")
def outliers(data: ValuesRequest):
    sorted_values = sorted(data.values)
    n = len(sorted_values)

    # Calculate Q1 and Q3
    q1_idx = n // 4
    q3_idx = 3 * n // 4
    q1 = sorted_values[q1_idx]
    q3 = sorted_values[q3_idx]

    iqr = q3 - q1
    lower_bound = q1 - 1.5 * iqr
    upper_bound = q3 + 1.5 * iqr

    result = [v for v in data.values if v < lower_bound or v > upper_bound]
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
<summary>Hint 3: Summary endpoint</summary>

```python
from statistics import mean, pstdev

@app.post("/summary")
def summary(data: ValuesRequest):
    return {
        "count": len(data.values),
        "min": min(data.values),
        "max": max(data.values),
        "mean": mean(data.values),
        "std": pstdev(data.values)
    }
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
<summary>Hint 4: Use numpy for percentiles</summary>

Add `numpy` to requirements.txt, then:

```python
import numpy as np

@app.post("/percentile")
def percentile(data: PercentileRequest):
    result = np.percentile(data.values, data.p)
    return {"result": float(result)}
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

## Test It Yourself

Open a **second terminal** to run these tests while docker compose is running:

```bash
# Test percentile (90th percentile)
curl -X POST http://localhost:8903/percentile \
  -H "Content-Type: application/json" \
  -d '{"values": [1,2,3,4,5,6,7,8,9,10], "p": 90}'
# Expected: {"result": 9.1}

# Test outliers
curl -X POST http://localhost:8903/outliers \
  -H "Content-Type: application/json" \
  -d '{"values": [1,2,3,4,5,100]}'
# Expected: {"result": [100]}

# Test summary
curl -X POST http://localhost:8903/summary \
  -H "Content-Type: application/json" \
  -d '{"values": [1,2,3,4,5]}'
# Expected: {"count": 5, "min": 1, "max": 5, "mean": 3.0, "std": 1.414...}
```

---

## Congratulations!

Once all endpoints are green, you've completed Microservices Foundation!

You've learned:
- Writing Dockerfiles
- Building containers with Docker Compose
- Creating REST APIs with FastAPI
- Handling JSON requests and responses
- Implementing statistical calculations

Now try the Testing Lab to analyze The Unusual Office data with your completed services!
