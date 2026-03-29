#!/bin/bash

# Test script for authentication service communication
# This script tests JWT token generation and validation

echo "=== Authentication Service Communication Test ==="
echo

# Configuration
AUTH_SERVICE_URL="http://localhost:8081"
JWT_SECRET="5f3f7405adc75dbb6ed0456c582f8d81b0d23fb479d4b02206cb960a8bd054f3"

echo "Testing authentication service at: $AUTH_SERVICE_URL"
echo

# Test 1: Health check
echo "1. Testing health endpoint..."
HEALTH_RESPONSE=$(curl -s -o /dev/null -w "%{http_code}" "$AUTH_SERVICE_URL/actuator/health")
if [ "$HEALTH_RESPONSE" = "200" ]; then
    echo "✅ Health check passed"
else
    echo "❌ Health check failed (HTTP $HEALTH_RESPONSE)"
    exit 1
fi
echo

# Test 2: Register a test user
echo "2. Registering test user..."
REGISTER_RESPONSE=$(curl -s -X POST "$AUTH_SERVICE_URL/api/auth/register" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "TestPass123",
    "roles": ["CLIENT"]
  }')

if echo "$REGISTER_RESPONSE" | grep -q "accessToken"; then
    echo "✅ User registration successful"
    ACCESS_TOKEN=$(echo "$REGISTER_RESPONSE" | grep -o '"accessToken":"[^"]*' | cut -d'"' -f4)
    REFRESH_TOKEN=$(echo "$REGISTER_RESPONSE" | grep -o '"refreshToken":"[^"]*' | cut -d'"' -f4)
else
    echo "❌ User registration failed"
    echo "Response: $REGISTER_RESPONSE"
    exit 1
fi
echo

# Test 3: Test protected endpoint with JWT
echo "3. Testing protected endpoint with JWT..."
PROFILE_RESPONSE=$(curl -s -H "Authorization: Bearer $ACCESS_TOKEN" \
  "$AUTH_SERVICE_URL/api/auth/me")

if echo "$PROFILE_RESPONSE" | grep -q "test@example.com"; then
    echo "✅ JWT authentication successful"
else
    echo "❌ JWT authentication failed"
    echo "Response: $PROFILE_RESPONSE"
    exit 1
fi
echo

# Test 4: Test token refresh
echo "4. Testing token refresh..."
REFRESH_RESPONSE=$(curl -s -X POST "$AUTH_SERVICE_URL/api/auth/refresh" \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "token=$REFRESH_TOKEN")

if echo "$REFRESH_RESPONSE" | grep -q "accessToken"; then
    echo "✅ Token refresh successful"
    NEW_ACCESS_TOKEN=$(echo "$REFRESH_RESPONSE" | grep -o '"accessToken":"[^"]*' | cut -d'"' -f4)
else
    echo "❌ Token refresh failed"
    echo "Response: $REFRESH_RESPONSE"
    exit 1
fi
echo

# Test 5: Test new token works
echo "5. Testing new access token..."
NEW_PROFILE_RESPONSE=$(curl -s -H "Authorization: Bearer $NEW_ACCESS_TOKEN" \
  "$AUTH_SERVICE_URL/api/auth/me")

if echo "$NEW_PROFILE_RESPONSE" | grep -q "test@example.com"; then
    echo "✅ New token validation successful"
else
    echo "❌ New token validation failed"
    echo "Response: $NEW_PROFILE_RESPONSE"
    exit 1
fi
echo

# Test 6: Test invalid token
echo "6. Testing invalid token rejection..."
INVALID_RESPONSE=$(curl -s -H "Authorization: Bearer invalid.token.here" \
  "$AUTH_SERVICE_URL/api/auth/me")

if echo "$INVALID_RESPONSE" | grep -q "401\|Unauthorized"; then
    echo "✅ Invalid token properly rejected"
else
    echo "❌ Invalid token was not rejected"
    echo "Response: $INVALID_RESPONSE"
fi
echo

echo "=== Authentication Service Tests Complete ==="
echo
echo "JWT Secret for other services: $JWT_SECRET"
echo "Use this secret in your reservation and colis services for JWT validation."