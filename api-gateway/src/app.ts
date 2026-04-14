import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import proxyRoutes from "./routes/proxy.routes";

const app = express();

app.use(cors());
app.use(helmet());
app.use(express.json());
app.use(morgan("dev"));
app.use("/", proxyRoutes);
app.get("/health", (req, res) => {
  res.json({ status: "OK" });
});

export default app;