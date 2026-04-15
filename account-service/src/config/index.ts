import dotenv from "dotenv";
dotenv.config();

export const config = {
    rabbitmqUrl: process.env.RABBITMQ_URL || "amqp://rabbitmq:5672",
    customerServiceUrl: process.env.CUSTOMER_SERVICE_URL || "http://customer-service:3002",
    DATABASE_URL: process.env.DATABASE_URL || "postgresql://admin:password@postgres:5432/banking"
};