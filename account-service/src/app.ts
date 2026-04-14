import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import accountRoutes from "./routes/account.routes";
import { connectDB } from "./prisma";
import { consumeCustomerDeleted } from "./utils/rabbitmq";
import { errorHandler } from "./middlewares/error.middleware";

const app = express();

app.use(cors());
app.use(helmet());
app.use(express.json());
app.use(morgan("dev"));
connectDB();
consumeCustomerDeleted();

app.use("/accounts", accountRoutes);
app.get("/health", (req, res) => {
  res.json({ status: "OK" });
});
app.use(errorHandler);

export default app;