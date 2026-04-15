import dotenv from "dotenv";
dotenv.config();

export const config = {
  customerServiceUrl:
    process.env.CUSTOMER_SERVICE_URL || "http://customer-service:3002",
  accountServiceUrl:
    process.env.ACCOUNT_SERVICE_URL || "http://account-service:3001",
};