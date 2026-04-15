import dotenv from "dotenv";
dotenv.config();
import * as fs from 'node:fs';

const mongoUser = fs.readFileSync('/run/secrets/mongo_user', 'utf8').trim() || 'admin';
const mongoPassword = fs.readFileSync('/run/secrets/mongo_password', 'utf8').trim() || 'password';
export const config = {
  rabbitmqUrl: process.env.RABBITMQ_URL || "amqp://rabbitmq:5672",
  MONGO_URI: `mongodb://${mongoUser}:${mongoPassword}@mongo:27017/banking?authSource=admin`
};