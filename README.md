# Banking Microservices 🚀

## Services
- Customer Service (MongoDB)
- Account Service (PostgreSQL + Prisma)
- API Gateway
- Eureka Server
- RabbitMQ (Async communication)

## Tech Stack
- Node.js + TypeScript
- Docker + Docker Compose
- MongoDB + PostgreSQL
- Prisma ORM
- RabbitMQ
- Eureka (Service Discovery)
- Fluent Bit + Loki + Grafana (Logging)

## Run Project

in docker
    ```bash
    docker compose up --build
or in local
    npm install
    npm run dev 
        for all services

## Logs
After running all containers
Grafana:
http://localhost:3005

