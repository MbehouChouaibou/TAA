@echo off
echo ========================================
echo  Nkoabang Local Docker Deployment
echo ========================================
echo.

echo Step 1: Checking Docker...
docker --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Docker is not installed or not running!
    echo Please install Docker Desktop and start it.
    pause
    exit /b 1
)
echo ✅ Docker is available
echo.

echo Step 2: Checking Docker Compose...
docker-compose --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Docker Compose is not available!
    echo Please update Docker Desktop.
    pause
    exit /b 1
)
echo ✅ Docker Compose is available
echo.

echo Step 3: Building services (this may take a few minutes)...
docker-compose build
if errorlevel 1 (
    echo ❌ Build failed! Check the errors above.
    pause
    exit /b 1
)
echo ✅ Build completed
echo.

echo Step 4: Starting services...
docker-compose up -d
if errorlevel 1 (
    echo ❌ Failed to start services! Check the errors above.
    pause
    exit /b 1
)
echo ✅ Services started
echo.

echo Step 5: Waiting for services to be healthy (30 seconds)...
timeout /t 30 /nobreak >nul
echo ✅ Wait completed
echo.

echo Step 6: Checking service status...
docker-compose ps
echo.

echo ========================================
echo  DEPLOYMENT COMPLETE!
echo ========================================
echo.
echo 🌐 Gateway Service:    http://localhost:8080
echo 🔐 Auth Service:       http://localhost:8081
echo 📅 Reservation Service: http://localhost:8082
echo 📦 Colis Service:      http://localhost:8083
echo 🗄️  Database:          localhost:5432
echo.
echo 📊 Health Check:       http://localhost:8080/health
echo 📋 Gateway Routes:     http://localhost:8080/actuator/gateway/routes
echo.
echo 📖 Full Guide:         DOCKER_DEPLOYMENT_GUIDE.md
echo.
echo 🛑 To stop:            docker-compose down
echo 🧹 To cleanup:         docker-compose down -v
echo.
pause