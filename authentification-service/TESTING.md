# Authentication Service Testing

This directory contains test scripts to verify the authentication service and inter-service JWT communication.

## Files

- `test-auth-service.sh` - Bash script to test auth service functionality
- `test-auth-service.ps1` - PowerShell script to test auth service functionality
- `test-inter-service-communication.sh` - Template for testing JWT sharing between services

## Quick Start

### Test Auth Service Locally

1. Build and run the service:
   ```bash
   docker build -t auth-service:test .
   docker run -p 8081:8081 -e SPRING_PROFILES_ACTIVE=h2 auth-service:test
   ```

2. Run tests:
   ```bash
   # Linux/Mac
   chmod +x test-auth-service.sh
   ./test-auth-service.sh

   # Windows PowerShell
   .\test-auth-service.ps1
   ```

### Test Inter-Service Communication

1. Deploy all services to Railway
2. Update URLs in `test-inter-service-communication.sh`
3. Ensure all services use the same JWT secret: `5f3f7405adc75dbb6ed0456c582f8d81b0d23fb479d4b02206cb960a8bd054f3`
4. Run the inter-service test

## Test Coverage

The tests verify:
- ✅ Service health checks
- ✅ User registration and login
- ✅ JWT token generation and validation
- ✅ Protected endpoint access
- ✅ Token refresh functionality
- ✅ Invalid token rejection
- ✅ Inter-service JWT compatibility

## JWT Secret

All services must use this shared secret for JWT validation:
```
5f3f7405adc75dbb6ed0456c582f8d81b0d23fb479d4b02206cb960a8bd054f3
```

Configure in Railway environment variables as `SECURITY_JWT_SECRET_KEY`.