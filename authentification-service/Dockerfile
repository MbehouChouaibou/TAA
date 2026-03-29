FROM maven:3-openjdk-17 AS builder
WORKDIR /workspace/app

# cache dependencies
COPY pom.xml .
RUN mvn -B -Dmaven.test.skip=true dependency:go-offline

COPY src src

RUN mvn -B -Dmaven.test.skip=true package

FROM eclipse-temurin:17-jre-alpine
RUN apk add --no-cache curl
WORKDIR /app

COPY --from=builder /workspace/app/target/*.jar app.jar

ENV SPRING_OUTPUT_ANSI_ENABLED=ALWAYS
ENV JAVA_OPTS=""

EXPOSE 8081

ENTRYPOINT ["sh", "-c", "java $JAVA_OPTS -jar app.jar"]
