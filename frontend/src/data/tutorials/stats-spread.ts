import type { Tutorial } from '../../types';

export const statsSpreadTutorial: Tutorial = {
  service: 'stats-spread',
  title: 'Stats Spread',
  description: 'Learn about data dispersion by building a service for range and standard deviation',
  steps: [
    {
      id: 'welcome',
      title: 'Welcome to Stats Spread',
      subtitle: 'Measuring how spread out your data is',
      content: [
        {
          type: 'concept',
          icon: '📏',
          title: 'What You\'ll Build',
          category: 'general',
          body: `While Stats Basic told us about the center of data, Stats Spread tells us how spread out it is.

Two datasets can have the same mean but very different spreads. Understanding spread is crucial for data analysis.`,
        },
        {
          type: 'concept',
          icon: '📊',
          title: 'The Endpoints You\'ll Create',
          category: 'stats',
          body: `Your service will expose these endpoints on port 8902:

\`GET /health\` - Returns service status
\`POST /min\` - Finds the minimum value
\`POST /max\` - Finds the maximum value
\`POST /range\` - Calculates max - min
\`POST /std\` - Calculates standard deviation`,
        },
        {
          type: 'callout',
          variant: 'info',
          content: 'This service follows the same patterns as Stats Basic. You\'ll set up the Dockerfile and main.py the same way.',
        },
      ],
    },
    {
      id: 'setup',
      title: 'Service Setup',
      subtitle: 'Get your second service running',
      content: [
        {
          type: 'concept',
          icon: '🔄',
          title: 'Same Pattern, New Service',
          category: 'docker',
          body: `The Dockerfile for Stats Spread is identical to Stats Basic. This is the beauty of containers - consistent patterns across services.`,
        },
        {
          type: 'code',
          language: 'dockerfile',
          filename: 'services/stats-spread/Dockerfile',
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
          filename: 'services/stats-spread/main.py',
          code: `# Replace this file with your FastAPI implementation!
# See INSTRUCTIONS.md for details
from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI()

class ValuesRequest(BaseModel):
    values: list[float]

@app.get("/health")
def health_check():
    return {"status": "ok"}`,
          removedLines: [1, 2],
          addedLines: [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
        },
        {
          type: 'callout',
          variant: 'tip',
          content: 'This is the same structure as Stats Basic - just without the endpoints yet.',
        },
      ],
    },
    {
      id: 'adding-cors',
      title: 'Adding CORS Support',
      subtitle: 'Enable browser communication (same as Stats Basic)',
      content: [
        {
          type: 'concept',
          icon: '🌐',
          title: 'CORS Reminder',
          category: 'fastapi',
          body: `Just like Stats Basic, we need CORS middleware so the browser can communicate with this service.

The frontend runs on port 8900, but Stats Spread runs on port 8902 - different origins require CORS.`,
        },
        {
          type: 'code',
          language: 'python',
          filename: 'services/stats-spread/main.py',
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
          service: 'stats-spread',
          endpoints: ['health'],
          message: 'Your Stats Spread service should now be running on port 8902!',
        },
      ],
    },
    {
      id: 'min-max-range',
      title: 'Min, Max, and Range',
      subtitle: 'The simplest measures of spread',
      content: [
        {
          type: 'concept',
          icon: '⬇️',
          title: 'Understanding Min, Max, and Range',
          category: 'stats',
          body: `These are the simplest measures of spread:

• \`min\`: The smallest value in the dataset
• \`max\`: The largest value in the dataset
• \`range\`: The difference between max and min

For [2, 5, 8, 12, 15]: min=2, max=15, range=13`,
        },
        {
          type: 'code',
          language: 'python',
          filename: 'services/stats-spread/main.py (add these endpoints)',
          code: `@app.post("/min")
def calculate_min(data: ValuesRequest):
    return {"result": min(data.values)}

@app.post("/max")
def calculate_max(data: ValuesRequest):
    return {"result": max(data.values)}

@app.post("/range")
def calculate_range(data: ValuesRequest):
    return {"result": max(data.values) - min(data.values)}`,
          addedLines: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
        },
        {
          type: 'callout',
          variant: 'tip',
          content: 'Python\'s built-in \`min()\` and \`max()\` functions work directly on lists. Simple and efficient!',
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'Stop and Rebuild!',
          content: 'Press **Ctrl+C** to stop docker compose, then run `docker compose up --build` to test your new endpoints.',
        },
        {
          type: 'checkpoint',
          service: 'stats-spread',
          endpoints: ['min', 'max', 'range'],
          message: 'The Dashboard should show all three endpoints (/min, /max, /range) as working!',
        },
      ],
    },
    {
      id: 'std-deviation',
      title: 'Standard Deviation',
      subtitle: 'Measuring average distance from the mean',
      content: [
        {
          type: 'concept',
          icon: '📈',
          title: 'What is Standard Deviation?',
          category: 'stats',
          body: `Standard deviation measures how spread out values are from the mean. A low standard deviation means values are clustered close to the mean; a high one means they're spread far apart.

The formula for population standard deviation:
1. Find the mean
2. Subtract the mean from each value and square the result
3. Find the mean of those squared differences
4. Take the square root`,
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'Population vs Sample',
          content: 'Use population standard deviation (divide by n). The frontend tests expect this. Sample standard deviation divides by n-1 and is used when your data is a sample from a larger population.',
        },
        {
          type: 'code',
          language: 'python',
          filename: 'services/stats-spread/main.py (add this endpoint)',
          code: `@app.post("/std")
def calculate_std(data: ValuesRequest):
    n = len(data.values)
    mean = sum(data.values) / n

    # Sum of squared differences from the mean
    squared_diffs = sum((x - mean) ** 2 for x in data.values)

    # Population standard deviation (divide by n, not n-1)
    variance = squared_diffs / n
    std_dev = variance ** 0.5

    return {"result": std_dev}`,
          addedLines: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
        },
        {
          type: 'hint',
          hints: [
            'You can use Python\'s statistics.pstdev() for population standard deviation',
            'Remember: ** 0.5 is the same as taking the square root',
            'A generator expression (x - mean) ** 2 for x in data.values is memory-efficient for large datasets',
          ],
          solution: `from statistics import pstdev

@app.post("/std")
def calculate_std(data: ValuesRequest):
    return {"result": pstdev(data.values)}`,
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'Stop and Rebuild!',
          content: 'Press **Ctrl+C** to stop docker compose, then run `docker compose up --build` to test your new endpoint.',
        },
        {
          type: 'checkpoint',
          service: 'stats-spread',
          endpoints: ['std'],
          message: 'The Dashboard should show the /std endpoint as working!',
        },
      ],
    },
    {
      id: 'complete',
      title: 'Stats Spread Complete!',
      subtitle: 'You\'ve mastered data dispersion',
      content: [
        {
          type: 'callout',
          variant: 'success',
          title: 'Another One Done!',
          content: 'Stats Spread is complete! You now have two working microservices.',
        },
        {
          type: 'concept',
          icon: '🎓',
          title: 'What You Learned',
          category: 'general',
          body: `In this tutorial, you reinforced your Docker skills and learned:

• How to quickly set up new services with the same pattern
• Simple spread measures: min, max, range
• Standard deviation and why it matters
• Population vs sample standard deviation`,
        },
        {
          type: 'concept',
          icon: '🚀',
          title: 'Next Up: Stats Analysis',
          category: 'general',
          body: `The final service tackles advanced statistics:

• Percentiles (finding the value at a given percentage)
• Outlier detection using the IQR method
• Summary statistics (combining multiple calculations)

This is where it gets really interesting!`,
        },
        {
          type: 'checkpoint',
          service: 'stats-spread',
          endpoints: ['min', 'max', 'range', 'std'],
          message: 'All endpoints should be working! Check the Dashboard and proceed to Stats Analysis.',
        },
      ],
    },
  ],
};
