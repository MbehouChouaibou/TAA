# Railway CLI Deployment Guide - Deploy from Local Machine

## Prerequisites

- **Railway CLI** installed: `npm install -g @railway/cli`
- **Railway account** and logged in: `railway login`
- **Docker Desktop** running
- **Git** (for version control)

---

## Quick Start (Railway CLI)

```bash
# 1. Login to Railway
railway login

# 2. Create project
railway init nkoabang-backend

# 3. Deploy services (run in each service directory)
cd authentification-service && railway up
cd ../colis-service && railway up
cd ../reservation-service && railway up
cd ../gateway-service && railway up
```

---

## Detailed Deployment Steps

### Step 1: Install Railway CLI

```bash
# Install Railway CLI globally
npm install -g @railway/cli

# Verify installation
railway --version
```

### Step 2: Login to Railway

```bash
# Login to your Railway account
railway login

# Verify you're logged in
railway whoami
```

### Step 3: Create Railway Project

```bash
# Create new project
railway init nkoabang-backend

# Or link to existing project
railway link
```

### Step 4: Deploy Services Individually

**Important**: Deploy services in this order due to dependencies

#### 4.1 Deploy Authentification Service

```bash
cd authentification-service

# Deploy to Railway (builds Docker image automatically)
railway up

# Set environment variables
railway variables set SPRING_PROFILES_ACTIVE railway
railway variables set PORT 8080
railway variables set SPRING_DATASOURCE_URL $(railway variables get DATABASE_URL)
railway variables set SPRING_DATASOURCE_USERNAME postgres
railway variables set SPRING_DATASOURCE_PASSWORD $(railway variables get DATABASE_PASSWORD)
railway variables set SECURITY_JWT_SECRET_KEY your-secret-key-here
railway variables set SECURITY_JWT_ISSUER https://nkoabang-backend.railway.app
railway variables set APP_ADMIN_ENABLED true
railway variables set APP_ADMIN_EMAIL admin@dbdigital.test
railway variables set APP_ADMIN_PASSWORD Admin12345
railway variables set APP_ADMIN_ROLES ADMINISTRATEUR

# Check deployment status
railway status
```

#### 4.2 Deploy Colis Service

```bash
cd ../colis-service

# Deploy to Railway
railway up

# Set environment variables
railway variables set SPRING_PROFILES_ACTIVE railway
railway variables set PORT 8080
railway variables set SPRING_DATASOURCE_URL $(railway variables get DATABASE_URL)
railway variables set SPRING_DATASOURCE_USERNAME postgres
railway variables set SPRING_DATASOURCE_PASSWORD $(railway variables get DATABASE_PASSWORD)
railway variables set SECURITY_JWT_SECRET_KEY your-secret-key-here
railway variables set SECURITY_JWT_ISSUER https://nkoabang-backend.railway.app
railway variables set AUTHENTIFICATION_SERVICE_URL http://authentification-service:8080

# Check status
railway status
```

#### 4.3 Deploy Reservation Service

```bash
cd ../reservation-service

# Deploy to Railway
railway up

# Set environment variables
railway variables set SPRING_PROFILES_ACTIVE railway
railway variables set PORT 8080
railway variables set SPRING_DATASOURCE_URL $(railway variables get DATABASE_URL)
railway variables set SPRING_DATASOURCE_USERNAME postgres
railway variables set SPRING_DATASOURCE_PASSWORD $(railway variables get DATABASE_PASSWORD)
railway variables set JWT_SECRET your-secret-key-here
railway variables set SECURITY_JWT_ISSUER https://nkoabang-backend.railway.app
railway variables set RESERVATION_AUTH_SERVICE_BASE_URL http://authentification-service:8080

# Check status
railway status
```

#### 4.4 Deploy Gateway Service (Public)

```bash
cd ../gateway-service

# Deploy to Railway
railway up

# Set environment variables
railway variables set SPRING_PROFILES_ACTIVE railway
railway variables set PORT 8080
railway variables set SECURITY_JWT_SECRET_KEY your-secret-key-here
railway variables set SECURITY_JWT_ISSUER https://nkoabang-backend.railway.app
railway variables set AUTHENTIFICATION_SERVICE_URL http://authentification-service:8080
railway variables set COLIS_SERVICE_URL http://colis-service:8080
railway variables set RESERVATION_SERVICE_URL http://reservation-service:8080

# Enable public domain (only for gateway)
railway domain

# Check status
railway status
```

---

## Railway CLI Commands Reference

### Project Management
```bash
# List projects
railway projects

# Switch project
railway link [project-id]

# View project info
railway status
```

### Service Management
```bash
# List services
railway services

# View service logs
railway logs

# View service variables
railway variables

# Restart service
railway restart
```

### Environment Variables
```bash
# Set variable
railway variables set KEY value

# Get variable
railway variables get KEY

# List all variables
railway variables
```

### Deployment
```bash
# Deploy current directory
railway up

# Deploy specific file
railway up --detach

# View deployment history
railway deployments
```

---

## Environment Variables Setup

### Generate JWT Secret
```bash
# Generate a secure secret (run this once)
openssl rand -base64 32
# OR on Windows PowerShell:
# [Convert]::ToBase64String([System.Security.Cryptography.RandomNumberGenerator]::GetBytes(32))
```

### Database Setup
First, add a PostgreSQL database to your Railway project, then:

```bash
# Get database URL (run in any service directory after linking)
railway variables get DATABASE_URL
railway variables get DATABASE_PASSWORD
```

### Complete Environment Variables

| Service | Variables |
|---------|-----------|
| **authentification-service** | `SPRING_PROFILES_ACTIVE, PORT, SPRING_DATASOURCE_URL, SPRING_DATASOURCE_USERNAME, SPRING_DATASOURCE_PASSWORD, SECURITY_JWT_SECRET_KEY, SECURITY_JWT_ISSUER, APP_ADMIN_*` |
| **colis-service** | `SPRING_PROFILES_ACTIVE, PORT, SPRING_DATASOURCE_URL, SPRING_DATASOURCE_USERNAME, SPRING_DATASOURCE_PASSWORD, SECURITY_JWT_SECRET_KEY, SECURITY_JWT_ISSUER, AUTHENTIFICATION_SERVICE_URL` |
| **reservation-service** | `SPRING_PROFILES_ACTIVE, PORT, SPRING_DATASOURCE_URL, SPRING_DATASOURCE_USERNAME, SPRING_DATASOURCE_PASSWORD, JWT_SECRET, SECURITY_JWT_ISSUER, RESERVATION_AUTH_SERVICE_BASE_URL` |
| **gateway-service** | `SPRING_PROFILES_ACTIVE, PORT, SECURITY_JWT_SECRET_KEY, SECURITY_JWT_ISSUER, AUTHENTIFICATION_SERVICE_URL, COLIS_SERVICE_URL, RESERVATION_SERVICE_URL` |

---

## Automated Deployment Script

### Windows (deploy-railway.bat):

```batch
@echo off
echo Railway CLI Deployment Script
echo ==============================

set JWT_SECRET=your-generated-secret-here

echo Step 1: Authentification Service
cd authentification-service
railway up
railway variables set SPRING_PROFILES_ACTIVE railway
railway variables set PORT 8080
railway variables set SECURITY_JWT_SECRET_KEY %JWT_SECRET%
echo Auth service deployed. Waiting 30 seconds...
timeout /t 30

echo Step 2: Colis Service
cd ../colis-service
railway up
railway variables set SPRING_PROFILES_ACTIVE railway
railway variables set PORT 8080
railway variables set SECURITY_JWT_SECRET_KEY %JWT_SECRET%
echo Colis service deployed. Waiting 30 seconds...
timeout /t 30

echo Step 3: Reservation Service
cd ../reservation-service
railway up
railway variables set SPRING_PROFILES_ACTIVE railway
railway variables set PORT 8080
railway variables set JWT_SECRET %JWT_SECRET%
echo Reservation service deployed. Waiting 30 seconds...
timeout /t 30

echo Step 4: Gateway Service
cd ../gateway-service
railway up
railway variables set SPRING_PROFILES_ACTIVE railway
railway variables set PORT 8080
railway variables set SECURITY_JWT_SECRET_KEY %JWT_SECRET%
railway domain
echo Gateway service deployed with public domain!

echo.
echo Deployment complete! Check your Railway dashboard.
pause
```

### Linux/Mac (deploy-railway.sh):

```bash
#!/bin/bash

echo "========================================"
echo " Railway CLI Deployment Script"
echo "========================================"
echo

# Check if Railway CLI is installed
if ! railway --version &> /dev/null; then
    echo "❌ Railway CLI is not installed!"
    echo "Install with: npm install -g @railway/cli"
    exit 1
fi
echo "✅ Railway CLI is available"
echo

# Check if logged in
if ! railway whoami &> /dev/null; then
    echo "❌ Not logged in to Railway!"
    echo "Run: railway login"
    exit 1
fi
echo "✅ Logged in to Railway"
echo

# Generate JWT secret if not provided
if [ -z "$JWT_SECRET" ]; then
    echo "Generating JWT secret..."
    JWT_SECRET=$(openssl rand -base64 32)
    echo "JWT Secret: $JWT_SECRET"
    echo "Save this secret for future deployments!"
    echo
fi

echo "Step 1: Deploying Authentification Service..."
cd authentification-service
if ! railway up; then
    echo "❌ Auth service deployment failed!"
    exit 1
fi

railway variables set SPRING_PROFILES_ACTIVE railway
railway variables set PORT 8080
railway variables set SECURITY_JWT_SECRET_KEY "$JWT_SECRET"
railway variables set SECURITY_JWT_ISSUER https://nkoabang-backend.railway.app
railway variables set APP_ADMIN_ENABLED true
railway variables set APP_ADMIN_EMAIL admin@dbdigital.test
railway variables set APP_ADMIN_PASSWORD Admin12345
railway variables set APP_ADMIN_ROLES ADMINISTRATEUR

echo "✅ Auth service deployed. Waiting 30 seconds for startup..."
sleep 30
cd ..
echo

echo "Step 2: Deploying Colis Service..."
cd colis-service
if ! railway up; then
    echo "❌ Colis service deployment failed!"
    exit 1
fi

railway variables set SPRING_PROFILES_ACTIVE railway
railway variables set PORT 8080
railway variables set SECURITY_JWT_SECRET_KEY "$JWT_SECRET"
railway variables set SECURITY_JWT_ISSUER https://nkoabang-backend.railway.app
railway variables set AUTHENTIFICATION_SERVICE_URL http://authentification-service:8080

echo "✅ Colis service deployed. Waiting 30 seconds for startup..."
sleep 30
cd ..
echo

echo "Step 3: Deploying Reservation Service..."
cd reservation-service
if ! railway up; then
    echo "❌ Reservation service deployment failed!"
    exit 1
fi

railway variables set SPRING_PROFILES_ACTIVE railway
railway variables set PORT 8080
railway variables set JWT_SECRET "$JWT_SECRET"
railway variables set SECURITY_JWT_ISSUER https://nkoabang-backend.railway.app
railway variables set RESERVATION_AUTH_SERVICE_BASE_URL http://authentification-service:8080

echo "✅ Reservation service deployed. Waiting 30 seconds for startup..."
sleep 30
cd ..
echo

echo "Step 4: Deploying Gateway Service..."
cd gateway-service
if ! railway up; then
    echo "❌ Gateway service deployment failed!"
    exit 1
fi

railway variables set SPRING_PROFILES_ACTIVE railway
railway variables set PORT 8080
railway variables set SECURITY_JWT_SECRET_KEY "$JWT_SECRET"
railway variables set SECURITY_JWT_ISSUER https://nkoabang-backend.railway.app
railway variables set AUTHENTIFICATION_SERVICE_URL http://authentification-service:8080
railway variables set COLIS_SERVICE_URL http://colis-service:8080
railway variables set RESERVATION_SERVICE_URL http://reservation-service:8080

echo "Enabling public domain for gateway..."
railway domain

cd ..
echo

echo "========================================"
echo " DEPLOYMENT COMPLETE!"
echo "========================================"
echo
echo "🎉 All services deployed to Railway!"
echo
echo "📋 Check your Railway dashboard: https://railway.app/dashboard"
echo "🌐 Gateway will have a public URL (check dashboard)"
echo "🔑 JWT Secret used: $JWT_SECRET"
echo
echo "📊 To check status: railway status"
echo "📝 To view logs: railway logs"
echo "🛑 To stop: railway down (per service)"
echo
echo "⚠️  Remember to:"
echo "   - Update your frontend to use the gateway URL"
echo "   - Change default admin password in production"
echo "   - Monitor costs and usage"
echo
read -p "Press Enter to continue..."
```

---

## Troubleshooting

### Issue: Railway CLI not found
```bash
# Reinstall CLI
npm uninstall -g @railway/cli
npm install -g @railway/cli
```

### Issue: Login failed
```bash
# Try login again
railway logout
railway login
```

### Issue: Deployment failed
```bash
# Check logs
railway logs

# Check service status
railway status

# Restart deployment
railway restart
```

### Issue: Environment variables not set
```bash
# Check current variables
railway variables

# Set missing variables
railway variables set KEY value
```

### Issue: Services can't communicate
```bash
# Check internal DNS resolution
# Services communicate using service names (e.g., http://authentification-service:8080)
```

---

## Service Architecture on Railway

```
Internet
    ↓
┌──────────────────────────────────────┐
│           GATEWAY SERVICE            │
│     https://xxx.railway.app          │
│     (Public Domain)                  │
└──────────────────────────────────────┘
                   │
        ┌──────────┼──────────┐
        ↓          ↓          ↓
┌─────────────┐ ┌──────┐ ┌──────────┐
│  AUTH       │ │COLIS │ │RESERVATION│
│  SERVICE    │ │SERVICE│ │ SERVICE  │
│ (Private)   │ │(Private)│ │(Private) │
└─────────────┘ └──────┘ └──────────┘
        │          │          │
        └──────────┼──────────┘
                   ↓
        ┌─────────────────────┐
        │   PostgreSQL        │
        │   (Railway Plugin)  │
        └─────────────────────┘
```

---

## Cost Optimization

### Railway Pricing
- **Hobby Plan**: $5/month (sufficient for development)
- **Pro Plan**: $10/month (for production)

### Resource Allocation
- **Memory**: 256MB - 512MB per service
- **CPU**: Shared (sufficient for low traffic)
- **Storage**: 1GB included

### Scaling
```bash
# Scale a service (Pro plan required)
railway scale --replicas 2

# View usage
railway usage
```

---

## Monitoring & Logs

### View Logs
```bash
# All services
railway logs

# Specific service
railway logs --service [service-id]
```

### Health Checks
```bash
# Check service health via Railway dashboard
# Or use Railway's built-in monitoring
```

### Metrics
```bash
# View resource usage
railway usage

# View deployments
railway deployments
```

---

## Backup & Recovery

### Database Backup
```bash
# Railway handles automatic backups for PostgreSQL
# View backups in Railway dashboard
```

### Service Recovery
```bash
# Rollback to previous deployment
railway deployments
railway rollback [deployment-id]
```

---

## Next Steps After Deployment

1. **Test your APIs** using the public gateway URL
2. **Set up custom domain** (optional)
3. **Configure monitoring** and alerts
4. **Set up CI/CD** for automated deployments
5. **Monitor costs** and usage

---

## Support

- **Railway CLI Docs**: https://docs.railway.app/cli
- **Railway Dashboard**: https://railway.app/dashboard
- **Community**: https://discord.gg/railway

---

**Happy deploying! 🚂**