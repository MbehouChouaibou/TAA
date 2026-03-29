# Inter-Service JWT Communication Test
# This script demonstrates how to test JWT token sharing between auth, reservation, and colis services

# Configuration - Update these URLs when services are deployed
AUTH_SERVICE_URL="http://localhost:8081"  # Or Railway URL
RESERVATION_SERVICE_URL="http://localhost:8082"  # Update with actual URL
COLIS_SERVICE_URL="http://localhost:8083"  # Update with actual URL

JWT_SECRET="5f3f7405adc75dbb6ed0456c582f8d81b0d23fb479d4b02206cb960a8bd054f3"

echo "=== Inter-Service JWT Communication Test ==="
echo "Auth Service: $AUTH_SERVICE_URL"
echo "Reservation Service: $RESERVATION_SERVICE_URL"
echo "Colis Service: $COLIS_SERVICE_URL"
echo

# Step 1: Get JWT token from auth service
echo "Step 1: Obtaining JWT token from authentication service..."
LOGIN_RESPONSE=$(curl -s -X POST "$AUTH_SERVICE_URL/api/auth/login" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "TestPass123"
  }')

if echo "$LOGIN_RESPONSE" | grep -q "accessToken"; then
    ACCESS_TOKEN=$(echo "$LOGIN_RESPONSE" | grep -o '"accessToken":"[^"]*' | cut -d'"' -f4)
    echo "✅ JWT token obtained successfully"
else
    echo "❌ Failed to obtain JWT token"
    echo "Response: $LOGIN_RESPONSE"
    echo
    echo "Note: Make sure the auth service is running and the test user exists."
    echo "Run the auth service test first: ./test-auth-service.sh"
    exit 1
fi
echo

# Step 2: Test reservation service accepts the JWT
echo "Step 2: Testing reservation service JWT validation..."
echo "Note: Update RESERVATION_SERVICE_URL and ensure reservation service is configured with:"
echo "SECURITY_JWT_SECRET_KEY=$JWT_SECRET"
echo

# Example call to reservation service (update with actual endpoint)
# RESERVATION_RESPONSE=$(curl -s -H "Authorization: Bearer $ACCESS_TOKEN" \
#   "$RESERVATION_SERVICE_URL/api/reservations")

# For now, just show the expected pattern
echo "Expected reservation service call:"
echo "curl -H \"Authorization: Bearer $ACCESS_TOKEN\" \\"
echo "  \"$RESERVATION_SERVICE_URL/api/reservations\""
echo

# Step 3: Test colis service accepts the JWT
echo "Step 3: Testing colis service JWT validation..."
echo "Note: Update COLIS_SERVICE_URL and ensure colis service is configured with:"
echo "SECURITY_JWT_SECRET_KEY=$JWT_SECRET"
echo

# Example call to colis service (update with actual endpoint)
# COLIS_RESPONSE=$(curl -s -H "Authorization: Bearer $ACCESS_TOKEN" \
#   "$COLIS_SERVICE_URL/api/colis")

echo "Expected colis service call:"
echo "curl -H \"Authorization: Bearer $ACCESS_TOKEN\" \\"
echo "  \"$COLIS_SERVICE_URL/api/colis\""
echo

# Step 4: Verify token structure
echo "Step 4: JWT token information..."
echo "Token: ${ACCESS_TOKEN:0:50}..."
echo

# Decode JWT header and payload (without verification)
JWT_HEADER=$(echo "$ACCESS_TOKEN" | cut -d'.' -f1 | base64 -d 2>/dev/null || echo "$ACCESS_TOKEN" | cut -d'.' -f1 | base64 -d)
JWT_PAYLOAD=$(echo "$ACCESS_TOKEN" | cut -d'.' -f2 | base64 -d 2>/dev/null || echo "$ACCESS_TOKEN" | cut -d'.' -f2 | base64 -d)

echo "JWT Header:"
echo "$JWT_HEADER" | python3 -m json.tool 2>/dev/null || echo "$JWT_HEADER"
echo
echo "JWT Payload:"
echo "$JWT_PAYLOAD" | python3 -m json.tool 2>/dev/null || echo "$JWT_PAYLOAD"
echo

echo "=== Inter-Service Communication Test Template ==="
echo
echo "To complete the test:"
echo "1. Deploy all three services to Railway"
echo "2. Configure JWT secret in all services: $JWT_SECRET"
echo "3. Update the URLs in this script"
echo "4. Uncomment and customize the service calls above"
echo "5. Run this script to verify JWT sharing works"
echo
echo "Expected results:"
echo "- All services should accept the JWT token"
echo "- Token should contain user info and roles"
echo "- Services should return 401 for invalid tokens"