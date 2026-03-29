#!/bin/bash

echo "========================================"
echo " Nkoabang Local Docker Deployment"
echo "========================================"
echo

echo "Step 1: Checking Docker..."
if ! docker --version &> /dev/null; then
    echo "❌ Docker is not installed or not running!"
    echo "Please install Docker Desktop and start it."
    exit 1
fi
echo "✅ Docker is available"
echo

echo "Step 2: Checking Docker Compose..."
if ! docker-compose --version &> /dev/null; then
    echo "❌ Docker Compose is not available!"
    echo "Please update Docker Desktop."
    exit 1
fi
echo "✅ Docker Compose is available"
echo

echo "Step 3: Building services (this may take a few minutes)..."
if ! docker-compose build; then
    echo "❌ Build failed! Check the errors above."
    exit 1
fi
echo "✅ Build completed"
echo

echo "Step 4: Starting services..."
if ! docker-compose up -d; then
    echo "❌ Failed to start services! Check the errors above."
    exit 1
fi
echo "✅ Services started"
echo

echo "Step 5: Waiting for services to be healthy (30 seconds)..."
sleep 30
echo "✅ Wait completed"
echo

echo "Step 6: Checking service status..."
docker-compose ps
echo

echo "========================================"
echo " DEPLOYMENT COMPLETE!"
echo "========================================"
echo
echo "🌐 Gateway Service:    http://localhost:8080"
echo "🔐 Auth Service:       http://localhost:8081"
echo "📅 Reservation Service: http://localhost:8082"
echo "📦 Colis Service:      http://localhost:8083"
echo "🗄️  Database:          localhost:5432"
echo
echo "📊 Health Check:       http://localhost:8080/health"
echo "📋 Gateway Routes:     http://localhost:8080/actuator/gateway/routes"
echo
echo "📖 Full Guide:         DOCKER_DEPLOYMENT_GUIDE.md"
echo
echo "🛑 To stop:            docker-compose down"
echo "🧹 To cleanup:         docker-compose down -v"
echo
read -p "Press Enter to continue..."