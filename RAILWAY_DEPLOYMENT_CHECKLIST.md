# Railway Deployment Dashboard - Status Tracker

## Deployment Status Checklist

Track your progress through this checklist:

---

## ✅ PRE-DEPLOYMENT SETUP

- [ ] **GitHub repo connected to Railway**
  - [ ] SSH keys configured
  - [ ] Monorepo accessible
  
- [ ] **Local code committed**
  - [ ] `.gitignore` committed
  - [ ] `application-railway.properties` files in all 4 services
  - [ ] `GatewayConfig.java` updated with @Value annotations
  - [ ] All changes pushed to `main` branch

- [ ] **Strong JWT secret generated**
  - [ ] 32+ character random string created
  - [ ] Saved for use in all services

---

## ✅ RAILWAY PROJECT SETUP

- [ ] Railway project created: `nkoabang-backend`
- [ ] PostgreSQL plugin added to project
  - [ ] Note `DATABASE_URL`: ________________
  - [ ] Note `POSTGRES_USER`: ________________
  - [ ] Note `POSTGRES_PASSWORD`: ________________

---

## ✅ SERVICE DEPLOYMENT (IN ORDER)

### Service 1: authentification-service

| Step | Status | Details |
|------|--------|---------|
| **Create Service** | ☐ | Empty Service, name: `authentification-service` |
| **GitHub Config** | ☐ | Root Dir: `authentification-service` |
| **Build Command** | ☐ | `mvn clean package -DskipTests -Dspring.profiles.active=railway` |
| **Start Command** | ☐ | `java -jar target/*.jar --spring.profiles.active=railway` |
| **Set Env Vars** | ☐ | 10 variables set (see RAILWAY_ENV_VARIABLES.md) |
| **Deploy** | ☐ | Click Deploy Latest |
| **Verify Build** | ☐ | Check Logs: "Started AuthenticationApplication" |
| **Check Health** | ☐ | Internal: `http://authentification-service:8080/health` → 200 |
| **Status** | ☐ RUNNING | Green checkmark in dashboard |

**Log to verify:**
```
Started AuthenticationApplication in X.XXX seconds
```

**Common issues:**
- [ ] Database connection errors → verify DATABASE_URL
- [ ] Build failures → check Java version in pom.xml (17+)

---

### Service 2: colis-service

| Step | Status | Details |
|------|--------|---------|
| **Create Service** | ☐ | Empty Service, name: `colis-service` |
| **GitHub Config** | ☐ | Root Dir: `colis-service` |
| **Build Command** | ☐ | `mvn clean package -DskipTests -Dspring.profiles.active=railway` |
| **Start Command** | ☐ | `java -jar target/*.jar --spring.profiles.active=railway` |
| **Set Env Vars** | ☐ | 8 variables set (see RAILWAY_ENV_VARIABLES.md) |
| **Deploy** | ☐ | Click Deploy Latest |
| **Verify Build** | ☐ | Check Logs: "Started ColisApplication" |
| **Check Health** | ☐ | Internal: `http://colis-service:8080/health` → 200 |
| **Test Auth Connection** | ☐ | Logs show: "Connected to authentification-service" |
| **Status** | ☐ RUNNING | Green checkmark in dashboard |

**Log to verify:**
```
Started ColisApplication in X.XXX seconds
Successfully authenticated with auth-service
```

**Common issues:**
- [ ] Cannot connect to auth-service → wait 30 seconds after auth service starts
- [ ] Circuit breaker open → check auth service logs

---

### Service 3: reservation-service

| Step | Status | Details |
|------|--------|---------|
| **Create Service** | ☐ | Empty Service, name: `reservation-service` |
| **GitHub Config** | ☐ | Root Dir: `reservation-service` |
| **Build Command** | ☐ | `mvn clean package -DskipTests -Dspring.profiles.active=railway` |
| **Start Command** | ☐ | `java -jar target/*.jar --spring.profiles.active=railway` |
| **Set Env Vars** | ☐ | 7 variables set (see RAILWAY_ENV_VARIABLES.md) |
| **Deploy** | ☐ | Click Deploy Latest |
| **Verify Build** | ☐ | Check Logs: "Started ReservationApplication" |
| **Check Health** | ☐ | Internal: `http://reservation-service:8080/health` → 200 |
| **Test Auth Connection** | ☐ | Logs show no auth errors |
| **Status** | ☐ RUNNING | Green checkmark in dashboard |

**Log to verify:**
```
Started ReservationApplication in X.XXX seconds
```

---

### Service 4: gateway-service (PUBLIC)

| Step | Status | Details |
|------|--------|---------|
| **Create Service** | ☐ | Empty Service, name: `gateway-service` |
| **GitHub Config** | ☐ | Root Dir: `gateway-service` |
| **Build Command** | ☐ | `mvn clean package -DskipTests -Dspring.profiles.active=railway` |
| **Start Command** | ☐ | `java -jar target/*.jar --spring.profiles.active=railway` |
| **Set Env Vars** | ☐ | 6 variables set (see RAILWAY_ENV_VARIABLES.md) |
| **Enable Public Network** | ☐ | Networking tab → Toggle Public ON |
| **Note Public Domain** | ☐ | Domain: `gateway-service-_________.railway.app` |
| **Deploy** | ☐ | Click Deploy Latest |
| **Verify Build** | ☐ | Check Logs: "Started GatewayApplication" |
| **Test Public Health** | ☐ | `https://gateway-service-XXXX.railway.app/health` → 200 |
| **Check Routes** | ☐ | `/actuator/gateway/routes` returns all 9 routes |
| **Verify Circuit Breakers** | ☐ | Status: CLOSED (not OPEN) |
| **Status** | ☐ RUNNING | Green checkmark in dashboard |

**Log to verify:**
```
Started GatewayApplication in X.XXX seconds
Successfully registered circuit breaker: reservation-service
Successfully registered circuit breaker: colis-service
```

**Public domain to save:**
```
https://gateway-service-_________.railway.app
```

---

## ✅ POST-DEPLOYMENT TESTING

### Test 1: All Services Running
```
☐ authentification-service: Shows "✅ Running"
☐ colis-service: Shows "✅ Running"
☐ reservation-service: Shows "✅ Running"
☐ gateway-service: Shows "✅ Running" + "Public" badge
```

### Test 2: Health Endpoints
```bash
☐ curl https://[GATEWAY_DOMAIN]/health
  Expected: 200 {"status":"UP","components":{...}}
  
☐ curl https://[GATEWAY_DOMAIN]/actuator/gateway/routes
  Expected: Returns array with 9 routes
```

### Test 3: Service Communication
```bash
☐ Gateway can reach auth-service
  Check logs: No "Circuit breaker OPEN" for auth-service
  
☐ Colis can reach auth-service
  Check colis logs: "Successfully connected to auth-service"
  
☐ Reservation can reach auth-service
  Check reservation logs: No auth errors
```

### Test 4: API Functionality
```bash
☐ Test login through gateway
  curl -X POST https://[GATEWAY_DOMAIN]/auth/login \
    -H "Content-Type: application/json" \
    -d '{"email":"admin@dbdigital.test","password":"Admin12345"}'
  Expected: 200 with JWT token

☐ Test colis endpoint through gateway
  curl https://[GATEWAY_DOMAIN]/api/colis/health
  Expected: 200 OK

☐ Test reservation endpoint through gateway
  curl https://[GATEWAY_DOMAIN]/api/reservations/health
  Expected: 200 OK
```

### Test 5: Circuit Breaker Functionality
```
☐ Check gateway logs for circuit breaker status
  Should see: "CircuitBreaker 'reservation-service' registered"
  Should see: "CircuitBreaker 'colis-service' registered"
  States should be: CLOSED (not OPEN)
```

---

## ✅ PRODUCTION READINESS

### Security
- [ ] Change `SECURITY_JWT_SECRET_KEY` to production value (not default)
- [ ] Change auth service `APP_ADMIN_PASSWORD` to secure password
- [ ] Set `APP_ADMIN_ENABLED=false` after creating admin account
- [ ] Remove test `.env` files from git history
- [ ] Enable HTTPS (Railway does automatically)

### Configuration
- [ ] Remove all `localhost` references from logs
- [ ] Verify all service-to-service URLs use Railway internal names
- [ ] Database credentials are never printed in logs
- [ ] Log levels set to INFO (not DEBUG) in production

### Monitoring
- [ ] Set up log alerts for errors
- [ ] Monitor service resource usage (CPU, memory)
- [ ] Check database connection pool usage
- [ ] Verify no unhandled exceptions in logs

### Updates
- [ ] Update frontend app API base URL to gateway domain
- [ ] Update mobile app API base URL to gateway domain
- [ ] Add gateway domain to CORS whitelist in services
- [ ] Update any DNS records for custom domain (if using)

---

## ✅ FINAL DEPLOYMENT SIGN-OFF

```
Project Name: Nkoabang Backend
Created Date: _______________
Deployed By: _______________
Gateway Domain: https://gateway-service-_________.railway.app
Database Host: ________________

All Services Status: [✅ RUNNING / ❌ FAILED]
- authentification-service: ✅ RUNNING
- colis-service: ✅ RUNNING
- reservation-service: ✅ RUNNING
- gateway-service: ✅ RUNNING (PUBLIC)

All Tests Status: [✅ PASSED / ❌ FAILED]
- Health endpoints: ✅ PASSED
- Service communication: ✅ PASSED
- API functionality: ✅ PASSED
- Circuit breakers: ✅ PASSED

Production Ready: [✅ YES / ❌ NO]
```

---

## If Deployment Fails

**Step 1: Check Service Logs**
- Click on failing service → **Logs** tab
- Look for error messages starting with "ERROR" or "Exception"
- Common errors:
  - `ClassNotFoundException` → wrong Java version
  - `Connection refused` → can't reach database or other services
  - `IllegalArgumentException` → missing required environment variable

**Step 2: Verify Environment Variables**
- Click failing service → **Variables** tab
- Check all required variables are set
- Compare against RAILWAY_ENV_VARIABLES.md
- Make sure no typos in variable names

**Step 3: Check Build Logs**
- Click service → **Deployment** tab
- Click the failed build → **Build Logs**
- Look for compilation errors (should be listed at the end)

**Step 4: Restart Service**
- Click service → **Redeploy**
- Select "Latest" commit
- Click **Deploy**

**Step 5: Factory Reset (if critical issue)**
- Delete entire Railway project
- Start over with RAILWAY_DEPLOYMENT_GUIDE.md
- Make sure all code changes are committed first!

---

## Emergency Contacts

If you need help:
1. Check Railway Status: https://status.railway.app
2. Railway Docs: https://docs.railway.app
3. Spring Boot Docs: https://spring.io/projects/spring-boot
4. GitHub Your Repo Issues: Create detailed issue with error logs

---

**Good luck! 🚀**
