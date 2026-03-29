# Railway Deployment

## What is included

- Docker-based deployment via `Dockerfile`
- Railway config via `railway.json`
- Health endpoint at `/actuator/health/readiness`
- Flyway migration for the initial PostgreSQL schema
- Environment-based Spring configuration for port, database, and JWT settings

## Required Railway variables

Set these on the app service:

```text
SPRING_PROFILES_ACTIVE=prod
SECURITY_JWT_SECRET_KEY=<shared-secret>
SECURITY_JWT_ISSUER=<issuer-used-by-auth-service>
```

If you add a Railway PostgreSQL service named `Postgres`, add these references on the app service:

```text
PGDATABASE=${{Postgres.PGDATABASE}}
PGUSER=${{Postgres.PGUSER}}
PGPASSWORD=${{Postgres.PGPASSWORD}}
PGHOST=${{Postgres.PGHOST}}
PGPORT=${{Postgres.PGPORT}}
```

Optional overrides:

```text
SPRINGDOC_API_DOCS_ENABLED=false
SPRINGDOC_SWAGGER_UI_ENABLED=false
DB_POOL_MAX_SIZE=10
DB_POOL_MIN_IDLE=2
```

## Deploy

1. Push this repository to GitHub.
2. Create a Railway project.
3. Deploy from GitHub repo or run `railway up`.
4. Add a PostgreSQL service.
5. Set the variables above.
6. Generate a public domain in Railway Networking.
7. Confirm Railway reports the service healthy through `/actuator/health/readiness`.
