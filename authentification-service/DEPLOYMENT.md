# Deployment & Containerization

## Build instructions

The project ships with a multi-stage `Dockerfile` so you can build an image locally, in CI, or directly on Railway.

```bash
# from the repo root
docker build -t dbdigital:latest .
docker run --rm -p 8081:8081 \
  -e PORT=8081 \
  -e SPRING_DATASOURCE_URL=jdbc:postgresql://localhost:5432/dbauthentification \
  -e SPRING_DATASOURCE_USERNAME=postgres \
  -e SPRING_DATASOURCE_PASSWORD=Njikam675@ \
  -e SECURITY_JWT_SECRET_KEY=replace-with-railway-secret \
  -e SECURITY_JWT_ISSUER=http://localhost:8081 \
  dbdigital:latest
```

The entrypoint already uses `JAVA_OPTS` if you need to pass custom JVM arguments.

## Railway-specific notes

Railway auto-detects `Dockerfile`s. To deploy:

1. Run `railway init` (or connect the repo via the Railway dashboard) and select the Docker service.
2. Configure the following environment variables under Railway **Settings → Environment Variables**:
   * `PORT` (Railway usually sets this automatically, but you can override if needed)
   * `SPRING_PROFILES_ACTIVE=postgres` so the app picks the PostgreSQL profile
   * `SPRING_DATASOURCE_URL`, `SPRING_DATASOURCE_USERNAME`, `SPRING_DATASOURCE_PASSWORD` (Railway’s PostgreSQL plugin exposes them)
   * `SECURITY_JWT_SECRET_KEY=5f3f7405adc75dbb6ed0456c582f8d81b0d23fb479d4b02206cb960a8bd054f3` (generated secure key)
   * `SECURITY_JWT_ISSUER` (the shared issuer URL that other services will trust - set to your Railway app URL)
   * `SPRING_JPA_HIBERNATE_DDL_AUTO=validate` (Flyway handles migrations)
   * `APP_ADMIN_ENABLED=false` and `APP_ADMIN_BOOTSTRAP_MODE=DISABLED` (keep startup bootstrap off by default)
   * `LOGGING_LEVEL_ROOT=INFO` (adjust logging level as needed)
3. Railway builds the Dockerfile, runs `./mvnw clean package`, and runs the resulting image automatically.

For intentional admin recovery or first-time bootstrap, see `ADMIN_BOOTSTRAP.md`.

If your frontend or `colis` service needs to talk to this auth service, add the service URL created by Railway to their environment variables and update the `SECURITY_JWT_SECRET_KEY` there so both systems continue to trust the same HS256 key.

## Railway Monitoring & Operations

### Monitoring Setup
Railway provides built-in monitoring. The application exposes:
- `/actuator/health` - Health check endpoint
- `/actuator/metrics` - Application metrics
- `/actuator/prometheus` - Prometheus metrics for Railway's monitoring

### Database Backups
1. In Railway dashboard, go to your PostgreSQL service
2. Navigate to **Settings → Backups**
3. Enable automated backups (recommended: daily)
4. Configure retention period (recommended: 7-30 days)

### Log Aggregation
Railway automatically aggregates logs from your container. Logs are available in:
- Railway dashboard under **Logs** tab
- JSON format for better parsing and monitoring
- Configurable log retention

### Scaling
For production workloads, consider:
- Vertical scaling: Increase RAM/CPU in Railway service settings
- Horizontal scaling: Railway supports this for web services
- Database scaling: Upgrade PostgreSQL plan as needed

## Testing Inter-Service Communication

After deploying all services (auth, reservation, colis), test JWT token sharing:

### Local Testing
1. Start the auth service:
   ```bash
   docker run -p 8081:8081 -e SPRING_PROFILES_ACTIVE=h2 auth-service:test
   ```

2. Run the test script:
   ```bash
   # Linux/Mac
   chmod +x test-auth-service.sh
   ./test-auth-service.sh

   # Windows
   .\test-auth-service.ps1
   ```

### Production Testing
1. Update `test-inter-service-communication.sh` with your Railway URLs
2. Configure the JWT secret in all services
3. Run the inter-service test to verify JWT sharing

### Test Results
- ✅ Health checks pass
- ✅ User registration/login works
- ✅ JWT tokens are generated and validated
- ✅ Protected endpoints require valid tokens
- ✅ Invalid tokens are rejected (401)
- ✅ Token refresh works
- ✅ All services accept tokens from auth service
