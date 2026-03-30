# Multi-stage build for Spring Cloud Gateway
FROM maven:3.9.6-eclipse-temurin-17 as build
WORKDIR /workspace
COPY pom.xml ./
COPY src src
RUN mvn -B -DskipTests package

# Production runtime image
FROM eclipse-temurin:17-jre-alpine
WORKDIR /app

# Install curl for healthchecks
RUN apk add --no-cache curl

COPY --from=build /workspace/target/gateway-0.0.1-SNAPSHOT.jar /app/gateway.jar

# User for security
RUN addgroup -S appuser && adduser -S appuser -G appuser
USER appuser

EXPOSE 8080

# Let the runtime profile come from SPRING_PROFILES_ACTIVE so the same image
# can be used for local Docker and Railway deployments.
ENTRYPOINT ["java", \
  "-XX:+UseContainerSupport", \
  "-Xms256m", \
  "-Xmx512m", \
  "-XX:+UseG1GC", \
  "-jar", "/app/gateway.jar"]
