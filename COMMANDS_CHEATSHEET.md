# 🎯 Commands Cheatsheet
Quick reference for all commands used in the project

---

## 📦 NPM Commands

### Install Dependencies
```powershell
cd backend
npm install
```

### Start Application
```powershell
npm start
```

### Development Mode (with nodemon)
```powershell
npm run dev
```

---

## 🐳 Docker Commands

### Build Image
```powershell
# Build with tag
docker build -t task-manager:v1.0 .

# Build without cache
docker build --no-cache -t task-manager:v1.0 .
```

### Run Container
```powershell
# Run in detached mode
docker run -d -p 5000:5000 --name task-manager task-manager:v1.0

# Run with environment variables
docker run -d -p 5000:5000 -e MONGODB_URI=mongodb://mongo:27017/taskmanager task-manager:v1.0

# Run MongoDB
docker run -d -p 27017:27017 --name mongodb mongo:7.0
```

### Docker Hub
```powershell
# Login
docker login

# Tag image
docker tag task-manager:v1.0 YOUR_USERNAME/task-manager:v1.0
docker tag task-manager:v1.0 YOUR_USERNAME/task-manager:latest

# Push image
docker push YOUR_USERNAME/task-manager:v1.0
docker push YOUR_USERNAME/task-manager:latest

# Pull image
docker pull YOUR_USERNAME/task-manager:latest
```

### Docker Compose
```powershell
# Start all services
docker-compose up -d

# Stop all services
docker-compose down

# View logs
docker-compose logs -f

# Restart services
docker-compose restart
```

### Manage Containers
```powershell
# List running containers
docker ps

# List all containers
docker ps -a

# Stop container
docker stop task-manager

# Start container
docker start task-manager

# Remove container
docker rm task-manager

# Remove image
docker rmi task-manager:v1.0
```

### Docker Logs & Debugging
```powershell
# View logs
docker logs task-manager

# Follow logs
docker logs -f task-manager

# Execute command in container
docker exec -it task-manager sh

# Inspect container
docker inspect task-manager

# View container stats
docker stats
```

### Cleanup
```powershell
# Remove all stopped containers
docker container prune

# Remove unused images
docker image prune -a

# Remove everything
docker system prune -a
```

---

## ☸️ Kubernetes (kubectl) Commands

### Cluster Connection
```powershell
# Get AKS credentials
az aks get-credentials --resource-group task-manager-rg --name task-manager-aks

# View cluster info
kubectl cluster-info

# View nodes
kubectl get nodes
```

### Deployments
```powershell
# Apply deployment
kubectl apply -f k8s/mongodb-deployment.yaml
kubectl apply -f k8s/app-deployment.yaml

# Apply all files in directory
kubectl apply -f k8s/

# Get deployments
kubectl get deployments

# Describe deployment
kubectl describe deployment task-manager-app

# Delete deployment
kubectl delete deployment task-manager-app
```

### Pods
```powershell
# Get pods
kubectl get pods

# Get pods with more details
kubectl get pods -o wide

# Watch pods (auto-refresh)
kubectl get pods -w

# Describe pod
kubectl describe pod <pod-name>

# Delete pod
kubectl delete pod <pod-name>
```

### Services
```powershell
# Get services
kubectl get services
kubectl get svc

# Watch service for external IP
kubectl get service task-manager-service -w

# Describe service
kubectl describe service task-manager-service

# Delete service
kubectl delete service task-manager-service
```

### Logs & Debugging
```powershell
# View pod logs
kubectl logs <pod-name>

# Follow logs
kubectl logs -f <pod-name>

# View logs from all pods with label
kubectl logs -l app=task-manager

# View last 50 lines
kubectl logs <pod-name> --tail=50

# Execute command in pod
kubectl exec -it <pod-name> -- sh

# Get events
kubectl get events --sort-by=.metadata.creationTimestamp
```

### Scaling
```powershell
# Scale deployment
kubectl scale deployment task-manager-app --replicas=3

# Autoscale
kubectl autoscale deployment task-manager-app --min=2 --max=5 --cpu-percent=80
```

### Configuration
```powershell
# Create ConfigMap
kubectl create configmap app-config --from-file=config.json

# Create Secret
kubectl create secret generic app-secret --from-literal=password=mypassword

# Get ConfigMaps
kubectl get configmaps

# Get Secrets
kubectl get secrets
```

### Port Forwarding
```powershell
# Forward port to local machine
kubectl port-forward service/task-manager-service 8080:80

# Forward pod port
kubectl port-forward <pod-name> 8080:5000
```

### Resource Management
```powershell
# Get all resources
kubectl get all

# Get resource usage
kubectl top nodes
kubectl top pods

# Delete all resources in namespace
kubectl delete all --all
```

---

## ☁️ Azure CLI Commands

### Login & Account
```powershell
# Login to Azure
az login

# Show current account
az account show

# List subscriptions
az account list

# Set subscription
az account set --subscription "subscription-name"
```

### Resource Groups
```powershell
# Create resource group
az group create --name task-manager-rg --location eastus

# List resource groups
az group list

# Delete resource group
az group delete --name task-manager-rg --yes --no-wait
```

### AKS Cluster
```powershell
# Create AKS cluster
az aks create `
  --resource-group task-manager-rg `
  --name task-manager-aks `
  --node-count 2 `
  --node-vm-size Standard_B2s `
  --enable-managed-identity `
  --generate-ssh-keys

# List AKS clusters
az aks list

# Get AKS credentials
az aks get-credentials --resource-group task-manager-rg --name task-manager-aks

# Show AKS cluster details
az aks show --resource-group task-manager-rg --name task-manager-aks

# Delete AKS cluster
az aks delete --resource-group task-manager-rg --name task-manager-aks --yes --no-wait

# Scale AKS cluster
az aks scale --resource-group task-manager-rg --name task-manager-aks --node-count 3

# Upgrade AKS cluster
az aks upgrade --resource-group task-manager-rg --name task-manager-aks --kubernetes-version 1.27.3
```

---

## 🔧 Git Commands

### Initialize & Setup
```powershell
# Initialize repository
git init

# Set user name
git config --global user.name "Your Name"

# Set user email
git config --global user.email "your.email@example.com"

# Check config
git config --list
```

### Basic Operations
```powershell
# Check status
git status

# Add files
git add .
git add filename.txt

# Commit changes
git commit -m "commit message"

# View commit history
git log
git log --oneline
git log --graph --oneline --all
```

### Remote Repository
```powershell
# Add remote
git remote add origin https://github.com/username/repo.git

# View remotes
git remote -v

# Change remote URL
git remote set-url origin https://github.com/username/new-repo.git

# Remove remote
git remote remove origin
```

### Push & Pull
```powershell
# Push to remote
git push -u origin main
git push

# Pull from remote
git pull origin main
git pull

# Force push (use carefully!)
git push --force
```

### Branches
```powershell
# Create branch
git branch feature-branch

# Switch to branch
git checkout feature-branch

# Create and switch to branch
git checkout -b feature-branch

# List branches
git branch

# Merge branch
git merge feature-branch

# Delete branch
git branch -d feature-branch

# Rename current branch
git branch -M main
```

### Undo Changes
```powershell
# Discard changes in file
git checkout -- filename.txt

# Unstage file
git reset HEAD filename.txt

# Undo last commit (keep changes)
git reset --soft HEAD~1

# Undo last commit (discard changes)
git reset --hard HEAD~1
```

### Other Useful Commands
```powershell
# Clone repository
git clone https://github.com/username/repo.git

# View differences
git diff

# Stash changes
git stash
git stash pop

# Tag commit
git tag v1.0.0
git push --tags
```

---

## 🧪 Testing Commands

### API Testing with curl
```powershell
# Health check
curl http://localhost:5000/health

# Get all tasks
curl http://localhost:5000/api/tasks

# Create task
curl -X POST http://localhost:5000/api/tasks `
  -H "Content-Type: application/json" `
  -d '{\"title\":\"Test Task\",\"description\":\"Testing API\"}'

# Delete task (replace TASK_ID)
curl -X DELETE http://localhost:5000/api/tasks/TASK_ID
```

### MongoDB Commands
```powershell
# Connect to MongoDB container
docker exec -it mongodb mongosh

# In MongoDB shell:
use taskmanager
db.tasks.find()
db.tasks.insertOne({title: "Test", description: "Test task"})
db.tasks.deleteMany({})
```

---

## 🛠️ Troubleshooting Commands

### Check Port Usage
```powershell
# Check what's using port 5000
Get-NetTCPConnection -LocalPort 5000

# Kill process on port 5000
Stop-Process -Id (Get-NetTCPConnection -LocalPort 5000).OwningProcess -Force
```

### System Information
```powershell
# Docker version
docker --version

# Node version
node --version

# NPM version
npm --version

# Git version
git --version

# kubectl version
kubectl version --client

# Azure CLI version
az --version
```

### Network Debugging
```powershell
# Test connection
Test-NetConnection -ComputerName localhost -Port 5000

# DNS lookup
nslookup example.com

# Ping
ping example.com
```

---

## 📚 Quick Reference

### Project Structure
```
task-manager/
├── backend/          # Node.js backend
├── frontend/         # HTML/CSS/JS frontend
├── k8s/              # Kubernetes manifests
├── Dockerfile        # Docker configuration
└── docker-compose.yml
```

### Port Numbers
- **5000**: Application
- **27017**: MongoDB
- **80**: Kubernetes service (external)

### Important URLs
- **Local**: http://localhost:5000
- **Azure**: http://[EXTERNAL-IP]
- **GitHub**: https://github.com/[USERNAME]/task-manager-devops
- **Docker Hub**: https://hub.docker.com/r/[USERNAME]/task-manager

---

## 🎯 Common Workflows

### Local Development Workflow
```powershell
cd backend
npm install
npm start
# Test at http://localhost:5000
```

### Docker Workflow
```powershell
docker build -t task-manager:v1.0 .
docker-compose up -d
# Test at http://localhost:5000
docker-compose down
```

### Azure Deployment Workflow
```powershell
# Build and push
docker build -t username/task-manager:latest .
docker push username/task-manager:latest

# Deploy to AKS
az aks get-credentials --resource-group task-manager-rg --name task-manager-aks
kubectl apply -f k8s/
kubectl get service task-manager-service -w
# Access at http://[EXTERNAL-IP]
```

### Git Workflow
```powershell
git add .
git commit -m "Updated feature"
git push
```

---

**💡 Tip**: Bookmark this file for quick reference during development and deployment!
