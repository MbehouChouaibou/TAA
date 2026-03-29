# Railway Deployment - Quick Reference Card

## 30-Second Service Creation

1. **Click "Create"** → Empty Service
2. **Set name** (e.g., `authentification-service`)
3. **Root Directory**: `authentification-service`
4. **Build**: `mvn clean package -DskipTests -Dspring.profiles.active=railway`
5. **Start**: `java -jar target/*.jar --spring.profiles.active=railway`
6. **Variables**: Copy-paste from RAILWAY_ENV_VARIABLES.md
7. **Deploy** → Done!

---

## Environment Variables Cheat Sheet

### ALL Services Need
```
PORT=8080
SPRING_PROFILES_ACTIVE=railway
SECURITY_JWT_SECRET_KEY=[YOUR_SECRET]
```

### Database Services (auth, colis, reservation)
```
SPRING_DATASOURCE_URL=[FROM_POSTGRES_PLUGIN]
SPRING_DATASOURCE_USERNAME=postgres
SPRING_DATASOURCE_PASSWORD=[FROM_POSTGRES_PLUGIN]
```

### Gateway Needs
```
AUTHENTIFICATION_SERVICE_URL=http://authentification-service:8080
COLIS_SERVICE_URL=http://colis-service:8080
RESERVATION_SERVICE_URL=http://reservation-service:8080
```

---

## Error Quick Fixes

| Error | Cause | Fix |
|-------|-------|-----|
| `Connection refused` | Can't reach database | Copy correct DATABASE_URL from Postgres plugin |
| `ClassNotFoundException` | Wrong Java version | Update pom.xml: `<java.version>17</java.version>` |
| `Circuit Breaker OPEN` | Service unreachable | Check target service logs, restart it |
| `Unknown host: authentification-service` | Wrong service URL | Use `http://authentification-service:8080` (Railway internal DNS) |
| `NoSuchMethodError` | Dependency version conflict | Check Spring Boot version (3.2.0+) |
| `Failed to bind to port 8080` | Port already in use | Change build to use $PORT env var |
| `401 Unauthorized JWT` | Different JWT secrets | Use EXACT SAME secret in ALL services |
| `Cannot find build cache` | First deploy | Normal, takes 5-10 minutes |
| `Service times out after 60s` | Build takes too long | Check Maven dependencies, run locally first |

---

## Verification Commands

**Copy these and run in terminal:**

```bash
# Test Gateway (replace with your domain)
curl https://gateway-service-XXXXX.railway.app/health

# Test Gateway Routes
curl https://gateway-service-XXXXX.railway.app/actuator/gateway/routes

# Test Auth Login
curl -X POST https://gateway-service-XXXXX.railway.app/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@dbdigital.test","password":"Admin12345"}'

# Test Colis through Gateway
curl https://gateway-service-XXXXX.railway.app/api/colis/health

# Test Reservation through Gateway
curl https://gateway-service-XXXXX.railway.app/api/reservations/health
```

---

## Deployment Order (CRITICAL)

```
1️⃣  authentification-service (no dependencies)
    ↓
2️⃣  colis-service (depends on 1)
    ↓
3️⃣  reservation-service (depends on 1)
    ↓
4️⃣  gateway-service (depends on all, PUBLIC)
```

**Don't skip order - services need time to start before others connect to them.**

---

## Service URLs (Railway Internal)

Use these INSIDE other services to call each other:
```
http://authentification-service:8080
http://colis-service:8080
http://reservation-service:8080
```

**Not** `localhost`, **not** `127.0.0.1`, **not** `your-railway-domain.com`

---

## Database Connection URL Format

```
postgresql://USERNAME:PASSWORD@HOST:5432/DBNAME
```

Example:
```
postgresql://postgres:abc123xyz@containers-us-west-123.railway.app:5432/railway
```

Get these values from PostgreSQL plugin details in Railway dashboard.

---

## Logs Location

All logs viewable in Railway dashboard:
1. Click service name
2. Click **Logs** tab
3. Scroll to find errors starting with `ERROR` or `Exception`
4. Most recent at bottom

**Common log markers:**
- `Started [ServiceName]Application` = Service started OK ✅
- `ERROR` = Something failed ❌
- `Connection refused` = Can't reach database or other service
- `Circuit breaker state transition` = Service failing, fallback active

---

## Quick Rollback

```
1. Click service in Railway dashboard
2. Click "Redeploy"
3. Select previous build from list
4. Click "Deploy"
```

Takes 2-3 minutes to redeploy previous version.

---

## Security Checklist

- [ ] Use strong JWT secret (32+ random chars)
- [ ] Don't commit `.env` files to GitHub
- [ ] Change `APP_ADMIN_PASSWORD` before production
- [ ] Set `APP_ADMIN_ENABLED=false` after admin created
- [ ] Never log passwords/secrets (check Spring Boot logs)
- [ ] Use HTTPS (Railway does this automatically)
- [ ] Enable public domain ONLY on gateway-service

---

## Performance Notes

- First deploy takes 5-10 minutes (builds Docker image)
- Subsequent deploys with code changes take 2-5 minutes
- Each service gets 1GB RAM by default (sufficient for Spring Boot)
- Database needs proper connection pooling (Spring handles this)

---

## When Everything Fails

```
Step 1: Take a screenshot of the error
Step 2: Check RAILWAY_DEPLOYMENT_GUIDE.md for that error
Step 3: Verify environment variables match RAILWAY_ENV_VARIABLES.md
Step 4: Delete service and recreate it exactly
Step 5: If still broken, delete entire Railway project and start over
```

**Keep code changes committed - they won't be lost!**

---

## Final Test URLs

After deployment, bookmark these:

```
Health: https://gateway-service-XXXXX.railway.app/health
Routes: https://gateway-service-XXXXX.railway.app/actuator/gateway/routes
Metrics: https://gateway-service-XXXXX.railway.app/actuator/metrics
Info: https://gateway-service-XXXXX.railway.app/actuator/info
```

---

## One-Page Success Criteria

```
✅ All 4 services show "Running" in Railway dashboard
✅ Gateway domain is publicly accessible
✅ /health returns 200 OK
✅ /actuator/gateway/routes shows 9+ routes
✅ /auth/login returns token (doesn't error)
✅ Logs show no "ERROR" messages
✅ Circuit breakers show "CLOSED" (not "OPEN")
✅ Service-to-service communication works (check logs)

If ALL are ✅ → DEPLOYMENT SUCCESSFUL! 🎉
```

---

**Questions? Check these files in order:**
1. RAILWAY_ENV_VARIABLES.md (for env var issues)
2. RAILWAY_DEPLOYMENT_GUIDE.md (for step-by-step help)
3. RAILWAY_DEPLOYMENT_CHECKLIST.md (for status tracking)
