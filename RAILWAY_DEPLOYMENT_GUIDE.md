# Railway Deployment Guide - Nkoabang Monorepo

## Prerequisites
- Railway account created at https://railway.app
- GitHub repo connected to Railway (SSH keys configured)
- This guide assumes you're deploying from the `main` branch

---

## Phase 1: Create Railway Project

### Step 1: Create New Project
1. Go to https://railway.app/dashboard
2. Click **"New Project"** → **"Deploy from GitHub repo"**
3. Select your Nkoabang monorepo
4. Click **"Deploy Now"**
5. Name your project: `nkoabang-backend` (or similar)

### Step 2: Create PostgreSQL Database (Shared)
If your services use the same database:
1. In your project dashboard, click **"+ Create"**
2. Select **"Database"** → **"PostgreSQL"**
3. Configure:
   - Name: `postgres`
   - Leave other settings as default
4. Once created, it will display:
   - `DATABASE_URL` (note this down)
   - `POSTGRES_USER`
   - `POSTGRES_PASSWORD`

---

## Phase 2: Create Services (IN THIS ORDER)

### **SERVICE 1: authentification-service** ✅ DEPLOY FIRST

#### 2.1.1 Basic Configuration
1. Click **"+ Create"** → **"Empty Service"**
2. **Service Name**: `authentification-service`
3. **Deployment Configuration**:
   - GitHub Repository: `[your-org]/Nkoabang`
   - Root Directory: `authentification-service`
   - Add Dockerfile: ❌ NO (Railway will auto-detect Maven)
   - Build Command: `mvn clean package -DskipTests -Dspring.profiles.active=railway`
   - Start Command: `java -jar target/*.jar --spring.profiles.active=railway`

#### 2.1.2 Set Environment Variables
Click **"Variables"** tab and add:
```
PORT=8080
SPRING_PROFILES_ACTIVE=railway

# Database (from PostgreSQL plugin)
SPRING_DATASOURCE_URL=[COPY FROM POSTGRES DATABASE_URL]
SPRING_DATASOURCE_USERNAME=postgres
SPRING_DATASOURCE_PASSWORD=[COPY FROM POSTGRES]

# JWT Configuration
SECURITY_JWT_SECRET_KEY=your-strong-secret-key-min-32-chars-change-this-12345
SECURITY_JWT_ISSUER=https://nkoabang-backend.railway.app

# Admin Account (CHANGE IN PRODUCTION)
APP_ADMIN_ENABLED=true
APP_ADMIN_EMAIL=admin@dbdigital.test
APP_ADMIN_PASSWORD=Admin12345
APP_ADMIN_ROLES=ADMINISTRATEUR
```

#### 2.1.3 Deploy
1. Click **"Deploy"** → **"Deploy Latest"**
2. Wait for build to complete (5-10 minutes)
3. Check logs for any errors
4. Verify in **"Logs"** tab you see: `Started AuthenticationApplication in X seconds`
5. **DO NOT MAKE PUBLIC YET** - we need this for internal communication only

---

### **SERVICE 2: colis-service** ✅ DEPLOY SECOND

#### 2.2.1 Basic Configuration
1. Click **"+ Create"** → **"Empty Service"**
2. **Service Name**: `colis-service`
3. **Deployment Configuration**:
   - GitHub Repository: `[your-org]/Nkoabang`
   - Root Directory: `colis-service`
   - Build Command: `mvn clean package -DskipTests -Dspring.profiles.active=railway`
   - Start Command: `java -jar target/*.jar --spring.profiles.active=railway`

#### 2.2.2 Set Environment Variables
Click **"Variables"** tab and add:
```
PORT=8080
SPRING_PROFILES_ACTIVE=railway

# Database (same as authentification-service)
SPRING_DATASOURCE_URL=[COPY FROM POSTGRES DATABASE_URL]
SPRING_DATASOURCE_USERNAME=postgres
SPRING_DATASOURCE_PASSWORD=[COPY FROM POSTGRES]

# JWT Configuration
SECURITY_JWT_SECRET_KEY=your-strong-secret-key-min-32-chars-change-this-12345
SECURITY_JWT_ISSUER=https://nkoabang-backend.railway.app

# Internal Service URL (Railway internal networking)
AUTHENTIFICATION_SERVICE_URL=http://authentification-service:8080
```

#### 2.2.3 Deploy
1. Click **"Deploy"** → **"Deploy Latest"**
2. Wait for build to complete
3. Verify in logs: can it communicate with authentification-service?
4. Check: `http://colis-service:8080/health` from internal network
5. **DO NOT MAKE PUBLIC YET**

---

### **SERVICE 3: reservation-service** ✅ DEPLOY THIRD

#### 2.3.1 Basic Configuration
1. Click **"+ Create"** → **"Empty Service"**
2. **Service Name**: `reservation-service`
3. **Deployment Configuration**:
   - GitHub Repository: `[your-org]/Nkoabang`
   - Root Directory: `reservation-service`
   - Build Command: `mvn clean package -DskipTests -Dspring.profiles.active=railway`
   - Start Command: `java -jar target/*.jar --spring.profiles.active=railway`

#### 2.3.2 Set Environment Variables
Click **"Variables"** tab and add:
```
PORT=8080
SPRING_PROFILES_ACTIVE=railway

# Database (same as above)
SPRING_DATASOURCE_URL=[COPY FROM POSTGRES DATABASE_URL]
SPRING_DATASOURCE_USERNAME=postgres
SPRING_DATASOURCE_PASSWORD=[COPY FROM POSTGRES]

# JWT Configuration
JWT_SECRET=your-strong-secret-key-min-32-chars-change-this-12345
SECURITY_JWT_ISSUER=https://nkoabang-backend.railway.app

# Auth Service URL (Railway internal)
RESERVATION_AUTH_SERVICE_BASE_URL=http://authentification-service:8080
```

#### 2.3.3 Deploy
1. Click **"Deploy"** → **"Deploy Latest"**
2. Wait for build to complete
3. Verify logs show successful startup
4. **DO NOT MAKE PUBLIC YET**

---

### **SERVICE 4: gateway-service** ✅ DEPLOY LAST (PUBLIC)

#### 2.4.1 Basic Configuration
1. Click **"+ Create"** → **"Empty Service"**
2. **Service Name**: `gateway-service`
3. **Deployment Configuration**:
   - GitHub Repository: `[your-org]/Nkoabang`
   - Root Directory: `gateway-service`
   - Build Command: `mvn clean package -DskipTests -Dspring.profiles.active=railway`
   - Start Command: `java -jar target/*.jar --spring.profiles.active=railway`

#### 2.4.2 Set Environment Variables
Click **"Variables"** tab and add:
```
PORT=8080
SPRING_PROFILES_ACTIVE=railway

# JWT Configuration
SECURITY_JWT_SECRET_KEY=your-strong-secret-key-min-32-chars-change-this-12345
SECURITY_JWT_ISSUER=https://nkoabang-backend.railway.app

# Internal Service URLs (Railway internal networking)
AUTHENTIFICATION_SERVICE_URL=http://authentification-service:8080
COLIS_SERVICE_URL=http://colis-service:8080
RESERVATION_SERVICE_URL=http://reservation-service:8080
```

#### 2.4.3 Enable Public Domain
1. In gateway-service settings, click **"Networking"** tab
2. Toggle **"Enable Public Networking"** → ON
3. Copy the generated Railway domain: `gateway-service-XXXXX.railway.app`
4. Update your frontend/mobile app to use this URL as the API base

#### 2.4.4 Deploy
1. Click **"Deploy"** → **"Deploy Latest"**
2. Wait for build to complete
3. Verify in logs: `Started GatewayApplication in X seconds`
4. Test public endpoint: `https://gateway-service-XXXXX.railway.app/health` (should return 200)

---

## Phase 3: Post-Deployment Verification

### Test 1: Health Checks
```bash
# Test Gateway Health
curl https://gateway-service-XXXXX.railway.app/health

# Expected response: 200 OK with JSON
# {"status":"UP","components":{"circuitBreakers":{"status":"UP"}}}
```

### Test 2: Gateway Routes
```bash
# Check if gateway can reach all services
curl https://gateway-service-XXXXX.railway.app/actuator/gateway/routes

# Should list 6 routes:
# - auth-service
# - auth-login
# - reservation-service
# - reservation-service-fallback
# - colis-service
# - colis-service-fallback
# - health-auth
# - health-reservation
# - health-colis
```

### Test 3: Service-to-Service Communication
```bash
# In Railway Logs for colis-service, check for:
# "Successfully connected to authentification-service"
# OR "GET http://authentification-service:8080/health" returning 200
```

### Test 4: Auth Endpoint
```bash
# Test login endpoint through gateway
curl -X POST https://gateway-service-XXXXX.railway.app/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@dbdigital.test","password":"Admin12345"}'

# Expected: 200 OK with JWT token
```

---

## Phase 4: Troubleshooting

### Common Issues

#### ❌ Service fails to start: "Cannot connect to database"
- **Fix**: Verify `SPRING_DATASOURCE_URL`, `SPRING_DATASOURCE_USERNAME`, `SPRING_DATASOURCE_PASSWORD` are correct
- Copy exact values from PostgreSQL plugin details
- Check database URL format: `postgresql://user:pass@host:5432/dbname`

#### ❌ Gateway shows "Circuit Breaker OPEN" for a service
- **Cause**: Backend service is down or unreachable
- **Fix**: Check logs of that service, restart it
- Verify service URL is accessible: `http://service-name:8080/health`

#### ❌ "Service Unavailable" 503 errors
- **Cause**: Service not ready yet, or environment variables not loaded
- **Fix**: Wait 30-60 seconds for service startup
- Check service logs in Railway dashboard for errors
- Verify all required environment variables are set

#### ❌ JWT token validation fails
- **Cause**: Different JWT secrets across services
- **Fix**: Use **EXACT SAME** value for `SECURITY_JWT_SECRET_KEY` in ALL services
- Make sure it's at least 32 characters

#### ❌ "No route found" errors
- **Cause**: Path patterns in GatewayConfig don't match request
- **Fix**: Check GatewayConfig.java route paths match your endpoints
- Example: `/api/auth/**` should match `/api/auth/login`

---

## Phase 5: Production Checklist

Before going live, complete these steps:

- [ ] All 4 services show "✅ Running" status in Railway dashboard
- [ ] No errors in any service logs for last 5 minutes
- [ ] Health endpoints all return 200 for all 4 services
- [ ] Gateway actuator/gateway/routes shows all 9+ routes
- [ ] Circuit breakers show CLOSED status in gateway logs
- [ ] Successfully made test API call through gateway
- [ ] Databases created and migrations ran (check DB logs)
- [ ] Change `SECURITY_JWT_SECRET_KEY` to a random 32+ char string
- [ ] Change `APP_ADMIN_PASSWORD` in authentification-service
- [ ] SET `APP_ADMIN_ENABLED=false` after creating admin account
- [ ] Update frontend/mobile app API base URL to gateway public domain
- [ ] Set custom domain (optional): `api.yourdomain.com` → gateway
- [ ] Enable HTTPS (Railway does this automatically)
- [ ] Monitor logs for 24+ hours for any errors

---

## Reference: Service Connection Matrix

```
┌─────────────────────────────────────────────────────────────┐
│                     GATEWAY (PUBLIC)                         │
│         https://gateway-service-XXXXX.railway.app            │
└─────────────────────────────────────────────────────────────┘
                           ↓
        ┌──────────┬──────────┬──────────┐
        ↓          ↓          ↓          
   ┌────────────┐ ┌────────────┐ ┌──────────────┐
   │   AUTH     │ │ COLIS      │ │ RESERVATION  │
   │ :8080      │ │ :8080      │ │ :8080        │
   └────────────┘ └────────────┘ └──────────────┘
        ↓          ↓              ↓
        └──────────┴──────────────┘
               ↓
        ┌──────────────┐
        │  PostgreSQL  │
        │  (Shared DB) │
        └──────────────┘
```

---

## Reference: Environment Variables Summary

| Variable | Gateway | Auth | Colis | Reservation |
|----------|---------|------|-------|-------------|
| PORT | ✅ 8080 | ✅ 8080 | ✅ 8080 | ✅ 8080 |
| SPRING_PROFILES_ACTIVE | ✅ railway | ✅ railway | ✅ railway | ✅ railway |
| SECURITY_JWT_SECRET_KEY | ✅ SAME | ✅ SAME | ✅ SAME | ✅ (as JWT_SECRET) |
| SECURITY_JWT_ISSUER | ✅ gateway domain | ✅ gateway domain | ✅ gateway domain | ❌ |
| SPRING_DATASOURCE_URL | ❌ | ✅ | ✅ | ✅ |
| SPRING_DATASOURCE_USERNAME | ❌ | ✅ | ✅ | ✅ |
| SPRING_DATASOURCE_PASSWORD | ❌ | ✅ | ✅ | ✅ |
| AUTHENTIFICATION_SERVICE_URL | ✅ http://authentification-service:8080 | ❌ | ✅ | ✅ |
| COLIS_SERVICE_URL | ✅ http://colis-service:8080 | ❌ | ❌ | ❌ |
| RESERVATION_SERVICE_URL | ✅ http://reservation-service:8080 | ❌ | ❌ | ❌ |
| APP_ADMIN_ENABLED | ❌ | ✅ true | ❌ | ❌ |
| APP_ADMIN_EMAIL | ❌ | ✅ admin@dbdigital.test | ❌ | ❌ |
| APP_ADMIN_PASSWORD | ❌ | ✅ Admin12345 | ❌ | ❌ |
| APP_ADMIN_ROLES | ❌ | ✅ ADMINISTRATEUR | ❌ | ❌ |

---

## Next Steps After Deployment

1. **Test API endpoints** in Postman/Insomnia with gateway domain
2. **Monitor service logs** for errors during peak usage
3. **Set up CI/CD** for automatic deployments on GitHub push
4. **Configure custom domain** if needed
5. **Plan database backups** using Railway backups feature
6. **Document API** with Swagger/OpenAPI (already in services)

---

## Quick Deploy Summary

```
✅ Create PostgreSQL plugin
✅ Create authentification-service (private)
✅ Create colis-service (private)
✅ Create reservation-service (private)
✅ Create gateway-service (PUBLIC - enable domain)
✅ Set same JWT_SECRET in all services
✅ Set same DB credentials for auth/colis/reservation
✅ Test all health endpoints
✅ Done!
```
