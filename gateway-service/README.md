# API Gateway Service

Spring Cloud Gateway service that provides a single entry point for all microservices.

## Features

- **JWT Authentication**: Validates JWT tokens issued by auth service
- **Request Routing**: Routes requests to appropriate services
- **Circuit Breaker**: Resilience4j circuit breaker for fault tolerance
- **Load Balancing**: Client-side load balancing
- **Security**: Centralized authentication and authorization
- **Monitoring**: Actuator endpoints for health and metrics

## API Routes

| Path Pattern | Target Service | Description |
|-------------|---------------|-------------|
| `/api/auth/**` | auth-service:8081 | Authentication endpoints |
| `/auth/login` | auth-service:8081 | Login endpoint |
| `/auth/register` | auth-service:8081 | Registration endpoint |
| `/auth/refresh` | auth-service:8081 | Token refresh |
| `/api/reservations/**` | reservation-service:8082 | Reservation endpoints |
| `/api/colis/**` | colis-service:8080 | Colis (package) endpoints |

## Health Checks

- Gateway: `GET /actuator/health`
- Auth Service: `GET /auth/health/**`
- Reservation Service: `GET /reservations/health/**`
- Colis Service: `GET /colis/health/**`

## Environment Variables

```bash
SPRING_PROFILES_ACTIVE=railway
PORT=8080
SECURITY_JWT_SECRET_KEY=<shared-secret>
SECURITY_JWT_ISSUER=<auth-service-public-url>
AUTHENTIFICATION_SERVICE_URL=http://authentification-service.railway.internal:8080
COLIS_SERVICE_URL=http://colis-service.railway.internal:8080
RESERVATION_SERVICE_URL=http://reservation-service.railway.internal:8080
```

## Railway Deployment

1. Create or open the Railway service for this repository.
2. Set these service variables before deploy:
   `SPRING_PROFILES_ACTIVE=railway`
   `PORT=8080`
   `SECURITY_JWT_SECRET_KEY=<shared-secret>`
   `SECURITY_JWT_ISSUER=<auth-service-public-url>`
   `AUTHENTIFICATION_SERVICE_URL=http://authentification-service.railway.internal:8080`
   `COLIS_SERVICE_URL=http://colis-service.railway.internal:8080`
   `RESERVATION_SERVICE_URL=http://reservation-service.railway.internal:8080`
3. Deploy with `railway up`.
4. Confirm Railway healthcheck reaches `GET /actuator/health/readiness`.

Railway notes:

- This repo's `railway.json` now uses Railway's config-as-code fields for a Dockerfile deployment and a readiness healthcheck.
- Railway variables should be created in the service Variables tab or imported from [.env.example](/c:/Users/EVERMATE/Nkoabang/gateway-service/.env.example); they are not managed through `railway.json`.
- The internal service URLs assume the other Railway services are reachable on port `8080`. If another service uses a different internal port, update the corresponding `*_SERVICE_URL`.

## Local Development

```bash
# Build
mvn clean package

# Run
java -jar target/gateway-0.0.1-SNAPSHOT.jar
```

## Docker

```bash
# Build image
docker build -t gateway:latest .

# Run container
docker run -p 8080:8080 \
  -e SECURITY_JWT_SECRET_KEY=your-secret \
  -e SECURITY_JWT_ISSUER=https://auth-service.railway.app \
  gateway:latest
```

## Monitoring

- Health: `GET /actuator/health`
- Metrics: `GET /actuator/metrics`
- Gateway Routes: `GET /actuator/gateway/routes`

## Security

- All `/api/**` endpoints require valid JWT token
- Public endpoints: `/auth/login`, `/auth/register`, `/auth/refresh`
- CSRF protection disabled for API access
- JWT tokens validated using shared secret key
