# ---- Build stage ----
FROM maven:3.9.9-eclipse-temurin-17 AS build

WORKDIR /app

# Copy files that change least first for better layer caching
COPY pom.xml .
COPY .mvn .mvn
COPY mvnw .

# Download dependencies first
RUN chmod +x mvnw && ./mvnw dependency:go-offline

# Copy source last
COPY src src

# Build the jar
RUN ./mvnw clean package -DskipTests

# ---- Run stage ----
FROM eclipse-temurin:17-jre

WORKDIR /app

COPY --from=build /app/target/*.jar app.jar

EXPOSE 8080

ENTRYPOINT ["java", "-jar", "/app/app.jar"]