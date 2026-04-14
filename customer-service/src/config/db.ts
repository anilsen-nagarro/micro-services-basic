import mongoose from "mongoose";
import * as fs from 'node:fs';

export const connectDB = async () => {
  try {
    const mongoUser = fs.readFileSync('/run/secrets/mongo_user', 'utf8').trim() || 'admin';
    const mongoPassword = fs.readFileSync('/run/secrets/mongo_password', 'utf8').trim() || 'password';
    const MONGO_URI = `mongodb://${mongoUser}:${mongoPassword}@mongo:27017/banking?authSource=admin`;

    await mongoose.connect(MONGO_URI as string);
    console.log("MongoDB connected");
  } catch (error) {
    console.error("DB connection failed", error);
    process.exit(1);
  }
};