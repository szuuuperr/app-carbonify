const path = require("path");
require("dotenv").config();

const config = {
  port: Number(process.env.PORT || 5000),
  sqlitePath:
    process.env.SQLITE_PATH || path.join(__dirname, "..", "data", "carbonify.db"),
  jwtSecret: process.env.JWT_SECRET || "change-me",
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || "7d",
  cloudinary: {
    cloudName: process.env.CLOUDINARY_CLOUD_NAME || "",
    apiKey: process.env.CLOUDINARY_API_KEY || "",
    apiSecret: process.env.CLOUDINARY_API_SECRET || "",
  },
};

module.exports = config;
