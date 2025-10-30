# ⚡ Quick Start Guide

Get your Task Manager application running in 5 minutes!

## 🚀 Option 1: Local Development (Fastest)

### Step 1: Install Dependencies
```powershell
cd backend
npm install
```

### Step 2: Start MongoDB
```powershell
docker run -d -p 27017:27017 --name mongodb mongo:7.0
```

### Step 3: Start Application
```powershell
npm start
```

### Step 4: Open Browser
```
http://localhost:5000
```

---

## 🐳 Option 2: Docker (Recommended)

### Single Command Deployment:
```powershell
docker-compose up -d
```

### Access Application:
```
http://localhost:5000
```

---

## ☁️ Option 3: Azure AKS (Production)

### Prerequisites:
- Azure account
- Docker Hub account
- kubectl & Azure CLI installed

### Quick Deploy:
```powershell
# 1. Build and push image
docker build -t YOUR_USERNAME/task-manager:latest .
docker push YOUR_USERNAME/task-manager:latest

# 2. Create AKS cluster (Azure Portal or CLI)
az aks create --name task-manager-aks --resource-group task-manager-rg --node-count 2

# 3. Get credentials
az aks get-credentials --resource-group task-manager-rg --name task-manager-aks

# 4. Deploy application
kubectl apply -f k8s/mongodb-deployment.yaml
kubectl apply -f k8s/app-deployment.yaml

# 5. Get public IP
kubectl get service task-manager-service
```

---

## 📝 Next Steps

1. **Test Locally**: Follow Option 1 or 2
2. **Dockerize**: Build Docker image
3. **Push to Docker Hub**: Share your image
4. **Deploy to AKS**: Cloud deployment
5. **Push to GitHub**: Version control

---

## 🆘 Quick Troubleshooting

### Port Already in Use
```powershell
# Kill process on port 5000
Stop-Process -Id (Get-NetTCPConnection -LocalPort 5000).OwningProcess -Force
```

### MongoDB Connection Failed
```powershell
# Restart MongoDB container
docker restart mongodb
```

### Docker Build Issues
```powershell
# Clean Docker cache
docker system prune -a
```

---

## 📚 Full Documentation

- **README.md**: Complete project documentation
- **DEPLOYMENT_GUIDE.md**: Detailed step-by-step deployment instructions

---

**🎯 Goal**: Get 25/25 marks on your Cloud DevOps assignment!
