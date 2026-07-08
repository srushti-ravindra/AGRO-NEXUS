require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

// Validate required environment variables
if (!process.env.GEMINI_API_KEY) {
  console.error("❌ ERROR: GEMINI_API_KEY is not set in environment variables");
  console.error("Please add GEMINI_API_KEY to your .env file");
  process.exit(1);
}

const authRoutes = require("./routes/auth.routes");
const fertilizerRoutes = require("./routes/fertilizer.routes");
const pestRoutes = require("./routes/pest.routes");
const diseaseRoutes = require("./routes/disease.routes");
const weatherRoutes = require("./routes/weather.routes");
const droneRoutes = require("./routes/drone.routes");
const storeRoutes = require("./routes/store.routes");
const analyticsRoutes = require("./routes/analytics.routes");
const historyRoutes = require("./routes/history.routes");
const analysisRoutes = require("./routes/analysis.routes");
const reportRoutes = require("./routes/report.routes");
const schemesRoutes = require("./routes/schemes.routes");
const chatRoutes = require("./routes/chat.routes");
const app = express();

app.use(express.json());

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "http://localhost:5174",
      "http://localhost:5000", // farm-3d app
    ],
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use("/api/auth", authRoutes);
app.use("/api/fertilizer", fertilizerRoutes);
app.use("/api/pest", pestRoutes);
app.use("/api/disease", diseaseRoutes);
app.use("/api/weather", weatherRoutes);
app.use("/api/drone", droneRoutes);
app.use("/api/stores", storeRoutes);
app.use("/api/analytics", analyticsRoutes);
app.use("/api/history", historyRoutes);
app.use("/api/analysis", analysisRoutes);
app.use("/api/reports", reportRoutes);
app.use("/api/farmer", schemesRoutes);
app.use("/api/chat", chatRoutes);

connectDB();

app.get("/health", (req, res) => {
  res.json({ message: "OK" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on PORT ${PORT}`);
});
