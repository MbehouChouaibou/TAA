# Local Docker Deployment Guide - Nkoabang Monorepo

## Prerequisites

- **Docker Desktop** installed and running
- **Docker Compose** V2 (comes with Docker Desktop)
- **At least 4GB RAM** allocated to Docker
- **Git** (for cloning if needed)

---

## Quick Start (3 Commands)

```bash
# 1. Clone/build all services (if needed)
# (Already done - you're here!)

# 2. Start all services
docker-compose up -d

# 3. Check status
docker-compose ps
```

**That's it!** Your services will be running at:
- **Gateway**: http://localhost:8080
- **Auth Service**: http://localhost:8081
- **Reservation Service**: http://localhost:8082
- **Colis Service**: http://localhost:8083
- **Database**: localhost:5432

---

## Detailed Deployment Steps

### Step 1: Verify Docker Setup

```bash
# Check Docker is running
docker --version
docker-compose --version

# Check available resources
docker system info
```

### Step 2: Build and Start Services

```bash
# Build all services (first time only)
docker-compose build

# Start all services in background
docker-compose up -d

# Follow logs (optional - in another terminal)
docker-compose logs -f
```

### Step 3: Verify Deployment

```bash
# Check all containers are running
docker-compose ps

# Expected output:
#         Name                       Command               State                    Ports
# ------------------------------------------------------------------------------------------------
# authentification-service   java -jar app.jar              Up      0.0.0.0:8081->8080/tcp
# colis-service              java -jar app.jar              Up      0.0.0.0:8083->8080/tcp
# gateway-service            java -jar gateway.jar          Up      0.0.0.0:8080->8080/tcp
# nkoabang-postgres          docker-entrypoint.sh postgres   Up      0.0.0.0:5432->5432/tcp
# reservation-service        java -jar reservation.jar      Up      0.0.0.0:8082->8080/tcp
```

---

## Service Endpoints

### Gateway Service (Main Entry Point)
- **URL**: http://localhost:8080
- **Health**: http://localhost:8080/health
- **Routes**: http://localhost:8080/actuator/gateway/routes
- **Metrics**: http://localhost:8080/actuator/metrics

### Auth Service
- **URL**: http://localhost:8081
- **Health**: http://localhost:8081/health
- **Login**: POST http://localhost:8081/auth/login

### Reservation Service
- **URL**: http://localhost:8082
- **Health**: http://localhost:8082/health

### Colis Service
- **URL**: http://localhost:8083
- **Health**: http://localhost:8083/health

### Database
- **Host**: localhost:5432
- **Database**: nkoabang
- **User**: postgres
- **Password**: postgres123

---

## Testing Your Deployment

### Test 1: Gateway Health
```bash
curl http://localhost:8080/health
# Expected: {"status":"UP","components":{"circuitBreakers":{"status":"UP"}}}
```

### Test 2: Gateway Routes
```bash
curl http://localhost:8080/actuator/gateway/routes
# Should list all routes to backend services
```

### Test 3: Auth Service Login
```bash
curl -X POST http://localhost:8080/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@dbdigital.test","password":"Admin12345"}'
# Expected: JWT token response
```

### Test 4: Individual Services
```bash
# Test auth service directly
curl http://localhost:8081/health

# Test reservation service directly
curl http://localhost:8082/health

# Test colis service directly
curl http://localhost:8083/health
```

---

## Troubleshooting

### Issue: Services not starting

**Check logs:**
```bash
# All services
docker-compose logs

# Specific service
docker-compose logs authentification-service
```

**Common issues:**
- Database not ready: Wait 30 seconds for PostgreSQL to initialize
- Port conflicts: Check if ports 8080-8083, 5432 are free
- Memory issues: Increase Docker memory allocation

### Issue: Database connection errors

**Check database:**
```bash
# Connect to database
docker-compose exec postgres psql -U postgres -d nkoabang

# Check tables
\dt
```

### Issue: Service health checks failing

**Check individual service logs:**
```bash
docker-compose logs [service-name]
```

**Restart a service:**
```bash
docker-compose restart [service-name]
```

### Issue: Gateway can't reach services

**Check service networking:**
```bash
# Test from gateway container
docker-compose exec gateway-service curl http://authentification-service:8080/health
```

---

## Development Workflow

### Making Code Changes

```bash
# Stop services
docker-compose down

# Make your code changes...

# Rebuild and restart
docker-compose up --build -d

# Or rebuild specific service
docker-compose up --build -d authentification-service
```

### Viewing Logs

```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f gateway-service

# Last 100 lines
docker-compose logs --tail=100 reservation-service
```

### Database Management

```bash
# Access database
docker-compose exec postgres psql -U postgres -d nkoabang

# Backup database
docker-compose exec postgres pg_dump -U postgres nkoabang > backup.sql

# Restore database
docker-compose exec -T postgres psql -U postgres -d nkoabang < backup.sql
```

---

## Service Architecture

```
┌──────────────────────────────────────┐
│           GATEWAY (localhost:8080)   │
│         API Gateway / Load Balancer  │
└──────────────────────────────────────┘
                   │
        ┌──────────┼──────────┐
        ↓          ↓          ↓
┌─────────────┐ ┌──────┐ ┌──────────┐
│  AUTH       │ │COLIS │ │RESERVATION│
│:8081        │ │:8083 │ │:8082      │
└─────────────┘ └──────┘ └──────────┘
        │          │          │
        └──────────┼──────────┘
                   ↓
        ┌─────────────────────┐
        │   PostgreSQL        │
        │   localhost:5432    │
        └─────────────────────┘
```

---

## Configuration Details

### Environment Variables

All services use these environment variables (defined in docker-compose.yml):

| Variable | Value | Purpose |
|----------|-------|---------|
| `SPRING_PROFILES_ACTIVE` | `docker` | Use docker-specific config |
| `SECURITY_JWT_SECRET_KEY` | `5f3f7405adc75dbb6ed0456c582f8d81b0d23fb479d4b02206cb960a8bd054f3` | JWT signing key |
| `SPRING_DATASOURCE_URL` | `jdbc:postgresql://postgres:5432/nkoabang` | Database connection |
| `AUTHENTIFICATION_SERVICE_URL` | `http://authentification-service:8080` | Service discovery |

### Profiles

Each service has profile-specific configuration:
- `application.properties` - Local development
- `application-docker.properties` - Docker deployment
- `application-railway.properties` - Railway deployment

---

## Performance Tuning

### Memory Allocation
- **Gateway**: 256MB - 512MB
- **Auth Service**: 256MB - 512MB
- **Reservation/Colis**: 256MB - 512MB
- **PostgreSQL**: 256MB - 512MB

### Database Connection Pool
- **Max connections**: 10 per service
- **Min idle**: 2 per service
- **Timeout**: 30 seconds

---

## Security Notes

### Default Credentials
- **Database**: postgres / postgres123
- **Admin User**: admin@dbdigital.test / Admin12345

### JWT Configuration
- **Secret**: Pre-configured for development
- **Issuer**: http://localhost:8081
- **Expiration**: Default Spring Security settings

**⚠️ Change these in production!**

---

## Cleanup

### Stop and Remove Everything
```bash
# Stop services
docker-compose down

# Remove volumes (WARNING: deletes database data)
docker-compose down -v

# Remove images
docker-compose down --rmi all
```

### Reset Database
```bash
# Stop services
docker-compose down

# Remove database volume
docker volume rm nkoabang_postgres_data

# Restart (fresh database)
docker-compose up -d
```

---

## Next Steps

1. **Test your APIs** using Postman/Insomnia
2. **Connect your frontend** to http://localhost:8080
3. **Add more services** by extending docker-compose.yml
4. **Set up monitoring** with Spring Boot Actuator endpoints
5. **Configure CI/CD** for automated deployments

---

## Support

If you encounter issues:

1. Check `docker-compose logs` for error messages
2. Verify all services are healthy: `docker-compose ps`
3. Test individual endpoints with curl
4. Check Docker Desktop resource allocation
5. Restart Docker Desktop if needed

---

**Happy coding! 🚀**

Your services are now running locally with full microservice architecture, circuit breakers, and database persistence.