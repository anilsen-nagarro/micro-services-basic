import { Router } from "express";
import { createProxyMiddleware, fixRequestBody } from "http-proxy-middleware";
import { config } from "../config";

const router = Router();

// Customer Service Proxy
router.use(
  "/customers",
  createProxyMiddleware({
    target: config.customerServiceUrl + "/customers",
    changeOrigin: true,
    on: {
      proxyReq: fixRequestBody, // This is the new way to define events in v3
    },
  })
);

// Account Service Proxy
router.use(
  "/accounts",
  createProxyMiddleware({
    target: config.accountServiceUrl + "/accounts",
    changeOrigin: true,
    on: {
      proxyReq: fixRequestBody, // This is the new way to define events in v3
    },
  })
);

export default router;