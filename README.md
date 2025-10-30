# Task Manager - Cloud DevOps Deployment Pipeline

A complete full-stack Task Management application demonstrating modern DevOps practices including Docker containerization, Kubernetes orchestration, and cloud deployment on Azure AKS.

## 📋 Project Overview

This project fulfills all requirements for a Cloud Computing Deployment Pipeline assignment, demonstrating:
- ✅ Full-stack application (Frontend + Backend + Database)
- ✅ Docker containerization
- ✅ Docker Hub image publishing
- ✅ Azure Kubernetes Service (AKS) deployment
- ✅ GitHub version control

## 🏗️ Architecture

### Technology Stack
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Backend**: Node.js v18, Express.js
- **Database**: MongoDB 7.0
- **Containerization**: Docker
- **Orchestration**: Kubernetes (AKS)
- **Cloud Platform**: Microsoft Azure
- **Version Control**: Git + GitHub
- **Image Registry**: Docker Hub

### Application Features
- ✨ Add new tasks with title and description
- 📋 View all tasks in a clean interface
- 🗑️ Delete tasks
- 📱 Responsive design
- 🔄 RESTful API
- ⚡ Real-time updates

## 📁 Project Structure

```
task-manager/
├── backend/
│   ├── models/
│   │   └── Task.js              # MongoDB schema
│   ├── server.js                # Express server
│   ├── package.json             # Dependencies
│   └── .env                     # Environment variables
├── frontend/
│   ├── index.html               # Main UI
│   ├── style.css                # Styling
│   └── app.js                   # Frontend logic
├── k8s/
│   ├── mongodb-deployment.yaml  # MongoDB K8s config
│   └── app-deployment.yaml      # App K8s config
├── Dockerfile                   # Docker configuration
├── docker-compose.yml           # Local testing
├── .dockerignore                # Docker ignore file
├── .gitignore                   # Git ignore file
└── README.md                    # Documentation
```

## 🚀 Getting Started

### Prerequisites
- Node.js v18 or higher
- Docker Desktop
- Git
- Azure account (for AKS deployment)
- Docker Hub account

### 1️⃣ Local Development & Testing (2 Marks)

#### Install Dependencies
```bash
cd backend
npm install
```

#### Set Environment Variables
Edit `backend/.env`:
```env
MONGODB_URI=mongodb://localhost:27017/taskmanager
PORT=5000
NODE_ENV=development
```

#### Run MongoDB (using Docker)
```bash
docker run -d -p 27017:27017 --name mongodb mongo:7.0
```

#### Start the Application
```bash
cd backend
npm start
```

#### Access the Application
Open browser: `http://localhost:5000`

**✅ Checkpoint**: Application should run without errors

---

### 2️⃣ Docker Containerization (8 Marks)

#### Create Dockerfile (3 Marks)
Already created in root directory with multi-stage build optimization.

#### Build Docker Image (3 Marks)
```bash
docker build -t task-manager:v1.0 .
```

#### Run Container Locally (3 Marks)
```bash
# Using docker-compose
docker-compose up -d

# OR manually
docker run -d -p 5000:5000 --name task-manager task-manager:v1.0
```

#### Test Containerized Application
Open browser: `http://localhost:5000`

**✅ Checkpoint**: Application should run in container

#### Push to Docker Hub (2 Marks)
```bash
# Login to Docker Hub
docker login

# Tag the image
docker tag task-manager:v1.0 YOUR_USERNAME/task-manager:v1.0
docker tag task-manager:v1.0 YOUR_USERNAME/task-manager:latest

# Push to Docker Hub
docker push YOUR_USERNAME/task-manager:v1.0
docker push YOUR_USERNAME/task-manager:latest
```

**✅ Checkpoint**: Image should be visible on Docker Hub

---

### 3️⃣ Azure Kubernetes Service Deployment (10 Marks)

#### Create AKS Cluster (3 Marks)

**Using Azure Portal:**
1. Go to Azure Portal (portal.azure.com)
2. Search for "Kubernetes services"
3. Click "Create" → "Kubernetes cluster"
4. Configure:
   - **Resource Group**: Create new (e.g., "task-manager-rg")
   - **Cluster name**: task-manager-aks
   - **Region**: Choose nearest region
   - **Node size**: Standard_B2s (cost-effective)
   - **Node count**: 2
5. Click "Review + Create" → "Create"
6. Wait 5-10 minutes for cluster creation

**Using Azure CLI (Alternative):**
```bash
# Login to Azure
az login

# Create resource group
az group create --name task-manager-rg --location eastus

# Create AKS cluster
az aks create \
  --resource-group task-manager-rg \
  --name task-manager-aks \
  --node-count 2 \
  --node-vm-size Standard_B2s \
  --generate-ssh-keys
```

#### Connect to AKS Cluster
```bash
# Get credentials
az aks get-credentials --resource-group task-manager-rg --name task-manager-aks

# Verify connection
kubectl get nodes
```

#### Update Kubernetes Manifests
Edit `k8s/app-deployment.yaml` and replace `YOUR_DOCKERHUB_USERNAME` with your actual Docker Hub username.

#### Deploy to AKS (4 Marks)
```bash
# Deploy MongoDB
kubectl apply -f k8s/mongodb-deployment.yaml

# Wait for MongoDB to be ready
kubectl get pods -w

# Deploy Application
kubectl apply -f k8s/app-deployment.yaml

# Check deployment status
kubectl get deployments
kubectl get pods
kubectl get services
```

#### Get Public IP (3 Marks)
```bash
# Get external IP (may take 2-3 minutes)
kubectl get service task-manager-service -w
```

**✅ Checkpoint**: Access application via `http://EXTERNAL-IP`

---

### 4️⃣ GitHub Version Control (5 Marks)

#### Initialize Git Repository (1 Mark)
```bash
cd task-manager
git init
```

#### Create GitHub Repository (1 Mark)
1. Go to GitHub.com
2. Click "New repository"
3. Name: "task-manager-devops"
4. Choose public or private
5. Click "Create repository"

#### Add Files and Commit (2 Marks)
```bash
# Add all files
git add .

# Commit changes
git commit -m "Initial commit: Complete task manager application"

# Add remote repository
git remote add origin https://github.com/YOUR_USERNAME/task-manager-devops.git

# Push to GitHub
git branch -M main
git push -u origin main
```

#### Git Commands Usage (2 Marks)
```bash
# Make changes and commit
git add .
git commit -m "Updated Kubernetes configurations"
git push

# Pull latest changes
git pull origin main

# Check status
git status

# View commit history
git log --oneline
```

**✅ Checkpoint**: All files should be visible on GitHub

---

## 📊 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/:id` | Get single task |
| POST | `/api/tasks` | Create new task |
| PUT | `/api/tasks/:id` | Update task |
| DELETE | `/api/tasks/:id` | Delete task |
| GET | `/health` | Health check |

## 🧪 Testing

### Test Backend API
```bash
# Health check
curl http://localhost:5000/health

# Get all tasks
curl http://localhost:5000/api/tasks

# Create task
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Test Task","description":"This is a test"}'
```

### Test Kubernetes Deployment
```bash
# Check pod logs
kubectl logs -l app=task-manager

# Check MongoDB connection
kubectl exec -it <mongodb-pod-name> -- mongosh

# Port forward for testing
kubectl port-forward service/task-manager-service 8080:80
```

## 📸 Screenshots Required

1. ✅ Application running locally
2. ✅ Docker image build success
3. ✅ Docker container running
4. ✅ Docker Hub repository with image
5. ✅ Azure AKS cluster created
6. ✅ Kubernetes pods running
7. ✅ Application accessible via public IP
8. ✅ GitHub repository with all files

## 🔗 Submission Links

**GitHub Repository**: `https://github.com/YOUR_USERNAME/task-manager-devops`

**Docker Hub Image**: `https://hub.docker.com/r/YOUR_USERNAME/task-manager`

**Azure App URL**: `http://YOUR_AKS_PUBLIC_IP`

## 🛠️ Troubleshooting

### MongoDB Connection Issues
```bash
# Check MongoDB pod status
kubectl get pods -l app=mongodb

# Check MongoDB logs
kubectl logs -l app=mongodb
```

### Application Not Starting
```bash
# Check app logs
kubectl logs -l app=task-manager

# Describe pod for events
kubectl describe pod <pod-name>
```

### External IP Pending
```bash
# Check service status
kubectl get service task-manager-service -w

# If stuck, check Azure Load Balancer in portal
```

## 📝 Grading Checklist

- [ ] Application runs locally without errors (2 marks)
- [ ] Dockerfile created correctly (3 marks)
- [ ] Docker image built and container runs (3 marks)
- [ ] Image pushed to Docker Hub (2 marks)
- [ ] AKS cluster created (3 marks)
- [ ] Application deployed to AKS (4 marks)
- [ ] Public IP accessible (3 marks)
- [ ] GitHub repository created (1 mark)
- [ ] All files added to GitHub (2 marks)
- [ ] Git commands used properly (2 marks)

**Total: 25 Marks**

## 📚 Resources

- [Docker Documentation](https://docs.docker.com/)
- [Kubernetes Documentation](https://kubernetes.io/docs/)
- [Azure AKS Documentation](https://docs.microsoft.com/en-us/azure/aks/)
- [Express.js Guide](https://expressjs.com/)
- [MongoDB Documentation](https://docs.mongodb.com/)

## 👨‍💻 Author

**Your Name**
- Student ID: XXX
- Course: Cloud Computing

## 📄 License

This project is created for educational purposes as part of a Cloud Computing course assignment.

---

**🎉 Project Complete! Good luck with your deployment!**
