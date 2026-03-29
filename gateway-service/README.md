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
| `/api/colis/**` | colis-service:8083 | Colis (package) endpoints |

## Health Checks

- Gateway: `GET /actuator/health`
- Auth Service: `GET /auth/health/**`
- Reservation Service: `GET /reservations/health/**`
- Colis Service: `GET /colis/health/**`

## Environment Variables

```bash
SECURITY_JWT_SECRET_KEY=5f3f7405adc75dbb6ed0456c582f8d81b0d23fb479d4b02206cb960a8bd054f3
SECURITY_JWT_ISSUER=https://auth-service.railway.app
```

## Railway Deployment

1. Connect to Railway CLI
2. Create new project or use existing
3. Deploy: `railway up`
4. Set environment variables via Railway dashboard or CLI

## Local Development

```bash
# Build
./mvnw clean package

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