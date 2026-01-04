const express = require("express");
const { createProxyMiddleware } = require("http-proxy-middleware");

const app = express();

// AUTH SERVICE PROXY
app.use(
  "/auth",
  createProxyMiddleware({
    target: "http://localhost:4001/auth",
    changeOrigin: true,
    logger: console, // This replaces the old 'logLevel' and shows active proxying
  })
);

// TODO SERVICE PROXY
app.use(
  "/todos",
  createProxyMiddleware({
    target: "http://localhost:4002/todos",
    changeOrigin: true,
    logger: console,
  })
);

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`API Gateway running on http://localhost:${PORT}`);
});