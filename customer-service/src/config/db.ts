import mongoose from "mongoose";
import { config } from './index';

export const connectDB = async () => {
  try {
    await mongoose.connect(config.MONGO_URI as string);
    console.log("MongoDB connected");
  } catch (error) {
    console.error("DB connection failed", error);
    process.exit(1);
  }
};