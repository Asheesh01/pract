# --- Stage 1: Build Frontend ---
FROM node:20 AS frontend-build
WORKDIR /app/frontend
COPY frontend/package*.json ./
RUN npm install
COPY frontend/ ./
RUN npm run build

# --- Stage 2: Build Backend ---
FROM maven:3.9.6-eclipse-temurin-17 AS backend-build
WORKDIR /app/backend
COPY backend/pom.xml .
COPY backend/src ./src
# Copy built frontend assets to backend static folder
COPY --from=frontend-build /app/frontend/dist /app/backend/src/main/resources/static/
RUN mvn clean package -DskipTests

# --- Stage 3: Post-Build Cleanup for Blank Page Fix ---
# This stage ensures the assets are in the correct /assets folder if they weren't already
# (Though npm build usually puts them in /dist/assets, COPY above handles it)

# --- Stage 4: Runtime ---
FROM eclipse-temurin:17-jre-jammy
WORKDIR /app
COPY --from=backend-build /app/backend/target/*.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
