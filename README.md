# Microservices Foundation *via Stats Playground*

**Learn Docker and microservices by analyzing The Unusual Office** - a quirky dataset of 20 fictional coworkers with questionable coffee habits and impressive dad joke counts.

## Prerequisites

### Install Docker Desktop

Before you begin, you need Docker Desktop installed on your computer.

**macOS:**
1. Download Docker Desktop from https://www.docker.com/products/docker-desktop/
2. Open the downloaded .dmg file and drag Docker to your Applications folder
3. Launch Docker Desktop from Applications
4. Wait for Docker to start (look for the whale icon in your menu bar)
5. Verify installation in terminal: `docker --version`

**Windows:**
1. Download Docker Desktop from https://www.docker.com/products/docker-desktop/
2. Run the installer (Docker Desktop Installer.exe)
3. Follow the installation wizard (you may need to enable WSL 2)
4. Restart your computer when prompted
5. Launch Docker Desktop from the Start menu
6. Verify installation in PowerShell or Command Prompt: `docker --version`

**Linux:**
1. Follow the installation instructions for your distribution at https://docs.docker.com/engine/install/
2. Verify installation: `docker --version`
3. Add your user to the docker group: `sudo usermod -aG docker $USER`
4. Log out and back in for the group changes to take effect

## Quick Start

**First, ensure Docker Desktop is running.** (Look for the whale icon in your system tray.)

```bash
# 1. Navigate to this directory
cd microservices_foundation

# 2. Start all services
docker compose up --build

# 3. Open your browser to http://localhost:8900
```

That's it! The frontend will guide you through building three backend services.

## What You'll Learn

- **Docker:** Write Dockerfiles, build images, understand containers
- **Docker Compose:** Multi-service orchestration, port mapping, networking
- **FastAPI:** Create REST endpoints, handle JSON, validate input
- **Microservices:** Service independence, health checks, API contracts

## The Unusual Office

Your dataset: 20 quirky coworkers with interesting metrics.

| Name                   | Coffee/Day | Meetings Survived | Dad Jokes | Socks Match? |
| ---------------------- | ---------- | ----------------- | --------- | ------------ |
| Luna Lovecraft         | 4          | 12                | 3         | No           |
| Chad Thunderfoot       | 8          | 3                 | 156       | No           |
| Gary Spreadsheet       | 7          | 89                | 2         | Yes          |
| Prudence Pennywhistle  | 2          | 156               | 12        | Yes          |
| *...16 more coworkers* |            |                   |           |              |

Your mission: Build services to calculate statistics on this data!

## The Three Services

### 1. Stats Basic (Port 8901)
Calculate central tendency: mean, median, mode

```bash
# Example: What's the average coffee consumption?
POST /mean {"values": [4, 8, 7, 2, ...]}
→ {"result": 4.5}
```

### 2. Stats Spread (Port 8902)
Calculate spread: min, max, range, standard deviation

```bash
# Example: What's the range of meetings survived?
POST /range {"values": [12, 3, 89, 156, ...]}
→ {"result": 153}
```

### 3. Stats Analysis (Port 8903)
Advanced analysis: percentile, outliers, summary

```bash
# Example: Who's an outlier in dad jokes?
POST /outliers {"values": [3, 156, 2, 12, ...]}
→ {"result": [156]}
```

## How It Works

1. **Frontend is ready** - A React app that knows what to expect from each service
2. **Backends are placeholders** - They build but don't serve anything yet
3. **You implement them** - Follow the tutorials, write real code
4. **Dashboard shows progress** - Test tubes fill as endpoints come online
5. **Testing Lab** - Interactive tool to test your implementations

## Project Structure

```
microservices_foundation/
├── docker-compose.yaml       # Orchestrates all services
├── frontend/                 # Pre-built React app (don't modify)
│   ├── src/                  # Frontend source code
│   ├── Dockerfile            # Frontend container config
│   └── package.json          # Node dependencies
└── services/
    ├── stats-basic/          # Build this first
    │   ├── Dockerfile        # Replace the placeholder
    │   ├── main.py           # Implement endpoints here
    │   ├── requirements.txt  # Python dependencies
    │   └── INSTRUCTIONS.md   # Step-by-step guide
    ├── stats-spread/         # Build this second
    └── stats-analysis/       # Build this third
```

## Learning Path

### Step 1: Build stats-basic
- Open `services/stats-basic/INSTRUCTIONS.md`
- Replace placeholder Dockerfile with real Python container
- Implement /mean, /median, /mode endpoints
- Test in Dashboard

### Step 2: Build stats-spread
- Open `services/stats-spread/INSTRUCTIONS.md`
- Follow same pattern as stats-basic
- Implement /min, /max, /range, /std endpoints

### Step 3: Build stats-analysis
- Open `services/stats-analysis/INSTRUCTIONS.md`
- Implement /percentile, /outliers, /summary endpoints
- Complete the project!

## Useful Commands

```bash
# Stop running containers (or press Ctrl+C in the terminal running docker compose)
docker compose down

# Rebuild after making changes
docker compose up --build

# Check what's running
docker compose ps
```

### Second Terminal Commands

Open a **second terminal** to run these commands while docker compose is running:

```bash
# View logs for a specific service
docker compose logs -f stats-basic

# Test an endpoint directly
curl -X POST http://localhost:8901/mean \
  -H "Content-Type: application/json" \
  -d '{"values": [1, 2, 3, 4, 5]}'
```

## FAQ

**Q: The frontend shows "Service not connected" - is that bad?**
A: No! That's expected. The services are placeholders until you implement them.

**Q: Do I need Python installed locally?**
A: No! Docker handles everything. Your code runs inside containers.

**Q: Why use 0.0.0.0 instead of localhost in Docker?**
A: Inside Docker, `localhost` means "this container only". Use `0.0.0.0` to accept connections from outside the container.

**Q: Can I modify the frontend?**
A: You can, but you don't need to! Focus on building the backend services.

**Q: What if I get stuck?**
A: Each `INSTRUCTIONS.md` file has hints. Read error messages carefully - they're often very helpful!

**Q: The frontend isn't loading at localhost:8900**
A: Check that Docker Desktop is running and `docker compose ps` shows all services as "Up".

**Q: Which Python version should I use?**
A: The Dockerfile examples use Python 3.11, but any version 3.8+ should work fine.

**Q: Do I need to know React/TypeScript?**
A: No! The frontend is pre-built. You only need to implement the Python backend services.

## Troubleshooting

### "Docker daemon not running"
**Problem:** Docker commands fail with "Cannot connect to the Docker daemon"

**Solution:**
- Start the Docker Desktop application
- Wait for it to fully initialize (whale icon should be visible)
- Try your command again

### Port Already in Use
**Problem:** Error like "port 8900 is already allocated"

**Solution:**
```bash
# Stop all running containers
docker compose down

# Or find what's using the port (macOS/Linux)
lsof -i :8900

# Or find what's using the port (Windows PowerShell)
netstat -ano | findstr :8900
```

### "Permission denied" on Linux
**Problem:** Docker commands require sudo

**Solution:**
```bash
# Add yourself to the docker group
sudo usermod -aG docker $USER

# Log out and back in for changes to take effect
# Or run: newgrp docker
```

### Changes Not Reflected After Rebuild
**Problem:** Modified code but nothing changed

**Solution:**
```bash
# 1. Stop containers completely
docker compose down

# 2. Rebuild from scratch
docker compose up --build

# 3. If still not working, remove old images
docker compose down --rmi all
docker compose up --build
```

### Service Won't Start
**Problem:** One service keeps restarting

**Solution:**
```bash
# Check logs for the specific service
docker compose logs stats-basic

# Common issues:
# - Syntax error in Python code
# - Missing dependencies in requirements.txt
# - Wrong port in CMD line (should be 8000)
# - Using 'localhost' instead of '0.0.0.0'
```

### Frontend Loads But Shows All Services Disconnected
**Problem:** Frontend works but can't reach backends

**Solution:**
1. Check all services are running: `docker compose ps`
2. Verify backend ports: `curl http://localhost:8901/health`
3. Check Docker network: `docker compose logs frontend`
4. Ensure you're using 0.0.0.0 (not localhost) in service CMD

### "Module not found" Error in Python Service
**Problem:** Import fails even though package is in requirements.txt

**Solution:**
```bash
# 1. Make sure requirements.txt is copied BEFORE pip install in Dockerfile
# 2. Rebuild completely
docker compose down
docker compose up --build
```

## Next Steps

Once you complete all three services:
- Experiment with the Testing Lab
- Analyze different columns of The Unusual Office data
- Try modifying the services to add new endpoints
- Learn about Docker networking and volumes
- Explore Docker Compose advanced features

## Tips for Success

1. **Read error messages carefully** - They usually tell you exactly what's wrong
2. **Check the dashboard** - Green test tubes mean working endpoints
3. **Use the Testing Lab** - Compare your results to expected values
4. **Test incrementally** - Don't write all endpoints at once
5. **Follow the hints** - Each INSTRUCTIONS.md has collapsible hint sections
6. **Check the logs** - `docker compose logs -f <service-name>` shows real-time output

---

Built with React, FastAPI, and Docker. Happy learning!
