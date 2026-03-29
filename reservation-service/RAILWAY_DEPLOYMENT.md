# Railway Deployment Guide

## Prerequisites
1. Railway account (railway.app)
2. Docker configured locally
3. PostgreSQL database provisioned on Railway

## Deployment Steps

### 1. Connect Railway CLI
```bash
npm install -g @railway/cli
railway login
```

### 2. Create Railway Project
```bash
railway init
```

### 3. Add PostgreSQL Service
```bash
railway add
# Select PostgreSQL from the list
```

### 4. Set Environment Variables
```bash
railway variables set \
  SPRING_DATASOURCE_USERNAME=<postgres-user> \
  SPRING_DATASOURCE_PASSWORD=<postgres-pass> \
  SECURITY_JWT_SECRET_KEY=5f3f7405adc75dbb6ed0456c582f8d81b0d23fb479d4b02206cb960a8bd054f3 \
  SECURITY_JWT_ISSUER=https://auth-service.railway.app \
  SPRING_JPA_HIBERNATE_DDL_AUTO=validate \
  JWT_TOKEN_CACHE_ENABLED=true \
  JWT_TOKEN_CACHE_TTL_MINUTES=30
```

### 5. Deploy
```bash
railway up
```

### 6. View Logs
```bash
railway logs
```

### 7. Get Service URL
```bash
railway status
# Your app will be available at: https://<generated-domain>.up.railway.app
```

---

## Architecture: Minimal Auth Service Communication

### Token Caching Strategy
- **Cache Duration**: 30 minutes (configurable)
- **Cache Size**: 1000 tokens (configurable)
- **Benefit**: Reduces auth service calls by ~90% during peak load

### Flow
1. Request arrives with JWT token
2. Check local cache for profile
3. If cached (not expired) → return cached profile
4. If not cached → call auth service → cache result → return
5. On logout → invalidate cache entry

### Configuration
```properties
JWT_TOKEN_CACHE_ENABLED=true          # Enable/disable caching
JWT_TOKEN_CACHE_TTL_MINUTES=30        # Cache TTL
JWT_TOKEN_CACHE_MAX_SIZE=1000         # Max cached profiles

# JWT Configuration for Inter-Service Authentication
SECURITY_JWT_SECRET_KEY=5f3f7405adc75dbb6ed0456c582f8d81b0d23fb479d4b02206cb960a8bd054f3
SECURITY_JWT_ISSUER=https://auth-service.railway.app
```

---

## Monitoring on Railway

### Health Endpoints
- Readiness: `GET /actuator/health/readiness`
- Liveness: `GET /actuator/health/liveness`
- Info: `GET /actuator/info`

### Metrics
- Prometheus: `GET /actuator/metrics`
- CPU/Memory: View in Railway dashboard

---

## Cost Optimization

- **Compute**: Railway charges $0.000927/hour per CPU. Typical: $5-15/month
- **Database**: PostgreSQL on Railway (minimal): ~$5/month
- **Total**: ~$10-20/month for small deployments

---

## Scaling

Railway auto-scales based on CPU/memory. Adjust in `railway.json`:
- Increase `Xmx` for more memory (default: 512m → 1024m for heavy load)
- Adjust thread pools in application-production.properties

---

## Rollback
```bash
railway rollback <deployment-id>
```

## Useful Commands
```bash
railway logs -f                     # Follow logs
railway shell                       # SSH into deployment
railway variables list              # View all env vars
railway service status              # Check service health
```
