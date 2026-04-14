import dotenv from "dotenv";
dotenv.config();
import app from "./app";
import { registerWithEureka } from "./utils/eureka";
import { connectDB } from "./config/db";
import { connectRabbitMQ } from "./utils/rabbitmq";

const PORT = process.env.PORT || 3002;

const startServer = async () => {
  try {
    console.log("🚀 Starting service...");

    // ✅ Step 1: DB
    await connectDB();
    console.log("✅ DB connected");

    // ✅ Step 2: RabbitMQ
    await connectRabbitMQ();
    console.log("✅ RabbitMQ connected");

    // ✅ Step 3: Start server
    app.listen(PORT, () => {
      console.log(`✅ Server running on port ${PORT}`);
    });

    // ✅ Step 4: Eureka (after server is up)
    registerWithEureka();

  } catch (error) {
    console.error("❌ Service failed to start", error);
    process.exit(1);
  }
};

startServer();