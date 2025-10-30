# 🚀 Step-by-Step Deployment Guide

This guide provides detailed instructions for deploying the Task Manager application from development to production.

## 📋 Table of Contents
1. [Prerequisites Setup](#prerequisites-setup)
2. [Local Development](#local-development)
3. [Docker Deployment](#docker-deployment)
4. [Azure AKS Deployment](#azure-aks-deployment)
5. [GitHub Setup](#github-setup)
6. [Verification & Testing](#verification--testing)

---

## Prerequisites Setup

### Required Software
- [ ] Node.js v18+ installed ([Download](https://nodejs.org/))
- [ ] Docker Desktop installed ([Download](https://www.docker.com/products/docker-desktop))
- [ ] Git installed ([Download](https://git-scm.com/))
- [ ] Azure CLI installed ([Download](https://docs.microsoft.com/en-us/cli/azure/install-azure-cli))
- [ ] kubectl installed ([Download](https://kubernetes.io/docs/tasks/tools/))

### Required Accounts
- [ ] Docker Hub account (free) - [Sign up](https://hub.docker.com/)
- [ ] GitHub account (free) - [Sign up](https://github.com/)
- [ ] Azure account (student/free tier) - [Sign up](https://azure.microsoft.com/free/students/)

---

## 1️⃣ Local Development (2 Marks)

### Step 1: Install Dependencies
```powershell
# Navigate to project directory
cd "C:\Users\USER\OneDrive - Higher Education Commission\Desktop\hamza\task-manager"

# Navigate to backend folder
cd backend

# Install Node.js dependencies
npm install
```

**Expected Output:**
```
added 50 packages in 5s
```

### Step 2: Start MongoDB
```powershell
# Option 1: Using Docker (Recommended)
docker run -d -p 27017:27017 --name mongodb mongo:7.0

# Option 2: Using Docker Compose
cd ..
docker-compose up -d mongodb
```

**Verification:**
```powershell
docker ps
# Should show mongodb container running
```

### Step 3: Run Application
```powershell
cd backend
npm start
```

**Expected Output:**
```
🚀 Server is running on port 5000
✅ MongoDB Connected Successfully
📡 API endpoint: http://localhost:5000/api/tasks
🌐 Frontend: http://localhost:5000
```

### Step 4: Test Application
1. Open browser: `http://localhost:5000`
2. Add a task with title and description
3. Verify task appears in the list
4. Delete the task

**📸 Screenshot 1**: Take screenshot of working application

---

## 2️⃣ Docker Deployment (8 Marks)

### Step 1: Review Dockerfile (3 Marks)
The Dockerfile is already created. Review it:
```powershell
# View Dockerfile content
Get-Content Dockerfile
```

**Key Components:**
- Base image: node:18-alpine
- Working directory: /app
- Dependency installation
- Application files copy
- Port exposure: 5000
- Health check configured

### Step 2: Build Docker Image (3 Marks)
```powershell
# Navigate to project root
cd "C:\Users\USER\OneDrive - Higher Education Commission\Desktop\hamza\task-manager"

# Build Docker image
docker build -t task-manager:v1.0 .
```

**Expected Output:**
```
[+] Building 45.2s (12/12) FINISHED
Successfully built abc123def456
Successfully tagged task-manager:v1.0
```

**Verification:**
```powershell
docker images | Select-String "task-manager"
```

**📸 Screenshot 2**: Docker build success

### Step 3: Run Container Locally (3 Marks)
```powershell
# Using Docker Compose (includes MongoDB)
docker-compose up -d

# Verify containers are running
docker ps
```

**Expected Output:**
```
CONTAINER ID   IMAGE              STATUS          PORTS
abc123         task-manager-app   Up 10 seconds   0.0.0.0:5000->5000/tcp
def456         mongo:7.0          Up 15 seconds   0.0.0.0:27017->27017/tcp
```

**Test Application:**
1. Open: `http://localhost:5000`
2. Add and delete tasks to verify functionality

**📸 Screenshot 3**: Docker containers running

### Step 4: Push to Docker Hub (2 Marks)

#### Login to Docker Hub
```powershell
docker login
# Enter your Docker Hub username and password
```

#### Tag Image
```powershell
# Replace YOUR_USERNAME with your Docker Hub username
docker tag task-manager:v1.0 YOUR_USERNAME/task-manager:v1.0
docker tag task-manager:v1.0 YOUR_USERNAME/task-manager:latest
```

#### Push Image
```powershell
docker push YOUR_USERNAME/task-manager:v1.0
docker push YOUR_USERNAME/task-manager:latest
```

**Expected Output:**
```
v1.0: Pushed
latest: Pushed
```

**Verification:**
1. Go to `https://hub.docker.com/r/YOUR_USERNAME/task-manager`
2. Verify image is visible

**📸 Screenshot 4**: Docker Hub repository with image

---

## 3️⃣ Azure AKS Deployment (10 Marks)

### Step 1: Create AKS Cluster (3 Marks)

#### Using Azure Portal (Recommended for Students):

1. **Login to Azure Portal**
   - Go to https://portal.azure.com
   - Sign in with your account

2. **Create Resource Group**
   - Search "Resource groups"
   - Click "Create"
   - Name: `task-manager-rg`
   - Region: `East US` (or nearest)
   - Click "Review + Create" → "Create"

3. **Create AKS Cluster**
   - Search "Kubernetes services"
   - Click "Create" → "Kubernetes cluster"
   
   **Basics Tab:**
   - Resource group: `task-manager-rg`
   - Cluster name: `task-manager-aks`
   - Region: `East US`
   - Kubernetes version: Latest stable
   - Node size: `Standard_B2s` (2 vCPUs, 4GB RAM)
   - Node count: `2`
   
   **Networking Tab:**
   - Network configuration: `kubenet`
   - DNS name prefix: Auto-generated
   
   **Review + Create:**
   - Review settings
   - Click "Create"
   - Wait 5-10 minutes

**📸 Screenshot 5**: AKS cluster creation in progress

#### Using Azure CLI (Alternative):
```powershell
# Login to Azure
az login

# Create resource group
az group create --name task-manager-rg --location eastus

# Create AKS cluster
az aks create `
  --resource-group task-manager-rg `
  --name task-manager-aks `
  --node-count 2 `
  --node-vm-size Standard_B2s `
  --enable-managed-identity `
  --generate-ssh-keys
```

### Step 2: Connect to AKS Cluster
```powershell
# Get AKS credentials
az aks get-credentials --resource-group task-manager-rg --name task-manager-aks

# Verify connection
kubectl get nodes
```

**Expected Output:**
```
NAME                                STATUS   ROLES   AGE   VERSION
aks-nodepool1-12345678-vmss000000   Ready    agent   5m    v1.27.3
aks-nodepool1-12345678-vmss000001   Ready    agent   5m    v1.27.3
```

### Step 3: Update Kubernetes Manifests

Edit `k8s/app-deployment.yaml`:
```powershell
# Replace YOUR_DOCKERHUB_USERNAME with your actual username
(Get-Content k8s\app-deployment.yaml) -replace 'YOUR_DOCKERHUB_USERNAME', 'your-actual-username' | Set-Content k8s\app-deployment.yaml
```

### Step 4: Deploy to AKS (4 Marks)

#### Deploy MongoDB
```powershell
kubectl apply -f k8s\mongodb-deployment.yaml
```

**Expected Output:**
```
persistentvolumeclaim/mongodb-pvc created
deployment.apps/mongodb created
service/mongodb created
```

**Wait for MongoDB to be ready:**
```powershell
kubectl get pods -w
# Wait until mongodb pod shows "Running" status
# Press Ctrl+C to exit
```

#### Deploy Application
```powershell
kubectl apply -f k8s\app-deployment.yaml
```

**Expected Output:**
```
deployment.apps/task-manager-app created
service/task-manager-service created
```

**Verify Deployment:**
```powershell
# Check deployments
kubectl get deployments

# Check pods
kubectl get pods

# Check services
kubectl get services
```

**Expected Output:**
```
NAME                 READY   UP-TO-DATE   AVAILABLE   AGE
task-manager-app     2/2     2            2           2m
mongodb              1/1     1            1           5m
```

**📸 Screenshot 6**: Kubernetes pods running

### Step 5: Expose Application (3 Marks)

#### Get External IP
```powershell
# Watch for external IP (may take 2-3 minutes)
kubectl get service task-manager-service -w
```

**Expected Output:**
```
NAME                    TYPE           EXTERNAL-IP      PORT(S)
task-manager-service    LoadBalancer   20.123.45.67     80:30123/TCP
```

**Access Application:**
1. Copy the EXTERNAL-IP
2. Open browser: `http://EXTERNAL-IP`
3. Test application functionality

**📸 Screenshot 7**: Application accessible via public IP

---

## 4️⃣ GitHub Setup (5 Marks)

### Step 1: Initialize Git Repository (1 Mark)
```powershell
# Navigate to project root
cd "C:\Users\USER\OneDrive - Higher Education Commission\Desktop\hamza\task-manager"

# Initialize Git
git init

# Check status
git status
```

### Step 2: Create GitHub Repository (1 Mark)

1. Go to https://github.com
2. Click "+" → "New repository"
3. Repository name: `task-manager-devops`
4. Description: `Cloud Computing Deployment Pipeline Project`
5. Choose "Public" or "Private"
6. Click "Create repository"

### Step 3: Add and Commit Files (2 Marks)
```powershell
# Add all files
git add .

# Commit with message
git commit -m "Initial commit: Complete task manager application with Docker and Kubernetes"

# Add remote repository (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/task-manager-devops.git

# Rename branch to main
git branch -M main

# Push to GitHub
git push -u origin main
```

### Step 4: Demonstrate Git Commands (2 Marks)
```powershell
# Check status
git status

# View commit history
git log --oneline

# Make a change (edit README.md)
notepad README.md
# Add your name and details

# Add and commit changes
git add README.md
git commit -m "Updated README with personal information"

# Push changes
git push

# Pull latest changes
git pull origin main
```

**📸 Screenshot 8**: GitHub repository with all files

---

## 5️⃣ Verification & Testing

### Health Check
```powershell
# Test health endpoint
curl http://YOUR_EXTERNAL_IP/health
```

### API Testing
```powershell
# Get all tasks
curl http://YOUR_EXTERNAL_IP/api/tasks

# Create task
curl -X POST http://YOUR_EXTERNAL_IP/api/tasks `
  -H "Content-Type: application/json" `
  -d '{\"title\":\"Test Task\",\"description\":\"Testing from API\"}'
```

### Check Logs
```powershell
# Application logs
kubectl logs -l app=task-manager --tail=50

# MongoDB logs
kubectl logs -l app=mongodb --tail=50
```

### Scale Application
```powershell
# Scale to 3 replicas
kubectl scale deployment task-manager-app --replicas=3

# Verify scaling
kubectl get pods
```

---

## 📊 Final Checklist

### Marks Distribution
- [ ] Application runs locally (2 marks)
- [ ] Dockerfile created (3 marks)
- [ ] Docker image built and runs (3 marks)
- [ ] Image pushed to Docker Hub (2 marks)
- [ ] AKS cluster created (3 marks)
- [ ] Application deployed to AKS (4 marks)
- [ ] Public IP accessible (3 marks)
- [ ] GitHub repository created (1 mark)
- [ ] All files on GitHub (2 marks)
- [ ] Git commands demonstrated (2 marks)

### Submission Requirements
- [ ] Document with screenshots
- [ ] GitHub repository link
- [ ] Docker Hub image link
- [ ] Azure app public URL

---

## 🛠️ Common Issues & Solutions

### Issue: MongoDB Connection Failed
```powershell
# Solution: Check MongoDB pod status
kubectl get pods -l app=mongodb
kubectl logs -l app=mongodb
```

### Issue: External IP Stuck on "Pending"
```powershell
# Solution: Check Azure Load Balancer
kubectl describe service task-manager-service

# May take 5-10 minutes on Azure
```

### Issue: Docker Build Fails
```powershell
# Solution: Clean Docker cache
docker system prune -a
docker build --no-cache -t task-manager:v1.0 .
```

### Issue: Git Push Fails
```powershell
# Solution: Set up credentials
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

---

## 📞 Support Resources

- **Docker**: https://docs.docker.com/
- **Kubernetes**: https://kubernetes.io/docs/
- **Azure AKS**: https://docs.microsoft.com/azure/aks/
- **Git**: https://git-scm.com/doc

---

**🎉 Congratulations! You've completed the deployment pipeline!**
