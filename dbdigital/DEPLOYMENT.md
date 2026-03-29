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
   * `SECURITY_JWT_SECRET_KEY` (must match any downstream service like `colis`)
   * `SECURITY_JWT_ISSUER` (the shared issuer URL that other services will trust)
   * `SPRING_JPA_HIBERNATE_DDL_AUTO=update` (or as required by your migration strategy)
3. Railway builds the Dockerfile, runs `./mvnw clean package`, and runs the resulting image automatically.

If your frontend or `colis` service needs to talk to this auth service, add the service URL created by Railway to their environment variables and update the `SECURITY_JWT_SECRET_KEY` there so both systems continue to trust the same HS256 key.

## Additional tips

- Persist sensitive configuration via Railway secrets; avoid checking them into Git.
- Monitor the container logs via `railway logs` and expose HTTP readiness probes if you extend the service healthiness.
