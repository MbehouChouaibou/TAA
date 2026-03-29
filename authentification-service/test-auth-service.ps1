# PowerShell test script for authentication service
# Run this after starting the auth service with: docker run -p 8081:8081 auth-service:test

$AUTH_SERVICE_URL = "http://localhost:8081"
$JWT_SECRET = "5f3f7405adc75dbb6ed0456c582f8d81b0d23fb479d4b02206cb960a8bd054f3"

Write-Host "=== Authentication Service Communication Test ===" -ForegroundColor Cyan
Write-Host ""

# Test 1: Health check
Write-Host "1. Testing health endpoint..." -ForegroundColor Yellow
try {
    $healthResponse = Invoke-WebRequest -Uri "$AUTH_SERVICE_URL/actuator/health" -Method GET
    if ($healthResponse.StatusCode -eq 200) {
        Write-Host "✅ Health check passed" -ForegroundColor Green
    } else {
        Write-Host "❌ Health check failed (HTTP $($healthResponse.StatusCode))" -ForegroundColor Red
        exit 1
    }
} catch {
    Write-Host "❌ Health check failed: $($_.Exception.Message)" -ForegroundColor Red
    exit 1
}
Write-Host ""

# Test 2: Register a test user
Write-Host "2. Registering test user..." -ForegroundColor Yellow
$registerBody = @{
    email = "test@example.com"
    password = "TestPass123"
    roles = @("CLIENT")
} | ConvertTo-Json

try {
    $registerResponse = Invoke-WebRequest -Uri "$AUTH_SERVICE_URL/api/auth/register" -Method POST `
        -Body $registerBody -ContentType "application/json"

    $registerData = $registerResponse.Content | ConvertFrom-Json
    if ($registerData.accessToken) {
        Write-Host "✅ User registration successful" -ForegroundColor Green
        $accessToken = $registerData.accessToken
        $refreshToken = $registerData.refreshToken
    } else {
        Write-Host "❌ User registration failed" -ForegroundColor Red
        Write-Host "Response: $($registerResponse.Content)" -ForegroundColor Red
        exit 1
    }
} catch {
    Write-Host "❌ User registration failed: $($_.Exception.Message)" -ForegroundColor Red
    exit 1
}
Write-Host ""

# Test 3: Test protected endpoint with JWT
Write-Host "3. Testing protected endpoint with JWT..." -ForegroundColor Yellow
$headers = @{
    "Authorization" = "Bearer $accessToken"
}

try {
    $profileResponse = Invoke-WebRequest -Uri "$AUTH_SERVICE_URL/api/auth/me" -Method GET -Headers $headers
    $profileData = $profileResponse.Content | ConvertFrom-Json

    if ($profileData.email -eq "test@example.com") {
        Write-Host "✅ JWT authentication successful" -ForegroundColor Green
    } else {
        Write-Host "❌ JWT authentication failed" -ForegroundColor Red
        Write-Host "Response: $($profileResponse.Content)" -ForegroundColor Red
        exit 1
    }
} catch {
    Write-Host "❌ JWT authentication failed: $($_.Exception.Message)" -ForegroundColor Red
    exit 1
}
Write-Host ""

# Test 4: Test token refresh
Write-Host "4. Testing token refresh..." -ForegroundColor Yellow
$refreshBody = "token=$refreshToken"

try {
    $refreshResponse = Invoke-WebRequest -Uri "$AUTH_SERVICE_URL/api/auth/refresh" -Method POST `
        -Body $refreshBody -ContentType "application/x-www-form-urlencoded"

    $refreshData = $refreshResponse.Content | ConvertFrom-Json
    if ($refreshData.accessToken) {
        Write-Host "✅ Token refresh successful" -ForegroundColor Green
        $newAccessToken = $refreshData.accessToken
    } else {
        Write-Host "❌ Token refresh failed" -ForegroundColor Red
        Write-Host "Response: $($refreshResponse.Content)" -ForegroundColor Red
        exit 1
    }
} catch {
    Write-Host "❌ Token refresh failed: $($_.Exception.Message)" -ForegroundColor Red
    exit 1
}
Write-Host ""

# Test 5: Test new token works
Write-Host "5. Testing new access token..." -ForegroundColor Yellow
$headers["Authorization"] = "Bearer $newAccessToken"

try {
    $newProfileResponse = Invoke-WebRequest -Uri "$AUTH_SERVICE_URL/api/auth/me" -Method GET -Headers $headers
    $newProfileData = $newProfileResponse.Content | ConvertFrom-Json

    if ($newProfileData.email -eq "test@example.com") {
        Write-Host "✅ New token validation successful" -ForegroundColor Green
    } else {
        Write-Host "❌ New token validation failed" -ForegroundColor Red
        Write-Host "Response: $($newProfileResponse.Content)" -ForegroundColor Red
        exit 1
    }
} catch {
    Write-Host "❌ New token validation failed: $($_.Exception.Message)" -ForegroundColor Red
    exit 1
}
Write-Host ""

# Test 6: Test invalid token
Write-Host "6. Testing invalid token rejection..." -ForegroundColor Yellow
$headers["Authorization"] = "Bearer invalid.token.here"

try {
    $invalidResponse = Invoke-WebRequest -Uri "$AUTH_SERVICE_URL/api/auth/me" -Method GET -Headers $headers
    Write-Host "❌ Invalid token was not rejected" -ForegroundColor Red
} catch {
    if ($_.Exception.Response.StatusCode -eq 401) {
        Write-Host "✅ Invalid token properly rejected" -ForegroundColor Green
    } else {
        Write-Host "❌ Unexpected error: $($_.Exception.Message)" -ForegroundColor Red
    }
}
Write-Host ""

Write-Host "=== Authentication Service Tests Complete ===" -ForegroundColor Cyan
Write-Host ""
Write-Host "JWT Secret for other services: $JWT_SECRET" -ForegroundColor Magenta
Write-Host "Use this secret in your reservation and colis services for JWT validation." -ForegroundColor Magenta