@echo off
echo ========================================
echo  Railway CLI Deployment Script
echo ========================================
echo.

REM Check if Railway CLI is installed
railway --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Railway CLI is not installed!
    echo Install with: npm install -g @railway/cli
    pause
    exit /b 1
)
echo ✅ Railway CLI is available
echo.

REM Check if logged in
railway whoami >nul 2>&1
if errorlevel 1 (
    echo ❌ Not logged in to Railway!
    echo Run: railway login
    pause
    exit /b 1
)
echo ✅ Logged in to Railway
echo.

REM Generate JWT secret if not provided
if "%JWT_SECRET%"=="" (
    echo Generating JWT secret...
    for /f %%i in ('powershell -command "[Convert]::ToBase64String([System.Security.Cryptography.RandomNumberGenerator]::GetBytes(32))"') do set JWT_SECRET=%%i
    echo JWT Secret: %JWT_SECRET%
    echo Save this secret for future deployments!
    echo.
)

echo Step 1: Deploying Authentification Service...
cd authentification-service
railway up
if errorlevel 1 (
    echo ❌ Auth service deployment failed!
    pause
    exit /b 1
)

railway variables set SPRING_PROFILES_ACTIVE railway
railway variables set PORT 8080
railway variables set SECURITY_JWT_SECRET_KEY %JWT_SECRET%
railway variables set SECURITY_JWT_ISSUER https://nkoabang-backend.railway.app
railway variables set APP_ADMIN_ENABLED true
railway variables set APP_ADMIN_EMAIL admin@dbdigital.test
railway variables set APP_ADMIN_PASSWORD Admin12345
railway variables set APP_ADMIN_ROLES ADMINISTRATEUR

echo ✅ Auth service deployed. Waiting 30 seconds for startup...
timeout /t 30 /nobreak >nul
cd ..
echo.

echo Step 2: Deploying Colis Service...
cd colis-service
railway up
if errorlevel 1 (
    echo ❌ Colis service deployment failed!
    pause
    exit /b 1
)

railway variables set SPRING_PROFILES_ACTIVE railway
railway variables set PORT 8080
railway variables set SECURITY_JWT_SECRET_KEY %JWT_SECRET%
railway variables set SECURITY_JWT_ISSUER https://nkoabang-backend.railway.app
railway variables set AUTHENTIFICATION_SERVICE_URL http://authentification-service:8080

echo ✅ Colis service deployed. Waiting 30 seconds for startup...
timeout /t 30 /nobreak >nul
cd ..
echo.

echo Step 3: Deploying Reservation Service...
cd reservation-service
railway up
if errorlevel 1 (
    echo ❌ Reservation service deployment failed!
    pause
    exit /b 1
)

railway variables set SPRING_PROFILES_ACTIVE railway
railway variables set PORT 8080
railway variables set JWT_SECRET %JWT_SECRET%
railway variables set SECURITY_JWT_ISSUER https://nkoabang-backend.railway.app
railway variables set RESERVATION_AUTH_SERVICE_BASE_URL http://authentification-service:8080

echo ✅ Reservation service deployed. Waiting 30 seconds for startup...
timeout /t 30 /nobreak >nul
cd ..
echo.

echo Step 4: Deploying Gateway Service...
cd gateway-service
railway up
if errorlevel 1 (
    echo ❌ Gateway service deployment failed!
    pause
    exit /b 1
)

railway variables set SPRING_PROFILES_ACTIVE railway
railway variables set PORT 8080
railway variables set SECURITY_JWT_SECRET_KEY %JWT_SECRET%
railway variables set SECURITY_JWT_ISSUER https://nkoabang-backend.railway.app
railway variables set AUTHENTIFICATION_SERVICE_URL http://authentification-service:8080
railway variables set COLIS_SERVICE_URL http://colis-service:8080
railway variables set RESERVATION_SERVICE_URL http://reservation-service:8080

echo Enabling public domain for gateway...
railway domain

cd ..
echo.

echo ========================================
echo  DEPLOYMENT COMPLETE!
echo ========================================
echo.
echo 🎉 All services deployed to Railway!
echo.
echo 📋 Check your Railway dashboard: https://railway.app/dashboard
echo 🌐 Gateway will have a public URL (check dashboard)
echo 🔑 JWT Secret used: %JWT_SECRET%
echo.
echo 📊 To check status: railway status
echo 📝 To view logs: railway logs
echo 🛑 To stop: railway down (per service)
echo.
echo ⚠️  Remember to:
echo    - Update your frontend to use the gateway URL
echo    - Change default admin password in production
echo    - Monitor costs and usage
echo.
pause