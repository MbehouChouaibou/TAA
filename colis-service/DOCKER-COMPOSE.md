# Docker Compose Local Stack

This project includes a local full-stack setup with:

- `postgres` for the database
- `auth-service` as a local JWT issuer stub
- `colis` for the Spring Boot API

## Quick start

1. Copy `.env.compose.example` to `.env.compose`.
2. Start the stack:

```bash
docker compose --env-file .env.compose up --build
```

3. Test the app:

```bash
http://localhost:8080/actuator/health
http://localhost:8080/swagger-ui.html
http://localhost:8081/actuator/health
```

4. Request a token from the auth stub:

```bash
curl "http://localhost:8081/token?sub=agent-demo&roles=AGENT"
```

5. Use the token against `colis`:

```bash
curl http://localhost:8080/api/colis \
  -H "Authorization: Bearer <paste-access-token>"
```

You can also request multiple roles:

```bash
curl "http://localhost:8081/token?sub=admin-demo&roles=ADMINISTRATEUR,AGENT"
```

## Notes

- The app connects to PostgreSQL using the internal host `postgres`.
- The auth stub uses the same shared secret and issuer as `colis`, so generated tokens are immediately accepted by the API.
- The compose setup uses the `prod` profile by default, so `COMPOSE_SECURITY_JWT_SECRET_KEY` must be set to a non-placeholder value.
- For local Docker Compose, Flyway is disabled and Hibernate uses `update` by default so the schema is created automatically on first boot.
- PostgreSQL data is stored in the named volume `postgres_data`.
- To stop the stack:

```bash
docker compose --env-file .env.compose down
```

If you previously started the stack with a broken database state, reset it with:

```bash
docker compose --env-file .env.compose down -v
docker compose --env-file .env.compose up --build
```
