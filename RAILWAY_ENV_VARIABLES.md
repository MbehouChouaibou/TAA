# Railway Environment Variables - Copy/Paste Reference

**⚠️ IMPORTANT**: Generate a strong JWT secret before copying!

## Step 1: Generate Strong JWT Secret

On Windows PowerShell:
```powershell
# Run this to generate a 32-char secret
[Convert]::ToBase64String([System.Security.Cryptography.RandomNumberGenerator]::GetBytes(32))
```

On Mac/Linux:
```bash
# Run this to generate a 32-char secret
openssl rand -base64 32
```

**Save this value** - you'll use it in ALL services: `SECURITY_JWT_SECRET_KEY`

---

## Step 2: Get PostgreSQL Connection Details

After creating PostgreSQL plugin in Railway:
1. Click on the PostgreSQL service
2. Copy these values:
   - `DATABASE_URL` (e.g., `postgresql://postgres:xxxxx@xxxx.railway.app:5432/railway`)
   - `POSTGRES_USER` (usually `postgres`)
   - `POSTGRES_PASSWORD` (the password shown)

---

## Step 3: Copy Environment Variables to Each Service

### SERVICE 1: authentification-service

```env
PORT=8080
SPRING_PROFILES_ACTIVE=railway
SPRING_DATASOURCE_URL=postgresql://postgres:PASSWORD@HOST:5432/railway
SPRING_DATASOURCE_USERNAME=postgres
SPRING_DATASOURCE_PASSWORD=PASSWORD
SECURITY_JWT_SECRET_KEY=YOUR_GENERATED_SECRET_32_CHARS
SECURITY_JWT_ISSUER=https://nkoabang-backend.railway.app
APP_ADMIN_ENABLED=true
APP_ADMIN_EMAIL=admin@dbdigital.test
APP_ADMIN_PASSWORD=Admin12345
APP_ADMIN_ROLES=ADMINISTRATEUR
```

**Replace:**
- `PASSWORD` → from PostgreSQL plugin
- `HOST` → from PostgreSQL plugin (e.g., `containers-us-west-123.railway.app`)
- `YOUR_GENERATED_SECRET_32_CHARS` → Generated secret from Step 1

---

### SERVICE 2: colis-service

```env
PORT=8080
SPRING_PROFILES_ACTIVE=railway
SPRING_DATASOURCE_URL=postgresql://postgres:PASSWORD@HOST:5432/railway
SPRING_DATASOURCE_USERNAME=postgres
SPRING_DATASOURCE_PASSWORD=PASSWORD
SECURITY_JWT_SECRET_KEY=YOUR_GENERATED_SECRET_32_CHARS
SECURITY_JWT_ISSUER=https://nkoabang-backend.railway.app
AUTHENTIFICATION_SERVICE_URL=http://authentification-service:8080
```

**Replace same as above**

---

### SERVICE 3: reservation-service

```env
PORT=8080
SPRING_PROFILES_ACTIVE=railway
SPRING_DATASOURCE_URL=postgresql://postgres:PASSWORD@HOST:5432/railway
SPRING_DATASOURCE_USERNAME=postgres
SPRING_DATASOURCE_PASSWORD=PASSWORD
JWT_SECRET=YOUR_GENERATED_SECRET_32_CHARS
SECURITY_JWT_ISSUER=https://nkoabang-backend.railway.app
RESERVATION_AUTH_SERVICE_BASE_URL=http://authentification-service:8080
```

**Replace same as above**

---

### SERVICE 4: gateway-service

```env
PORT=8080
SPRING_PROFILES_ACTIVE=railway
SECURITY_JWT_SECRET_KEY=YOUR_GENERATED_SECRET_32_CHARS
SECURITY_JWT_ISSUER=https://nkoabang-backend.railway.app
AUTHENTIFICATION_SERVICE_URL=http://authentification-service:8080
COLIS_SERVICE_URL=http://colis-service:8080
RESERVATION_SERVICE_URL=http://reservation-service:8080
```

**Replace:**
- `YOUR_GENERATED_SECRET_32_CHARS` → Generated secret from Step 1

---

## Quick Checklist

- [ ] Generated strong JWT secret (32+ chars)
- [ ] Got PostgreSQL connection details from Railway
- [ ] Created authentification-service with env vars
- [ ] Created colis-service with env vars
- [ ] Created reservation-service with env vars
- [ ] Created gateway-service with env vars
- [ ] Enabled public networking on gateway-service only
- [ ] All services deployed and showing "Running" status
- [ ] Tested `/health` endpoints
- [ ] Tested `/actuator/gateway/routes` through gateway

---

## Emergency Rollback

If something goes wrong during deployment:

1. **Stop a service**: In Railway dashboard, click service → **"Redeploy"** → select previous build
2. **View raw logs**: Click service → **"Logs"** tab (all errors are shown there)
3. **Check environment variables**: Click service → **"Variables"** to verify they're set
4. **Restart database**: Sometimes the PostgreSQL plugin needs a restart
5. **Delete and recreate**: If all else fails, delete the service and create it again with correct settings

---

## Testing Commands

After deployment, test with these commands:

```bash
# Test gateway health
curl https://gateway-service-XXXXX.railway.app/health

# Test gateway routes (replace XXXXX with your domain)
curl https://gateway-service-XXXXX.railway.app/actuator/gateway/routes

# Test auth login (replace email/password as needed)
curl -X POST https://gateway-service-XXXXX.railway.app/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@dbdigital.test","password":"Admin12345"}'

# Check if colis service is reachable through gateway
curl https://gateway-service-XXXXX.railway.app/api/colis/health
```

---

## Support

- Railway Docs: https://docs.railway.app
- Check service logs for specific error messages
- GitHub issues for Spring Boot errors
