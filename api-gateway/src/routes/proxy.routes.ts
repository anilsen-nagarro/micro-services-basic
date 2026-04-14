import { Router } from "express";
import { createProxyMiddleware, fixRequestBody } from "http-proxy-middleware";

const router = Router();

// Customer Service Proxy
router.use(
  "/customers",
  createProxyMiddleware({
    target: "http://customer-service:3002/customers",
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
    target: "http://account-service:3001/accounts",
    changeOrigin: true,
    on: {
      proxyReq: fixRequestBody, // This is the new way to define events in v3
    },
  })
);

export default router;