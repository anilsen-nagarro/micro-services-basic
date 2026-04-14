import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import customerRoutes from "./routes/customer.routes";
import { errorHandler } from "./middlewares/error.middleware";

const app = express();

app.use(cors());
app.use(helmet());
app.use(express.json());
app.use(morgan("dev"));
app.use("/customers", customerRoutes);

app.get("/health", (req, res) => {
  res.json({ status: "OK" });
});
app.use(errorHandler);

export default app;