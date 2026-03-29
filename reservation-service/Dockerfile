# Multi-stage build for Spring Boot application
FROM maven:3.9.6-eclipse-temurin-17 as build
WORKDIR /workspace
COPY pom.xml mvnw ./
COPY .mvn .mvn
COPY src src
RUN chmod +x mvnw && ./mvnw -DskipTests package -DskipTests

# Production runtime image (minimalist - Railway optimized)
FROM eclipse-temurin:17-jre-alpine
WORKDIR /app

# Install curl for healthchecks
RUN apk add --no-cache curl

COPY --from=build /workspace/target/reservation-0.0.1-SNAPSHOT.jar /app/reservation.jar

# User for security
RUN addgroup -S appuser && adduser -S appuser -G appuser
USER appuser

EXPOSE 8080

# Railway will read this as the start command
ENTRYPOINT ["java", \
  "-XX:+UseContainerSupport", \
  "-Xms256m", \
  "-Xmx512m", \
  "-XX:+UseG1GC", \
  "-Dspring.profiles.active=production", \
  "-jar", "/app/reservation.jar"]
