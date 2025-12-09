import type { Tutorial } from '../../types';

export const statsBasicTutorial: Tutorial = {
  service: 'stats-basic',
  title: 'Stats Basic',
  description: 'Learn Docker and FastAPI fundamentals by building a statistics microservice',
  steps: [
    {
      id: 'welcome',
      title: 'Welcome to Stats Basic',
      subtitle: 'Your first microservice for calculating central tendency statistics',
      content: [
        {
          type: 'concept',
          icon: '🎯',
          title: 'What You\'ll Build',
          category: 'general',
          body: `In this tutorial, you'll create a microservice that calculates basic statistics: mean, median, and mode. These are called "measures of central tendency" - they tell us where the "center" of our data lies.

By the end, you'll have a working API that accepts a list of numbers and returns statistical calculations.`,
        },
        {
          type: 'callout',
          variant: 'info',
          title: 'Learning Objectives',
          content: 'You\'ll learn how to write a Dockerfile, create FastAPI endpoints, handle JSON requests and responses, and run your service with Docker Compose.',
        },
        {
          type: 'concept',
          icon: '📊',
          title: 'The Endpoints You\'ll Create',
          category: 'stats',
          body: `Your service will expose these endpoints on port 8901:

\`GET /health\` - Returns service status
\`POST /mean\` - Calculates the average
\`POST /median\` - Finds the middle value
\`POST /mode\` - Finds the most frequent value`,
        },
      ],
    },
    {
      id: 'docker-concepts',
      title: 'Understanding Docker',
      subtitle: 'What containers are and why they matter',
      content: [
        {
          type: 'concept',
          icon: '🐳',
          title: 'What is Docker?',
          category: 'docker',
          body: `Docker lets you package your application with everything it needs to run - code, runtime, libraries, and system tools - into a standardized unit called a container.

Think of it like shipping containers for software. Just as shipping containers standardized global trade by providing a uniform way to transport goods, Docker containers standardize how we deploy software.`,
        },
        {
          type: 'concept',
          icon: '📦',
          title: 'Containers vs Virtual Machines',
          category: 'docker',
          body: `Unlike virtual machines that emulate an entire computer, containers share the host's operating system kernel. This makes them:

• Much faster to start (seconds vs minutes)
• More lightweight (megabytes vs gigabytes)
• More efficient (run many more on same hardware)`,
        },
        {
          type: 'concept',
          icon: '📄',
          title: 'What is a Dockerfile?',
          category: 'docker',
          body: `A Dockerfile is a recipe for building a container image. It's a text file with instructions that Docker follows to create your container.

Each instruction creates a "layer" in your image. Docker caches these layers, so rebuilding is fast when only some parts change.`,
        },
        {
          type: 'callout',
          variant: 'tip',
          content: 'You don\'t need to install Python on your computer! Docker will download a Python image and run your code inside it.',
        },
      ],
    },
    {
      id: 'dockerfile',
      title: 'Writing Your Dockerfile',
      subtitle: 'Create the recipe for your container',
      content: [
        {
          type: 'concept',
          icon: '📝',
          title: 'The Essential Dockerfile Commands',
          category: 'docker',
          body: `Every Dockerfile uses these key commands:

\`FROM\` - Start with a base image (like \`python:3.11-slim\`)
\`WORKDIR\` - Set the working directory inside the container
\`COPY\` - Copy files from your computer into the container
\`RUN\` - Execute commands during build (like \`pip install\`)
\`CMD\` - The command to run when the container starts`,
        },
        {
          type: 'code',
          language: 'dockerfile',
          filename: 'services/stats-basic/Dockerfile',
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
          type: 'callout',
          variant: 'warning',
          title: 'Why 0.0.0.0?',
          content: 'Using \`--host 0.0.0.0\` makes the server listen on all network interfaces, allowing connections from outside the container. Using \`localhost\` or \`127.0.0.1\` would only allow connections from inside the container itself.',
        },
        {
          type: 'hint',
          hints: [
            'The order of COPY commands matters! We copy requirements.txt first and install dependencies before copying the code. This way, Docker can cache the dependency installation layer.',
            'python:3.11-slim is a lightweight Python image. The "slim" variant removes unnecessary files to keep the image small.',
          ],
        },
      ],
    },
    {
      id: 'fastapi-basics',
      title: 'Your First FastAPI App',
      subtitle: 'Create the Python code for your service',
      content: [
        {
          type: 'concept',
          icon: '⚡',
          title: 'What is FastAPI?',
          category: 'fastapi',
          body: `FastAPI is a modern Python web framework that makes building APIs easy. It's:

• Fast to run (one of the fastest Python frameworks)
• Fast to code (automatic validation and documentation)
• Based on standard Python type hints`,
        },
        {
          type: 'code',
          language: 'python',
          filename: 'services/stats-basic/main.py',
          code: `# Replace this file with your FastAPI implementation!
# See INSTRUCTIONS.md for details
from fastapi import FastAPI

app = FastAPI()

@app.get("/health")
def health_check():
    return {"status": "ok"}`,
          removedLines: [1, 2],
          addedLines: [3, 4, 5, 6, 7, 8, 9],
        },
        {
          type: 'concept',
          icon: '🎨',
          title: 'Understanding Decorators',
          category: 'fastapi',
          body: `The \`@app.get("/health")\` line is a decorator. It tells FastAPI:
"When someone makes a GET request to /health, call this function."

The function returns a dictionary, which FastAPI automatically converts to JSON.`,
        },
        {
          type: 'callout',
          variant: 'info',
          content: 'The \`app = FastAPI()\` line creates the application object that uvicorn (from your Dockerfile) will run.',
        },
      ],
    },
    {
      id: 'adding-cors',
      title: 'Adding CORS Support',
      subtitle: 'Allow the browser to communicate with your service',
      content: [
        {
          type: 'concept',
          icon: '🌐',
          title: 'What is CORS?',
          category: 'fastapi',
          body: `CORS (Cross-Origin Resource Sharing) is a security feature built into web browsers.

By default, browsers block web pages from making requests to a different "origin" (domain, protocol, or port). This protects users from malicious websites.

Since our frontend runs on port 8900 and this service runs on port 8901, they're considered different origins.`,
        },
        {
          type: 'code',
          language: 'python',
          filename: 'services/stats-basic/main.py',
          code: `from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# Enable CORS so the browser can talk to this service
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
def health_check():
    return {"status": "ok"}`,
          addedLines: [2, 6, 7, 8, 9, 10, 11, 12, 13],
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'Without CORS',
          content: 'If you skip this step, your service will respond to \`curl\` commands from the terminal, but the browser-based Dashboard will show "Disconnected" because the browser blocks the response.',
        },
        {
          type: 'concept',
          icon: '🔓',
          title: 'What the CORS Settings Mean',
          category: 'fastapi',
          body: `\`allow_origins=["*"]\` - Accept requests from any origin (in production, you'd list specific domains)
\`allow_credentials=True\` - Allow cookies and authentication headers
\`allow_methods=["*"]\` - Allow all HTTP methods (GET, POST, etc.)
\`allow_headers=["*"]\` - Allow all headers in requests`,
        },
      ],
    },
    {
      id: 'build-run',
      title: 'Building & Running',
      subtitle: 'See your container in action',
      content: [
        {
          type: 'concept',
          icon: '🔧',
          title: 'Docker Compose',
          category: 'docker',
          body: `Docker Compose lets you define and run multi-container applications. The \`docker-compose.yaml\` file in this project already defines all three services.

When you run \`docker compose up\`, it builds and starts all services defined in the file.`,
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
          output: `[+] Building 12.3s (9/9) FINISHED
 => [stats-basic] FROM python:3.11-slim
 => [stats-basic] COPY requirements.txt .
 => [stats-basic] RUN pip install -r requirements.txt
 => [stats-basic] COPY main.py .
[+] Running 1/1
 ✔ Container stats-basic  Started`,
        },
        {
          type: 'callout',
          variant: 'info',
          content: 'The \`--build\` flag tells Docker to rebuild the image even if it exists. Use this when you\'ve made changes to your code.',
        },
        {
          type: 'callout',
          variant: 'tip',
          title: 'Second Terminal',
          content: 'Open a **second terminal** to view logs or run tests while docker compose is running.',
        },
        {
          type: 'command',
          command: 'docker compose logs -f stats-basic',
          description: 'View the logs for your service (run in a second terminal)',
        },
        {
          type: 'checkpoint',
          service: 'stats-basic',
          endpoints: ['health'],
          message: 'Your service should now be running! Check the Dashboard to see if stats-basic is detected and the /health endpoint is working.',
        },
      ],
    },
    {
      id: 'mean-endpoint',
      title: 'Implementing /mean',
      subtitle: 'Calculate the average of a list of numbers',
      content: [
        {
          type: 'concept',
          icon: '📐',
          title: 'What is the Mean?',
          category: 'stats',
          body: `The mean (or average) is the sum of all values divided by the count of values.

For example, the mean of [2, 4, 6] is (2 + 4 + 6) / 3 = 4`,
        },
        {
          type: 'concept',
          icon: '📥',
          title: 'Handling POST Requests',
          category: 'fastapi',
          body: `POST requests send data in the request body. We use Pydantic models to define the expected structure:

\`{"values": [1, 2, 3, 4, 5]}\`

FastAPI automatically validates the input and returns helpful error messages if it's wrong.`,
        },
        {
          type: 'code',
          language: 'python',
          filename: 'services/stats-basic/main.py',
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
    return {"status": "ok"}

@app.post("/mean")
def calculate_mean(data: ValuesRequest):
    result = sum(data.values) / len(data.values)
    return {"result": result}`,
          addedLines: [3, 16, 17, 23, 24, 25, 26],
        },
        {
          type: 'callout',
          variant: 'tip',
          content: 'The \`ValuesRequest\` model can be reused for all your endpoints since they all accept the same input format.',
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'Stop and Rebuild!',
          content: 'Press **Ctrl+C** to stop docker compose, then run `docker compose up --build` to test your new endpoint.',
        },
        {
          type: 'checkpoint',
          service: 'stats-basic',
          endpoints: ['mean'],
          message: 'The Dashboard should show the /mean endpoint as working, with the test tube filling up!',
        },
      ],
    },
    {
      id: 'median-endpoint',
      title: 'Implementing /median',
      subtitle: 'Find the middle value in a sorted list',
      content: [
        {
          type: 'concept',
          icon: '📊',
          title: 'What is the Median?',
          category: 'stats',
          body: `The median is the middle value when data is sorted. If there's an even number of values, it's the average of the two middle values.

For [1, 3, 5, 7, 9]: median = 5 (middle value)
For [1, 3, 5, 7]: median = (3 + 5) / 2 = 4`,
        },
        {
          type: 'code',
          language: 'python',
          filename: 'services/stats-basic/main.py (add this endpoint)',
          code: `@app.post("/median")
def calculate_median(data: ValuesRequest):
    sorted_values = sorted(data.values)
    n = len(sorted_values)
    mid = n // 2

    if n % 2 == 0:
        # Even number of values: average the two middle
        result = (sorted_values[mid - 1] + sorted_values[mid]) / 2
    else:
        # Odd number: take the middle value
        result = sorted_values[mid]

    return {"result": result}`,
          addedLines: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14],
        },
        {
          type: 'hint',
          hints: [
            'Remember to sort the values first! The median is based on position in a sorted list.',
            'The // operator is integer division (floor division). 5 // 2 = 2, not 2.5',
            'Python\'s statistics module has a median() function you could use instead!',
          ],
          solution: `from statistics import median as calc_median

@app.post("/median")
def calculate_median(data: ValuesRequest):
    return {"result": calc_median(data.values)}`,
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'Stop and Rebuild!',
          content: 'Press **Ctrl+C** to stop docker compose, then run `docker compose up --build` to test your new endpoint.',
        },
        {
          type: 'checkpoint',
          service: 'stats-basic',
          endpoints: ['median'],
          message: 'The Dashboard should show the /median endpoint as working!',
        },
      ],
    },
    {
      id: 'mode-endpoint',
      title: 'Implementing /mode',
      subtitle: 'Find the most frequent value',
      content: [
        {
          type: 'concept',
          icon: '🔢',
          title: 'What is the Mode?',
          category: 'stats',
          body: `The mode is the value that appears most frequently in a dataset.

For [1, 2, 2, 3, 4]: mode = 2 (appears twice)
For [1, 1, 2, 2, 3]: there are two modes (1 and 2) - return either one`,
        },
        {
          type: 'code',
          language: 'python',
          filename: 'services/stats-basic/main.py (add this endpoint)',
          code: `from collections import Counter

@app.post("/mode")
def calculate_mode(data: ValuesRequest):
    counts = Counter(data.values)
    mode_value = counts.most_common(1)[0][0]
    return {"result": mode_value}`,
          addedLines: [1, 2, 3, 4, 5, 6, 7],
        },
        {
          type: 'concept',
          icon: '🧰',
          title: 'Using Counter',
          category: 'fastapi',
          body: `Python's \`Counter\` class from the \`collections\` module counts occurrences of each element.

\`Counter([1, 2, 2, 3]).most_common(1)\` returns \`[(2, 2)]\` - a list of (value, count) tuples for the most common elements.`,
        },
        {
          type: 'hint',
          hints: [
            'Counter is part of Python\'s standard library - no extra install needed!',
            'most_common(1) returns a list with one tuple: [(value, count)]',
            'You could also use statistics.mode() but it raises an error when there are multiple modes.',
          ],
          solution: `from collections import Counter

@app.post("/mode")
def calculate_mode(data: ValuesRequest):
    counts = Counter(data.values)
    return {"result": counts.most_common(1)[0][0]}`,
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'Stop and Rebuild!',
          content: 'Press **Ctrl+C** to stop docker compose, then run `docker compose up --build` to test your new endpoint.',
        },
        {
          type: 'checkpoint',
          service: 'stats-basic',
          endpoints: ['mode'],
          message: 'The Dashboard should show the /mode endpoint as working!',
        },
      ],
    },
    {
      id: 'complete',
      title: 'Congratulations!',
      subtitle: 'You\'ve completed Stats Basic',
      content: [
        {
          type: 'callout',
          variant: 'success',
          title: 'Achievement Unlocked!',
          content: 'You\'ve built your first Docker microservice! Stats Basic is now complete with all endpoints working.',
        },
        {
          type: 'concept',
          icon: '🎓',
          title: 'What You Learned',
          category: 'general',
          body: `In this tutorial, you learned:

• How Docker containers package applications
• Writing Dockerfiles with FROM, WORKDIR, COPY, RUN, and CMD
• Creating FastAPI endpoints with decorators
• Using Pydantic models for request validation
• Implementing mean, median, and mode calculations`,
        },
        {
          type: 'concept',
          icon: '🚀',
          title: 'Next Up: Stats Spread',
          category: 'general',
          body: `In the next service, you'll build on these foundations to calculate:

• Minimum and maximum values
• Range (max - min)
• Standard deviation

You'll also learn more about handling edge cases and data validation.`,
        },
        {
          type: 'checkpoint',
          service: 'stats-basic',
          endpoints: ['mean', 'median', 'mode'],
          message: 'All endpoints should be working! Check the Dashboard to confirm, then move on to Stats Spread.',
        },
      ],
    },
  ],
};
