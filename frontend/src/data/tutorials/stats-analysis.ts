import type { Tutorial } from '../../types';

export const statsAnalysisTutorial: Tutorial = {
  service: 'stats-analysis',
  title: 'Stats Analysis',
  description: 'Advanced statistical analysis with percentiles, outliers, and summaries',
  steps: [
    {
      id: 'welcome',
      title: 'Welcome to Stats Analysis',
      subtitle: 'Advanced statistics for real-world data analysis',
      content: [
        {
          type: 'concept',
          icon: '🔬',
          title: 'What You\'ll Build',
          category: 'general',
          body: `This final service handles more sophisticated statistical analysis. These techniques are used daily by data scientists to understand and clean their data.

You'll implement percentiles, outlier detection, and a comprehensive summary endpoint.`,
        },
        {
          type: 'concept',
          icon: '📊',
          title: 'The Endpoints You\'ll Create',
          category: 'stats',
          body: `Your service will expose these endpoints on port 8903:

\`GET /health\` - Returns service status
\`POST /percentile\` - Find the value at a given percentile
\`POST /outliers\` - Detect outliers using the IQR method
\`POST /summary\` - Return comprehensive statistics`,
        },
        {
          type: 'callout',
          variant: 'info',
          content: 'This service introduces a new input format - the /percentile endpoint needs an extra parameter!',
        },
      ],
    },
    {
      id: 'setup',
      title: 'Service Setup',
      subtitle: 'Set up your third and final service',
      content: [
        {
          type: 'code',
          language: 'dockerfile',
          filename: 'services/stats-analysis/Dockerfile',
          code: `# Placeholder - builds but doesn't serve anything
# Replace this with your real implementation!
FROM python:3.11-slim
CMD ["python", "-c", "import time; print('Waiting to be built...'); time.sleep(3600)"]
FROM python:3.11-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY main.py .

CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]`,
          removedLines: [1, 2, 3, 4],
          addedLines: [5, 6, 7, 8, 9, 10, 11, 12, 13, 14],
        },
        {
          type: 'code',
          language: 'python',
          filename: 'services/stats-analysis/main.py',
          code: `# Replace this file with your FastAPI implementation!
# See INSTRUCTIONS.md for details
from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI()

class ValuesRequest(BaseModel):
    values: list[float]

class PercentileRequest(BaseModel):
    values: list[float]
    p: float  # The percentile to calculate (0-100)

@app.get("/health")
def health_check():
    return {"status": "ok"}`,
          removedLines: [1, 2],
          addedLines: [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17],
        },
        {
          type: 'callout',
          variant: 'tip',
          content: 'Notice the new \`PercentileRequest\` model with an extra \`p\` parameter for the percentile value.',
        },
      ],
    },
    {
      id: 'adding-cors',
      title: 'Adding CORS Support',
      subtitle: 'Enable browser communication (same as before)',
      content: [
        {
          type: 'concept',
          icon: '🌐',
          title: 'CORS Reminder',
          category: 'fastapi',
          body: `By now you know the drill! CORS middleware is needed so the browser can communicate with this service.

The frontend runs on port 8900, Stats Analysis runs on port 8903 - different origins require CORS.`,
        },
        {
          type: 'code',
          language: 'python',
          filename: 'services/stats-analysis/main.py',
          code: `from fastapi import FastAPI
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

class PercentileRequest(BaseModel):
    values: list[float]
    p: float  # The percentile to calculate (0-100)

@app.get("/health")
def health_check():
    return {"status": "ok"}`,
          addedLines: [2, 7, 8, 9, 10, 11, 12, 13, 14],
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'Stop First!',
          content: 'If docker compose is already running, press **Ctrl+C** in that terminal to stop it before rebuilding.',
        },
        {
          type: 'command',
          command: 'docker compose up --build',
          description: 'Rebuild and start all services',
        },
        {
          type: 'callout',
          variant: 'tip',
          title: 'Second Terminal',
          content: 'Open a **second terminal** to view logs or run tests while docker compose is running.',
        },
        {
          type: 'checkpoint',
          service: 'stats-analysis',
          endpoints: ['health'],
          message: 'Get the service running on port 8903!',
        },
      ],
    },
    {
      id: 'percentile',
      title: 'Percentiles',
      subtitle: 'Find values at specific positions in your data',
      content: [
        {
          type: 'concept',
          icon: '📍',
          title: 'What is a Percentile?',
          category: 'stats',
          body: `A percentile tells you what percentage of values fall below a given point.

• The 50th percentile is the median (half the values are below it)
• The 25th percentile (Q1) has 25% of values below it
• The 75th percentile (Q3) has 75% of values below it

For example, if your test score is at the 90th percentile, you scored higher than 90% of test-takers.`,
        },
        {
          type: 'code',
          language: 'python',
          filename: 'services/stats-analysis/main.py (add this endpoint)',
          code: `@app.post("/percentile")
def calculate_percentile(data: PercentileRequest):
    sorted_values = sorted(data.values)
    n = len(sorted_values)

    # Calculate the index
    index = (data.p / 100) * (n - 1)

    # If index is whole number, return that value
    if index == int(index):
        result = sorted_values[int(index)]
    else:
        # Linear interpolation between two values
        lower = sorted_values[int(index)]
        upper = sorted_values[int(index) + 1]
        fraction = index - int(index)
        result = lower + (upper - lower) * fraction

    return {"result": result}`,
          addedLines: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19],
        },
        {
          type: 'callout',
          variant: 'info',
          title: 'Linear Interpolation',
          content: 'When the percentile falls between two values, we interpolate. This gives us a smooth result rather than jumping between discrete values.',
        },
        {
          type: 'hint',
          hints: [
            'The input should be {"values": [...], "p": 50} for the 50th percentile',
            'You can use numpy.percentile() or statistics.quantiles() if you prefer',
          ],
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'Stop and Rebuild!',
          content: 'Press **Ctrl+C** to stop docker compose, then run `docker compose up --build` to test your new endpoint.',
        },
        {
          type: 'checkpoint',
          service: 'stats-analysis',
          endpoints: ['percentile'],
          message: 'The Dashboard should show the /percentile endpoint as working!',
        },
      ],
    },
    {
      id: 'outliers',
      title: 'Outlier Detection',
      subtitle: 'Find values that don\'t belong',
      content: [
        {
          type: 'concept',
          icon: '🎯',
          title: 'What are Outliers?',
          category: 'stats',
          body: `Outliers are values that are unusually far from the rest of your data. They might be errors, or they might be genuinely unusual observations.

The IQR (Interquartile Range) method is a robust way to detect outliers:
1. Calculate Q1 (25th percentile) and Q3 (75th percentile)
2. IQR = Q3 - Q1
3. Outliers are values below Q1 - 1.5*IQR or above Q3 + 1.5*IQR`,
        },
        {
          type: 'code',
          language: 'python',
          filename: 'services/stats-analysis/main.py (add this endpoint)',
          code: `def get_percentile(values: list[float], p: float) -> float:
    """Helper function to calculate percentile"""
    sorted_vals = sorted(values)
    n = len(sorted_vals)
    index = (p / 100) * (n - 1)
    if index == int(index):
        return sorted_vals[int(index)]
    lower = sorted_vals[int(index)]
    upper = sorted_vals[int(index) + 1]
    return lower + (upper - lower) * (index - int(index))

@app.post("/outliers")
def detect_outliers(data: ValuesRequest):
    q1 = get_percentile(data.values, 25)
    q3 = get_percentile(data.values, 75)
    iqr = q3 - q1

    lower_bound = q1 - 1.5 * iqr
    upper_bound = q3 + 1.5 * iqr

    outliers = [x for x in data.values if x < lower_bound or x > upper_bound]

    return {"result": outliers}`,
          addedLines: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23],
        },
        {
          type: 'callout',
          variant: 'tip',
          content: 'We created a helper function for percentile calculation since we need it multiple times. This is a good practice for code reuse!',
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'Stop and Rebuild!',
          content: 'Press **Ctrl+C** to stop docker compose, then run `docker compose up --build` to test your new endpoint.',
        },
        {
          type: 'checkpoint',
          service: 'stats-analysis',
          endpoints: ['outliers'],
          message: 'The Dashboard should show the /outliers endpoint as working!',
        },
      ],
    },
    {
      id: 'summary',
      title: 'Summary Statistics',
      subtitle: 'Combine everything into one powerful endpoint',
      content: [
        {
          type: 'concept',
          icon: '📋',
          title: 'The Summary Endpoint',
          category: 'stats',
          body: `The summary endpoint returns multiple statistics at once. This is useful for getting a quick overview of your data.

It returns: count, min, max, mean, and std (standard deviation).`,
        },
        {
          type: 'code',
          language: 'python',
          filename: 'services/stats-analysis/main.py (add this endpoint)',
          code: `@app.post("/summary")
def get_summary(data: ValuesRequest):
    n = len(data.values)
    mean = sum(data.values) / n

    # Population standard deviation
    squared_diffs = sum((x - mean) ** 2 for x in data.values)
    std = (squared_diffs / n) ** 0.5

    return {
        "count": n,
        "min": min(data.values),
        "max": max(data.values),
        "mean": mean,
        "std": std
    }`,
          addedLines: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16],
        },
        {
          type: 'callout',
          variant: 'warning',
          content: 'Notice the return format is different! This endpoint returns multiple fields, not just {"result": ...}',
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'Stop and Rebuild!',
          content: 'Press **Ctrl+C** to stop docker compose, then run `docker compose up --build` to test your new endpoint.',
        },
        {
          type: 'checkpoint',
          service: 'stats-analysis',
          endpoints: ['summary'],
          message: 'The Dashboard should show the /summary endpoint as working!',
        },
      ],
    },
    {
      id: 'complete',
      title: 'Congratulations!',
      subtitle: 'You\'ve completed Microservices Foundation!',
      content: [
        {
          type: 'callout',
          variant: 'success',
          title: 'You Did It!',
          content: 'All three microservices are complete! You\'ve built a fully functional statistics API platform.',
        },
        {
          type: 'concept',
          icon: '🏆',
          title: 'Your Achievements',
          category: 'general',
          body: `You've learned and built:

• 3 Docker containers running FastAPI services
• 12 API endpoints covering basic to advanced statistics
• Proper request validation with Pydantic
• Statistical algorithms from scratch

You now understand the fundamentals of Docker and microservices architecture!`,
        },
        {
          type: 'concept',
          icon: '🚀',
          title: 'What\'s Next?',
          category: 'general',
          body: `Now that you have the basics, consider exploring:

• Docker networking and service communication
• Container orchestration with Kubernetes
• API documentation with OpenAPI/Swagger
• Testing with pytest
• CI/CD pipelines for automated deployment`,
        },
        {
          type: 'callout',
          variant: 'tip',
          title: 'Try the Testing Lab!',
          content: 'Head to the Testing Lab tab to experiment with your services using custom data. See your statistics in action!',
        },
        {
          type: 'checkpoint',
          service: 'stats-analysis',
          endpoints: ['percentile', 'outliers', 'summary'],
          message: 'All three services should show as complete in the Dashboard. Well done!',
        },
      ],
    },
  ],
};
