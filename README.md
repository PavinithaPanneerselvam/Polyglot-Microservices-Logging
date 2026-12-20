# Polyglot Microservices Logging & Observability Platform

A centralized logging and monitoring solution for a polyglot microservices architecture built with Java, Node.js, and Python.

## Project Overview

This project demonstrates how logs from multiple microservices developed using different programming languages can be collected, structured, centralized, and monitored through a unified observability platform.

The solution uses Fluent Bit for log collection, Grafana Loki for centralized log storage, and Grafana for visualization and alerting.

## Architecture

```text
       Java User Service
          Port 8081
              |
       Node.js Order Service
          Port 8082
              |
      Python Payment Service
          Port 8083
              |
              v
       Docker Container Logs
              |
              v
          Fluent Bit
        Log Collection
              |
              v
             Loki
      Centralized Log Storage
              |
              v
           Grafana
     Visualization & Alerting
```

## Technology Stack

| Component | Technology |
|---|---|
| User Service | Java, Spring Boot |
| Order Service | Node.js, Express |
| Payment Service | Python, FastAPI |
| Log Collection | Fluent Bit |
| Log Storage | Grafana Loki |
| Visualization | Grafana |
| Containerization | Docker |
| Orchestration | Docker Compose |
| Structured Logging | JSON |

## Microservices

### 1. User Service
- Developed using Java and Spring Boot.
- Runs on port `8081`.
- Provides user-related endpoints.
- Generates structured JSON logs.

### 2. Order Service
- Developed using Node.js and Express.
- Runs on port `8082`.
- Provides order-related endpoints.
- Uses Pino for structured logging.
- Includes sensitive-header redaction for authorization, cookies, and API keys.

### 3. Payment Service
- Developed using Python and FastAPI.
- Runs on port `8083`.
- Provides payment-related endpoints.
- Uses Python JSON logging for structured log output.

## Centralized Logging

The logging pipeline consists of:

1. Each microservice generates application logs.
2. Docker stores container logs using the JSON file logging driver.
3. Fluent Bit collects and parses the container logs.
4. Fluent Bit forwards the logs to Grafana Loki.
5. Grafana queries Loki to display and monitor logs.

## Correlation ID Tracking

The services support the `X-Correlation-ID` HTTP header.

Correlation IDs help associate requests and their logs across services.

Example:

```text
X-Correlation-ID:
11111111-2222-4333-8444-555555555555
```

The services return the correlation ID in their response headers and include it in application logs.

## Log Retention and Rotation

The project includes the following configurations:

- Loki retention period: 7 days.
- Docker log maximum file size: 10 MB.
- Docker log file rotation: 3 files per service.
- Loki retention and compaction are enabled.

These settings provide basic log lifecycle management.

## Grafana Monitoring Dashboard

The Grafana dashboard includes:

1. Java – User Service Logs
2. Node.js – Order Service Logs
3. Python – Payment Service Logs
4. Error Logs – All Services
5. Total Log Volume (Last 5 Minutes)
6. Error Count by Service

### Alerting

A Grafana alert rule monitors error log entries across the services.

The alert is configured to fire when the error count in the last five minutes is greater than zero.

The alert firing and recovery states have been tested.

Email delivery requires additional SMTP configuration.

## API Endpoints

| Service | Endpoint | Purpose |
|---|---|---|
| User | `GET /users` | Retrieve users |
| User | `GET /error` | Generate a sample error |
| Order | `GET /orders` | Retrieve orders |
| Order | `GET /error` | Generate a sample error |
| Payment | `GET /payments` | Retrieve payments |
| Payment | `GET /error` | Generate a sample error |

## Running the Project

### Prerequisites

- Docker Desktop
- Docker Compose
- Git (optional)

### Start the services

Open PowerShell and navigate to the project directory:

```powershell
cd D:\Polyglot-Microservices-Logging
```

Start the complete stack:

```powershell
docker compose up -d
```

Check container status:

```powershell
docker compose ps
```

### Access the services

| Component | URL |
|---|---|
| User Service | http://localhost:8081/users |
| Order Service | http://localhost:8082/orders |
| Payment Service | http://localhost:8083/payments |
| Loki | http://localhost:3100/ready |
| Grafana | http://localhost:3000 |

### View container logs

```powershell
docker logs user-service
docker logs order-service
docker logs payment-service
docker logs fluent-bit
```

### Stop the services

```powershell
docker compose stop
```

## Project Structure

```text
Polyglot-Microservices-Logging/
│
├── java-service/
│   └── Java Spring Boot application
│
├── node-service/
│   └── Node.js Express application
│
├── python-service/
│   └── Python FastAPI application
│
├── fluent-bit/
│   ├── fluent-bit.conf
│   └── app-parsers.conf
│
├── loki/
│   └── loki-config.yaml
│
├── grafana/
│   └── provisioning/
│
├── documentation/
│   └── Screenshots/
│
├── presentation/
│
├── website/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── docker-compose.yml
└── README.md
```

## Key Features

- Polyglot microservices architecture.
- Centralized log collection and storage.
- Structured JSON logging.
- Correlation ID tracking.
- Sensitive-header redaction in the Node.js service.
- Docker-based deployment.
- Log rotation and retention configuration.
- Grafana dashboards and error alerting.

## Future Improvements

- Extend sensitive-data protection consistently across all services.
- Add distributed tracing.
- Integrate additional metrics and service health monitoring.
- Configure secure notification delivery.
- Introduce authentication and access control.
- Add automated integration and load testing.

## Conclusion

This project demonstrates a centralized observability approach for a polyglot microservices environment. It brings together services developed in different programming languages and provides a common pipeline for collecting, storing, searching, and monitoring application logs.