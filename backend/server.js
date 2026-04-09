const express = require("express");
const cors = require("cors");
const config = require("./src/config");
require("./src/db");
const apiRoutes = require("./src/routes");

const app = express();

app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

app.get("/", (_req, res) => {
  res.send("Carbonify API running with SQLite");
});

app.get("/api", (_req, res) => {
  res.json({ 
    message: "Carbonify API", 
    version: "1.0.0",
    endpoints: [
      "/api/health",
      "/api/auth/register",
      "/api/auth/login",
      "/api/emission-records",
      "/api/analytics/monthly-summary",
      "/api/community-posts"
    ]
  });
});

app.use("/api", apiRoutes);

app.listen(config.port, () => {
  console.log(`Server running on port ${config.port}`);
});